/* Prime Nadlan – personal page loader (29.12 v1.4). Cards and name come from Supabase by key; nothing about the client is in the public files. */
(() => {
  const U = 'https://wvcfwcxoipbuvkjwhmvk.supabase.co/rest/v1/rpc/';
  const K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2Z3Y3hvaXBidXZrandobXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MTQ2MjUsImV4cCI6MjExMjM5MDYyNX0.RW8MlP1WIjIqf1IA_e7RcVRArp56ePENaDQYs0J4AsY';
  const H = { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' };
  const q = new URLSearchParams(location.search);
  const m = location.pathname.match(/\/c\/([A-Za-z0-9_-]{11,64})\.html$/);
  const key = (m && m[1] !== 'p') ? m[1] : (q.get('k') || '').replace(/[^A-Za-z0-9_-]/g, '');
  let NAME = '';
  const fb = (k, kind, r, t) => { try { fetch(U + 'log_feedback', { method: 'POST', keepalive: true, headers: H, body: JSON.stringify({ p_tok: key, p_pid: k, p_kind: kind, p_reason: r || null, p_page: (NAME ? NAME + ' · ' : '') + (t || '') }) }); } catch (e) {} };
  const box = document.getElementById('cards');
  const fail = msg => { const e = document.querySelector('.empty'); if (e) { e.textContent = msg; e.hidden = false; } const ld = document.getElementById('ld'); if (ld) ld.remove(); };

  /* 29.12 (איתמר): "רוצה לראות" פותח יומן (יום ושעה, כל 20 דקות) ו"שאלה על הדירה" — נשמרים אצל פריים נדל״ן לפי המפתח, בלי ווטסאפ */
  const DN = ['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
  const ilDst = (y, m, d) => { const f = new Date(Date.UTC(y, 2, 31)); f.setUTCDate(31 - ((f.getUTCDay() + 2) % 7)); const o = new Date(Date.UTC(y, 9, 31)); o.setUTCDate(31 - o.getUTCDay()); const x = Date.UTC(y, m, d); return x >= f.getTime() && x < o.getTime(); };
  const ilOff = (y, m, d) => ilDst(y, m, d) ? 180 : 120;
  const ilToday = () => { const n = new Date(Date.now() + 120 * 60000); let y = n.getUTCFullYear(), m = n.getUTCMonth(), d = n.getUTCDate(); const nn = new Date(Date.now() + ilOff(y, m, d) * 60000); return [nn.getUTCFullYear(), nn.getUTCMonth(), nn.getUTCDate(), nn.getUTCHours() * 60 + nn.getUTCMinutes()]; };
  const shabbatOut = (y, m, d) => { const rad = Math.PI / 180, lat = 32.0853, lng = 34.7818; const N = Math.round((Date.UTC(y, m, d) - Date.UTC(y, 0, 0)) / 864e5); const g = 2 * Math.PI / 365 * (N - 1 + 0.5);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    const ha = Math.acos(Math.cos((90 + 8.5) * rad) / (Math.cos(lat * rad) * Math.cos(de)) - Math.tan(lat * rad) * Math.tan(de)) / rad; return 720 - 4 * (lng - ha) - eq + ilOff(y, m, d); };
  const slotsFor = (y, m, d) => { const w = new Date(Date.UTC(y, m, d)).getUTCDay(); let a, b; if (w <= 4) { a = 540; b = 1140; } else if (w === 5) { a = 540; b = 780; } else { a = Math.ceil((shabbatOut(y, m, d) + 60) / 20) * 20; b = 1230; } const r = []; for (let x = a; x < b; x += 20) r.push(x); return r; };
  const hhmm = x => String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
  const QS = ['מקלט / ממ״ד', 'מעלית', 'חניה', 'בעלי חיים', 'מועד כניסה', 'חשבונות וארנונה', 'ריהוט'];
  function sendAsk(body) { return fetch(U + 'log_client_ask', { method: 'POST', headers: H, body: JSON.stringify(Object.assign({ p_key: key }, body)) }).then(r => r.ok ? r.json() : 'err').catch(() => 'err'); }
  function waFallback(k, t, txt) { return 'https://wa.me/972552409773?text=' + encodeURIComponent('היי איתמר, לגבי הדירה ב' + t + ' (קוד ' + k + '): ' + txt); }
  function openSheet(card, k, t, kind) {
    const inn = card.querySelector('.in') || card; let sh = inn.querySelector('.sheet');
    if (sh && sh.dataset.kind === kind) { sh.remove(); return; } if (sh) sh.remove();
    sh = document.createElement('div'); sh.className = 'sheet'; sh.dataset.kind = kind; inn.appendChild(sh);
    if (kind === 'see') {
      sh.innerHTML = '<h3>מתי נוח לך לראות את הדירה?</h3><div class="days"></div><div class="slots"></div><button type="button" class="btn wa go" disabled>קבע לי צפייה</button><div class="ok" hidden></div>';
      const [ty, tm, td, tnow] = ilToday(); let pick = null;
      for (let i = 0; i <= 10; i++) { const dt = new Date(Date.UTC(ty, tm, td + i)); const y = dt.getUTCFullYear(), m = dt.getUTCMonth(), d = dt.getUTCDate(); let S = slotsFor(y, m, d); if (i === 0) S = S.filter(x => x >= tnow + 120); if (!S.length) continue;
        const w = dt.getUTCDay(); const b = document.createElement('button'); b.type = 'button'; b.innerHTML = (i === 0 ? 'היום' : i === 1 ? 'מחר' : (w === 6 ? 'מוצ״ש' : 'יום ' + DN[w])) + '<small>' + d + '.' + (m + 1) + '</small>';
        b.addEventListener('click', () => { sh.querySelectorAll('.days button').forEach(x => x.classList.toggle('on', x === b)); const sl = sh.querySelector('.slots'); sl.innerHTML = ''; pick = null; sh.querySelector('.go').disabled = true;
          S.forEach(x => { const s = document.createElement('button'); s.type = 'button'; s.textContent = hhmm(x); s.addEventListener('click', () => { sl.querySelectorAll('button').forEach(z => z.classList.toggle('on', z === s)); const off = ilOff(y, m, d);
            pick = { iso: new Date(Date.UTC(y, m, d, 0, x - off)).toISOString(), txt: (w === 6 ? 'מוצ״ש' : 'יום ' + DN[w]) + ' ' + d + '.' + (m + 1) + ' · ' + hhmm(x) }; sh.querySelector('.go').disabled = false; }); sl.appendChild(s); }); });
        sh.querySelector('.days').appendChild(b); }
      sh.querySelector('.go').addEventListener('click', ev => { if (!pick) return; const go = ev.currentTarget; go.disabled = true; go.textContent = 'שולח…';
        sendAsk({ p_pid: k, p_kind: 'see', p_slot: pick.iso, p_slot_txt: pick.txt, p_qs: null, p_text: null }).then(r => { const ok = sh.querySelector('.ok'); ok.hidden = false;
          if (r === 'ok') { fb(k, 'see', pick.txt, t); ok.textContent = 'מעולה! ביקשת צפייה ב' + pick.txt + '. נתאם מול בעל הדירה ונחזור אליך בווטסאפ לאישור.'; go.remove(); sh.querySelector('.days').remove(); sh.querySelector('.slots').remove(); }
          else { ok.innerHTML = 'לא הצלחנו לשמור כרגע. <a href="' + waFallback(k, t, 'אשמח לראות את הדירה ב' + pick.txt) + '">שלחו לנו בווטסאפ</a>'; go.disabled = false; go.textContent = 'קבע לי צפייה'; } }); });
    } else {
      sh.innerHTML = '<h3>מה תרצה לדעת על הדירה?</h3><div class="qs"></div><textarea maxlength="500" placeholder="שאלה אחרת (לא חובה)"></textarea><button type="button" class="btn wa go">שלח שאלה</button><div class="ok" hidden></div>';
      QS.forEach(q => { const l = document.createElement('label'); const c = document.createElement('input'); c.type = 'checkbox'; c.value = q; l.appendChild(c); l.appendChild(document.createTextNode(q)); sh.querySelector('.qs').appendChild(l); });
      sh.querySelector('.go').addEventListener('click', ev => { const qs = [...sh.querySelectorAll('.qs input:checked')].map(c => c.value); const tx = sh.querySelector('textarea').value.trim(); const ok = sh.querySelector('.ok');
        if (!qs.length && !tx) { ok.hidden = false; ok.textContent = 'סמנו שאלה או כתבו שאלה משלכם.'; return; } const go = ev.currentTarget; go.disabled = true; go.textContent = 'שולח…';
        sendAsk({ p_pid: k, p_kind: 'ask', p_slot: null, p_slot_txt: null, p_qs: qs, p_text: tx || null }).then(r => { ok.hidden = false;
          if (r === 'ok') { ok.textContent = 'קיבלנו! נבדוק ונחזור אליך עם תשובה בווטסאפ.'; go.remove(); sh.querySelector('.qs').remove(); sh.querySelector('textarea').remove(); }
          else { ok.innerHTML = 'לא הצלחנו לשמור כרגע. <a href="' + waFallback(k, t, [...qs, tx].filter(Boolean).join(', ')) + '">שלחו לנו בווטסאפ</a>'; go.disabled = false; go.textContent = 'שלח שאלה'; } }); });
    }
    sh.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function init() {
    const cs = [...document.querySelectorAll('article.card')];
    const hs = location.hash.match(/s=([\w.]+)/);
    if (hs) { const ks = hs[1].split('.'); cs.forEach(c => c.style.display = 'none'); ks.forEach(k => { const c = cs.find(x => x.dataset.k === k); if (c) { c.style.display = ''; box.appendChild(c); } }); }
    const hm = document.querySelector('.home'); if (hm) box.appendChild(hm);
    const ft = document.querySelector('.foot'); if (ft) box.appendChild(ft);
    if (!cs.some(c => c.style.display !== 'none')) { const e = document.querySelector('.empty'); if (e) e.hidden = false; }
    // 24.12: opening an apartment from the personal page is attributed to the client on the server (key verified there, never stored)
    cs.forEach(a => a.querySelectorAll('a[href^="/d/"]').forEach(x => x.addEventListener('click', () => { const pid = (x.getAttribute('href').match(/^\/d\/([a-z][0-9a-z]{1,15})\.html/) || [])[1]; if (!pid) return;
      try { fetch(U + 'log_client_click', { method: 'POST', keepalive: true, headers: H, body: JSON.stringify({ p_key: key, p_pid: pid }) }); } catch (e) {} })));
    cs.forEach(a => { const k = a.dataset.k, t = (a.querySelector('h2') || {}).textContent || '';
      const y = a.querySelector('[data-fb=see]'); if (y) y.addEventListener('click', ev => { ev.preventDefault(); openSheet(a, k, t, 'see'); });
      const acts = a.querySelector('.acts'); if (acts && !acts.querySelector('[data-q]')) { const qb = document.createElement('button'); qb.type = 'button'; qb.className = 'btn ol'; qb.dataset.q = '1'; qb.textContent = 'שאלה על הדירה'; qb.addEventListener('click', () => openSheet(a, k, t, 'ask')); (y && y.nextSibling) ? acts.insertBefore(qb, y.nextSibling) : acts.appendChild(qb); }
      const l = a.querySelector('[data-fb=like]'); if (l) l.addEventListener('click', () => { if (l.classList.contains('on')) return; fb(k, 'like', '', t); l.classList.add('on'); l.textContent = '👍 סימנתי, תודה!'; }); });
    document.querySelectorAll('select[data-c]').forEach(s => s.addEventListener('change', () => { if (!s.value) return; fb(s.dataset.c, 'no', s.value, s.dataset.t);
      location.href = 'https://wa.me/972552409773?text=' + encodeURIComponent('היי איתמר, לגבי הדירה ב' + s.dataset.t + ' (קוד ' + s.dataset.c + '): לא מתאים לי כי ' + s.value + '.'); s.value = ''; }));
  }
  if (!key) return fail('הקישור לא תקין. כתבו לי בווצאפ ואשלח קישור חדש.');
  fetch(U + 'get_client_page', { method: 'POST', headers: H, body: JSON.stringify({ p_key: key }) })
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      const ld = document.getElementById('ld'); if (ld) ld.remove();
      if (d && d.revoked) return fail('הקישור הזה הוחלף בקישור חדש ומאובטח. כתבו לי בווצאפ ואשלח לכם אותו מיד 🙂'.replace(' 🙂',''));
      if (!d || d.busy) return fail(d && d.busy ? 'יש עומס רגעי. נסו שוב בעוד דקה.' : 'הקישור לא נמצא. כתבו לי בווצאפ ואשלח קישור מעודכן.');
      NAME = d.name || '';
      const h1 = document.querySelector('h1'); if (h1 && NAME) h1.textContent = 'היי ' + NAME + ', אלה הדירות שבחרנו בשבילך';
      const nt = document.querySelector('p.note'); if (nt && d.note) nt.textContent = d.note;
      const cta = document.querySelector('.cta a'); if (cta && NAME) cta.href = 'https://wa.me/972552409773?text=' + encodeURIComponent('היי איתמר, זה ' + NAME + '. ');
      box.insertAdjacentHTML('beforeend', (d.cards || []).join(''));
      init();
    })
    .catch(() => fail('לא הצלחנו לטעון את הדירות כרגע. נסו לרענן, או כתבו לי בווצאפ.'));
})();
