/* Cookie consent + Google Analytics 4.
   Nothing from Google is loaded until the visitor presses Accept (basic consent mode). */
(function(){
  var C={"ga": "G-H27E1JYDNR", "legal": "legal.html"};
  var KEY='ldm-consent',VER=1,MONTHS=12,loaded=false,lastUrl='';
  var T={"p": "We use Google Analytics cookies to learn which content people enjoy most and improve the site.", "a": "Accept", "r": "Reject", "m": "Learn more", "c": "Customise", "g": "Save", "n1": "Necessary", "d1": "They remember your choice and your book settings.", "f": "Always on", "n2": "Analytics", "d2": "Google Analytics: which pages are read most."};
  var active=/^https?:$/.test(location.protocol)&&!!C.ga;
  function readChoice(){try{var d=JSON.parse(localStorage.getItem(KEY));if(!d||d.v!==VER)return null;
    var c=new Date(d.f);c.setMonth(c.getMonth()+MONTHS);return c>new Date()?d:null}catch(e){return null}}
  function saveChoice(si){try{localStorage.setItem(KEY,JSON.stringify({v:VER,analytics:si,f:new Date().toISOString()}))}catch(e){}}
  function gtag(){window.dataLayer.push(arguments)}
  function clearCookies(){
    var h=location.hostname.split('.'),ds=['',location.hostname];
    for(var i=0;i<h.length-1;i++)ds.push('.'+h.slice(i).join('.'));
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
      if(/^_ga(_|$)/.test(n))ds.forEach(function(d){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+(d?';domain='+d:'')})})}
  function loadAnalytics(){
    window['ga-disable-'+C.ga]=false;
    if(loaded)return;loaded=true;
    window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',C.ga,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_expires:395*86400,cookie_update:false,cookie_flags:'SameSite=Lax;Secure'});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.ga);document.head.appendChild(s);
    pageView()}
  function pageView(){var x=window.LDMRoute?window.LDMRoute():[],path=x[0],title=x[1];
    if(!loaded||window['ga-disable-'+C.ga])return;
    var u=location.origin+(path||location.pathname);if(u===lastUrl)return;lastUrl=u;
    gtag('event','page_view',{page_location:u,page_title:title||document.title})}
  function decide(si){
    var before=readChoice();saveChoice(si);closeBar();
    if(si)loadAnalytics();else{window['ga-disable-'+C.ga]=true;clearCookies();if(before&&before.analytics)location.reload()}}
  function closeBar(){var b=document.getElementById('ck');if(b)b.remove()}
  function openBar(cfg){
    if(!active)return;closeBar();
    var b=document.createElement('section'),d=readChoice();b.id='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');b.setAttribute('aria-describedby','ck-p');
    b.innerHTML='<div class="ck-l"><p id="ck-p">'+T.p+' <a href="'+C.legal+'#cookies">'+T.m+'</a></p><div class="ck-b"><button type="button" data-v="c" aria-expanded="false" aria-controls="ck-c">'+T.c+'</button><button type="button" data-v="0">'+T.r+'</button><button type="button" data-v="1">'+T.a+'</button></div></div>'
      +'<div id="ck-c" hidden><div><span><b>'+T.n1+'</b> '+T.d1+'</span><i>'+T.f+'</i></div><label><span><b>'+T.n2+'</b> '+T.d2+'</span><input type="checkbox" role="switch"'+(d&&d.analytics?' checked':'')+'></label><button type="button" data-v="s">'+T.g+'</button></div>';
    var panel=b.querySelector('#ck-c'),toggle=b.querySelector('[data-v=c]');
    function show(si){panel.hidden=!si;toggle.setAttribute('aria-expanded',si)}
    b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;
      if(v==='c')show(panel.hidden);else decide(v==='s'?b.querySelector('input').checked:v==='1')});
    document.body.appendChild(b);if(cfg)show(true)}
  var st=document.createElement('style');
  st.textContent='#ck{position:fixed;left:50%;bottom:52px;transform:translateX(-50%);z-index:2147483000;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:8px 8px 8px 18px;background:#1a212bf5;color:#d5dbe3;border:1px solid #323d4b;border-radius:10px;box-shadow:0 6px 22px #0007;font:400 14px/1.4 "Source Sans 3",system-ui,sans-serif;text-align:left;animation:ckin .4s ease-out}'
   +'@keyframes ckin{from{opacity:0;translate:0 10px}}#ck .ck-l{display:flex;align-items:center;gap:8px 18px}#ck p{margin:0}#ck a{color:inherit;text-decoration:underline!important;text-underline-offset:2px;white-space:nowrap}#ck .ck-b{display:flex;gap:6px;flex:none}'
   +'#ck button{min-width:84px;padding:7px 14px;border:1px solid #56657a;border-radius:6px;background:#2b3644;color:#fff;font:600 14px/1.2 "Source Sans 3",system-ui,sans-serif;cursor:pointer}#ck button:hover{background:#3a4859}#ck button[data-v=c]{min-width:0;background:none;border-color:transparent;color:#d5dbe3}#ck button[data-v=c]:hover{color:#fff;text-decoration:underline}'
   +'#ck button[data-v="1"],#ck button[data-v=s]{background:#f29a2e;border-color:#f29a2e;color:#1f1403}#ck button[data-v="1"]:hover,#ck button[data-v=s]:hover{background:#ffb04d}#ck button:focus-visible,#ck a:focus-visible,#ck input:focus-visible{outline:2px solid #fff;outline-offset:2px}'
   +'#ck-c{margin:10px 0 4px;padding:4px 0 0;border-top:1px solid #323d4b}#ck-c[hidden]{display:none}#ck-c>div,#ck-c>label{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:9px 6px 9px 0;border-bottom:1px solid #28323e}#ck-c b{color:#fff;font-weight:600;margin-right:6px}#ck-c i{font-style:normal;color:#9aa6b5;white-space:nowrap}#ck-c label{cursor:pointer}#ck-c>button{display:block;margin:10px 0 2px auto}'
   +'#ck input{appearance:none;-webkit-appearance:none;flex:none;width:38px;height:22px;margin:0;border-radius:11px;background:#4a586a;cursor:pointer;position:relative;transition:background .15s}#ck input::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}#ck input:checked{background:#f29a2e}#ck input:checked::after{left:19px}'
   +'@media(max-width:920px){#ck{width:calc(100vw - 32px);padding:12px 14px;bottom:64px}#ck .ck-l{flex-wrap:wrap;justify-content:center}#ck .ck-l p{text-align:center}}@media(prefers-reduced-motion:reduce){#ck{animation:none}}@media print{#ck{display:none}}';
  document.head.appendChild(st);
  window.LDMConsent={open:openBar,pageView:pageView,active:active};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-consent]');if(a){e.preventDefault();openBar(true)}});
  function init(){
    if(!active)document.querySelectorAll('[data-consent]').forEach(function(n){n.style.display='none'});
    if(!active)return;var d=readChoice();if(!d)openBar();else if(d.analytics)loadAnalytics()}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
