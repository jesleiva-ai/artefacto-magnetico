// Renderiza posts de "Claude para +40" a PNG 1080x1350.
// Uso: node render.js <posts.json> <carpeta_salida>
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { console.error('Falta Playwright. Instálalo con: npm i playwright && npx playwright install chromium'); process.exit(1); }
const fs = require('fs');
const [,, IN, OUT] = process.argv;
if (!IN || !OUT) { console.error('Uso: node render.js posts.json carpeta_salida'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const posts = JSON.parse(fs.readFileSync(IN, 'utf8'));
const W = 1080, H = 1350;

// *texto* = resaltado. [texto] dentro de prompts = campo a completar.
const hl = s => (s || '').replace(/\*([^*]+)\*/g, '<em>$1</em>');
const esc = s => (s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;');

const THEMES = {
  noche:   { bg:'#2c1a30', fg:'#f8eedd', ac:'#f2a97e', mu:'#cbb8c6', card:'rgba(242,169,126,.08)', line:'#f2a97e' },
  crema:   { bg:'#f8eedd', fg:'#2c1a30', ac:'#c8643a', mu:'#7a6470', card:'#ffffff', line:'#2c1a30' },
  durazno: { bg:'#f2a97e', fg:'#2c1a30', ac:'#2c1a30', mu:'#5a3a44', card:'#f8eedd', line:'#2c1a30' },
};

const css = t => `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Nunito:wght@600;700;800;900&family=Caveat:wght@700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
.s{width:${W}px;height:${H}px;background:${t.bg};color:${t.fg};position:relative;padding:96px 82px 150px;font-family:'DM Serif Display',serif;overflow:hidden;display:flex;flex-direction:column}
.s.center{justify-content:center}
em{font-style:normal;color:${t.ac}}
.k{font-size:34px;color:${t.ac};margin-bottom:30px;display:flex;align-items:center;gap:14px}
.tag{display:inline-block;align-self:flex-start;font-family:Nunito,sans-serif;font-weight:900;font-size:26px;letter-spacing:3px;text-transform:uppercase;background:${t.ac};color:${t.bg};padding:12px 26px;border-radius:999px;transform:rotate(-2deg);margin-bottom:34px}
.h{font-size:112px;line-height:1.02;letter-spacing:-1px}
.h.m{font-size:92px}.h.sm{font-size:74px}
.sub{font-size:56px;line-height:1.14;margin-top:38px}
.hand{font-family:Caveat,cursive;font-size:58px;color:${t.ac};margin-top:30px;transform:rotate(-2deg)}
.b{font-family:Nunito,sans-serif;font-weight:600;font-size:40px;line-height:1.45;margin-top:34px}
.b em{font-weight:900}
.foot{position:absolute;left:82px;right:82px;bottom:64px;font-family:Nunito,sans-serif;font-weight:800;font-size:27px;color:${t.mu};display:flex;justify-content:space-between;align-items:center}
.swipe{color:${t.ac}}
.ask{position:absolute;left:82px;right:82px;bottom:130px;font-family:Nunito,sans-serif;font-weight:900;font-size:36px;background:${t.ac};color:${t.bg};padding:26px 34px;border-radius:24px;text-align:center}
.opt{display:flex;align-items:center;gap:30px;background:${t.card};border:3px solid ${t.line}33;border-radius:28px;padding:24px 30px;margin-top:22px;font-family:Nunito,sans-serif;font-weight:700;font-size:37px;line-height:1.25}
.let{flex:none;width:76px;height:76px;border-radius:50%;background:${t.ac};color:${t.bg};font-family:'DM Serif Display',serif;font-size:50px;display:flex;align-items:center;justify-content:center}
.chk .let{border-radius:16px;background:transparent;border:4px solid ${t.ac};color:${t.ac}}
.bub{max-width:88%;border-radius:34px;padding:32px 38px;font-family:Nunito,sans-serif;font-weight:600;font-size:40px;line-height:1.42;margin-top:20px}
.bub.u{align-self:flex-end;background:${t.ac};color:${t.bg};border-bottom-right-radius:8px}
.bub.c{align-self:flex-start;background:${t.card};border:3px solid ${t.line}22;border-bottom-left-radius:8px}
.who{font-family:Nunito,sans-serif;font-weight:900;font-size:24px;letter-spacing:2px;text-transform:uppercase;color:${t.mu};margin-top:34px}
.who.r{text-align:right}
.vs{display:flex;gap:0;position:absolute;inset:0}
.vs>div{flex:1;padding:300px 56px 0;display:flex;flex-direction:column}
.vs .l{background:#3d2742;color:#f8eedd}.vs .r{background:#f2a97e;color:#2c1a30}
.vs .vt{font-size:84px;line-height:1}.vs .vb{font-family:Nunito,sans-serif;font-weight:700;font-size:36px;line-height:1.4;margin-top:30px}
.vsh{position:absolute;top:110px;left:50%;transform:translateX(-50%);white-space:nowrap;z-index:2;font-size:64px;line-height:1;color:#2c1a30;background:#f8eedd;padding:24px 48px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.2)}
.vsc{position:absolute;top:560px;left:50%;transform:translateX(-50%);width:130px;height:130px;border-radius:50%;background:#f8eedd;color:#2c1a30;display:flex;align-items:center;justify-content:center;font-size:52px;z-index:2;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:36px}
.cell{height:190px;background:${t.card};border:3px solid ${t.line}33;border-radius:22px;display:flex;align-items:center;justify-content:center;text-align:center;padding:18px;font-family:Nunito,sans-serif;font-weight:800;font-size:28px;line-height:1.25}
.cell.free{background:${t.ac};color:${t.bg};font-family:'DM Serif Display',serif;font-size:40px}
.stamp{align-self:flex-start;font-family:Nunito,sans-serif;font-weight:900;font-size:64px;letter-spacing:6px;border:8px solid ${t.ac};color:${t.ac};padding:8px 34px;border-radius:16px;transform:rotate(-6deg);margin:10px 0 50px}
.blank{margin-top:60px;border-bottom:6px solid ${t.ac};height:110px}
.box{margin-top:40px;border:3px solid ${t.ac};border-radius:28px;padding:38px 42px;font-family:Nunito,sans-serif;font-weight:600;font-size:36px;line-height:1.45;background:${t.card}}
.lab{font-family:Nunito,sans-serif;font-weight:900;font-size:24px;letter-spacing:3px;text-transform:uppercase;color:${t.ac};margin-bottom:14px}
.num{width:96px;height:96px;border-radius:50%;border:4px solid ${t.ac};color:${t.ac};font-size:56px;display:flex;align-items:center;justify-content:center;margin-bottom:36px}
.big{font-size:300px;line-height:.9;color:${t.ac}}
.spark{position:absolute;width:120px;height:120px;right:70px;top:80px;opacity:.9}
`;

const spark = t => `<svg class="spark" viewBox="0 0 100 100"><path fill="${t.ac}" d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z"/></svg>`;
const L = 'ABCDEFGH';

function body(sl, t) {
  const kick = `<div class="k">Claude para +40</div>`;
  const tag = sl.tag ? `<div class="tag">${esc(sl.tag)}</div>` : '';
  switch (sl.t) {
    case 'cover': { const n=(sl.h||'').replace(/\*/g,'').length;
      return `${kick}${sl.deco!==false?spark(t):''}<div style="flex:1"></div>${tag}<div class="h ${n>44?'sm':n>26?'m':''}">${hl(sl.h)}</div>${sl.s?`<div class="sub">${hl(sl.s)}</div>`:''}${sl.hand?`<div class="hand">${hl(sl.hand)}</div>`:''}<div style="flex:1.3"></div>`; }
    case 'poll':
      return `${kick}${tag}<div class="h sm">${hl(sl.h)}</div>${sl.opts.map((o,i)=>`<div class="opt"><div class="let">${L[i]}</div><div>${hl(o)}</div></div>`).join('')}`;
    case 'check':
      return `${kick}${tag}<div class="h sm">${hl(sl.h)}</div><div class="chk">${sl.items.map(o=>`<div class="opt" style="padding:22px 30px;font-size:36px"><div class="let" style="width:64px;height:64px"></div><div>${hl(o)}</div></div>`).join('')}</div>`;
    case 'chat':
      return `${kick}<div style="flex:.6"></div>${tag}${sl.h?`<div class="h sm">${hl(sl.h)}</div>`:''}<div class="who r">Tú</div><div class="bub u">${hl(sl.user)}</div>${sl.claude?`<div class="who">Claude</div><div class="bub c">${hl(sl.claude)}</div>`:''}<div style="flex:1"></div>`;
    case 'versus':
      return `<div class="vs"><div class="l"><div class="vt">${hl(sl.left.t)}</div><div class="vb">${hl(sl.left.b)}</div></div><div class="r"><div class="vt">${hl(sl.right.t)}</div><div class="vb">${hl(sl.right.b)}</div></div></div><div class="vsh">${hl(sl.h)}</div><div class="vsc">vs</div>`;
    case 'bingo':
      return `${kick}${tag}<div class="h sm">${hl(sl.h)}</div><div class="grid">${sl.cells.map(c=>`<div class="cell ${c==='LIBRE'?'free':''}">${c==='LIBRE'?'💛':hl(c)}</div>`).join('')}</div>`;
    case 'myth':
      return `${kick}<div style="flex:.6"></div><div class="stamp">${esc(sl.stamp)}</div><div class="h sm">${hl(sl.h)}</div><div class="b">${hl(sl.b)}</div><div style="flex:1"></div>`;
    case 'blank':
      return `${kick}${spark(t)}<div style="flex:.7"></div>${tag}<div class="h m">${hl(sl.h)}</div><div class="blank"></div>${sl.hand?`<div class="hand">${hl(sl.hand)}</div>`:''}<div style="flex:1"></div>`;
    case 'reveal':
      return `${kick}<div style="flex:.5"></div><div class="lab" style="font-size:30px">Respuesta</div><div class="big">${esc(sl.ans)}</div><div class="h sm" style="margin-top:30px">${hl(sl.h)}</div><div class="b">${hl(sl.b)}</div><div style="flex:1"></div>`;
    case 'prompt':
      return `${kick}${sl.n?`<div class="num">${sl.n}</div>`:''}<div class="h sm">${hl(sl.h)}</div><div class="box"><div class="lab">Copia y pega</div>${esc(sl.p).replace(/\[([^\]]+)\]/g,'<em>[$1]</em>')}</div>`;
    case 'cta':
      return `${kick}${spark(t)}<div style="flex:1"></div><div class="h m">${hl(sl.h)}</div>${sl.s?`<div class="sub">${hl(sl.s)}</div>`:''}<div style="flex:1.3"></div>`;
    default: // text
      return `${kick}<div style="flex:.6"></div>${sl.n?`<div class="num">${sl.n}</div>`:''}<div class="h sm">${hl(sl.h)}</div><div class="b">${hl(sl.b)}</div><div style="flex:1"></div>`;
  }
}

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  for (const p of posts) {
    const n = p.slides.length;
    for (let i = 0; i < n; i++) {
      const sl = p.slides[i], t = THEMES[sl.tema || p.tema || 'noche'];
      const right = sl.swipe ? `<span class="swipe">Desliza →</span>` : (n > 1 ? `${i+1}/${n}` : '');
      const ask = sl.ask ? `<div class="ask">${hl(sl.ask)}</div>` : '';
      const foot = sl.t === 'versus'
        ? `<div class="foot" style="color:#2c1a30;z-index:2"><span></span><span>${right}</span></div>`
        : `<div class="foot"><span>${hl(sl.f || '')}</span><span>${right}</span></div>`;
      const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css(t)}</style></head><body><div class="s">${body(sl, t)}${ask}${foot}</div></body></html>`;
      await pg.setContent(html, { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      const name = n > 1 ? `${p.id}_${String(i+1).padStart(2,'0')}.png` : `${p.id}.png`;
      await pg.locator('.s').screenshot({ path: `${OUT}/${name}` });
      console.log(name);
    }
  }
  await b.close();
})();
