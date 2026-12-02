(function(){
  var links,top=document.getElementById('top'),bg=document.getElementById('burger');
  function sc(){top.classList.toggle('sc',window.scrollY>8);if(links&&window.scrollY<window.innerHeight*.5)links.forEach(function(l){l.classList.remove('on')})}
  window.addEventListener('scroll',sc,{passive:true});sc();
  bg.addEventListener('click',function(){var o=top.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
  document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
  // aktywna pozycja menu
  links=[].slice.call(document.querySelectorAll('.menu a[href^="#"]'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    links.forEach(function(l){var t=document.querySelector(l.getAttribute('href'));if(t)io.observe(t)});
  }
  // karty: przeciaganie mysza + strzalki
  var tor=document.getElementById('tor');
  if(tor){
    var down=false,sx=0,sl=0,moved=false;
    tor.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=tor.scrollLeft});
    window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;tor.classList.add('drag')}tor.scrollLeft=sl-dx});
    window.addEventListener('pointerup',function(){if(!down)return;down=false;if(moved){var w=tor.querySelector('.karta').getBoundingClientRect().width+20;var t=Math.round(tor.scrollLeft/w)*w;tor.classList.remove('drag');tor.scrollTo({left:t,behavior:'smooth'})}else tor.classList.remove('drag')});
    tor.addEventListener('dragstart',function(e){e.preventDefault()});
    document.querySelectorAll('.nav button').forEach(function(b){b.addEventListener('click',function(){var w=tor.querySelector('.karta').getBoundingClientRect().width+20;tor.scrollBy({left:w*(+b.dataset.k),behavior:'smooth'})})});
  }
  // mapa przy przewinieciu
  var m=document.getElementById('mapa');
  function load(){if(m.dataset.ok)return;m.dataset.ok=1;var f=document.createElement('iframe');f.src=m.dataset.src;f.title='Mapa dojazdu - ul. Obrońców Wybrzeża 4, Koleczkowo';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';m.appendChild(f)}
  if(m){if('IntersectionObserver' in window){var mo=new IntersectionObserver(function(es){if(es[0].isIntersecting){load();mo.disconnect()}},{rootMargin:'300px'});mo.observe(m)}else load()}
  // sklep: wariant A (Allegro) / B (koszyk)
  var sk=document.getElementById('sklep'),ile=document.getElementById('ile'),kosz=document.getElementById('kosz'),n=0;
  if(sk){
    sk.querySelectorAll('.przel button').forEach(function(b){b.addEventListener('click',function(){
      var w=b.dataset.w;sk.dataset.w=w;document.body.classList.toggle('wb',w==='b');
      sk.querySelectorAll('.przel button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    })});
    sk.querySelectorAll('[data-kosz]').forEach(function(b){b.addEventListener('click',function(){
      n++;ile.textContent=n;kosz.setAttribute('aria-label','Koszyk, produkty: '+n);
      var t=b.firstChild.nodeValue;b.firstChild.nodeValue='Dodano ';setTimeout(function(){b.firstChild.nodeValue=t},1400);
    })});
  }
  var fm=document.getElementById("form");
  if(fm)fm.addEventListener("submit",function(e){e.preventDefault();fm.classList.add("wys")});
})();
