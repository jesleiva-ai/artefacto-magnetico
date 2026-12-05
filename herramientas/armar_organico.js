// Publicaciones orgánicas para la página "Claude para +40" (estilo de la marca: violeta, crema y durazno).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const out = path.join(__dirname, '..', 'organico');
fs.mkdirSync(out, { recursive: true });

const css = `*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1080px}
body{background:#2c1830;color:#f8efdf;font-family:'Nunito',sans-serif;padding:70px 72px;display:flex;flex-direction:column;gap:34px;position:relative;overflow:hidden}
.brand{font-family:'DM Serif Display',serif;font-size:40px;color:#f4ad80}
h1{font-family:'DM Serif Display',serif;font-weight:400;font-size:96px;line-height:1.02;letter-spacing:-.01em}
h1 em{font-style:normal;color:#f4ad80}
.box{background:#f8efdf;color:#2c1830;border-radius:34px;padding:40px 44px;font-size:42px;font-weight:800;line-height:1.28}
.row{display:flex;gap:22px;align-items:flex-start;font-size:40px;font-weight:700;line-height:1.25}
.n{flex:0 0 auto;width:66px;height:66px;border-radius:50%;background:#f4ad80;color:#2c1830;display:grid;place-items:center;font-family:'DM Serif Display',serif;font-size:40px}
.row small{display:block;font-size:30px;font-weight:600;color:#e5cfc0;margin-top:4px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.col{border-radius:28px;padding:30px 30px;font-size:34px;font-weight:700;line-height:1.3}
.bad{background:rgba(248,239,223,.08);border:2px solid rgba(248,239,223,.25)}
.good{background:#f8efdf;color:#2c1830}
.col b{display:block;font-size:26px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px;color:#f4ad80}
.good b{color:#b4542a}
.foot{position:absolute;left:72px;right:72px;bottom:56px;font-size:28px;font-weight:700;color:#e5cfc0}
.big{font-family:'DM Serif Display',serif;font-size:140px;line-height:1;color:#f4ad80}`;
const head = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Nunito:wght@600;700;800&display=swap" rel="stylesheet"><style>${css}</style></head><body>`;
const P = [
  ['02-no-es-google', `<div class="brand">Claude para +40</div><h1>Claude <em>no</em> es Google</h1>
   <div class="cols"><div class="col bad"><b>Google</b>Te da una lista de páginas para que leas y decidas vos.</div>
   <div class="col good"><b>Claude</b>Te da el trabajo hecho: el correo escrito, el documento resumido, la idea ordenada.</div></div>
   <div class="foot">Guardá esta publicación para recordarlo 💾</div>`],
  ['03-formula', `<div class="brand">Claude para +40</div><h1>La fórmula para que te <em>entienda</em></h1>
   <div class="row"><span class="n">1</span><div>Rol<small>"Actúa como un contador con experiencia…"</small></div></div>
   <div class="row"><span class="n">2</span><div>Contexto<small>"Tengo un negocio pequeño de ropa…"</small></div></div>
   <div class="row"><span class="n">3</span><div>Tarea<small>"Escribe un mensaje para cobrar una deuda…"</small></div></div>
   <div class="row"><span class="n">4</span><div>Formato<small>"Corto, amable y para WhatsApp."</small></div></div>`],
  ['04-papeles', `<div class="brand">Claude para +40</div><h1>¿Un papel que <em>no entendés</em>?</h1>
   <div class="box">Te mando la foto de una carta. Explicámela en palabras simples y decime si tengo que hacer algo y antes de qué fecha.</div>
   <div class="foot">Sacale una foto con el celular y pegale este pedido 📷</div>`],
  ['05-tarde', `<div class="brand">Claude para +40</div><div class="big">"¿Es tarde para mí?"</div>
   <h1 style="font-size:72px">No. La inteligencia artificial premia al que <em>sabe qué pedir</em>.</h1>
   <div class="foot">Y eso es justamente lo que te dan tus años de experiencia 💛</div>`],
  ['06-gratis', `<div class="brand">Claude para +40</div><h1>¿Hay que pagar para usar <em>Claude</em>?</h1>
   <div class="box">Para empezar, no. Entrás a claude.ai o bajás la app, creás tu cuenta con tu correo y ya podés hablarle. Algunas funciones avanzadas son pagas, pero no las necesitás para arrancar.</div>`],
];
(async () => {
  const b = await chromium.launch();
  for (const [name, inner] of P) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
    await p.setContent(head + inner + '</body></html>', { waitUntil: 'networkidle' });
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name + '.png') });
    await p.close();
  }
  await b.close();
  console.log('Listo');
})();
