/* Prime Nadlan – owner listings (Supabase + ntfy). Shared by index.html and rent.html */
(() => {
const CFG = {
  url: 'https://wvcfwcxoipbuvkjwhmvk.supabase.co',
  anon: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2Z3Y3hvaXBidXZrandobXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MTQ2MjUsImV4cCI6MjExMjM5MDYyNX0.RW8MlP1WIjIqf1IA_e7RcVRArp56ePENaDQYs0J4AsY',
  site: 'https://primenadlan.co.il',
  wa: '972552409773', tel: '0552409773'
};
const AREAS = ['לב העיר','מרכז העיר','כרם התימנים','נווה צדק','מונטיפיורי','פלורנטין','הצפון הישן','הצפון החדש','כיכר המדינה','בבלי','רמת אביב','נווה אביבים','צהלה','הדר יוסף','תכנית ל','רמת החייל','תל ברוך','נחלת יצחק','יד אליהו','יפו','רמת גן','משרדים','אחר'];
const FEATS = ['מרפסת','חניה','מעלית','ממ״ד','מחסן','מיזוג','מרוהטת','חיות מחמד','משופצת','גינה'];
const KINDS = ['דירה','דירת גן','פנטהאוז / גג','דופלקס','סטודיו','יחידת דיור','בית פרטי','משרד / מסחרי'];
const H = () => ({ apikey: CFG.anon, Authorization: 'Bearer ' + CFG.anon });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nis = n => n ? Number(n).toLocaleString('he-IL') + ' ₪' : 'מחיר לא צוין';
const ago = d => { const x = Math.floor((Date.now() - new Date(d)) / 864e5); return x <= 0 ? 'היום' : x === 1 ? 'אתמול' : 'לפני ' + x + ' ימים'; };
const ready = () => !/^__/.test(CFG.url);

/* ---------- styles ---------- */
const css = `
.pl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
@media(max-width:960px){.pl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.pl-grid{grid-template-columns:minmax(0,1fr)}}
.pl-card{background:var(--card,#fff);border:1px solid var(--line,#e6e1d7);border-radius:18px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s}
.pl-card:hover{transform:translateY(-4px);box-shadow:0 16px 36px rgba(0,0,0,.12)}
.pl-ph{position:relative;aspect-ratio:4/3;background:#e9e3d6;overflow:hidden}
.pl-ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1s}
.pl-card:hover .pl-ph img{transform:scale(1.05)}
.pl-badge{position:absolute;top:12px;inset-inline-start:12px;background:#16181d;color:#d9bf8c;font:700 13px Heebo,sans-serif;padding:5px 10px;border-radius:999px}
.pl-cnt{position:absolute;bottom:10px;inset-inline-end:10px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:3px 8px;border-radius:999px}
.pl-b{padding:14px 16px 16px;display:grid;gap:4px}
.pl-b .a{font:800 19px Heebo,sans-serif}
.pl-b .m{color:var(--mut,#5d616b);font-size:15px}
.pl-b .p{font:800 20px Heebo,sans-serif;color:var(--gold,#b8945a)}
.pl-b .d{font-size:12.5px;color:var(--mut,#5d616b)}
.pl-empty{padding:40px;text-align:center;color:var(--mut,#5d616b);border:1px dashed var(--line,#e6e1d7);border-radius:18px}
.pl-md{position:fixed;inset:0;z-index:60;background:rgba(10,10,12,.6);display:none;align-items:center;justify-content:center;padding:14px}
.pl-md.on{display:flex}
.pl-box{background:var(--card,#fff);color:var(--ink,#16181d);border-radius:22px;width:min(860px,100%);max-height:94vh;overflow:auto;position:relative;animation:plIn .3s cubic-bezier(.2,.7,.2,1)}
@keyframes plIn{from{opacity:0;transform:translateY(12px) scale(.98)}}
.pl-x{position:absolute;top:10px;inset-inline-end:12px;z-index:3;background:rgba(255,255,255,.9);border:0;width:44px;height:44px;border-radius:50%;font-size:22px;cursor:pointer}
.pl-gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:4px;background:#111}
.pl-gal img{flex:0 0 100%;height:min(56vh,460px);object-fit:cover;scroll-snap-align:center}.pl-card{position:relative}.pl-seek{display:inline-block;margin-top:14px;padding:12px 18px;border-radius:12px;background:var(--gold,#b8945a);color:#16181d;font-weight:700;text-decoration:none}.pl-fx2{flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.pl-fx2 button{border:1.5px solid #d9cdb8;background:#fff;color:#16181d;border-radius:999px;padding:7px 14px;font:600 14px Heebo,sans-serif;cursor:pointer}.pl-fx2 button.on{background:#16181d;color:#fff;border-color:#16181d}.pl-fx2 .clr{border:0;background:none;text-decoration:underline;color:var(--mut)}.pl-edit{position:absolute;top:10px;left:10px;z-index:3;background:#16181d;color:#fff;border:0;border-radius:999px;padding:7px 14px;font:700 14px Heebo,sans-serif;cursor:pointer}.pl-off{opacity:.45}.pl-offb{position:absolute;top:52px;left:10px;z-index:3;background:#b42318;color:#fff;border-radius:999px;padding:4px 10px;font:700 12px Heebo,sans-serif}.pl-adm{display:inline-block;margin:28px 0 0;font-size:13px;color:var(--mut);text-decoration:none}.pl-abar{position:sticky;top:70px;z-index:5;background:#16181d;color:#fff;border-radius:12px;padding:10px 16px;margin:0 0 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;font:600 15px Heebo,sans-serif}.pl-abar button{background:#b8945a;color:#16181d;border:0;border-radius:8px;padding:6px 12px;font:700 14px Heebo,sans-serif;cursor:pointer}.pl-gal video{flex:0 0 100%;height:min(56vh,460px);object-fit:contain;background:#000;scroll-snap-align:center}.pl-ph video{width:100%;height:100%;object-fit:cover;display:block}.pl-thumbs video{width:100%;height:100%;object-fit:cover}
.pl-in{padding:20px 22px 22px}
.pl-in h3{font:800 28px/1.1 Heebo,sans-serif;margin:0 0 6px}
.pl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.pl-chips span{border:1px solid var(--line,#e6e1d7);border-radius:999px;padding:4px 10px;font-size:14px}
.pl-acts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.pl-acts a,.pl-acts button{display:flex;align-items:center;justify-content:center;gap:8px;padding:13px;border-radius:14px;font:800 16px Heebo,sans-serif;text-decoration:none;border:0;cursor:pointer}
.pl-own{background:#1fb85a;color:#fff}.pl-pri{background:#16181d;color:#d9bf8c}
.pl-form{padding:22px;display:grid;gap:12px}
.pl-form h3{font:800 26px Heebo,sans-serif;margin:0}
.pl-form .s{margin:0;color:var(--mut,#5d616b)}
.pl-form label{display:grid;gap:5px;font-size:14px;font-weight:600;color:var(--mut,#5d616b);margin:0}
.pl-form input,.pl-form select,.pl-form textarea{font:inherit;font-size:16px;color:var(--ink,#16181d);background:var(--bg,#faf8f4);border:1px solid var(--line,#e6e1d7);border-radius:10px;padding:11px 12px;width:100%;box-sizing:border-box}
.pl-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:560px){.pl-two{grid-template-columns:1fr}.pl-acts{grid-template-columns:1fr}}
.pl-fx{display:flex;flex-wrap:wrap;gap:8px}
.pl-fx label{display:inline-flex!important;align-items:center;gap:6px;border:1px solid var(--line,#e6e1d7);border-radius:999px;padding:6px 12px;color:var(--ink,#16181d);cursor:pointer;white-space:nowrap}
.pl-fx input{width:auto}
.pl-drop{border:2px dashed var(--gold,#b8945a);border-radius:16px;padding:18px;text-align:center;cursor:pointer;background:rgba(184,148,90,.06)}
.pl-drop b{display:block;font-size:17px;color:var(--ink,#16181d)}
.pl-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px}
.pl-thumbs div{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden}
.pl-thumbs img{width:100%;height:100%;object-fit:cover}
.pl-thumbs button{position:absolute;top:3px;inset-inline-end:3px;border:0;background:rgba(0,0,0,.6);color:#fff;border-radius:50%;width:22px;height:22px;cursor:pointer;font-size:13px}
.pl-ok{display:flex;gap:10px;align-items:flex-start;background:rgba(184,148,90,.12);border-radius:12px;padding:12px;color:var(--ink,#16181d)!important;font-weight:500!important}
.pl-ok input{width:18px!important;height:18px;margin-top:3px}
.pl-go{border:0;border-radius:14px;padding:15px;font:800 18px Heebo,sans-serif;background:linear-gradient(135deg,#d9bf8c,#b8945a);color:#16181d;cursor:pointer}
.pl-go:disabled{opacity:.6;cursor:wait}
.pl-err{color:#c0392b;font-weight:700;margin:0}
.pl-done{padding:30px 24px;text-align:center;display:grid;gap:12px}
.pl-done .big{font-size:54px}
.pl-done code{direction:ltr;display:block;word-break:break-all;background:var(--bg,#faf8f4);padding:10px;border-radius:10px;font-size:13px}
.pl-filters{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 22px}
.pl-filters select,.pl-filters input{font:inherit;font-size:16px;padding:10px 12px;border-radius:999px;border:1px solid var(--line,#e6e1d7);background:var(--card,#fff);color:var(--ink,#16181d)}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- modal ---------- */
let md;
function modal(html) {
  if (!md) { md = document.createElement('div'); md.className = 'pl-md'; md.innerHTML = '<div class="pl-box"></div>'; document.body.appendChild(md);
    md.addEventListener('click', e => { if (e.target === md || e.target.closest('.pl-x')) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); }); }
  md.firstChild.innerHTML = '<button class="pl-x" aria-label="סגירה">×</button>' + html;
  md.classList.add('on'); document.body.style.overflow = 'hidden'; md.firstChild.scrollTop = 0;
  return md.firstChild;
}
function close() { if (md) { md.classList.remove('on'); document.body.style.overflow = ''; if (location.hash.startsWith('#l=')) history.replaceState(null, '', location.pathname + location.search); } }

/* ---------- api ---------- */
async function list(limit = 200) {
  if (!ready()) return [];
  const r = await fetch(`${CFG.url}/rest/v1/listings_public?select=*&order=created_at.desc&limit=${limit}`, { headers: H() });
  if (!r.ok) throw new Error('load ' + r.status); return r.json();
}
async function shrink(file) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  const s = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src);
  return new Promise(res => c.toBlob(res, 'image/jpeg', .82));
}
async function upload(files, onp) {
  const dir = 'l/' + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2));
  const out = [];
  for (let i = 0; i < files.length; i++) {
    onp && onp(i, files.length);
    const v = /^video\//.test(files[i].type);
    const b = v ? files[i] : await shrink(files[i]);
    const ext = v ? ((files[i].name.match(/\.(mp4|mov|webm|m4v)$/i) || [, 'mp4'])[1].toLowerCase()) : 'jpg';
    const path = `${dir}/${i + 1}.${ext}`;
    const r = await fetch(`${CFG.url}/storage/v1/object/photos/${path}`, { method: 'POST', headers: { ...H(), 'Content-Type': v ? (files[i].type || 'video/mp4') : 'image/jpeg', 'x-upsert': 'false' }, body: b });
    if (!r.ok) throw new Error('photo ' + r.status);
    out.push(`${CFG.url}/storage/v1/object/public/photos/${path}`);
  }
  return out;
}
async function create(d) {
  const r = await fetch(`${CFG.url}/rest/v1/rpc/create_listing`, { method: 'POST', headers: { ...H(), 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  if (!r.ok) throw new Error((await r.text()).slice(0, 200)); const j = await r.json(); return Array.isArray(j) ? j[0] : j;
}
async function del(id, token) {
  const r = await fetch(`${CFG.url}/rest/v1/rpc/delete_listing`, { method: 'POST', headers: { ...H(), 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id, p_token: token }) });
  return r.ok && (await r.json()) === true;
}
async function rpc(fn, body) {
  const r = await fetch(`${CFG.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { ...H(), 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  const t = await r.text(); if (!r.ok) throw new Error(/locked/.test(t) ? 'locked' : /bad pin/.test(t) ? 'bad pin' : t.slice(0, 160)); return t ? JSON.parse(t) : null;
}
const PINK = 'pl-admin-pin';
const getPin = () => { try { return sessionStorage.getItem(PINK) || localStorage.getItem(PINK) || ''; } catch (e) { return ''; } };
const setPin = (v, keep) => { try { sessionStorage.setItem(PINK, v); if (keep) localStorage.setItem(PINK, v); } catch (e) {} };
const dropPin = () => { try { sessionStorage.removeItem(PINK); localStorage.removeItem(PINK); } catch (e) {} };
function inquiry(id, via) { try { fetch(`${CFG.url}/rest/v1/rpc/log_inquiry`, { method: 'POST', keepalive: true, headers: { ...H(), 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id, p_via: via }) }).catch(() => {}); } catch (e) {} }

/* ---------- views ---------- */
const isVid = u => /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(String(u || ''));
const pics = l => (l.photos || []).filter(u => !isVid(u)), vids = l => (l.photos || []).filter(isVid);
const title = l => `${esc(l.kind || 'דירה')}${l.rooms ? ' ' + esc(l.rooms) + ' חד׳' : ''} · ${esc(l.area)}`;
const card = l => `<article class="pl-card" data-l="${l.id}"><div class="pl-ph">${pics(l)[0] ? `<img loading="lazy" src="${esc(pics(l)[0])}" alt="${title(l)}">` : (vids(l)[0] ? `<video muted playsinline preload="metadata" src="${esc(vids(l)[0])}#t=0.5"></video>` : '')}<span class="pl-badge">${l.deal === 'sale' ? 'למכירה' : 'להשכרה'}</span>${(l.photos || []).length > 1 || vids(l).length ? `<span class="pl-cnt">${pics(l).length ? '📷 ' + pics(l).length : ''}${vids(l).length ? ' 🎬 ' + vids(l).length : ''}</span>` : ''}</div>
<div class="pl-b"><span class="a">${title(l)}</span><span class="m">${[l.street && esc(l.street), l.sqm && esc(l.sqm) + ' מ״ר', l.floor && 'קומה ' + esc(l.floor)].filter(Boolean).join(' · ')}</span><span class="p">${nis(l.price)}</span><span class="d">פורסם ${ago(l.created_at)}</span></div></article>`;
let CACHE = [];
function openDetail(l) {
  const pg = window.NPAGES && window.NPAGES[l.id];
  const link = pg ? `${CFG.site}/n/${pg}.html` : `${CFG.site}/rent.html#l=${l.id}`;
  window.pnTrack && pnTrack('listing', l.id.slice(0, 8));
  const wa = `היי, אני מתעניין/ת ב${l.kind || 'דירה'}${l.rooms ? ' ' + l.rooms + ' חד׳' : ''} ב${l.area}${l.street ? ', ' + l.street : ''} (${nis(l.price)}) שראיתי באתר. אפשר פרטים ותיאום צפייה?\n${link}`;
  history.replaceState(null, '', '#l=' + l.id);
  modal(`${l.photos && l.photos.length ? `<div class="pl-gal">${vids(l).concat(pics(l)).map(p => isVid(p) ? `<video controls playsinline preload="metadata" src="${esc(p)}#t=0.5"></video>` : `<img src="${esc(p)}" alt="">`).join('')}</div>` : ''}
<div class="pl-in"><h3>${title(l)}</h3><div style="font:800 24px Heebo,sans-serif;color:var(--gold,#b8945a)">${nis(l.price)}${l.deal === 'rent' && l.price ? ' <small style="font-size:15px;color:var(--mut)">לחודש</small>' : ''}</div>
<div class="pl-chips">${[l.street, l.sqm && l.sqm + ' מ״ר', l.floor && 'קומה ' + l.floor, l.entry && 'כניסה ' + l.entry, ...(l.features || [])].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div>
${l.description ? `<p style="white-space:pre-line;line-height:1.7;margin:8px 0 0">${esc(l.description)}</p>` : ''}
<p style="font-size:13px;color:var(--mut);margin:12px 0 0">פורסם ${ago(l.created_at)}</p>
<div class="pl-acts"><a class="pl-own" data-n="call" href="tel:${CFG.tel}">📞 לפרטים ותיאום צפייה</a>
${pg ? `<a class="pl-own" href="/n/${pg}.html">עמוד הנכס לשיתוף ↗</a>` : ''}
<a class="pl-pri" data-n="wa" target="_blank" rel="noopener" href="https://wa.me/${CFG.wa}?text=${encodeURIComponent(wa)}">💬 שליחת הודעה</a></div><p style="font-size:12px;color:#6b6f78;margin:8px 0 0">הפנייה ותיאום הצפייה מתבצעים מול פריים נדל״ן – משרד תיווך.</p></div>`);
  md.querySelectorAll('[data-n]').forEach(a => a.addEventListener('click', () => inquiry(l.id, a.dataset.n)));
}
function bind(root) { root.addEventListener('click', e => { const ed = e.target.closest('[data-e]'); if (ed) { e.stopPropagation(); const l = CACHE.find(x => x.id === ed.dataset.e); l && openEdit(l); return; } const c = e.target.closest('[data-l]'); if (c) { const l = CACHE.find(x => x.id === c.dataset.l); l && openDetail(l); } }); }

async function upgradeSecret(cur, keep) {
  modal(`<div class="pl-in"><h3>🔐 שדרוג אבטחה</h3>
<p style="color:var(--mut);margin:4px 0 12px">קוד של 4 ספרות קל לנחש. בחרו סיסמה חדשה לניהול: לפחות 12 תווים, לא רק ספרות. מהרגע שתישמר, הקוד הישן יפסיק לעבוד.</p>
<form class="pl-f"><label>סיסמה חדשה<input name="a" type="password" minlength="12" maxlength="128" autocomplete="new-password" required></label>
<label>שוב, לאימות<input name="b" type="password" minlength="12" maxlength="128" autocomplete="new-password" required></label>
<p class="pl-err" hidden></p><button class="pl-go" type="submit">שמירת הסיסמה</button> <button class="pl-go" type="button" data-later style="background:none;color:var(--mut)">אחר כך</button></form></div>`);
  const f = md.querySelector('form'), err = md.querySelector('.pl-err');
  const go = () => { location.hash = ''; location.reload(); };
  f.querySelector('[data-later]').onclick = () => { setPin(cur, keep); go(); };
  f.onsubmit = async e => { e.preventDefault(); err.hidden = true; const a = f.a.value, b = f.b.value;
    if (a !== b) { err.textContent = 'הסיסמאות לא זהות'; err.hidden = false; return; }
    if (a.length < 12 || /^\d+$/.test(a)) { err.textContent = 'לפחות 12 תווים, ולא רק ספרות'; err.hidden = false; return; }
    try { const ok = await rpc('admin_set_passphrase', { p_current: cur, p_new: a });
      if (!ok) { err.textContent = 'הקוד הנוכחי לא אומת – התחברו מחדש'; err.hidden = false; return; }
      dropPin(); setPin(a, keep); go();
    } catch (x) { err.textContent = /weak/.test(String(x.message)) ? 'הסיסמה חלשה מדי – לפחות 12 תווים, לא רק ספרות' : 'שגיאה – נסו שוב'; err.hidden = false; }
  };
}
async function openLogin() {
  let isSet = true; try { isSet = await rpc('admin_status'); } catch (e) {}
  modal(`<div class="pl-in"><h3>${isSet ? '🔒 כניסה לניהול' : '🔒 בחירת קוד ניהול'}</h3>
<p style="color:var(--mut);margin:4px 0 12px">${isSet ? 'הקלידו את הקוד או הסיסמה' : 'בחרו קוד סודי של 4 ספרות. הקוד נשמר פעם אחת ולא ניתן לבחור אותו שוב מכאן.'}</p>
<form class="pl-f"><input name="pin" type="password" maxlength="128" autocomplete="current-password" required style="font-size:22px;letter-spacing:2px;text-align:center;max-width:320px">
<label class="pl-ok" style="margin-top:10px"><input type="checkbox" name="keep"><span>לזכור אותי במכשיר הזה</span></label>
<p class="pl-err" hidden></p><button class="pl-go" type="submit">${isSet ? 'כניסה' : 'שמירת הקוד'}</button></form></div>`);
  const f = md.querySelector('form'), err = md.querySelector('.pl-err'); f.pin.focus();
  f.onsubmit = async e => { e.preventDefault(); err.hidden = true; const p = f.pin.value.trim();
    if (isSet ? p.length < 4 : !/^\d{4}$/.test(p)) { err.textContent = isSet ? 'הקלידו את הקוד או הסיסמה' : 'הקוד צריך להיות 4 ספרות'; err.hidden = false; return; }
    try {
      if (!isSet) { const ok = await rpc('admin_set_pin', { p_pin: p }); if (!ok) { err.textContent = 'כבר נקבע קוד – הקלידו אותו'; err.hidden = false; isSet = true; return; } }
      const ok = await rpc('admin_check', { p_pin: p });
      if (!ok) { err.textContent = 'קוד שגוי'; err.hidden = false; return; }
      if (/^\d{4}$/.test(p)) return upgradeSecret(p, f.keep.checked);
      setPin(p, f.keep.checked); location.hash = ''; location.reload();
    } catch (x) { err.textContent = String(x.message) === 'locked' ? 'יותר מדי ניסיונות. נסו שוב בעוד 15 דקות.' : 'שגיאה – נסו שוב'; err.hidden = false; }
  };
}
function openEdit(l) {
  const v = x => x == null ? '' : esc(String(x));
  modal(`<div class="pl-in"><h3>✏️ עריכת מודעה · ${title(l)}</h3>
<form class="pl-f">
<div class="pl-two"><label>מחיר ₪<input name="price" inputmode="numeric" value="${v(l.price)}"></label><label>סוג עסקה<select name="deal"><option value="rent">להשכרה</option><option value="sale">למכירה</option></select></label></div>
<div class="pl-two"><label>חדרים<input name="rooms" inputmode="decimal" value="${v(l.rooms)}"></label><label>מ״ר<input name="sqm" inputmode="numeric" value="${v(l.sqm)}"></label></div>
<div class="pl-two"><label>קומה<input name="floor" value="${v(l.floor)}"></label><label>כניסה<input name="entry" value="${v(l.entry)}"></label></div>
<div class="pl-two"><label>אזור<select name="area">${AREAS.map(a => `<option${a === l.area ? ' selected' : ''}>${a}</option>`).join('')}${AREAS.includes(l.area) ? '' : `<option selected>${v(l.area)}</option>`}</select></label><label>רחוב (מוצג באתר)<input name="street" value="${v(l.street)}"></label></div>
<label>תיאור<textarea name="description" rows="8">${v(l.description)}</textarea></label>
<label class="pl-ok"><input type="checkbox" name="active"${l.active === false ? '' : ' checked'}><span>המודעה מוצגת באתר (להסרה – להוריד את הסימון)</span></label>
<p class="pl-err" hidden></p><button class="pl-go" type="submit">שמירה</button></form></div>`);
  const f = md.querySelector('form'), err = md.querySelector('.pl-err'), go = md.querySelector('.pl-go'); f.deal.value = l.deal || 'rent';
  const n = x => { x = String(x).replace(/[^\d.]/g, ''); return x === '' ? null : Number(x); };
  f.onsubmit = async e => { e.preventDefault(); err.hidden = true; go.disabled = true; go.textContent = 'שומר…';
    try {
      const ok = await rpc('admin_update_listing', { p_pin: getPin(), p_id: l.id, p_deal: f.deal.value, p_area: f.area.value, p_street: f.street.value.trim(), p_rooms: n(f.rooms.value), p_sqm: n(f.sqm.value) == null ? null : Math.round(n(f.sqm.value)), p_floor: f.floor.value.trim(), p_price: n(f.price.value) == null ? null : Math.round(n(f.price.value)), p_entry: f.entry.value.trim(), p_description: f.description.value.trim(), p_active: f.active.checked });
      if (!ok) throw new Error('bad pin'); go.textContent = '✓ נשמר'; setTimeout(() => location.reload(), 600);
    } catch (x) { err.textContent = String(x.message) === 'bad pin' ? 'הקוד כבר לא תקף – היכנסו שוב' : 'השמירה נכשלה – נסו שוב'; err.hidden = false; go.disabled = false; go.textContent = 'שמירה'; if (String(x.message) === 'bad pin') dropPin(); }
  };
}
async function mountPreview(el, n = 6) {
  bind(el);
  try { const L = await list(n); CACHE = CACHE.concat(L);
    el.innerHTML = L.length ? `<div class="pl-grid">${L.map(card).join('')}</div>` : `<div class="pl-empty">עוד אין כאן מודעות. היו הראשונים לפרסם, בחינם.</div>`;
  } catch (e) { el.innerHTML = `<div class="pl-empty">לא הצלחנו לטעון את המודעות כרגע.</div>`; }
}
async function mountBoard(el, filtersEl) {
  bind(el);
  let L = [];
  const ADM = !!getPin();
  try { if (ADM) { try { L = await rpc('admin_list', { p_pin: getPin() }); if (!L || !L.length) throw 0; } catch (e) { dropPin(); L = await list(500); } } else L = await list(500); CACHE = L; } catch (e) { el.innerHTML = `<div class="pl-empty">לא הצלחנו לטעון את המודעות כרגע.</div>`; return; }
  const isAdm = ADM && !!getPin();
  if ((isAdm || /admin/.test(location.hash + location.search)) && !el.parentNode.querySelector('.pl-adm')) { const a = document.createElement('a'); a.href = '#admin'; a.className = 'pl-adm'; a.textContent = isAdm ? '🔓 יציאה ממצב ניהול' : '🔒 ניהול'; a.onclick = e => { e.preventDefault(); if (isAdm) { dropPin(); location.hash = ''; location.reload(); } else openLogin(); }; el.after(a); }
  if (isAdm && !el.parentNode.querySelector('.pl-abar')) { const b = document.createElement('div'); b.className = 'pl-abar'; b.innerHTML = `<span>🔓 מצב ניהול – לחצו "עריכה" על מודעה כדי לשנות מחיר ופרטים</span><button type="button">יציאה</button>`; b.querySelector('button').onclick = () => { dropPin(); location.reload(); }; el.before(b); }
  const areasHere = [...new Set(L.map(l => l.area))];
  /* 1.1.2027 איתמר: כל האזורים → כל השכונות באזור (אותה רשימה כמו טופס החיפוש באתר), מסודר לפי ביקוש של לקוחות; חדרים מ־/עד; בלי סינון חיות מחמד */
  const REG = [['מרכז העיר', ['לב העיר', 'כרם התימנים', 'נווה צדק', 'דרום רוטשילד', 'מתחם שרונה', 'מונטיפיורי']],
    ['הצפון הישן והחדש', ['הצפון הישן', 'הצפון החדש', 'נמל תל אביב']],
    ['יפו', ['נגה', 'צפון יפו', 'שוק הפשפשים', 'המושבה האמריקאית-גרמנית', 'יפו העתיקה (נמל יפו)', "עג'מי וגבעת עלייה", 'מרכז יפו', "יפו ג' ונווה גולן", "(יפו ד' (גבעת התמרים"]],
    ['צפון העיר (מעבר לירקון)', ['רמת אביב', 'רמת אביב החדשה', "רמת אביב ג'", 'נווה אביבים', 'אזורי חן', 'נופי ים', 'אפקה', "נאות אפקה א'", "נאות אפקה ב'", 'תל ברוך', 'תל ברוך צפון', 'רביבים', 'צוקי אביב', 'המשתלה', 'גלילות']],
    ['מזרח העיר', ['ביצרון ורמת ישראל', 'נחלת יצחק', 'יד אליהו', 'תל חיים', 'צמרות איילון', 'רמת הטייסים', 'כפיר', 'עזרא והארגזים', 'נווה ברבור, כפר שלם מערב', 'נווה אליעזר וכפר שלם מזרח', 'לבנה - ידידיה', 'הגוש הגדול']],
    ['דרום העיר', ['פלורנטין', 'גבעת הרצל', 'דרום פלורנטין', 'נווה שאנן', 'שפירא', 'נווה עופר', 'התקווה', 'קריית שלום', 'מכללת יפו תל אביב ודקר', 'נווה חן']],
    ['צפון-מזרח', ['צהלה', 'גני צהלה, רמות צהלה', 'צהלון ושיכוני חיסכון', "תוכנית ל'", 'נווה דן', 'שיכון דן', 'רמת החייל', 'הדר יוסף', 'נווה שרת', 'ניר אביב', 'עתידים']],
    ['רמת גן', []], ['משרדים', []]];
  const H2R = {}; REG.forEach(([g, H]) => H.forEach(h => (H2R[h] = g)));
  const HAL = { 'לב תל אביב': 'לב העיר', 'מרכז העיר': 'לב העיר', 'מרכז תל אביב': 'לב העיר', 'בבלי': 'הצפון החדש', 'כיכר המדינה': 'הצפון החדש', 'צפון ישן מערב': 'הצפון הישן', 'צפון ישן מזרח': 'הצפון החדש', 'רמת אביב ג': "רמת אביב ג'", 'תכנית ל': "תוכנית ל'", 'ביצרון': 'ביצרון ורמת ישראל', 'מתחם נגה': 'נגה', 'נוגה': 'נגה', 'יפו העתיקה': 'יפו העתיקה (נמל יפו)', 'גני שרונה': 'מתחם שרונה' };
  const RAL = { 'יפו': ['יפו'], 'צפון תל אביב': ['הצפון הישן והחדש', 'צפון העיר (מעבר לירקון)'], 'רמת גן': ['רמת גן'], 'משרדים': ['משרדים'] };
  const hoodOf = l => { const a = String(l.area || '').trim(); const h = HAL[a] || a; return H2R[h] ? h : ''; };
  const regsOf = l => { const h = hoodOf(l); return h ? [H2R[h]] : (RAL[String(l.area || '').trim()] || []); };
  const hName = h => h.replace(/^\((.*?) \((.*)$/, '$1 ($2)');
  const inHood = (l, h) => hoodOf(l) === h || (!hoodOf(l) && regsOf(l).includes(H2R[h]) && String(l.description || '').includes(h.split(/[ ,(]/)[0].length > 2 ? h.split(/[ ,(]/)[0] : h));
  const cntR = g => L.filter(l => regsOf(l).includes(g)).length, cntH = h => L.filter(l => inHood(l, h)).length;
  const bIn = w => 'ב' + String(w).replace(/^ה(?=(צפון|מושבה|גוש|תקווה|משתלה))/, '');
  const RMS = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7];
  filtersEl.innerHTML = `<select id="fd"><option value="">השכרה ומכירה</option><option value="rent">להשכרה</option><option value="sale">למכירה</option></select>
<select id="fa" aria-label="אזור"><option value="">כל האזורים</option>${REG.map(([g]) => `<option value="${esc(g)}">${esc(g)}${cntR(g) ? ' (' + cntR(g) + ')' : ''}</option>`).join('')}</select>
<select id="fn" aria-label="שכונה" hidden></select>
<select id="frmin" aria-label="חדרים החל מ"><option value="">חדרים: החל מ־</option>${RMS.map(r => `<option value="${r}">מ־${r}</option>`).join('')}</select>
<select id="frmax" aria-label="חדרים עד"><option value="">עד</option>${RMS.map(r => `<option value="${r}">עד ${r}</option>`).join('')}</select>
<input id="fp" inputmode="numeric" placeholder="מחיר עד ₪">
<div class="pl-fx2">${FEATS.filter(f => f !== 'חיות מחמד').map(f => `<button type="button" data-fx="${f}" aria-pressed="false">${f}</button>`).join('')}<button type="button" class="clr" data-fxclr hidden>ניקוי</button></div>`;
  const FX = new Set();
  const FRX = { 'ממ״ד': /ממ["״׳']?ד|ממ["״]?ק|מרחב מוגן/, 'מרפסת': /מרפס/, 'חניה': /חני/, 'מעלית': /מעלית/, 'מחסן': /מחסן/, 'מיזוג': /מיזוג|מזגן|ממוזג/, 'מרוהטת': /מרוהט|ריהוט מלא/, 'חיות מחמד': /חיות מחמד|בעלי חיים מותר/, 'משופצת': /משופצ|שיפוץ|חדשה|מהניילון/, 'גינה': /גינה|גן פרטי|חצר/ };
  const hasF = (l, f) => (l.features || []).includes(f) || (f === 'ממ״ד' && (l.features || []).some(x => /ממ.?ד/.test(x))) || (FRX[f] && FRX[f].test((l.description || '').replace(/(ללא|בלי|אין)\s+\S+/g, '')));
  filtersEl.addEventListener('click', e => { const b = e.target.closest('[data-fx]'); const c = e.target.closest('[data-fxclr]');
    if (b) { const f = b.dataset.fx; FX.has(f) ? FX.delete(f) : FX.add(f); b.classList.toggle('on', FX.has(f)); b.setAttribute('aria-pressed', FX.has(f)); }
    else if (c) { FX.clear(); filtersEl.querySelectorAll('[data-fx]').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); }
    else return;
    filtersEl.querySelector('[data-fxclr]').hidden = !FX.size; draw(); });
  const fa = filtersEl.querySelector('#fa'), fn = filtersEl.querySelector('#fn');
  const fillHoods = () => { const g = fa.value, H = (REG.find(x => x[0] === g) || [, []])[1]; fn.hidden = !H.length;
    fn.innerHTML = H.length ? `<option value="">כל השכונות ${esc(bIn(g))}</option>` + H.map(h => `<option value="${esc(h)}">${esc(hName(h))}${cntH(h) ? ' (' + cntH(h) + ')' : ''}</option>`).join('') : ''; };
  fa.addEventListener('input', () => { fillHoods(); });
  const q = new URLSearchParams(location.search), qa = q.get('area');
  if (qa) { const h = HAL[qa] || qa; if (H2R[h]) { fa.value = H2R[h]; fillHoods(); fn.value = h; } else { const g = (REG.find(x => x[0] === qa) || (RAL[qa] ? [RAL[qa][0]] : null)); if (g) { fa.value = g[0]; fillHoods(); } } }
  const draw = () => { const d = filtersEl.querySelector('#fd').value, a = fa.value, nh = fn.hidden ? '' : fn.value, rmin = +filtersEl.querySelector('#frmin').value || 0, rmax = +filtersEl.querySelector('#frmax').value || 0, p = +filtersEl.querySelector('#fp').value.replace(/\D/g, '');
    const F = L.filter(l => (!d || l.deal === d) && (!a || regsOf(l).includes(a)) && (!nh || inHood(l, nh)) && (!rmin || (+l.rooms || 0) >= rmin) && (!rmax || (l.rooms && +l.rooms <= rmax)) && (!p || !l.price || l.price <= p) && [...FX].every(f => hasF(l, f)));
    try { window.PN_open = openDetail; document.dispatchEvent(new CustomEvent('pn:list', { detail: F })); } catch (e) {}
    if (!L.length) { el.innerHTML = `<div class="pl-empty">עוד אין כאן מודעות. היו הראשונים לפרסם נכס, בחינם.</div>`; return; }
    if (!F.length) { const where = nh ? hName(nh) : a; el.innerHTML = `<div class="pl-empty">${where ? 'אין כרגע נכס שמתאים לסינון ' + esc(bIn(where)) + '.' : 'אין כרגע מודעות שמתאימות לסינון.'}<br><a class="pl-seek" href="index.html#seek=${encodeURIComponent(nh || a || '')}">🔎 נחפש לך${where ? ' ' + esc(bIn(where)) : ''} – השאירו פרטים</a></div>`; return; }
    if (nh) { el.innerHTML = `<div class="pl-grid">${F.map(card).join('')}</div>`; deco(); return; }
    const by = {}; F.forEach(l => (by[l.area] = by[l.area] || []).push(l));
    el.innerHTML = Object.keys(by).sort((x, y) => AREAS.indexOf(x) - AREAS.indexOf(y)).map(k => `<h3 style="font:800 26px Heebo,sans-serif;margin:30px 0 14px">${esc(k)} <small style="font-size:15px;color:var(--mut)">${by[k].length} מודעות</small></h3><div class="pl-grid">${by[k].map(card).join('')}</div>`).join(''); deco();
  };
  const deco = () => { if (!isAdm) return; el.querySelectorAll('.pl-card').forEach(c => { const l = L.find(x => x.id === c.dataset.l); if (!l) return; c.insertAdjacentHTML('afterbegin', `<button type="button" class="pl-edit" data-e="${l.id}">✏️ עריכה</button>${l.active === false ? '<span class="pl-offb">מוסתרת מהאתר</span>' : ''}`); if (l.active === false) c.querySelector('.pl-ph').classList.add('pl-off'); }); };
  if (location.hash === '#admin' && !isAdm) openLogin();
  filtersEl.addEventListener('input', draw); draw();
  const m = location.hash.match(/^#l=([0-9a-f-]{36})/); if (m) { const l = L.find(x => x.id === m[1]); l && openDetail(l); }
}

/* ---------- publish form ---------- */
function openForm(deal) {
  if (!ready()) { modal('<div class="pl-done"><div class="big">🛠️</div><h3>הפרסום העצמי עולה בקרוב</h3><p>בינתיים אפשר לשלוח לנו את פרטי הנכס בווצאפ.</p><a class="pl-go" style="text-decoration:none" href="https://wa.me/' + CFG.wa + '">שליחה בווצאפ</a></div>'); return; }
  const box = modal(`<form class="pl-form" novalidate><h3>פרסום נכס בחינם</h3><p class="s">המודעה עולה לאתר מיד, תחת האזור שלה, ומוצגת גם ללקוחות שלנו.</p>
<div class="pl-two"><label>סוג עסקה<select name="deal"><option value="rent">להשכרה</option><option value="sale">למכירה</option></select></label><label>סוג נכס<select name="kind">${KINDS.map(k => `<option>${k}</option>`).join('')}</select></label></div>
<div class="pl-two"><label>אזור *<select name="area" required><option value="">בחרו אזור</option>${AREAS.map(a => `<option>${a}</option>`).join('')}</select></label><label>רחוב<input name="street" maxlength="80" placeholder="למשל דיזנגוף"></label></div>
<div class="pl-two"><label>חדרים<input name="rooms" inputmode="decimal"></label><label>מ״ר<input name="sqm" inputmode="numeric"></label></div>
<div class="pl-two"><label>קומה<input name="floor" maxlength="30" placeholder="3 מתוך 5"></label><label>מחיר * (₪)<input name="price" inputmode="numeric" required></label></div>
<label>כניסה<input name="entry" maxlength="40" placeholder="מיידית / 1.2"></label>
<label>מה יש בנכס</label><div class="pl-fx">${FEATS.map(f => `<label><input type="checkbox" name="f" value="${f}">${f}</label>`).join('')}</div>
<label>תיאור<textarea name="description" rows="3" maxlength="1500" placeholder="כמה מילים על הנכס"></textarea></label>
<label>תמונות וסרטונים (עד 15 · עד 3 סרטונים, כל סרטון עד 50MB)</label><div class="pl-drop" tabindex="0"><b>📷🎬 לחצו להעלאת תמונות וסרטונים</b><span style="font-size:14px;color:var(--mut)">או גררו לכאן</span><input type="file" accept="image/*,video/*" multiple hidden></div><div class="pl-thumbs"></div>
<div class="pl-two"><label>שם *<input name="owner_name" maxlength="60" autocomplete="name" required></label><label>נייד *<input name="owner_phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="05X-XXXXXXX" required></label></div>
<label class="pl-ok"><input type="checkbox" name="consent" required><span>אני בעל/ת הנכס (או מורשה מטעמו) ומאשר/ת לפריים נדל״ן לפרסם את הנכס באתר ולהציג ולשווק אותו ללקוחותיה, ללא בלעדיות, ללא עלות וללא התחייבות.</span></label>
<p class="pl-err" hidden></p><button class="pl-go" type="submit">פרסום המודעה ←</button></form>`);
  const f = box.querySelector('form'), inp = box.querySelector('input[type=file]'), drop = box.querySelector('.pl-drop'), th = box.querySelector('.pl-thumbs'), err = box.querySelector('.pl-err'), go = box.querySelector('.pl-go');
  if (deal) f.deal.value = deal;
  let files = [];
  const drawT = () => { th.innerHTML = files.map((x, i) => `<div>${/^video\//.test(x.type) ? `<video muted src="${URL.createObjectURL(x)}#t=0.5"></video>` : `<img src="${URL.createObjectURL(x)}" alt="">`}<button type="button" data-i="${i}">×</button></div>`).join(''); };
  const add = l => { let big = 0; const nv = () => files.filter(x => /^video\//.test(x.type)).length; for (const x of l) { if (/^image\//.test(x.type)) files.push(x); else if (/^video\//.test(x.type)) { if (x.size > 50 * 1024 * 1024) big++; else if (nv() < 3) files.push(x); } } files = files.slice(0, 15); drawT(); if (big) alert('סרטון גדול מ-50MB לא נוסף – אפשר לקצר או לשלוח לנו בווצאפ'); };
  drop.onclick = () => inp.click(); inp.onchange = () => { add(inp.files); inp.value = ''; };
  drop.ondragover = e => { e.preventDefault(); }; drop.ondrop = e => { e.preventDefault(); add(e.dataTransfer.files); };
  th.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { files.splice(+b.dataset.i, 1); drawT(); } };
  f.onsubmit = async e => {
    e.preventDefault(); err.hidden = true;
    const ph = f.owner_phone.value.replace(/\D/g, '').replace(/^972/, '0');
    const fail = m => { err.textContent = m; err.hidden = false; go.disabled = false; go.textContent = 'פרסום המודעה ←'; };
    if (!f.area.value) return fail('בחרו אזור.');
    if (!f.price.value.replace(/\D/g, '')) return fail('נא למלא מחיר.');
    if (!f.owner_name.value.trim()) return fail('נא למלא שם.');
    if (!/^05\d{8}$/.test(ph)) return fail('נא להזין מספר נייד ישראלי תקין (05X).');
    if (!f.consent.checked) return fail('יש לאשר את תנאי הפרסום.');
    go.disabled = true;
    try {
      const photos = files.length ? await upload(files, (i, n) => go.textContent = `מעלה קובץ ${i + 1} מתוך ${n}…`) : [];
      go.textContent = 'מפרסם…';
      const num = v => v === '' ? null : Number(String(v).replace(/[^\d.]/g, '')) || null;
      const d = { p_deal: f.deal.value, p_kind: f.kind.value, p_area: f.area.value, p_street: f.street.value.trim() || null, p_rooms: num(f.rooms.value), p_sqm: num(f.sqm.value), p_floor: f.floor.value.trim() || null, p_price: num(f.price.value), p_entry: f.entry.value.trim() || null, p_features: [...f.querySelectorAll('[name=f]:checked')].map(x => x.value), p_description: f.description.value.trim() || null, p_owner_name: f.owner_name.value.trim(), p_owner_phone: ph, p_photos: photos, p_consent: true };
      const r = await create(d);
      const link = `${CFG.site}/rent.html#l=${r.id}`, dlink = `${CFG.site}/rent.html?del=${r.id}&t=${r.del_token}`;
      box.innerHTML = `<button class="pl-x" aria-label="סגירה">×</button><div class="pl-done"><div class="big">🎉</div><h3 style="font:800 28px Heebo,sans-serif;margin:0">המודעה באוויר!</h3><p>המודעה פורסמה באתר תחת <b>${esc(d.p_area)}</b>, ואנחנו כבר מציגים אותה ללקוחות שמחפשים בדיוק כזה.</p><a class="pl-go" style="text-decoration:none" href="${link}">לצפייה במודעה</a><p style="font-size:14px;margin:6px 0 0">שמרו את הקישור הזה. דרכו תוכלו להוריד את המודעה כשהנכס יושכר:</p><code>${esc(dlink)}</code><a class="pl-own" style="padding:12px;border-radius:12px;text-decoration:none;font-weight:800" target="_blank" rel="noopener" href="https://wa.me/${CFG.wa}?text=${encodeURIComponent('היי, פרסמתי עכשיו נכס באתר: ' + link)}">💬 שלחו לנו עוד תמונות בווצאפ</a></div>`;
    } catch (x) { fail(/phone limit/.test(x.message) ? 'לא ניתן לפרסם נכס נוסף ממספר זה. לעזרה, דברו איתנו.' : 'משהו השתבש בפרסום. נסו שוב, או שלחו לנו בווצאפ.'); }
  };
}

/* ---------- delete link (from owner or from the office notification) ---------- */
async function handleDelete() {
  const q = new URLSearchParams(location.search); const id = q.get('del'), t = q.get('t'); if (!id || !t || !ready()) return;
  const box = modal(`<div class="pl-done"><div class="big">🗑️</div><h3 style="font:800 26px Heebo,sans-serif;margin:0">להוריד את המודעה מהאתר?</h3><p>אחרי ההסרה היא לא תוצג יותר באתר.</p><button class="pl-go" id="pld">כן, להסיר את המודעה</button></div>`);
  box.querySelector('#pld').onclick = async () => { const ok = await del(id, t); box.querySelector('.pl-done').innerHTML = ok ? '<div class="big">✅</div><h3 style="margin:0">המודעה הוסרה.</h3>' : '<div class="big">⚠️</div><h3 style="margin:0">לא הצלחנו להסיר. ייתכן שהקישור שגוי או שהמודעה כבר הוסרה.</h3>'; history.replaceState(null, '', location.pathname); };
}

window.PrimeListings = { openForm, mountPreview, mountBoard, handleDelete, ready, AREAS };
document.addEventListener('click', e => { const b = e.target.closest('[data-publish]'); if (b) { e.preventDefault(); e.stopPropagation(); openForm(b.dataset.publish || undefined); } }, true);
})();
