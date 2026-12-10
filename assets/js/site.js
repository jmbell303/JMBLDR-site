// Mobile menu toggle
(function(){
  var b=document.querySelector('.menu-toggle'),n=document.getElementById('main-nav');
  if(!b||!n)return;
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu';}});
})();
// Header shadow once the page scrolls
(function(){
  var h=document.querySelector('.site-header');if(!h)return;
  var f=function(){h.classList.toggle('scrolled',window.scrollY>8)};f();window.addEventListener('scroll',f,{passive:true});
})();
// Gentle zoom on photo hover: wrap each content photo
document.querySelectorAll('main figure img[style*="object-fit"]').forEach(function(img){
  var p=img.parentElement;
  if(p.tagName==='FIGURE'){var w=document.createElement('div');w.className='zoom';w.style.borderRadius=getComputedStyle(img).borderRadius;p.insertBefore(w,img);w.appendChild(img);}
  else{p.classList.add('zoom');p.style.borderRadius=getComputedStyle(img).borderRadius;}
});
// Line drawings: normalize every shape's length so they can draw themselves
document.querySelectorAll('#build svg g > *').forEach(function(el){el.setAttribute('pathLength','1');});
// Scroll reveal: headings, photos, cards and steps fade up as they enter, siblings in sequence
(function(){
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var picked=new Set();
  var add=function(el){for(var a=el.parentElement;a;a=a.parentElement){if(picked.has(a))return;}picked.add(el);};
  document.querySelectorAll('main section:not(.hero-photo) [style*="flex-wrap: wrap"] > *').forEach(function(el){if(!el.closest('.hero-photo')&&!el.closest('form'))add(el);});
  document.querySelectorAll('main section:not(.hero-photo) h2, main section:not(.hero-photo) figure, main section:not(.hero-photo) blockquote, main section:not(.hero-photo) form').forEach(add);
  document.querySelectorAll('.tl-item').forEach(function(el){for(var a=el.parentElement;a;a=a.parentElement){picked.delete(a);}picked.add(el);});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  picked.forEach(function(el){
    if(el.closest('.hero-photo'))return;
    var sib=[].filter.call(el.parentElement.children,function(c){return picked.has(c)});
    var i=sib.indexOf(el);el.style.setProperty('--d',Math.min(i*90,450)+'ms');
    el.classList.add('reveal');
    if((el.getAttribute('style')||'').indexOf('border-top: 3px solid #AF692D')>-1)el.classList.add('reveal-line');
    io.observe(el);
  });
})();
// Analytics: count leads on the thank-you page, and phone/email taps everywhere
(function(){
  if(typeof gtag!=='function')return;
  if(location.pathname.indexOf('/thank-you')===0){
    var f=new URLSearchParams(location.search).get('form')||'unknown';
    gtag('event','generate_lead',{form_name:f});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="mailto:"]');
    if(a)gtag('event',a.href.indexOf('tel:')===0?'phone_click':'email_click',{link_url:a.href,page_path:location.pathname});
  });
})();
// Formspree: send in the background, then go to the thank-you page
document.querySelectorAll('form.js-form').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var btn=f.querySelector('button[type=submit]'),err=f.querySelector('.form-error'),label=btn.textContent;
    btn.disabled=true;btn.textContent='Sending...';if(err)err.hidden=true;
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}})
      .then(function(r){if(r.ok){window.location.href='/thank-you/?form='+encodeURIComponent(f.getAttribute('name')||'');}else{throw new Error(r.status);}})
      .catch(function(){if(err)err.hidden=false;btn.disabled=false;btn.textContent=label;});
  });
});
