// Genera el PDF de acceso para Hotmart y la imagen 600x600 del producto.
// Uso: node herramientas/armar_entregables.js https://TU-SITIO.netlify.app/portal/
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const url = process.argv[2] || 'PEGA-AQUI-URL-DEL-PORTAL';
const out = path.join(__dirname, '..', 'entregables');
fs.mkdirSync(out, { recursive: true });

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Space+Grotesk:wght@700;800&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',sans-serif;color:#f2f2ff;background:#070716}
.grad{background:linear-gradient(90deg,#00ffc2,#ff2d9b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
h1,h2{font-family:'Space Grotesk',sans-serif;line-height:1.1}`;

const pdfHtml = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css}
@page{size:A4;margin:0}
.pg{width:210mm;height:297mm;padding:22mm 20mm;position:relative;overflow:hidden;page-break-after:always;
 background:radial-gradient(70% 50% at 20% 10%,rgba(0,229,160,.18),transparent 60%),radial-gradient(70% 50% at 90% 95%,rgba(232,0,122,.3),transparent 60%),#070716}
.tag{font-size:11pt;font-weight:800;letter-spacing:.14em;color:#00ffc2;text-transform:uppercase}
.n{font-family:'Space Grotesk';font-weight:800;font-size:110pt;line-height:1;color:#ff2d9b;margin-top:30mm}
h1{font-size:46pt;margin:6mm 0}
.sub{font-size:16pt;color:#c9c9e6;max-width:150mm}
.foot{position:absolute;bottom:22mm;left:20mm;right:20mm;font-size:11pt;color:#8a8ab0}
h2{font-size:26pt;margin-bottom:8mm}
p,li{font-size:14pt;line-height:1.6;color:#dcdcf5}
ol{margin:4mm 0 8mm 8mm}li{margin-bottom:3mm}
.btn{display:block;text-align:center;margin:10mm 0 4mm;background:linear-gradient(135deg,#e8007a,#ff2d9b);color:#fff;text-decoration:none;font-weight:800;font-size:18pt;padding:7mm;border-radius:5mm}
.url{word-break:break-all;font-size:12pt;color:#00ffc2;text-align:center}
.box{border:1px solid rgba(0,229,160,.35);border-radius:4mm;padding:6mm;margin-top:8mm}
</style></head><body>
<section class="pg"><div class="tag">Guía + kit · Método 7 días</div><div class="n">7</div>
<h1>Claude<br><span class="grad">trabaja por ti</span></h1>
<p class="sub">Actualízate, delega y genera ingresos con inteligencia artificial. 15 minutos al día.</p>
<div class="foot">PEGA-AQUI-EL-NOMBRE-DE-TU-MARCA · Producto digital</div></section>
<section class="pg"><h2>¡Bienvenido! <span class="grad">Así entras a tu portal</span></h2>
<p>Tu compra incluye un portal web con las 7 lecciones, las herramientas interactivas y todos los bonos. Funciona en el celular y en la computadora.</p>
<a class="btn" href="${url}">ENTRAR A MI PORTAL →</a>
<p class="url">${url}</p>
<div class="box"><ol>
<li>Toca el botón de arriba (o copia el enlace en tu navegador).</li>
<li><b>Guarda el portal en tus favoritos</b> o agrégalo a la pantalla de inicio de tu celular.</li>
<li>Empieza por "Empieza aquí" y haz un día por vez.</li>
</ol></div>
<p style="margin-top:8mm">¿Necesitas ayuda? Escríbenos a <b>PEGA-AQUI-TU-CORREO-DE-SOPORTE</b>. Tienes 7 días de garantía: el reembolso se pide desde tu cuenta de Hotmart.</p>
<div class="foot">Claude es una marca de Anthropic. Este producto no está afiliado ni respaldado por Anthropic.</div></section>
</body></html>`;

const imgHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${css}
body{width:600px;height:600px;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(80% 70% at 25% 15%,rgba(0,229,160,.28),transparent 60%),radial-gradient(70% 70% at 85% 90%,rgba(232,0,122,.45),transparent 60%),#080820}
.book{width:330px;height:440px;border-radius:8px 18px 18px 8px;background:linear-gradient(160deg,#151538,#0a0a1e);border:1px solid rgba(255,255,255,.14);
 box-shadow:-14px 0 0 -5px #9b0052,0 40px 80px rgba(0,0,0,.6),0 0 80px rgba(232,0,122,.35);padding:30px 26px;display:flex;flex-direction:column;justify-content:space-between;transform:perspective(1000px) rotateY(-12deg)}
.t{font-size:13px;font-weight:800;letter-spacing:.16em;color:#00ffc2}
.n{font-family:'Space Grotesk';font-weight:800;font-size:92px;line-height:1;color:#ff2d9b}
h1{font-size:46px}
.s{font-size:14px;color:#b4b4d6}</style></head><body>
<div class="book"><span class="t">GUÍA + KIT · 7 DÍAS</span><div><div class="n">7</div><h1>Claude<br><span class="grad">trabaja por ti</span></h1></div><span class="s">Actualízate, delega y genera ingresos · 15 min al día</span></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(pdfHtml, { waitUntil: 'networkidle' });
  await p.pdf({ path: path.join(out, 'acceso-claude-trabaja-por-ti.pdf'), format: 'A4', printBackground: true });
  const q = await b.newPage({ viewport: { width: 600, height: 600 } });
  await q.setContent(imgHtml, { waitUntil: 'networkidle' });
  await q.screenshot({ path: path.join(out, 'hotmart-producto-600.png') });
  await b.close();
  console.log('Listo en', out, 'con URL', url);
})();
