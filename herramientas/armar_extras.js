// PDF de acceso + imagen 600x600 para cada producto adicional (bumps y upsell).
// Uso: node herramientas/armar_extras.js https://claude-trabaja-por-ti.netlify.app/portal/
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const base = (process.argv[2] || 'https://claude-trabaja-por-ti.netlify.app/portal/').replace(/\/?$/, '/');
const out = path.join(__dirname, '..', 'entregables', 'extras');
fs.mkdirSync(out, { recursive: true });

const P = [
  { slug: 'tutor-ia-8k3p', file: 'tutor-personal-ia', icon: '🎓', tag: 'ACOMPAÑAMIENTO 1 A 1', t1: 'Tutor', t2: 'Personal IA', sub: 'Asistente 24/7 + tu tutor en Claude + plan de 30 días', chips: ['Responde al instante', 'Plan de 30 días', 'Siempre disponible'] },
  { slug: 'plantillas-5q7w', file: '50-plantillas-listas', icon: '🗂️', tag: 'HECHO POR TI', t1: '50 Plantillas', t2: 'Listas', sub: 'Completas 3 datos y Claude arma el documento', chips: ['Cartas y reclamos', 'Presupuestos', 'Trámites'] },
  { slug: 'celular-2m9x', file: 'claude-en-tu-celular', icon: '📱', tag: 'GUÍA PRÁCTICA', t1: 'Claude en', t2: 'tu Celular', sub: 'Háblale con la voz, sácale fotos a los papeles y úsalo en tu día', chips: ['Voz', 'Fotos', 'Contra estafas'] },
  { slug: 'servicio-ia-6t4r', file: 'tu-primer-servicio-con-ia', icon: '🚀', tag: 'SISTEMA DE 30 DÍAS', t1: 'Tu Primer', t2: 'Servicio con IA', sub: 'Elige, ponle precio, consigue clientes y entrega con Claude', chips: ['Test de servicio', 'Calculadora de precios', '10 mensajes'] },
];

const css = `*{margin:0;padding:0;box-sizing:border-box}html,body{width:100%;height:100%}
body{font-family:'Inter',sans-serif;color:#f2f2ff;background:#070716}
.g{background:linear-gradient(90deg,#00ffc2,#ff2d9b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
h1,h2{font-family:'Space Grotesk',sans-serif;line-height:1.05}`;
const fonts = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Space+Grotesk:wght@700;800&display=swap" rel="stylesheet">';

const img = (p) => `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>${css}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;background:radial-gradient(70% 60% at 20% 15%,rgba(0,229,160,.3),transparent 60%),radial-gradient(70% 60% at 85% 90%,rgba(232,0,122,.5),transparent 60%),#080820}
.card{width:440px;border-radius:26px;background:linear-gradient(160deg,#17173e,#0a0a1e);border:1px solid rgba(255,255,255,.15);box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 80px rgba(232,0,122,.35);padding:34px 32px}
.ic{font-size:64px}.tag{font-size:15px;font-weight:800;letter-spacing:.16em;color:#00ffc2;margin:14px 0 10px}
h1{font-size:54px}.sub{font-size:17px;color:#c4c4e4;margin-top:14px;line-height:1.4}
.chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:520px}
.chips span{background:rgba(17,17,41,.9);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:8px 14px;font-size:15px;font-weight:700}
.brand{position:absolute;bottom:22px;font-size:13px;font-weight:800;letter-spacing:.14em;color:rgba(255,255,255,.55)}
</style></head><body><div class="card"><div class="ic">${p.icon}</div><div class="tag">${p.tag}</div><h1>${p.t1}<br><span class="g">${p.t2}</span></h1><p class="sub">${p.sub}</p></div>
<div class="chips">${p.chips.map((c) => `<span>${c}</span>`).join('')}</div><div class="brand">CLAUDE TRABAJA POR TI</div></body></html>`;

const pdf = (p, url) => `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>${css}
@page{size:A4;margin:0}
.pg{width:210mm;height:297mm;padding:24mm 20mm;position:relative;background:radial-gradient(70% 50% at 20% 10%,rgba(0,229,160,.18),transparent 60%),radial-gradient(70% 50% at 90% 95%,rgba(232,0,122,.3),transparent 60%),#070716}
.ic{font-size:60pt}.tag{font-size:11pt;font-weight:800;letter-spacing:.14em;color:#00ffc2;margin:6mm 0 4mm}
h1{font-size:40pt}.sub{font-size:15pt;color:#c9c9e6;margin:6mm 0 10mm}
p,li{font-size:13.5pt;line-height:1.6;color:#dcdcf5}ol{margin:4mm 0 0 8mm}li{margin-bottom:3mm}
.btn{display:block;text-align:center;margin:10mm 0 4mm;background:linear-gradient(135deg,#e8007a,#ff2d9b);color:#fff;text-decoration:none;font-weight:800;font-size:18pt;padding:7mm;border-radius:5mm}
.url{word-break:break-all;font-size:11pt;color:#00ffc2;text-align:center}
.foot{position:absolute;bottom:20mm;left:20mm;right:20mm;font-size:10.5pt;color:#8a8ab0}
</style></head><body><section class="pg"><div class="ic">${p.icon}</div><div class="tag">${p.tag}</div><h1>${p.t1} <span class="g">${p.t2}</span></h1><p class="sub">${p.sub}</p>
<p>¡Gracias por sumar este producto! Ya puedes usarlo desde el celular o la computadora.</p>
<a class="btn" href="${url}">ABRIR ${p.t1.toUpperCase()} ${p.t2.toUpperCase()} →</a><p class="url">${url}</p>
<ol><li>Toca el botón (o copia el enlace en tu navegador).</li><li>Guárdalo en tus favoritos o en la pantalla de inicio de tu celular.</li><li>Este enlace es personal: no lo compartas.</li></ol>
<p style="margin-top:8mm">¿Necesitas ayuda? Escríbenos a <b>jesicanoelialeiva@gmail.com</b>. Tienes 7 días de garantía: el reembolso se pide desde tu cuenta de Hotmart.</p>
<div class="foot">Claude Trabaja por Ti · Claude es una marca de Anthropic. Este producto no está afiliado ni respaldado por Anthropic.</div></section></body></html>`;

(async () => {
  const b = await chromium.launch();
  for (const p of P) {
    const url = base + p.slug + '/';
    const a = await b.newPage();
    await a.setContent(pdf(p, url), { waitUntil: 'networkidle' });
    await a.pdf({ path: path.join(out, `acceso-${p.file}.pdf`), format: 'A4', printBackground: true });
    const c = await b.newPage({ viewport: { width: 600, height: 600 } });
    await c.setContent(img(p), { waitUntil: 'networkidle' });
    await c.screenshot({ path: path.join(out, `hotmart-${p.file}-600.png`) });
    await a.close(); await c.close();
  }
  await b.close();
  console.log('Extras listos en', out);
})();
