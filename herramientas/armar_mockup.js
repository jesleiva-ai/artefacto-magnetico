// Mockup "pack" del producto con pantallas reales del portal.
// Genera: entregables/hotmart-producto-600.png y entregables/mockup-1080.png
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');
const portal = 'file://' + path.join(root, 'sitio', 'portal', 'index.html');
const out = path.join(root, 'entregables');
fs.mkdirSync(out, { recursive: true });

(async () => {
  const b = await chromium.launch();
  // 1) capturas reales del portal
  const d = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  await d.goto(portal + '#dia-1'); await d.waitForTimeout(700);
  const desk = (await d.screenshot()).toString('base64');
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await m.goto(portal + '#constructor'); await m.waitForTimeout(700);
  await m.fill('#c-rol', 'contadora independiente');
  await m.fill('#c-tareas', 'responder correos de clientes y armar presupuestos');
  await m.evaluate(() => window.scrollTo(0, 0));
  const mob = (await m.screenshot()).toString('base64');

  // 2) composición
  const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800&family=Space+Grotesk:wght@700;800&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:1200px;overflow:hidden;font-family:'Inter',sans-serif;color:#fff;position:relative;
 background:radial-gradient(55% 45% at 22% 18%,rgba(0,229,160,.30),transparent 62%),radial-gradient(60% 50% at 82% 88%,rgba(232,0,122,.50),transparent 62%),radial-gradient(40% 30% at 85% 15%,rgba(91,28,255,.35),transparent 60%),#06061a}
.grid{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 1.2px,transparent 1.6px);background-size:34px 34px;-webkit-mask-image:radial-gradient(70% 60% at 50% 45%,#000,transparent 80%);mask-image:radial-gradient(70% 60% at 50% 45%,#000,transparent 80%)}
.head{position:absolute;top:70px;left:0;right:0;text-align:center}
.pill{display:inline-block;font-size:22px;font-weight:800;letter-spacing:.14em;color:#03140d;background:linear-gradient(135deg,#00b87a,#00ffc2);border-radius:999px;padding:10px 26px;box-shadow:0 0 40px rgba(0,229,160,.5)}
h1{font-family:'Space Grotesk';font-weight:800;font-size:92px;line-height:1;margin-top:26px;letter-spacing:-.02em}
h1 span{background:linear-gradient(90deg,#00ffc2,#ff2d9b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.sub{font-size:30px;color:#cfcfee;margin-top:16px}
/* laptop */
.lap{position:absolute;left:250px;top:420px;width:820px}
.scr{background:#0b0b1c;border:14px solid #1a1a2e;border-bottom-width:18px;border-radius:22px 22px 0 0;overflow:hidden;aspect-ratio:16/10;box-shadow:0 40px 90px rgba(0,0,0,.65),0 0 0 2px rgba(255,255,255,.08)}
.scr img{width:100%;height:100%;object-fit:cover;object-position:top}
.base{height:26px;margin:0 -60px;background:linear-gradient(180deg,#2a2a44,#121224);border-radius:0 0 30px 30px;box-shadow:0 30px 50px rgba(0,0,0,.6)}
/* phone */
.ph{position:absolute;right:70px;top:560px;width:250px;height:520px;border-radius:42px;background:#0b0b1c;border:10px solid #1d1d33;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,.7),0 0 60px rgba(232,0,122,.35),0 0 0 2px rgba(255,255,255,.1)}
.ph img{width:100%;height:100%;object-fit:cover;object-position:top}
/* libro */
.book{position:absolute;left:60px;top:600px;width:290px;height:400px;border-radius:8px 18px 18px 8px;background:linear-gradient(160deg,#1a1a42,#0a0a1e);border:1px solid rgba(255,255,255,.16);
 box-shadow:-14px 0 0 -5px #9b0052,0 40px 80px rgba(0,0,0,.7),0 0 70px rgba(232,0,122,.4);padding:28px 24px;display:flex;flex-direction:column;justify-content:space-between;transform:perspective(1100px) rotateY(16deg)}
.book .t{font-size:14px;font-weight:800;letter-spacing:.16em;color:#00ffc2}
.book .n{font-family:'Space Grotesk';font-weight:800;font-size:96px;line-height:1;color:#ff2d9b;text-shadow:0 0 30px rgba(255,45,155,.6)}
.book h2{font-family:'Space Grotesk';font-size:33px;line-height:1.05}
.book h2 span{white-space:nowrap}
.book h2 span{display:block;background:linear-gradient(90deg,#00ffc2,#ff2d9b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.book .s{font-size:14px;color:#b4b4d6}
/* chips */
.chip{position:absolute;display:flex;align-items:center;gap:12px;background:rgba(17,17,41,.92);border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:14px 20px;font-size:24px;font-weight:800;box-shadow:0 18px 40px rgba(0,0,0,.5);backdrop-filter:blur(8px)}
.chip i{font-style:normal;width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:24px}
.c1{left:70px;top:1040px}.c1 i{background:rgba(0,229,160,.18)}
.c2{left:430px;top:1070px}.c2 i{background:rgba(232,0,122,.2)}
.c3{right:60px;top:450px}.c3 i{background:rgba(91,28,255,.3)}
</style></head><body><div class="grid"></div>
<div class="head"><span class="pill">GUÍA + KIT INTERACTIVO</span><h1>Claude <span>trabaja por ti</span></h1><p class="sub">Método de 7 días · 15 minutos al día · Para mayores de 40</p></div>
<div class="lap"><div class="scr"><img src="data:image/png;base64,${desk}"></div><div class="base"></div></div>
<div class="book"><span class="t">GUÍA + KIT · 7 DÍAS</span><div><div class="n">7</div><h2>Claude<span>trabaja por ti</span></h2></div><span class="s">Actualízate, delega y genera ingresos</span></div>
<div class="ph"><img src="data:image/png;base64,${mob}"></div>
<div class="chip c1"><i>✅</i>7 lecciones prácticas</div>
<div class="chip c2"><i>🎁</i>4 bonos + 12 profesiones</div>
<div class="chip c3"><i>🧱</i>Herramientas interactivas</div>
</body></html>`;
  const p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(out, 'mockup-1200.png') });
  // versiones de salida
  const big = (await p.screenshot()).toString('base64');
  for (const [size, name] of [[600, 'hotmart-producto-600.png'], [1080, 'mockup-1080.png']]) {
    const q = await b.newPage({ viewport: { width: size, height: size } });
    await q.setContent(`<body style="margin:0"><img src="data:image/png;base64,${big}" style="width:${size}px;height:${size}px;display:block"></body>`);
    await q.screenshot({ path: path.join(out, name) });
  }
  fs.unlinkSync(path.join(out, 'mockup-1200.png'));
  await b.close();
  console.log('Mockups listos');
})();
