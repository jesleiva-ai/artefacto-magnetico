// node rend.js cuadros 1.5,4,9     -> cuadros.jpg (hoja para revisar)
// node rend.js render k n dur       -> frames/NNNNN.jpg (proceso k de n)
// node rend.js limpio t             -> portada_base.jpg (sin subtítulos)
// node rend.js eventos              -> eventos.json (efectos de sonido, golpes y escenas para la música)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
const [mode, a1, a2, a3] = process.argv.slice(2);
(async () => {
  const d = JSON.parse(fs.readFileSync('datos.json', 'utf8'));
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: d.W, height: d.H } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.text().startsWith('ERR')) console.log(m.text()) });
  await p.goto(require('url').pathToFileURL(path.resolve('reel.html')).href); await p.waitForFunction(() => window.__listo === true, null, { timeout: 60000 });
  const st = await p.$('#stage');
  const R = async t => { await p.evaluate(async t => { PENDING.length = 0; await render(t); await Promise.all(PENDING) }, t) };
  if (mode === 'cuadros') {
    const ts = a1.split(',').map(Number); fs.mkdirSync('cuadros', { recursive: true });
    for (const t of ts) { await R(t); await st.screenshot({ path: `cuadros/c_${t}.jpg`, type: 'jpeg', quality: 80 }) }
    const sw = d.H > d.W ? 270 : 480, sh = d.H > d.W ? 480 : 270, cols = Math.min(ts.length, d.H > d.W ? 6 : 4);
    const list = ts.map(t => `cuadros/c_${t}.jpg`), lay = list.map((_, i) => `${(i % cols) * sw}_${Math.floor(i / cols) * sh}`).join('|');
    execFileSync('ffmpeg', ['-y', '-v', 'error', ...list.flatMap(f => ['-i', f]), '-filter_complex', list.map((_, i) => `[${i}]scale=${sw}:${sh}[s${i}]`).join(';') + ';' + list.map((_, i) => `[s${i}]`).join('') + (list.length > 1 ? `xstack=inputs=${list.length}:layout=${lay}:fill=black` : 'null'), 'cuadros.jpg']);
    console.log('OK cuadros.jpg');
  } else if (mode === 'limpio') {
    await p.evaluate(async t => { PENDING.length = 0; await render(t); await Promise.all(PENDING); document.querySelectorAll('#caps,#scenes,#tx').forEach(e => e.style.visibility = 'hidden') }, +a1);
    await st.screenshot({ path: 'portada_base.jpg', type: 'jpeg', quality: 95 }); console.log('OK portada_base.jpg');
  } else if (mode === 'eventos') {
    const ev = await p.evaluate(() => ({ sfx: window.SFX, golpes: window.GOLPES, escenas: window.ESCENAS_T }));
    fs.writeFileSync('eventos.json', JSON.stringify(ev)); console.log('OK eventos.json', ev.sfx.length, 'sonidos');
  } else {
    const k = +a1, n = +a2, F = Math.ceil(+a3 * 30), F0 = Math.floor((+process.argv[6] || 0) * 30); fs.mkdirSync('frames', { recursive: true });
    for (let f = F0 + k; f < F; f += n) { const out = `frames/${String(f).padStart(5, '0')}.jpg`; if (fs.existsSync(out)) continue; await R(f / 30); await st.screenshot({ path: out, type: 'jpeg', quality: 90 }) }
  }
  await b.close();
})();
