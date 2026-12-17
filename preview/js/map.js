/* Prime Nadlan – listings map (area-level positions only, never an exact address) */
(() => {
  const C = {
    'לב העיר': [32.0700, 34.7740], 'מרכז העיר': [32.0760, 34.7770], 'כרם התימנים': [32.0680, 34.7660], 'נווה צדק': [32.0610, 34.7650],
    'מונטיפיורי': [32.0650, 34.7790], 'פלורנטין': [32.0565, 34.7690], 'הצפון הישן': [32.0850, 34.7730], 'הצפון החדש': [32.0920, 34.7850],
    'כיכר המדינה': [32.0870, 34.7900], 'בבלי': [32.0960, 34.7930], 'רמת אביב': [32.1130, 34.8010], 'נווה אביבים': [32.1180, 34.7980],
    'צהלה': [32.1150, 34.8330], 'הדר יוסף': [32.1100, 34.8250], 'תכנית ל': [32.1040, 34.8070], 'רמת החייל': [32.1130, 34.8400],
    'תל ברוך': [32.1230, 34.7930], 'נחלת יצחק': [32.0700, 34.7990], 'יד אליהו': [32.0600, 34.7980], 'יפו': [32.0520, 34.7560],
    'רמת גן': [32.0840, 34.8130], 'משרדים': [32.0720, 34.7940], 'אחר': [32.0800, 34.7800]
  };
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
      const c = C[l.area] || C['אחר']; const h = hash(l.id);
      const p = [c[0] + ((h % 100) / 100 - .5) * .012, c[1] + (((h >> 8) % 100) / 100 - .5) * .012];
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
