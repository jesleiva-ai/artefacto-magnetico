// Arma los creativos estáticos de la campaña Cash Trap.
// Fuentes en anuncios/fuentes/ ; salida en anuncios/
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');
const src = (f) => 'data:image/' + (f.endsWith('.png') ? 'png' : 'webp') + ';base64,' + fs.readFileSync(path.join(root, 'anuncios', 'fuentes', f)).toString('base64');
const out = path.join(root, 'anuncios');

const base = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:100%;height:100%}
body{font-family:'Inter',sans-serif;color:#fff;background:#06061a;overflow:hidden;position:relative}
h1,h2,.d{font-family:'Space Grotesk',sans-serif;letter-spacing:-.02em;line-height:1.02}
.g{background:linear-gradient(90deg,#00ffc2,#ff2d9b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,6,26,.92) 0%,rgba(6,6,26,.55) 34%,rgba(6,6,26,0) 55%,rgba(6,6,26,.2) 70%,rgba(6,6,26,.95) 100%)}
.top{position:absolute;left:64px;right:64px;top:64px}
.cap{display:inline-block;background:#ff2d9b;color:#fff;font-weight:800;font-size:28px;letter-spacing:.06em;padding:10px 22px;border-radius:999px;margin-bottom:22px}
.cap.g2{background:#00ffc2;color:#03140d}
h1{font-size:84px}
.sub{font-size:36px;color:#e6e6ff;margin-top:20px;line-height:1.3;font-weight:600}
.bar{position:absolute;left:40px;right:40px;bottom:40px;display:flex;align-items:center;justify-content:space-between;gap:20px;background:rgba(13,13,34,.92);border:2px solid rgba(255,45,155,.5);border-radius:28px;padding:24px 30px}
.pr s{color:#9a9ac4;font-size:30px}
.pr b{display:block;font-family:'Space Grotesk';font-size:64px;line-height:1}
.pr small{display:block;color:#00ffc2;font-size:24px;font-weight:700;margin-top:4px}
.cta{background:linear-gradient(135deg,#e8007a,#ff2d9b);font-weight:800;font-size:34px;padding:24px 30px;border-radius:20px;white-space:nowrap;box-shadow:0 10px 30px rgba(232,0,122,.5)}
.wm{position:absolute;right:28px;top:22px;font-size:20px;color:rgba(255,255,255,.55);font-weight:700}
`;
const head = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Space+Grotesk:wght@700;800&display=swap" rel="stylesheet"><style>${base}`;
const bar = (cta = 'EMPIEZA HOY →') => `<div class="bar"><div class="pr"><s>US$ 47</s><b>US$ 19,99</b><small>Garantía de 7 días</small></div><div class="cta">${cta}</div></div>`;

function photoAd({ img, cap, capCls = '', title, sub, cta }) {
  return `${head}</style></head><body><div class="bg" style="background-image:url(${src(img)})"></div><div class="shade"></div>
<div class="top"><span class="cap ${capCls}">${cap}</span><h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${bar(cta)}</body></html>`;
}

const ads = [
  // A1 · Póster de inventario
  { name: 'A1-inventario', w: 1080, h: 1350, html: `${head}
.mk{position:absolute;left:0;top:0;width:1080px;height:1080px}
.badges{position:absolute;left:40px;right:40px;top:1088px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.badges span{background:rgba(0,255,194,.12);border:2px solid rgba(0,255,194,.5);color:#00ffc2;font-weight:800;font-size:24px;padding:10px 18px;border-radius:999px}
</style></head><body><img class="mk" src="${src('mockup-1080.png')}">
<div class="badges"><span>7 lecciones</span><span>4 bonos</span><span>Herramientas interactivas</span><span>Acceso inmediato</span></div>
${bar('QUIERO EL MÍO →')}</body></html>` },
  // A2 · Edad en entrevistas
  { name: 'A2-edad', w: 1080, h: 1350, html: photoAd({ img: 'esc-edad.png', cap: 'SI TIENES MÁS DE 45', title: '¿Te dicen que eres <span class="g">"demasiado grande"</span> para el puesto?', sub: 'Que la tecnología no sea la excusa. Aprende a usar la IA en 7 días.' }) },
  // A3 · Jóvenes más rápidos
  { name: 'A3-ritmo', w: 1080, h: 1350, html: photoAd({ img: 'esc-ritmo.png', cap: 'LA BRECHA SE AGRANDA', title: 'Ellos lo hacen en 10 minutos. <span class="g">Tú también puedes.</span>', sub: 'Aprende a usar la inteligencia artificial desde cero, aunque no sepas de tecnología.' }) },
  // A4 · Llamado al rol (texto gigante)
  { name: 'A4-rol', w: 1080, h: 1350, html: `${head}
.img{position:absolute;left:0;right:0;bottom:0;height:720px;background-size:cover;background-position:center 30%}
.img:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#06061a 0%,rgba(6,6,26,0) 35%,rgba(6,6,26,.2) 70%,#06061a 100%)}
.big{position:absolute;left:60px;right:60px;top:70px}
.big h1{font-size:96px;text-transform:uppercase}
.big p{font-size:40px;font-weight:700;margin-top:24px;color:#00ffc2}
</style></head><body><div class="img" style="background-image:url(${src('hero.webp')})"></div>
<div class="big"><h1>Tienes más de 40 y sientes que <span class="g">la tecnología te dejó atrás</span></h1><p>Esto es para ti 👇</p></div>${bar()}</body></html>` },
  // A5 · Ingresos
  { name: 'A5-ingresos', w: 1080, h: 1350, html: photoAd({ img: 'esc-ingresos.png', cap: 'TU EXPERIENCIA VALE ORO', capCls: 'g2', title: 'Tu experiencia + IA = <span class="g">ingresos extra desde casa</span>', sub: 'Servicios que puedes ofrecer, cómo cobrarlos y cómo conseguir tus primeros clientes.' }) },
  // versiones 9:16 para historias y reels
  { name: 'A2-edad-9x16', w: 1080, h: 1920, html: photoAd({ img: 'esc-edad.png', cap: 'SI TIENES MÁS DE 45', title: '¿Te dicen que eres <span class="g">"demasiado grande"</span> para el puesto?', sub: 'Que la tecnología no sea la excusa. Aprende a usar la IA en 7 días.' }) },
  { name: 'A5-ingresos-9x16', w: 1080, h: 1920, html: photoAd({ img: 'esc-ingresos.png', cap: 'TU EXPERIENCIA VALE ORO', capCls: 'g2', title: 'Tu experiencia + IA = <span class="g">ingresos extra desde casa</span>', sub: 'Servicios que puedes ofrecer, cómo cobrarlos y cómo conseguir tus primeros clientes.' }) },
];

// A6 · Carrusel 1:1
const card = (inner, extra = '') => `${head}
body{background:radial-gradient(60% 50% at 20% 15%,rgba(0,229,160,.25),transparent 60%),radial-gradient(60% 50% at 85% 90%,rgba(232,0,122,.4),transparent 60%),#06061a}
.c{position:absolute;inset:70px;display:flex;flex-direction:column;justify-content:center}
.c h2{font-size:76px}.c p{font-size:36px;color:#dcdcf5;margin-top:22px;line-height:1.35;font-weight:600}
.n{font-family:'Space Grotesk';font-weight:800;font-size:150px;line-height:1;color:#ff2d9b}
.row{display:flex;gap:22px;align-items:flex-start;margin:16px 0}.row b{flex:0 0 auto;width:70px;height:70px;border-radius:18px;background:linear-gradient(135deg,#e8007a,#ff2d9b);display:grid;place-items:center;font-family:'Space Grotesk';font-size:38px}
.row div{font-size:34px;line-height:1.3;color:#dcdcf5}.row strong{color:#fff}
.sw{position:absolute;right:60px;bottom:50px;font-size:28px;font-weight:800;color:#00ffc2}
${extra}</style></head><body><div class="c">${inner}</div></body></html>`;
const day = (n, t, d) => `<div class="row"><b>${n}</b><div><strong>${t}</strong> — ${d}</div></div>`;
ads.push(
  { name: 'A6-carrusel-1', w: 1080, h: 1080, html: card(`<div class="n">7</div><h2>días para dejar de sentir que <span class="g">la tecnología te dejó atrás</span></h2><p>15 minutos al día. Desde cero.</p><span class="sw">Desliza →</span>`) },
  { name: 'A6-carrusel-2', w: 1080, h: 1080, html: card(`<h2 style="font-size:60px;margin-bottom:20px">Así es tu semana</h2>${day(1, 'Pierde el miedo', 'tu primera conversación con la IA')}${day(2, 'Que te conozca', 'deja de recibir respuestas genéricas')}${day(3, 'Adiós al papeleo', 'contratos y facturas explicados')}<span class="sw">Desliza →</span>`) },
  { name: 'A6-carrusel-3', w: 1080, h: 1080, html: card(`${day(4, 'Escribe como profesional', 'correos, currículum y propuestas')}${day(5, 'Conecta tu día a día', 'correo, calendario y archivos')}${day(6, 'Que trabaje solo', 'tareas repetidas, resueltas')}${day(7, 'Ingresos', 'conservar tu trabajo, conseguir uno mejor o ganar extra')}<span class="sw">Desliza →</span>`) },
  { name: 'A6-carrusel-4', w: 1080, h: 1080, html: card(`<h2>Y además <span class="g">4 bonos</span></h2><p>💰 Gana con IA<br>📄 Currículum y entrevistas<br>⇄ Ejemplos Antes/Después<br>💼 Pedidos para 12 profesiones</p><span class="sw">Desliza →</span>`) },
  { name: 'A6-carrusel-5', w: 1080, h: 1080, html: card(`<h2>Hoy por <span class="g">US$ 19,99</span></h2><p><s style="color:#9a9ac4">US$ 47</s> · Acceso inmediato · Garantía de 7 días</p><div style="margin-top:40px;align-self:flex-start;background:linear-gradient(135deg,#e8007a,#ff2d9b);font-weight:800;font-size:40px;padding:26px 36px;border-radius:22px">EMPIEZA TU DÍA 1 →</div>`) },
);

(async () => {
  const b = await chromium.launch();
  for (const a of ads) {
    const p = await b.newPage({ viewport: { width: a.w, height: a.h } });
    await p.setContent(a.html, { waitUntil: 'networkidle' });
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, a.name + '.png') });
    await p.close();
  }
  await b.close();
  console.log('Anuncios:', ads.length);
})();
