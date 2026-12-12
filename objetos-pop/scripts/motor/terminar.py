#!/usr/bin/env python3
"""Viral Lab · termina el video sin voz: música propia del estilo + efectos sincronizados + control de volumen.

Uso:  python3 scripts/motor/terminar.py trabajo final.mp4 [--musica tema.mp3] [--vol-musica -3]
Usa trabajo/video.mp4, trabajo/eventos.json y trabajo/info.json (los deja armar.py).
Sin --musica genera una música propia según el estilo (collage: oscura y con pulso · epoca: barroca-pop juguetona · pop: electrónica suave y brillante).
"""
import json, os, subprocess, sys, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
SR = 44100
LIB = os.path.expanduser('~/.cache/viral-lab/sfx/earshot')


def opt(n, d=None):
    a = sys.argv
    return a[a.index(n) + 1] if n in a and a.index(n) + 1 < len(a) else d


def lp(x, a):
    y = np.empty_like(x); acc = 0.0
    try:
        from scipy.signal import lfilter
        return lfilter([a], [1, a - 1], x)
    except Exception:
        for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
        return y


PRE = {
    'collage': dict(bpm=84, ch=[[50, 53, 57], [46, 50, 53], [41, 45, 48], [48, 52, 55]], root=[38, 34, 41, 36], pad=.22, bright=.03, pluck=0, kick=.8, snare=.25, hat=.0, crackle=.05),
    'epoca': dict(bpm=112, ch=[[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], root=[48, 43, 45, 41], pad=.08, bright=.2, pluck=.22, kick=.55, snare=.35, hat=.18, crackle=0),
    'pop': dict(bpm=100, ch=[[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], root=[41, 40, 38, 36], pad=.16, bright=.08, pluck=.12, kick=.6, snare=.2, hat=.14, crackle=0),
}


def musica(path, dur, escenas, golpes, tema):
    c = PRE.get(tema, PRE['collage']); rng = np.random.default_rng(11)
    N = int((dur + .5) * SR); out = np.zeros((N, 2)); BEAT = 60 / c['bpm']; BAR = 4 * BEAT
    midi = lambda m: 440 * 2 ** ((m - 69) / 12)
    def en(t):
        for a, b, e in escenas:
            if a <= t < b: return e
        return 1
    def add(sig, t0, g=1.0, pan=0.0):
        i = int(t0 * SR)
        if i >= N or i < 0: return
        s = sig[:N - i]; out[i:i + len(s), 0] += s * g * np.sqrt(.5 * (1 - pan)); out[i:i + len(s), 1] += s * g * np.sqrt(.5 * (1 + pan))
    def saw(f, n): t = np.arange(n) / SR; return sum(2 * ((f * (1 + d / 100) * t) % 1) - 1 for d in (0, .15, -.15)) / 3
    def tri(f, n): t = np.arange(n) / SR; return 2 * np.abs(2 * ((f * t) % 1) - 1) - 1
    for b in range(int(dur / BAR) + 1):
        t0 = b * BAR; n = int(BAR * SR) + int(.3 * SR); ch = c['ch'][b % 4]
        env = np.minimum(1, np.arange(n) / (.3 * SR)) * np.minimum(1, (n - np.arange(n)) / (.3 * SR))
        if c['pad']:
            sig = lp(sum((saw if tema == 'collage' else tri)(midi(m), n) for m in ch) / len(ch), .03 if tema == 'collage' else .08)
            add(sig * env, t0, c['pad'], -.15); add(sig * env, t0 + .009, c['pad'], .15)
        n2 = int(BAR * SR); t = np.arange(n2) / SR
        add(lp(saw(midi(c['root'][b % 4] - 12), n2), .05) * np.minimum(1, t / .02) * np.exp(-t * .8), t0, .35 if tema == 'collage' else .25)
    st = BEAT / 2
    for k in range(int(dur / st)):
        t0 = k * st; e = en(t0); ch = c['ch'][int(t0 / BAR) % 4]
        if c['pluck'] and e >= 1:
            m = ch[k % len(ch)] + 12; n = int(.35 * SR); t = np.arange(n) / SR
            x = (2 * ((midi(m) * t) % 1) - 1) * np.exp(-t * (16 if tema == 'epoca' else 9))
            add(x - lp(x, .2) if tema == 'epoca' else lp(x, .3), t0, c['pluck'] * (.7 + .15 * e), .3 if k % 2 else -.3)
    def kick():
        n = int(.4 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(48 + 110 * np.exp(-t * 32)) / SR) * np.exp(-t * 7)
    def snare():
        n = int(.22 * SR); t = np.arange(n) / SR; return np.convolve(rng.standard_normal(n), [1, -.9], 'same') * np.exp(-t * 22) * .4
    def hat():
        n = int(.05 * SR); t = np.arange(n) / SR; return np.diff(np.concatenate([[0], rng.standard_normal(n)])) * np.exp(-t * 90) * .3
    for k in range(int(dur / BEAT)):
        t0 = k * BEAT; e = en(t0)
        if e < 1 and k % 2: continue
        if k % 2 == 0 or (e >= 3 and tema != 'collage'): add(kick(), t0, c['kick'] * (.6 + .15 * e))
        if k % 2 == 1 and e >= 1: add(snare(), t0, c['snare'])
        if c['hat'] and e >= 1: add(hat(), t0 + BEAT / 2, c['hat'] * 2, .3); add(hat(), t0, c['hat'], -.3)
    if c['crackle']:
        x = rng.standard_normal(N) * (rng.random(N) > .9985) * 2; out[:, 0] += lp(x, .5) * c['crackle']; out[:, 1] += lp(x, .5) * c['crackle']
    for g in sorted(set(round(x, 2) for x in golpes))[:14]:
        n = int(1.8 * SR); t = np.arange(n) / SR
        add(np.sin(2 * np.pi * np.cumsum(38 + 70 * np.exp(-t * 6)) / SR) * np.exp(-t * 2.2), g, .7)
    out = np.tanh(out * 1.2) / np.tanh(1.2); out /= np.max(np.abs(out)) + 1e-9
    fl = int(1.2 * SR); out[-fl:] *= np.linspace(1, 0, fl)[:, None]; out *= .9
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())


TIPOS = {'whoosh': ['whoosh'], 'hit': ['impact_deep', 'hit_punch', 'impact_short'], 'pop': ['pop_in_round', 'pop_in_airy', 'pop_thup', 'pop_bloop'],
         'ding': ['notify_ding_2045', 'notify_ding_1930'], 'sting': ['logo_sting_sweep_hit', 'logo_sting_zap'], 'key': ['typing_key', 'key'], 'shimmer': ['shimmer'], 'cut': ['tap_soft', 'click_soft']}


def efectos(path, dur, ev):
    N = int((dur + .5) * SR); out = np.zeros((N, 2))
    files = sorted(f for f in os.listdir(LIB) if f.endswith('.wav')) if os.path.isdir(LIB) else []
    if not files: print('AVISO sin librería de efectos: corré  python3 scripts/sfx.py setup  y  python3 scripts/sfx.py bank')
    cache, cnt = {}, {}
    for t, k, g in ev:
        lst = [f for pat in TIPOS.get(k, [k]) for f in files if pat in f]
        if not lst: continue
        i = cnt.get(k, 0); cnt[k] = i + 1; f = lst[i % len(lst)]
        if f not in cache:
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(LIB, f), '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
            s = np.frombuffer(raw, np.int16).reshape(-1, 2).astype(float) / 32768; cache[f] = s / (np.max(np.abs(s)) + 1e-9)
        a = int(max(0, t) * SR)
        if a >= N: continue
        s = cache[f][:N - a] * 10 ** (g / 20); out[a:a + len(s)] += s
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
    return cnt


def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    tr, final = sys.argv[1], sys.argv[2]
    ev = json.load(open(os.path.join(tr, 'eventos.json'))); info = json.load(open(os.path.join(tr, 'info.json'))); dur = info['dur']
    mus = opt('--musica') or info.get('musica')
    if not mus:
        mus = os.path.join(tr, 'musica.wav'); musica(mus, dur, ev['escenas'], ev['golpes'], info.get('tema', 'collage')); print('OK música propia (' + info.get('tema', 'collage') + ')')
    sfxp = os.path.join(tr, 'efectos.wav'); cnt = efectos(sfxp, dur, ev['sfx']); print('OK efectos', cnt)
    vm = opt('--vol-musica', '-3')
    fc = (f'[1:a]aresample=44100,volume={vm}dB,afade=t=out:st={max(0, dur - 1.0):.2f}:d=1.0[m];[2:a]volume=-1dB[s];'
          '[m][s]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.2:LRA=9,alimiter=limit=0.9[a]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(tr, 'video.mp4'), '-stream_loop', '-1', '-i', mus, '-i', sfxp, '-filter_complex', fc,
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', f'{dur:.3f}', '-movflags', '+faststart', final], check=True)
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', final, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    li = [l.strip() for l in o.splitlines() if l.strip().startswith('I:')]
    print('OK', final, '·', li[-1] if li else '')


if __name__ == '__main__':
    main()
