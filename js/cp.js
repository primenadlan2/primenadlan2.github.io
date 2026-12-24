/* Prime Nadlan – personal page loader (24.12 v1.3). Cards and name come from Supabase by key; nothing about the client is in the public files. */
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
      const y = a.querySelector('[data-fb=see]'); if (y) y.addEventListener('click', () => fb(k, 'see', '', t));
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
      const h1 = document.querySelector('h1'); if (h1 && NAME) h1.textContent = 'היי ' + NAME + ', אלה הדירות שבחרתי בשבילך';
      const nt = document.querySelector('p.note'); if (nt && d.note) nt.textContent = d.note;
      const cta = document.querySelector('.cta a'); if (cta && NAME) cta.href = 'https://wa.me/972552409773?text=' + encodeURIComponent('היי איתמר, זה ' + NAME + '. ');
      box.insertAdjacentHTML('beforeend', (d.cards || []).join(''));
      init();
    })
    .catch(() => fail('לא הצלחנו לטעון את הדירות כרגע. נסו לרענן, או כתבו לי בווצאפ.'));
})();
