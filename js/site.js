/* Reveal discreto allo scroll + voce di navigazione attiva. Il sito funziona anche senza JS. */
(function(){
  var d=document,root=d.documentElement;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!('IntersectionObserver' in window)||reduce)return;
  root.classList.add('js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  d.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var links=[].slice.call(d.querySelectorAll('.site-header nav a'));
  var map=links.map(function(a){return d.querySelector(a.getAttribute('href'))});
  var nav=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a,i){if(map[i]===e.target)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}})},{rootMargin:'-40% 0px -55% 0px'});
  map.forEach(function(s){if(s)nav.observe(s)});
})();
