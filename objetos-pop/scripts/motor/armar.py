#!/usr/bin/env python3
"""Viral Lab · arma el video (sin voz) a partir de plan.json.

Uso (desde la carpeta del proyecto):
  python3 scripts/motor/armar.py plan.json trabajo --cuadros 0.5,2,4   # revisar (trabajo/cuadros.jpg)
  python3 scripts/motor/armar.py plan.json trabajo --workers 2         # video mudo -> trabajo/video.mp4 (+ eventos.json)
  python3 scripts/motor/armar.py plan.json trabajo --limpio 1.2        # cuadro sin textos (portada)
Si se corta: el mismo comando con --seguir.
Después: python3 scripts/motor/terminar.py trabajo final.mp4  (música + efectos + control)
"""
import json, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(os.path.dirname(AQUI))
NODE = shutil.which('node') or 'node'; NPM = shutil.which('npm') or 'npm'


def opt(name, default=None):
    a = sys.argv
    return a[a.index(name) + 1] if name in a and a.index(name) + 1 < len(a) else default


def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    plan_p, out = sys.argv[1], sys.argv[2]
    base = os.path.dirname(os.path.abspath(plan_p))
    P = json.load(open(plan_p, encoding='utf-8'))
    os.makedirs(out, exist_ok=True)
    W, H = (1080, 1920) if P.get('formato', '9:16') == '9:16' else (1920, 1080)
    esc = list(P['escenas']) + ([P['cierre']] if P.get('cierre') else [])
    t = 0.0; avisos = []
    for i, s in enumerate(esc):
        d = float(s.get('dur', 2.0)); s['t0'] = round(t, 3); s['t1'] = round(t + d, 3); t += d
        for x in s.get('textos', []):
            x['t'] = round(s['t0'] + float(x.get('t', 0.1)), 3)
            if x.get('hasta') is not None: x['hasta'] = round(s['t0'] + float(x['hasta']), 3)
            if x['t'] >= s['t1']: avisos.append(f"escena {i + 1}: el texto {x.get('texto', x.get('tipo'))!r} empieza después de que termina la escena")
    fin = round(t, 3)

    clips = {}
    for cid, src in (P.get('clips') or {}).items():
        d = os.path.join(out, 'clips', cid); sp = os.path.join(base, src)
        if not os.path.exists(sp): avisos.append(f'falta el clip {src}'); continue
        if not os.path.exists(os.path.join(d, '0001.jpg')) or os.path.getmtime(sp) > os.path.getmtime(os.path.join(d, '0001.jpg')):
            shutil.rmtree(d, ignore_errors=True); os.makedirs(d, exist_ok=True)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sp, '-vf', f'fps=30,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}', '-q:v', '3', os.path.join(d, '%04d.jpg')], check=True)
        clips[cid] = {'n': len([f for f in os.listdir(d) if f.endswith('.jpg')])}
    os.makedirs(os.path.join(out, 'img'), exist_ok=True)
    for i, s in enumerate(esc):
        f = s.get('fondo') or {}
        if f.get('clip') and f['clip'] not in clips: avisos.append(f"escena {i + 1}: no existe el clip {f['clip']!r}")
        if f.get('imagen'):
            sp = os.path.join(base, f['imagen']); dst = 'img/' + os.path.basename(f['imagen'])
            if os.path.exists(sp):
                shutil.copy(sp, os.path.join(out, dst)); f['imagen'] = dst
                try:
                    from PIL import Image
                    iw, ih = Image.open(sp).size
                    if (iw > ih) != (W > H) and f.get('ajuste') != 'contener': avisos.append(f"escena {i + 1}: la imagen {os.path.basename(sp)} no está en el formato del video: se va a recortar mucho")
                except Exception: pass
            else: avisos.append(f"escena {i + 1}: falta la imagen {f['imagen']}")

    data = {'W': W, 'H': H, 'tema': P.get('tema', 'collage'), 'clips': clips, 'escenas': esc, 'dur': fin}
    shutil.copytree(os.path.join(AQUI, 'fonts'), os.path.join(out, 'fonts'), dirs_exist_ok=True)
    for f in ('motor.js', 'rend.js'): shutil.copy(os.path.join(AQUI, f), os.path.join(out, f))
    html = open(os.path.join(AQUI, 'base.html'), encoding='utf-8').read().replace('__DATA__', json.dumps(data, ensure_ascii=False))
    open(os.path.join(out, 'reel.html'), 'w', encoding='utf-8').write(html)
    json.dump({'W': W, 'H': H, 'dur': fin}, open(os.path.join(out, 'datos.json'), 'w'))
    json.dump({'dur': fin, 'tema': data['tema'], 'musica': P.get('musica')}, open(os.path.join(out, 'info.json'), 'w'))
    for a in avisos: print('AVISO', a)
    print(f'OK reel.html · {len(esc)} escenas · {fin:.1f} s · {W}x{H}')

    env = dict(os.environ)
    try: env['NODE_PATH'] = subprocess.run([NPM, 'root', '-g'], capture_output=True, text=True).stdout.strip()
    except Exception: pass
    run = lambda *a: subprocess.run([NODE, 'rend.js', *a], cwd=out, env=env, capture_output=True, text=True)
    r = run('eventos'); print((r.stdout + r.stderr).strip()[-400:])
    if opt('--limpio'): r = run('limpio', opt('--limpio')); print((r.stdout + r.stderr).strip()[-400:]); return
    if opt('--cuadros'): r = run('cuadros', opt('--cuadros')); print((r.stdout + r.stderr).strip()[-400:]); return
    if '--solo-html' in sys.argv: return
    nw = int(opt('--workers', '2'))
    if '--seguir' not in sys.argv: shutil.rmtree(os.path.join(out, 'frames'), ignore_errors=True)
    procs = [subprocess.Popen([NODE, 'rend.js', 'render', str(k), str(nw), str(fin)], cwd=out, env=env) for k in range(nw)]
    for p in procs: p.wait()
    n = len(os.listdir(os.path.join(out, 'frames'))); need = int(-(-fin * 30 // 1))
    if n < need: sys.exit(f'Faltan cuadros ({n}/{need}): volvé a correr el mismo comando agregando --seguir.')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', os.path.join(out, 'frames', '%05d.jpg'), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-t', f'{fin:.3f}', os.path.join(out, 'video.mp4')], check=True)
    print('OK', os.path.join(out, 'video.mp4'))


if __name__ == '__main__':
    main()
