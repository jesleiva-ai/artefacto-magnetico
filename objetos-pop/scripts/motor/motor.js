// ===== Viral Lab · motor de escenas sin voz (Collage Retro · Clásicos Modernos · Objetos Pop) =====
const D = window.DATA, W = D.W, H = D.H, TEMA = D.tema || 'collage';
const $ = s => document.querySelector(s);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const E = { out: x => 1 - Math.pow(1 - x, 3), io: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  back: x => { const c = 1.9, d = c + 1; return 1 + d * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2) } };
const ap = (t, t0, d = .3, e = E.out) => e(cl((t - t0) / d));
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
function mk(tag, cls, html, par, st) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (st) Object.assign(e.style, st); (par || document.body).appendChild(e); return e }
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
document.documentElement.style.setProperty('--W', W + 'px'); document.documentElement.style.setProperty('--H', H + 'px');
['fx', 'grain'].forEach(id => { const c = $('#' + id); c.width = W; c.height = H });
window.SFX = []; window.GOLPES = [];
const sfx = (t, k, db) => { if (isFinite(t)) SFX.push([+t.toFixed(3), k, db == null ? -12 : db]) };
const PENDING = [];
function setImg(img, src) { if (img.dataset.s !== src) { img.dataset.s = src; img.src = src; PENDING.push(img.decode().catch(() => { })) } }
function clipSrc(id, lt, sp = 1) { const n = (D.clips[id] || {}).n || 120; let f = Math.floor(lt * 30 * sp); const p = 2 * (n - 1); f = ((f % p) + p) % p; if (f >= n) f = p - f; return `clips/${id}/${String(f + 1).padStart(4, '0')}.jpg` }
let MEAS = null;
function fit(el, maxw, size) { if (!MEAS) MEAS = mk('div', null, null, document.body, { position: 'absolute', left: '-9999px', top: 0, visibility: 'hidden' });
  const p = el.parentNode, nx = el.nextSibling; MEAS.appendChild(el); const w = el.getBoundingClientRect().width; p.insertBefore(el, nx); if (w > maxw) el.style.fontSize = Math.floor(size * maxw / w) + 'px' }
const TAM = { titular: 128, revista: 92, maquina: 72, terminal: 170, firma: 112, sticker: 62, etiqueta: 44, palabra: 150, serif: 150, pixel: 60, bloque: 170, marca: 54 };
const STICK = ['#FFE45C', '#FFFFFF', '#8FD3FF', '#FFB3D9'];
const HEART = c => `<svg width="90" height="80" viewBox="0 0 64 58"><path d="M32 54 C10 38 2 28 2 17 A15 15 0 0 1 32 10 A15 15 0 0 1 62 17 C62 28 54 38 32 54Z" fill="${c}"/></svg>`;
const NOTXT = { corazones: 1, circulo: 1 };

// ---------- armado ----------
let SC = [];
function armar() {
SC = D.escenas.map((s, si) => {
  const box = mk('div', 'L', null, $('#tx'), { display: 'none' });
  const T = (s.textos || []).map((x, i) => {
    const tipo = x.tipo || 'titular', size = x.tam || TAM[tipo] || 80, o = { ...x, tipo, size, i };
    o.t = x.t == null ? s.t0 + .1 : x.t; o.hasta = x.hasta == null ? s.t1 : x.hasta;
    if (tipo === 'corazones') { o.el = mk('div', 'L', [0, 1, 2].map(k => `<div class="h" style="position:absolute;opacity:0">${HEART(x.color || (k % 2 ? '#FF7EB6' : '#FFC2DD'))}</div>`).join(''), box); sfx(o.t, 'pop', -16); return o }
    if (tipo === 'circulo') { const w = x.w || 420, h = x.h || 160; o.el = mk('div', null, `<svg width="${w + 40}" height="${h + 40}" viewBox="0 0 ${w + 40} ${h + 40}" style="overflow:visible"><path pathLength="1" d="M${w * .52 + 20} ${22} C ${w + 30} ${10}, ${w + 34} ${h + 26}, ${w / 2 + 20} ${h + 22} C ${2} ${h + 26}, ${-4} ${18}, ${w * .62 + 20} ${14}" fill="none" stroke="${x.color || '#E3122B'}" stroke-width="9" stroke-linecap="round" style="stroke-dasharray:1;stroke-dashoffset:1"/></svg>`, box, { position: 'absolute', left: 0, top: 0 }); o.w = w; o.h = h; sfx(o.t, 'pop', -18); return o }
    const el = mk('div', 't ' + tipo, null, box, { fontSize: size + 'px' });
    if (x.color) el.style.color = x.color;
    if (tipo === 'pixel' && x.texto) x.texto = String(x.texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
    if (tipo === 'sticker') { el.style.background = x.fondo || STICK[(si + i) % STICK.length]; o.rot = x.rot == null ? (rnd(si * 7 + i) - .5) * 12 : x.rot }
    if (tipo === 'bloque' && x.fondo) { el.style.background = x.fondo; el.style.padding = '.18em .38em'; el.style.borderRadius = '.18em' }
    if (tipo === 'revista') { el.innerHTML = String(x.texto).split('\n').map(l => l.split(' ').map(w => `<span>${esc(w)}</span>`).join('')).join('<br>'); el.style.color = x.color || '#B3121F' }
    else if (tipo === 'maquina' || tipo === 'terminal') { o.full = String(x.texto); el.textContent = o.full }
    else el.innerHTML = esc(x.texto).replace(/\n/g, '<br>');
    fit(el, W - 120, size);
    if (tipo === 'maquina' || tipo === 'terminal') { const cps = x.cps || (tipo === 'terminal' ? 9 : 18); o.cps = cps; const n = o.full.length; for (let k = 0; k < n; k += (tipo === 'terminal' ? 1 : 2)) if (o.full[k] !== ' ') sfx(o.t + k / cps, 'key', tipo === 'terminal' ? -14 : -18) }
    ({ titular: () => { sfx(o.t, 'hit', -10); GOLPES.push(o.t) }, revista: () => String(x.texto).split(/\s+/).forEach((w, k) => sfx(o.t + k * .16, 'key', -17)), firma: () => sfx(o.t, 'shimmer', -14),
      sticker: () => sfx(o.t, 'pop', -12), etiqueta: () => sfx(o.t, 'pop', -18), palabra: () => sfx(o.t, 'shimmer', -14), serif: () => sfx(o.t, 'shimmer', -14), pixel: () => sfx(o.t, 'ding', -12), bloque: () => { sfx(o.t, 'hit', -10); GOLPES.push(o.t) }, marca: () => sfx(o.t, 'sting', -10) }[tipo] || (() => { }))();
    o.el = el; return o });
  const tr = s.trans || (si === 0 ? 'corte' : { collage: 'corte', epoca: 'zoom', pop: 'desliza' }[TEMA]);
  if (si > 0) { if (tr === 'flash') { sfx(s.t0, 'hit', -12) } else if (tr !== 'corte') sfx(s.t0 - .08, 'whoosh', -14); else sfx(s.t0, 'cut', -20) }
  return { s, box, T, tr } });
window.ESCENAS_T = SC.map(o => [o.s.t0, o.s.t1, o.s.energia == null ? 2 : o.s.energia]);
}

function place(el, x, y, sc = 1, op = 1, rot = 0, extra = '') { el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${rot}deg) scale(${sc})${extra}`; el.style.opacity = op }
function texto(o, t) {
  const el = o.el, lt = t - o.t, x = (o.x == null ? .5 : o.x) * W, y = (o.y == null ? .5 : o.y) * H;
  const vis = t >= o.t - .001 && t < o.hasta, out = 1 - ap(t, o.hasta - .14, .14);
  el.style.display = vis ? 'block' : 'none'; if (!vis) return;
  switch (o.tipo) {
    case 'titular': { const p = ap(t, o.t, .22); const f = Math.floor(t * 12); place(el, x + (rnd(f + o.i) - .5) * 3, y + (rnd(f * 3 + o.i) - .5) * 3, 1.14 - .14 * p, p * out); el.style.filter = `blur(${(1 - p) * 10}px)`; break }
    case 'revista': { el.querySelectorAll('span').forEach((s, k) => { const q = ap(t, o.t + k * .16, .18); s.style.opacity = q; s.style.transform = `translateY(${(1 - q) * 18}px)` }); place(el, x, y, 1, out); break }
    case 'maquina': case 'terminal': { const n = Math.min(o.full.length, Math.floor(lt * o.cps)); const blink = Math.floor(t * 2.6) % 2 === 0 || n < o.full.length; el.innerHTML = esc(o.full.slice(0, n)).replace(/\n/g, '<br>') + (blink ? '<span class="cur"></span>' : '<span class="cur" style="opacity:0"></span>'); place(el, x, y, 1, out); break }
    case 'firma': { const p = ap(t, o.t, .6); place(el, x, y + (1 - p) * 14, 1, p * out); el.style.letterSpacing = ((1 - p) * .08) + 'em'; el.style.filter = `blur(${(1 - p) * 6}px)`; break }
    case 'sticker': { const p = ap(t, o.t, .32, E.back); place(el, x, y, Math.max(.01, p), cl(lt / .08) * out, o.rot + Math.sin(lt * 3 + o.i) * 1.2); break }
    case 'etiqueta': { const p = ap(t, o.t, .25); place(el, x, y + (1 - p) * 20, 1, p * out); break }
    case 'palabra': case 'serif': { const p = ap(t, o.t, .55); place(el, x, y - lt * 6, .96 + .04 * p, p * out); el.style.filter = `blur(${(1 - p) * 14 + (1 - out) * 10}px)`; break }
    case 'pixel': { const st = Math.min(3, Math.floor(lt / .07)); place(el, x, y, [0.6, .8, 1.06, 1][st], st === 0 ? 0 : out * (Math.floor(t * 4) % 6 === 0 && lt > 1 ? .75 : 1)); break }
    case 'bloque': { const p = ap(t, o.t, .3, E.back); place(el, x, y, .7 + .3 * p, cl(lt / .08) * out); break }
    case 'marca': { const p = ap(t, o.t, .5); place(el, x, y + (1 - p) * 16, 1, p * out); break }
    case 'circulo': { const p = ap(t, o.t, .35, E.io); el.style.transform = `translate(${x - o.w / 2 - 20}px,${y - o.h / 2 - 20}px)`; el.style.opacity = out; el.querySelector('path').style.strokeDashoffset = 1 - p; break }
    case 'corazones': { el.querySelectorAll('.h').forEach((h, k) => { const q = lt - k * .18; const vis2 = q > 0 && q < 1.6; h.style.opacity = vis2 ? cl(1 - q / 1.6) * cl(q / .12) * out : 0; h.style.transform = `translate(${x - 45 + (k - 1) * 60 + Math.sin(q * 5 + k) * 14}px,${y - 40 - q * 160}px) scale(${.6 + .5 * cl(q / .25)}) rotate(${(k - 1) * 12}deg)` }); el.style.opacity = 1; break }
  }
}
function fondo(t, o) { const s = o.s, f = s.fondo || {}, img = $('#bg'), bl = $('#bgblur'), col = $('#col'); const lt = t - s.t0, d = s.t1 - s.t0;
  if (f.color) { col.style.background = f.color; col.style.opacity = 1 } else col.style.opacity = 0;
  if (f.clip || f.imagen) { setImg(img, f.clip ? clipSrc(f.clip, lt, f.velocidad || 1) : f.imagen); img.style.opacity = 1; const cont = f.ajuste === 'contener'; img.style.objectFit = cont ? 'contain' : 'cover'; if (cont) { setImg(bl, img.dataset.s); bl.style.opacity = 1 } else bl.style.opacity = 0;
    const z = f.zoom == null ? (f.imagen ? .1 : .04) : f.zoom, p = E.io(cl(lt / d)); img.style.transform = `scale(${1.02 + z * p}) translate(${(f.paneo || 0) * p}px,${(f.subir || 0) * p}px)`; img.style.filter = `brightness(${f.brillo == null ? 1 : f.brillo}) contrast(${TEMA === 'collage' ? 1.12 : 1.04}) saturate(${f.saturacion == null ? (TEMA === 'collage' ? .85 : 1.05) : f.saturacion})` }
  else { img.style.opacity = 0; bl.style.opacity = 0 } }
function trans(t, o) { const lt = t - o.s.t0, st = $('#stage'); let fl = 0, tf = '', fi = '';
  if (o.tr === 'flash' && lt < .2) fl = .85 * (1 - lt / .2);
  if (o.tr === 'zoom' && lt < .32) { const p = E.out(lt / .32); tf = `scale(${1.18 - .18 * p})`; fi = `blur(${(1 - p) * 12}px)` }
  if (o.tr === 'desliza' && lt < .3) { const p = E.out(lt / .3); tf = `translateX(${(1 - p) * 38}%)`; fi = `blur(${(1 - p) * 8}px)` }
  if (o.tr === 'glitch' && lt < .26) { const f = Math.floor(t * 30), g = 1 - lt / .26; tf = `translateX(${(rnd(f) - .5) * 60 * g}px)`; fi = `drop-shadow(${14 * g}px 0 0 rgba(255,0,60,.8)) drop-shadow(${-14 * g}px 0 0 rgba(0,240,255,.8))` }
  $('#flash').style.opacity = fl; ['#bgwrap', '#tx', '#col'].forEach(q => { const e = $(q); e.style.transform = tf; e.style.filter = fi }) }
const gctx = $('#grain').getContext('2d'); let GRAIN = null;
function grain(t) { const a = TEMA === 'collage' ? .13 : .035; if (!GRAIN) { GRAIN = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = W / 2; c.height = H / 2; const x = c.getContext('2d'), im = x.createImageData(c.width, c.height); for (let i = 0; i < im.data.length; i += 4) { const v = rnd(i * .37 + k * 9973) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255 } x.putImageData(im, 0, 0); GRAIN.push(c) } }
  gctx.clearRect(0, 0, W, H); gctx.globalAlpha = a; gctx.globalCompositeOperation = 'source-over'; gctx.drawImage(GRAIN[Math.floor(t * 24) % 4], 0, 0, W, H); $('#grain').style.mixBlendMode = 'overlay' }
$('#vig').style.opacity = TEMA === 'pop' ? .35 : 1;
window.render = async function (t) { const cur = SC.find(o => t >= o.s.t0 && t < o.s.t1) || SC[SC.length - 1];
  if (TEMA === 'pop') $('#vig').style.opacity = (cur.s.fondo || {}).color ? .1 : .35;
  fondo(t, cur); trans(t, cur); grain(t); $('#scan').style.opacity = cur.T.some(o => o.tipo === 'terminal') ? .5 : 0;
  for (const o of SC) { const on = o === cur; o.box.style.display = on ? 'block' : 'none'; if (on) o.T.forEach(x => texto(x, t)) } };
Promise.all(['AN', 'PF', 'PFI', 'SE', 'VT', 'AB', 'IL', 'IB', 'PS'].map(f => document.fonts.load('40px ' + f))).then(() => document.fonts.ready).then(() => { armar(); window.__listo = true });
