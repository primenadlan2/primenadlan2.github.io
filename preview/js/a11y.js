/* פריים נדל"ן – תפריט נגישות */
(function(){
  if(window.__a11y)return;window.__a11y=1;
  var K='pn_a11y',S={};
  try{S=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){S={}}
  function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
  var css=document.createElement('style');
  css.textContent=
  '#a11y-btn{position:fixed;left:10px;top:50%;margin-top:-25px;z-index:2147483000;width:50px;height:50px;border-radius:50%;border:2px solid #fff;background:#1a4fa0;color:#fff;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:0}'+
  '#a11y-btn:focus-visible,#a11y-pan button:focus-visible,#a11y-pan a:focus-visible{outline:3px solid #ffbf00;outline-offset:2px}'+
  '#a11y-pan{position:fixed;left:68px;top:50%;transform:translateY(-50%);z-index:2147483001;width:270px;max-width:calc(100vw - 80px);max-height:calc(100vh - 40px);overflow:auto;background:#fff;color:#111;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);font:15px/1.4 Arial,Helvetica,sans-serif;direction:rtl;text-align:right;padding:12px;display:none}'+
  '#a11y-pan.open{display:block}#a11y-pan h2{font-size:17px;margin:0 0 8px;color:#111}'+
  '#a11y-pan .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}'+
  '#a11y-pan button{font:inherit;font-size:14px;background:#f1f3f7;color:#111;border:1px solid #c9ced8;border-radius:8px;padding:8px 6px;cursor:pointer;min-height:44px}'+
  '#a11y-pan button[aria-pressed=true]{background:#1a4fa0;color:#fff;border-color:#1a4fa0}'+
  '#a11y-pan .w{grid-column:1/-1}#a11y-pan .ft{margin-top:8px;font-size:13px;display:flex;justify-content:space-between;gap:8px}#a11y-pan .ft a{color:#1a4fa0}'+
  'html.a11y-contrast body *:not(#a11y-pan):not(#a11y-pan *):not(#a11y-btn):not(#a11y-btn *){background-color:#000!important;color:#ff0!important;border-color:#ff0!important;background-image:none!important;text-shadow:none!important}'+
  'html.a11y-contrast body img,html.a11y-contrast body video{opacity:1}'+
  'html.a11y-contrast body a:not(#a11y-pan a){color:#0ff!important}'+
  'html.a11y-gray body>*:not(#a11y-pan):not(#a11y-btn){filter:grayscale(1)!important}'+
  'html.a11y-links a:not(#a11y-pan a){text-decoration:underline!important;outline:2px solid #ffbf00!important}'+
  'html.a11y-font body *:not(#a11y-pan *){font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.02em!important}'+
  'html.a11y-still *,html.a11y-still *:before,html.a11y-still *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'+
  'html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2740%27%3E%3Cpath d=%27M4 2l0 32 9-9 6 13 6-3-6-12 13 0z%27 fill=%27%23000%27 stroke=%27%23fff%27 stroke-width=%272%27/%3E%3C/svg%3E") 2 2,auto!important}'+
  'html.a11y-focus *:focus{outline:3px solid #ffbf00!important;outline-offset:2px!important}'+
  '#a11y-skip{position:fixed;top:-60px;right:10px;z-index:2147483002;background:#1a4fa0;color:#fff;padding:10px 14px;border-radius:8px;font:15px Arial,sans-serif}#a11y-skip:focus{top:10px}';
  document.head.appendChild(css);
  var root=document.documentElement,zs=document.createElement('style');document.head.appendChild(zs);
  var T=[['contrast','ניגודיות גבוהה'],['gray','גווני אפור'],['links','הדגשת קישורים'],['font','גופן קריא'],['still','עצירת אנימציות'],['cursor','סמן גדול'],['focus','הדגשת פוקוס']];
  function apply(){
    T.forEach(function(t){root.classList.toggle('a11y-'+t[0],!!S[t[0]])});
    var z=S.zoom||0;var f=1+z*0.1;zs.textContent=z?'html{zoom:'+f+'}html,body{overflow-x:hidden!important;max-width:100%}#a11y-pan,#a11y-btn,#a11y-skip{zoom:'+(1/f)+'}':'';
    var vids=document.querySelectorAll('video');for(var i=0;i<vids.length;i++){try{S.still?vids[i].pause():0}catch(e){}}
    if(pan){var bs=pan.querySelectorAll('[data-t]');for(var j=0;j<bs.length;j++)bs[j].setAttribute('aria-pressed',S[bs[j].getAttribute('data-t')]?'true':'false');
      zl.textContent='גודל טקסט: '+(100+(S.zoom||0)*10)+'%';}
  }
  var pan,zl,btn;
  function build(){
    // skip link
    var main=document.querySelector('main,#main,section,header');
    if(main){if(!main.id)main.id='a11y-main';var sk=document.createElement('a');sk.id='a11y-skip';sk.href='#'+main.id;sk.textContent='דלג לתוכן';document.body.insertBefore(sk,document.body.firstChild);}
    // missing alt → decorative
    var im=document.querySelectorAll('img:not([alt])');for(var i=0;i<im.length;i++)im[i].setAttribute('alt','');
    btn=document.createElement('button');btn.id='a11y-btn';btn.type='button';
    btn.setAttribute('aria-label','תפריט נגישות');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','a11y-pan');
    btn.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="#fff"/><path d="M4 8.5l8 1.5 8-1.5M12 10v5m0 0l-3 6.5M12 15l3 6.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    pan=document.createElement('div');pan.id='a11y-pan';pan.setAttribute('role','dialog');pan.setAttribute('aria-label','תפריט נגישות');
    var h='<h2>תפריט נגישות</h2><div class="g"><div class="w" id="a11y-zl" aria-live="polite"></div><button type="button" data-z="1">הגדלת טקסט +</button><button type="button" data-z="-1">הקטנת טקסט −</button>';
    T.forEach(function(t){h+='<button type="button" data-t="'+t[0]+'" aria-pressed="false">'+t[1]+'</button>'});
    h+='<button type="button" class="w" data-reset="1">איפוס הגדרות</button></div><div class="ft"><a href="/preview/accessibility.html">הצהרת נגישות</a><button type="button" data-close="1" style="min-height:32px;padding:4px 10px">סגירה</button></div>';
    pan.innerHTML=h;zl=pan.querySelector('#a11y-zl');
    document.body.appendChild(btn);document.body.appendChild(pan);
    function toggle(o){pan.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false');if(o){var f=pan.querySelector('button');f&&f.focus()}else btn.focus()}
    btn.addEventListener('click',function(){toggle(!pan.classList.contains('open'))});
    pan.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
      if(b.dataset.z){S.zoom=Math.max(0,Math.min(5,(S.zoom||0)+(+b.dataset.z)))}
      else if(b.dataset.t){S[b.dataset.t]=!S[b.dataset.t]}
      else if(b.dataset.reset){S={}}
      else if(b.dataset.close){toggle(false);return}
      save();apply();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pan.classList.contains('open'))toggle(false)});
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
