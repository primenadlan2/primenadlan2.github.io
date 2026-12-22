/* Prime Nadlan – light visit & click counter (Supabase site_events, no cookies) */
(() => {
  const U = 'https://wvcfwcxoipbuvkjwhmvk.supabase.co/rest/v1/site_events';
  const K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2Z3Y3hvaXBidXZrandobXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MTQ2MjUsImV4cCI6MjExMjM5MDYyNX0.RW8MlP1WIjIqf1IA_e7RcVRArp56ePENaDQYs0J4AsY';
  if (!/github\.io$|primenadlan\.co\.il$/.test(location.hostname)) return; // only the live site counts
  let s; try { s = sessionStorage.getItem('pn_s') || Math.random().toString(36).slice(2, 12); sessionStorage.setItem('pn_s', s); } catch (e) { s = 'x'; }
  const mob = matchMedia('(max-width:760px)').matches;
  let ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; if (ref === location.hostname) ref = ''; } catch (e) {}
  const q = new URLSearchParams(location.search);
  const cc = (q.get('c') || '').replace(/[^A-Za-z0-9_]/g, '').slice(0, 20);
  const src = (q.get('utm_source') || q.get('src') || (cc ? 'c-' + cc : '')).slice(0, 60);
  const fbc = /^fb-/i.test(src) ? src.slice(3).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) : '';
  const send = (ev, item) => {
    try {
      fetch(U, { method: 'POST', keepalive: true, headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ ev, page: location.pathname.slice(0, 200), ref: ref.slice(0, 120), src, mob, sess: s, item: item ? String(item).slice(0, 80) : null }) }).catch(() => {});
    } catch (e) {}
  };
  window.pnTrack = send;
  send('view');
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href') || '';
    const it = a.dataset.item || (location.hash.match(/l=([0-9a-f-]{8})/) || [])[1] || '';
    if (fbc && /wa\.me/.test(h) && h.indexOf(encodeURIComponent(fbc)) < 0) { try { const u = new URL(a.href); const t = u.searchParams.get('text') || 'היי, אני פונה לגבי המודעה'; u.searchParams.set('text', t + ' (מודעה ' + fbc + ')'); a.href = u.toString(); } catch (x) {} }
    const dm = h.match(/\/d\/([a-z]\d+)\.html/); if (dm) { send('card', dm[1]); return; }
    if (/wa\.me|whatsapp/.test(h)) send('wa', it); else if (/^tel:/.test(h)) send('tel', it); else if (/^sms:/.test(h)) send('sms', it);
  }, true);
})();
