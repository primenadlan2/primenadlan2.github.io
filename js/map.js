/* Prime Nadlan – listings map (area-level positions only, never an exact address) */
(() => {
  const C = {
    'לב העיר': [32.0700, 34.7740], 'מרכז העיר': [32.0790, 34.7745], 'כרם התימנים': [32.0690, 34.7665], 'נווה צדק': [32.0605, 34.7655],
    'מונטיפיורי': [32.0655, 34.7805], 'פלורנטין': [32.0565, 34.7690], 'הצפון הישן': [32.0855, 34.7755], 'הצפון החדש': [32.0905, 34.7835],
    'כיכר המדינה': [32.0870, 34.7890], 'בבלי': [32.0960, 34.7985], 'רמת אביב': [32.1150, 34.8000], 'נווה אביבים': [32.1190, 34.7965],
    'צהלה': [32.1150, 34.8330], 'הדר יוסף': [32.1100, 34.8250], 'תכנית ל': [32.1040, 34.8070], 'רמת החייל': [32.1130, 34.8400],
    'תל ברוך': [32.1225, 34.8150], 'נחלת יצחק': [32.0710, 34.7990], 'יד אליהו': [32.0590, 34.7935], 'יפו': [32.0520, 34.7560],
    'רמת גן': [32.0830, 34.8130], 'משרדים': [32.0720, 34.7940], 'אחר': [32.0800, 34.7800]
  };
  // מיקום מדויק יותר לפי שכונה/פרויקט שמופיעים במודעה (20.12). דירות – רק ברמת שכונה, אף פעם לא כתובת.
  const SPOTS = [
    [/בית טויוטה|מגדל טויוטה/, [32.0656, 34.7922], 1],
    [/יגאל אלון\s*126/, [32.0744, 34.7956], 1],
    [/סי אנד סאן|sea\s*&?\s*sun/i, [32.1372, 34.7930], 0],
    [/רמת אפעל/, [32.0474, 34.8349], 0],
    [/חרוזים/, [32.0905, 34.8040], 0],
    [/הראשונים/, [32.0815, 34.8036], 0],
    [/רמת אביב ג|רמת אביב ג'/, [32.1267, 34.8005], 0],
    [/רמת אביב החדשה/, [32.1180, 34.7920], 0]
  ];
  const spot = l => { const t = [l.street, l.title, l.description].filter(Boolean).join(' '); for (const [re, p, exact] of SPOTS) if (re.test(t)) return [p, exact]; return null; };
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
  const nis = n => n ? Number(n).toLocaleString('he-IL') + ' ₪' : 'לפי פנייה';
  let map = null, layer = null, first = true;
  const draw = L => {
    const box = document.getElementById('pnMap'); if (!box || !window.L) return;
    if (!map) {
      map = window.L.map(box, { scrollWheelZoom: false, attributionControl: true }).setView([32.085, 34.79], 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap' }).addTo(map);
      layer = window.L.layerGroup().addTo(map);
    }
    layer.clearLayers(); const pts = [];
    L.forEach(l => {
      const sp = spot(l); const c = sp ? sp[0] : (C[l.area] || C['אחר']); const h = hash(l.id);
      const j = sp && sp[1] ? .0004 : .0025; // משרדים – על הבניין; דירות – פיזור קטן בתוך השכונה
      const p = [c[0] + ((h % 100) / 100 - .5) * j, c[1] + (((h >> 8) % 100) / 100 - .5) * j];
      const ic = window.L.divIcon({ className: '', html: `<span class="pnpin${l.deal === 'sale' ? ' sale' : ''}">${l.deal === 'sale' ? 'למכירה' : nis(l.price)}</span>`, iconSize: null });
      const m = window.L.marker(p, { icon: ic, title: `${l.kind || 'דירה'} ${l.rooms ? l.rooms + ' חד׳ ' : ''}ב${l.area}` });
      m.on('click', () => window.PN_open && window.PN_open(l)); m.addTo(layer); pts.push(p);
    });
    if (pts.length && first) { map.fitBounds(pts, { padding: [30, 30], maxZoom: 14 }); first = false; }
  };
  document.addEventListener('pn:list', e => draw(e.detail || []));
  document.addEventListener('DOMContentLoaded', () => {
    const t = document.getElementById('pnMapT'), b = document.getElementById('pnMap');
    if (t && b) t.addEventListener('click', () => { const h = b.style.display === 'none'; b.style.display = h ? '' : 'none'; t.textContent = h ? 'הסתרת המפה' : 'הצגת המפה'; if (h && map) map.invalidateSize(); });
  });
})();
