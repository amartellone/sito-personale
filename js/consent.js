/* Consenso e Google Analytics (tramite Tag Manager).
   Nessuna richiesta a Google parte prima di "Accetta". La scelta vale 6 mesi. */
(function(){
  var GTM='GTM-K8N5ZVXF',GA='G-B365HH2CS1',KEY='consenso-analytics',DURATA=180*24*60*60*1000;
  var d=document,attivo=false,banner=null,ritorno=null;

  function leggi(){
    try{var c=JSON.parse(localStorage.getItem(KEY));if(c&&Date.now()-c.data<DURATA)return c.scelta}catch(e){}
    return null;
  }
  function salva(scelta){try{localStorage.setItem(KEY,JSON.stringify({scelta:scelta,data:Date.now()}))}catch(e){}}

  function gtag(){window.dataLayer.push(arguments)}
  function attiva(){
    if(attivo)return;
    attivo=true;
    window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    var s=d.createElement('script');
    s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;
    d.head.appendChild(s);
  }
  function cancellaCookie(){
    var parti=location.hostname.split('.');
    d.cookie.split(';').forEach(function(c){
      var nome=c.split('=')[0].trim();
      if(!/^_ga/.test(nome))return;
      var fine=nome+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      d.cookie=fine;
      for(var i=0;i<parti.length-1;i++)d.cookie=fine+';domain=.'+parti.slice(i).join('.');
    });
  }

  function chiudi(){
    if(!banner)return;
    banner.remove();banner=null;
    if(ritorno){ritorno.focus();ritorno=null}
  }
  function scegli(scelta){
    salva(scelta);chiudi();
    if(scelta==='si'){attiva();return}
    cancellaCookie();
    if(attivo)location.reload(); /* ferma gli script già caricati */
  }
  function mostra(){
    if(banner)return;
    banner=d.createElement('section');
    banner.className='consent';
    banner.setAttribute('aria-label','Preferenze cookie');
    banner.innerHTML='<button type="button" class="consent-x" data-scelta="no" aria-label="Chiudi e rifiuta">×</button>'+
      '<p>Vorrei usare Google Analytics per capire come viene visitato il sito. Usa cookie e si attiva solo se accetti. <a href="privacy.html">Privacy e cookie</a></p>'+
      '<div class="row"><button type="button" class="btn ghost" data-scelta="no">Rifiuta</button><button type="button" class="btn ghost" data-scelta="si">Accetta</button></div>';
    banner.addEventListener('click',function(e){var b=e.target.closest('[data-scelta]');if(b)scegli(b.getAttribute('data-scelta'))});
    d.body.insertBefore(banner,d.body.firstChild);
  }

  d.querySelectorAll('[data-preferenze-cookie]').forEach(function(b){
    b.hidden=false;
    b.addEventListener('click',function(){ritorno=b;mostra();banner.querySelector('.btn').focus()});
  });
  d.addEventListener('click',function(e){
    var a=attivo&&e.target.closest('a[href^="mailto:"],a[href*="linkedin.com"]');
    if(a)gtag('event','contatto',{metodo:a.protocol==='mailto:'?'email':'linkedin',send_to:GA});
  });

  var scelta=leggi();
  if(scelta==='si')attiva();
  else if(!scelta)mostra();
})();
