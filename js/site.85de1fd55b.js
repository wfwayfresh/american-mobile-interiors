(function(){
  // mobile menu
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus()}});
  }
  // before/after sliders
  document.querySelectorAll('.ba').forEach(function(el){
    var r=el.querySelector('input[type=range]');if(!r)return;
    var set=function(v){el.style.setProperty('--pos',v+'%')};
    r.addEventListener('input',function(){set(r.value)});
    set(r.value);
  });
  // reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  } else els.forEach(function(e){e.classList.add('in')});
  // gallery filters
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    var f=b.getAttribute('data-f');
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    document.querySelectorAll('.jobs [data-cat]').forEach(function(j){
      j.hidden=!(f==='all'||j.getAttribute('data-cat').split(' ').indexOf(f)>-1);
    });
  })});
  // text builder -> opens a prefilled SMS to John
  var tb=document.getElementById('text-builder');
  if(tb){
    tb.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return (tb.elements[n].value||'').trim()};
      var parts=['Hi John, I found you on americanmobileinteriors.com.'];
      if(v('name'))parts.push('My name is '+v('name')+'.');
      if(v('type'))parts.push('Type: '+v('type')+'.');
      if(v('vehicle'))parts.push('Vehicle: '+v('vehicle')+'.');
      if(v('msg')){var m=v('msg');parts.push('What needs fixing: '+m+(/[.!?]$/.test(m)?'':'.'))}
      parts.push('Photos attached.');
      var ios=/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);
      var url='sms:+13133040800'+(ios?'&':'?')+'body='+encodeURIComponent(parts.join(' '));
      tb.setAttribute('data-last',url);
      location.href=url;
    });
  }
  // before/after: drag anywhere on the photo
  document.querySelectorAll('.ba').forEach(function(el){
    var r=el.querySelector('input[type=range]');if(!r)return;
    var drag=false;
    var at=function(x){var b=el.getBoundingClientRect();var p=Math.max(0,Math.min(100,(x-b.left)/b.width*100));r.value=Math.round(p);el.style.setProperty('--pos',p+'%')};
    el.addEventListener('pointerdown',function(e){drag=true;at(e.clientX);if(e.pointerType==='mouse')e.preventDefault()});
    window.addEventListener('pointermove',function(e){if(drag)at(e.clientX)});
    window.addEventListener('pointerup',function(){drag=false});
  });
})();
