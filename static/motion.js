// Items fade up as they scroll into view. Without this file, everything simply shows.
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>{let i=0;es.forEach(e=>{if(!e.isIntersecting)return;
    e.target.style.animationDelay=(i++*90)+'ms';e.target.classList.add('in');e.target.classList.remove('wait');io.unobserve(e.target)})},{threshold:.1});
  document.querySelectorAll('main h2:not(.card h2):not(figure h2), .grid > *, .row, form').forEach(el=>{el.classList.add('wait');io.observe(el)});
  addEventListener('beforeprint',()=>document.querySelectorAll('.wait').forEach(el=>el.classList.remove('wait')));
}
