(function(){
  // Mobile menu
  document.querySelectorAll('.oceanwp-mobile-menu-icon a.mobile-menu').forEach(function(a){
    a.addEventListener('click',function(e){e.preventDefault();var d=document.getElementById('mobile-dropdown');if(d)d.classList.toggle('open');document.body.classList.toggle('dropdown-mobile');});
  });
  // Counters
  var counters=document.querySelectorAll('.elementor-counter-number');
  function runCounter(el){
    var to=parseFloat(el.getAttribute('data-to-value'))||0,from=parseFloat(el.getAttribute('data-from-value'))||0,dur=parseInt(el.getAttribute('data-duration'))||2000,delim=el.getAttribute('data-delimiter')||'',t0=null;
    function fmt(n){n=Math.round(n).toString();return delim?n.replace(/\B(?=(\d{3})+(?!\d))/g,delim):n}
    function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur);el.textContent=fmt(from+(to-from)*p);if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
    setTimeout(function(){el.textContent=fmt(to)},dur+300);
  }
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){runCounter(e.target);io.unobserve(e.target)}})},{threshold:.3});counters.forEach(function(c){c.textContent=c.getAttribute('data-from-value')||'0';io.observe(c)})}
  else counters.forEach(runCounter);
  // Image carousels
  document.querySelectorAll('.elementor-widget-image-carousel').forEach(function(w){
    var s={};try{s=JSON.parse(w.getAttribute('data-settings')||'{}')}catch(e){}
    var wrap=w.querySelector('.elementor-image-carousel-wrapper'),track=w.querySelector('.swiper-wrapper'),slides=[].slice.call(track.children);
    var per=function(){var v=innerWidth<768?(s.slides_to_show_mobile||1):innerWidth<1025?(s.slides_to_show_tablet||2):(s.slides_to_show||3);return parseInt(v)};
    var idx=0,gap=10,pag=w.querySelector('.swiper-pagination');
    function pages(){return Math.max(1,slides.length-per()+1)}
    function layout(){var n=per(),wd=(wrap.clientWidth-gap*(n-1))/n;slides.forEach(function(sl){sl.style.width=wd+'px';sl.style.marginRight=gap+'px'});go(idx,true)}
    function go(i,instant){var n=pages();idx=(i+n)%n;track.style.transitionDuration=instant?'0s':(s.speed||500)+'ms';var x=slides[idx]?slides[idx].offsetLeft-slides[0].offsetLeft:0;track.style.transform='translateX('+(-x)+'px)';
      if(pag){if(pag.children.length!==n){pag.innerHTML='';for(var k=0;k<n;k++){var b=document.createElement('span');b.className='swiper-pagination-bullet';(function(k){b.onclick=function(){go(k)}})(k);pag.appendChild(b)}}
        [].forEach.call(pag.children,function(b,k){b.classList.toggle('swiper-pagination-bullet-active',k===idx)})}}
    var nx=w.querySelector('.elementor-swiper-button-next'),pv=w.querySelector('.elementor-swiper-button-prev');
    if(nx)nx.onclick=function(){go(idx+1)};if(pv)pv.onclick=function(){go(idx-1)};
    var timer,hover=false;if(s.autoplay==='yes'){timer=setInterval(function(){if(!hover)go(idx+1)},s.autoplay_speed||5000)}
    w.addEventListener('mouseenter',function(){hover=true});w.addEventListener('mouseleave',function(){hover=false});
    addEventListener('resize',layout);layout();addEventListener('load',layout);
  });
  // Lightbox for gallery / carousel links
  var links=[].slice.call(document.querySelectorAll('a[data-elementor-open-lightbox="yes"], .gallery-item a[href$=".jpg"], .gallery-item a[href$=".jpeg"], .gallery-item a[href$=".png"]'));
  links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();open(i)})});
  function open(i){
    var g=links.filter(function(l){return l.getAttribute('data-elementor-lightbox-slideshow')===links[i].getAttribute('data-elementor-lightbox-slideshow')}),j=g.indexOf(links[i]);
    var box=document.createElement('div');box.className='hlr-lightbox';box.innerHTML='<img><button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">‹</button><button class="n" aria-label="Next">›</button>';
    var img=box.querySelector('img');function show(){img.src=g[j].href}show();
    box.querySelector('.x').onclick=function(){box.remove()};box.onclick=function(e){if(e.target===box)box.remove()};
    box.querySelector('.p').onclick=function(){j=(j-1+g.length)%g.length;show()};box.querySelector('.n').onclick=function(){j=(j+1)%g.length;show()};
    document.addEventListener('keydown',function k(e){if(!document.body.contains(box))return document.removeEventListener('keydown',k);if(e.key==='Escape')box.remove();if(e.key==='ArrowLeft')box.querySelector('.p').click();if(e.key==='ArrowRight')box.querySelector('.n').click()});
    document.body.appendChild(box);
  }
  // Scroll to top
  var st=document.getElementById('scroll-top');
  if(st){addEventListener('scroll',function(){st.classList.toggle('show',scrollY>100)});st.addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})})}
  // Elementor lazy background images
  document.querySelectorAll('.e-con.e-parent').forEach(function(c){c.classList.add('e-lazyloaded')});
  // Newsletter form (static copy: just validates)
  document.querySelectorAll('form').forEach(function(f){var em=f.querySelector('input[type=email]');if(!em)return;f.addEventListener('submit',function(e){e.preventDefault();var v=em.value.trim();alert(!v?'Email is required':!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'Email is not valid':'Thanks for your subscription.')})});
})();
