/* Prime Nadlan – owner listings (Supabase + ntfy). Shared by index.html and rent.html */
(() => {
const CFG = {
  url: 'https://wvcfwcxoipbuvkjwhmvk.supabase.co',
  anon: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2Z3Y3hvaXBidXZrandobXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MTQ2MjUsImV4cCI6MjExMjM5MDYyNX0.RW8MlP1WIjIqf1IA_e7RcVRArp56ePENaDQYs0J4AsY',
  site: 'https://primenadlan2.github.io',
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
.pl-x{position:absolute;top:10px;inset-inline-end:12px;z-index:3;background:rgba(255,255,255,.9);border:0;width:38px;height:38px;border-radius:50%;font-size:22px;cursor:pointer}
.pl-gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:4px;background:#111}
.pl-gal img{flex:0 0 100%;height:min(56vh,460px);object-fit:cover;scroll-snap-align:center}.pl-gal video{flex:0 0 100%;height:min(56vh,460px);object-fit:contain;background:#000;scroll-snap-align:center}.pl-ph video{width:100%;height:100%;object-fit:cover;display:block}.pl-thumbs video{width:100%;height:100%;object-fit:cover}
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
.pl-filters select,.pl-filters input{font:inherit;font-size:15px;padding:10px 12px;border-radius:999px;border:1px solid var(--line,#e6e1d7);background:var(--card,#fff);color:var(--ink,#16181d)}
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
function inquiry(id, via) { try { fetch(`${CFG.url}/rest/v1/rpc/log_inquiry`, { method: 'POST', keepalive: true, headers: { ...H(), 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id, p_via: via }) }).catch(() => {}); } catch (e) {} }

/* ---------- views ---------- */
const isVid = u => /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(String(u || ''));
const pics = l => (l.photos || []).filter(u => !isVid(u)), vids = l => (l.photos || []).filter(isVid);
const title = l => `${esc(l.kind || 'דירה')}${l.rooms ? ' ' + esc(l.rooms) + ' חד׳' : ''} · ${esc(l.area)}`;
const card = l => `<article class="pl-card" data-l="${l.id}"><div class="pl-ph">${pics(l)[0] ? `<img loading="lazy" src="${esc(pics(l)[0])}" alt="${title(l)}">` : (vids(l)[0] ? `<video muted playsinline preload="metadata" src="${esc(vids(l)[0])}#t=0.5"></video>` : '')}<span class="pl-badge">${l.deal === 'sale' ? 'למכירה' : 'להשכרה'}</span>${(l.photos || []).length > 1 || vids(l).length ? `<span class="pl-cnt">${pics(l).length ? '📷 ' + pics(l).length : ''}${vids(l).length ? ' 🎬 ' + vids(l).length : ''}</span>` : ''}</div>
<div class="pl-b"><span class="a">${title(l)}</span><span class="m">${[l.street && esc(l.street), l.sqm && esc(l.sqm) + ' מ״ר', l.floor && 'קומה ' + esc(l.floor)].filter(Boolean).join(' · ')}</span><span class="p">${nis(l.price)}</span><span class="d">פורסם ${ago(l.created_at)}</span></div></article>`;
let CACHE = [];
function openDetail(l) {
  const link = `${CFG.site}/rent.html#l=${l.id}`;
  const wa = `היי, אני מתעניין/ת ב${l.kind || 'דירה'}${l.rooms ? ' ' + l.rooms + ' חד׳' : ''} ב${l.area}${l.street ? ', ' + l.street : ''} (${nis(l.price)}) שראיתי באתר. אפשר פרטים ותיאום צפייה?\n${link}`;
  history.replaceState(null, '', '#l=' + l.id);
  modal(`${l.photos && l.photos.length ? `<div class="pl-gal">${vids(l).concat(pics(l)).map(p => isVid(p) ? `<video controls playsinline preload="metadata" src="${esc(p)}#t=0.5"></video>` : `<img src="${esc(p)}" alt="">`).join('')}</div>` : ''}
<div class="pl-in"><h3>${title(l)}</h3><div style="font:800 24px Heebo,sans-serif;color:var(--gold,#b8945a)">${nis(l.price)}${l.deal === 'rent' && l.price ? ' <small style="font-size:15px;color:var(--mut)">לחודש</small>' : ''}</div>
<div class="pl-chips">${[l.street, l.sqm && l.sqm + ' מ״ר', l.floor && 'קומה ' + l.floor, l.entry && 'כניסה ' + l.entry, ...(l.features || [])].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div>
${l.description ? `<p style="white-space:pre-line;line-height:1.7;margin:8px 0 0">${esc(l.description)}</p>` : ''}
<p style="font-size:13px;color:var(--mut);margin:12px 0 0">פורסם ${ago(l.created_at)}</p>
<div class="pl-acts"><a class="pl-own" data-n="call" href="tel:${CFG.tel}">📞 לפרטים ותיאום צפייה</a>
<a class="pl-pri" data-n="wa" target="_blank" rel="noopener" href="https://wa.me/${CFG.wa}?text=${encodeURIComponent(wa)}">💬 שליחת הודעה</a></div></div>`);
  md.querySelectorAll('[data-n]').forEach(a => a.addEventListener('click', () => inquiry(l.id, a.dataset.n)));
}
function bind(root) { root.addEventListener('click', e => { const c = e.target.closest('[data-l]'); if (c) { const l = CACHE.find(x => x.id === c.dataset.l); l && openDetail(l); } }); }

async function mountPreview(el, n = 6) {
  bind(el);
  try { const L = await list(n); CACHE = CACHE.concat(L);
    el.innerHTML = L.length ? `<div class="pl-grid">${L.map(card).join('')}</div>` : `<div class="pl-empty">עוד אין כאן מודעות. היו הראשונים לפרסם, בחינם.</div>`;
  } catch (e) { el.innerHTML = `<div class="pl-empty">לא הצלחנו לטעון את המודעות כרגע.</div>`; }
}
async function mountBoard(el, filtersEl) {
  bind(el);
  let L = [];
  try { L = await list(500); CACHE = L; } catch (e) { el.innerHTML = `<div class="pl-empty">לא הצלחנו לטעון את המודעות כרגע.</div>`; return; }
  const areasHere = [...new Set(L.map(l => l.area))];
  filtersEl.innerHTML = `<select id="fd"><option value="">השכרה ומכירה</option><option value="rent">להשכרה</option><option value="sale">למכירה</option></select>
<select id="fa"><option value="">כל האזורים</option>${AREAS.filter(a => areasHere.includes(a)).map(a => `<option>${a}</option>`).join('')}</select>
<select id="fr"><option value="">כל החדרים</option><option value="1">1-1.5</option><option value="2">2-2.5</option><option value="3">3-3.5</option><option value="4">4+</option></select>
<input id="fp" inputmode="numeric" placeholder="מחיר עד ₪">`;
  const q = new URLSearchParams(location.search); if (q.get('area')) filtersEl.querySelector('#fa').value = q.get('area');
  const draw = () => { const d = filtersEl.querySelector('#fd').value, a = filtersEl.querySelector('#fa').value, r = filtersEl.querySelector('#fr').value, p = +filtersEl.querySelector('#fp').value.replace(/\D/g, '');
    const F = L.filter(l => (!d || l.deal === d) && (!a || l.area === a) && (!r || (r === '4' ? l.rooms >= 4 : Math.floor(l.rooms || 0) === +r)) && (!p || !l.price || l.price <= p));
    if (!L.length) { el.innerHTML = `<div class="pl-empty">עוד אין כאן מודעות. היו הראשונים לפרסם נכס, בחינם.</div>`; return; }
    if (!F.length) { el.innerHTML = `<div class="pl-empty">אין כרגע מודעות שמתאימות לסינון.</div>`; return; }
    if (a) { el.innerHTML = `<div class="pl-grid">${F.map(card).join('')}</div>`; return; }
    const by = {}; F.forEach(l => (by[l.area] = by[l.area] || []).push(l));
    el.innerHTML = Object.keys(by).sort((x, y) => AREAS.indexOf(x) - AREAS.indexOf(y)).map(k => `<h3 style="font:800 26px Heebo,sans-serif;margin:30px 0 14px">${esc(k)} <small style="font-size:15px;color:var(--mut)">${by[k].length} מודעות</small></h3><div class="pl-grid">${by[k].map(card).join('')}</div>`).join('');
  };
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
<label class="pl-ok"><input type="checkbox" name="consent" checked><span>אני בעל/ת הנכס (או מורשה מטעמו) ומאשר/ת לפריים נדל״ן לפרסם את הנכס באתר ולהציג ולשווק אותו ללקוחותיה, ללא בלעדיות, ללא עלות וללא התחייבות.</span></label>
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
