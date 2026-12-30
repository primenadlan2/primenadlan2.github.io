/* 26.12 איתמר: תפריט לנייד/טאבלט (☰) + פס יצירת קשר תחתון עד 900px */
(function(){
  var css='.mtog{display:none}.mpanel{display:none}@media(max-width:900px){.mtog{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:11px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font-size:22px;cursor:pointer;margin-inline-start:8px;flex:none}'
  +'.mpanel{position:fixed;inset:0;z-index:2147483000;background:rgba(10,10,12,.45);display:none}.mpanel.open{display:block}'
  +'.mpanel .sh{position:absolute;inset-inline:0;top:0;background:#faf8f4;border-radius:0 0 18px 18px;padding:14px 18px 20px;box-shadow:0 12px 30px rgba(0,0,0,.18);max-height:100vh;overflow:auto}'
  +'.mpanel .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.mpanel .hd b{font-size:18px;color:#16181d}'
  +'.mpanel .x{width:44px;height:44px;border:0;background:none;font-size:24px;cursor:pointer;color:#16181d}'
  +'.mpanel nav a{display:block;padding:13px 4px;border-bottom:1px solid #e7e1d6;color:#16181d!important;background:none!important;text-decoration:none;font-size:17px;font-weight:600}'
  +'.mpanel .cta{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.mpanel .cta a{display:flex;align-items:center;justify-content:center;height:48px;border-radius:12px;font-weight:700;text-decoration:none}'
  +'.mpanel .cta .w{background:#1f9d55;color:#fff}.mpanel .cta .c{background:#16181d;color:#fff}'
  +'.sbar{display:grid!important;grid-template-columns:repeat(3,1fr);position:fixed;inset-inline:0;bottom:0;z-index:40;background:#16181d;padding:8px 8px calc(8px + env(safe-area-inset-bottom));gap:8px}'
  +'.sbar a{display:flex;align-items:center;justify-content:center;gap:7px;color:#fff;text-decoration:none;font-weight:600;height:46px;border-radius:11px;font-size:15px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05)}'
  +'.sbar .w{background:#f3efe6;color:#16181d;border-color:#f3efe6}body{padding-bottom:72px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function go(){
    var menu=document.querySelector('nav.menu'),top=document.querySelector('.top .in')||document.querySelector('.top');
    if(!menu||!top||document.getElementById('mp'))return;
    var p=document.createElement('div');p.className='mpanel';p.id='mp';
    p.innerHTML='<div class="sh" role="dialog" aria-modal="true" aria-label="תפריט"><div class="hd"><b>פריים נדל״ן</b><button class="x" type="button" aria-label="סגירה">✕</button></div><nav aria-label="תפריט נייד"></nav><div class="cta"><a class="w" href="https://wa.me/972552409773">ווצאפ</a><a class="c" href="tel:0552409773">התקשרו</a></div></div>';
    var nav=p.querySelector('nav');menu.querySelectorAll('a').forEach(function(a){var b=a.cloneNode(true);b.removeAttribute('style');nav.appendChild(b)});
    document.body.appendChild(p);
    var t=document.createElement('button');t.className='mtog';t.type='button';t.setAttribute('aria-label','פתיחת תפריט');t.setAttribute('aria-expanded','false');t.setAttribute('aria-controls','mp');t.textContent='☰';
    var call=top.querySelector('.call');(call&&call.parentNode===top?call:top.lastChild).after(t);
    function close(){p.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus()}
    t.addEventListener('click',function(){p.classList.add('open');t.setAttribute('aria-expanded','true');var f=p.querySelector('nav a');f&&f.focus()});
    p.addEventListener('click',function(e){if(e.target===p||e.target.closest('.x')||e.target.closest('nav a'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('open'))close()});
    if(!document.querySelector('.sbar')){var s=document.createElement('nav');s.className='sbar';s.setAttribute('aria-label','יצירת קשר מהירה');s.style.display='none';
      s.innerHTML='<a class="w" href="https://wa.me/972552409773">ווצאפ</a><a class="m" href="sms:0552409773">SMS</a><a class="c" href="tel:0552409773">חיוג</a>';document.body.appendChild(s);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
