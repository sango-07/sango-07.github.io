(() => {
  const toggle = document.querySelector('#menu'), nav = document.querySelector('#links'), group = toggle.parentElement;
  function switchMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    group.classList.toggle('opened',open);
  }
  toggle.addEventListener('click',()=> switchMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && group.classList.contains('opened')){ switchMenu(false);toggle.focus() }
  });
  document.addEventListener('pointerdown',e=>{if(!group.contains(e.target)) switchMenu(false)});
  document.addEventListener('focusin',e=>{if(!group.contains(e.target)) switchMenu(false)});
  matchMedia('(min-width: 851px)').addEventListener('change',()=>switchMenu(false));
  function expose(hash,focus) {
    const el = document.getElementById(hash.substring(1));
    if(!el)return;
    for(let n=el;n;n=n.parentElement) if(n.tagName==='DETAILS') n.open=true;
    if(el.type==='radio') el.checked=true;
    if(focus){
      if(!el.matches('input')) el.setAttribute('tabindex','-1');
      el.focus({preventScroll:true});
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
    switchMenu(false); expose(a.hash,true);
  }));
  window.addEventListener('hashchange',()=>expose(location.hash,false));
  if(location.hash) {
    expose(location.hash,false);
    requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}));
  }
  const navLinks=[...nav.querySelectorAll('a')];
  let frame = false;
  function markCurrent(){
    frame = false;
    const edge = document.querySelector('header').getBoundingClientRect().bottom + 48;
    const link = navLinks.filter(n=>document.querySelector(n.hash).getBoundingClientRect().top<=edge).pop();
    navLinks.forEach(n=>n===link?n.setAttribute('aria-current','location'):n.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll',()=>{if(!frame){frame=true;requestAnimationFrame(markCurrent)}},{passive:true});
  window.addEventListener("resize",markCurrent);
  markCurrent();
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('arrived');observer.unobserve(e.target)}
    }),{rootMargin:'0px 0px -25px 0px'});
    document.querySelectorAll('.case,.four article,.tech article,.cred').forEach(e=>observer.observe(e));
  }
})();
