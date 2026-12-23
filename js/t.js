/* Prime Nadlan – light visit & click counter (Supabase site_events, no cookies) */
(() => {
  const U = 'https://wvcfwcxoipbuvkjwhmvk.supabase.co/rest/v1/site_events';
  const K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2Z3Y3hvaXBidXZrandobXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MTQ2MjUsImV4cCI6MjExMjM5MDYyNX0.RW8MlP1WIjIqf1IA_e7RcVRArp56ePENaDQYs0J4AsY';
  if (!/github\.io$|primenadlan\.co\.il$/.test(location.hostname)) return; // only the live site counts
  let s; try { s = sessionStorage.getItem('pn_s') || Math.random().toString(36).slice(2, 12); sessionStorage.setItem('pn_s', s); } catch (e) { s = 'x'; }
  const mob = matchMedia('(max-width:760px)').matches;
  let ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; if (ref === location.hostname) ref = ''; } catch (e) {}
  // 23.12: a personal page's address holds the client's secret key (/c/<key>.html) — never store it; record the page type only
  const PAGE = location.pathname.replace(/^\/c\/[A-Za-z0-9_-]{6,}\.html$/, '/c/*').slice(0, 200);
  const q = new URLSearchParams(location.search);
  // 23.12: a client code in a public apartment link (?c=) is no longer used to attribute visits (forwarded links make it unreliable)
  const src = (q.get('utm_source') || q.get('src') || '').slice(0, 60);
  const fbc = /^fb-/i.test(src) ? src.slice(3).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) : '';
  // 23.12: a form-failure event that could not be delivered (device offline) waits in this browser and is sent once when the
  // connection is back (or on the next visit). Only the technical event is kept: page + failure code, never the form's details.
  const QK = 'pn_q', LK = 'pn_q_lock';
  const qget = () => { try { const a = JSON.parse(localStorage.getItem(QK) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const qset = a => { try { a.length ? localStorage.setItem(QK, JSON.stringify(a.slice(-10))) : localStorage.removeItem(QK); } catch (e) {} };
  const qadd = b => { const now = Date.now(), a = qget().filter(x => now - (x.t || 0) < 7 * 864e5);
    if (!a.some(x => x.b.item === b.item && x.b.page === b.page && now - x.t < 10 * 60e3)) a.push({ t: now, b }); qset(a); }; // same failure within 10 min = once
  const post = b => fetch(U, { method: 'POST', keepalive: true, headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(b) })
    .then(r => { if (!r.ok && r.status >= 500) throw r.status; });
  const send = (ev, item) => {
    const b = { ev, page: PAGE, ref: ref.slice(0, 120), src, mob, sess: s, item: item ? String(item).slice(0, 80) : null };
    const keep = ev === 'form' && b.item && b.item.indexOf('fail:') === 0;
    if (keep && navigator.onLine === false) { qadd(b); return; }
    try { post(b).catch(() => { if (keep) qadd(b); }); } catch (e) { if (keep) qadd(b); }
  };
  const flush = () => {
    if (navigator.onLine === false) return;
    let lk = 0; try { lk = +localStorage.getItem(LK) || 0; } catch (e) {}
    if (Date.now() - lk < 15e3) { setTimeout(flush, 16e3 - (Date.now() - lk)); return; } // another tab is sending (or a closed tab left a lock): try again when it expires
    const a = qget(); if (!a.length) return;
    try { localStorage.setItem(LK, String(Date.now())); } catch (e) {}
    // an event leaves the queue only after the server confirmed it; if the page closes mid-send it stays for next time
    Promise.all(a.map(x => post(x.b).then(() => qset(qget().filter(y => y.t !== x.t)), () => {})))
      .finally(() => { try { localStorage.removeItem(LK); } catch (e) {} });
  };
  window.addEventListener('online', flush);
  window.pnTrack = send;
  flush();
  send('view');
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href') || '';
    const it = a.dataset.item || (location.hash.match(/l=([0-9a-f-]{8})/) || [])[1] || '';
    if (fbc && /wa\.me/.test(h) && h.indexOf(encodeURIComponent(fbc)) < 0) { try { const u = new URL(a.href); const t = u.searchParams.get('text') || 'היי, אני פונה לגבי המודעה'; u.searchParams.set('text', t + ' (מודעה ' + fbc + ')'); a.href = u.toString(); } catch (x) {} }
    if (/\/d\/[a-z]\d+\.html/.test(h)) return; // 23.12: apartment clicks are not inserted directly (see proposals/card_view_design)
    if (/wa\.me|whatsapp/.test(h)) send('wa', it); else if (/^tel:/.test(h)) send('tel', it); else if (/^sms:/.test(h)) send('sms', it);
  }, true);
})();
