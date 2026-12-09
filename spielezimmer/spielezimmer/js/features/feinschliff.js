
/* Feinschliff: gestaffelter Seitenaufbau, Kopfzeile mit Scroll-Zustand, gleitender Tab-Marker. Verändert keine Spiellogik. */
(function(){
const RM=matchMedia('(prefers-reduced-motion:reduce)'),CONT='.ls,.kg,.ztg,.hr,.zdg',tabEl=document.getElementById('tab');
const go=e=>e.classList.add('go');
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);go(x.target)}}),{rootMargin:'0px 0px -5% 0px'}):null;
function reveal(pg){
 if(RM.matches||document.documentElement.classList.contains('calm'))return;
 const t=[];[...pg.children].forEach(c=>{if(c.classList.contains('hd'))return;if(c.matches(CONT))[...c.children].forEach(x=>t.push(x));else t.push(c)});
 const vh=innerHeight;let n=0;
 t.forEach(e=>{
  e.classList.add('rvl');
  e.addEventListener('animationend',ev=>{if(ev.target===e){e.classList.remove('rvl','go');e.style.removeProperty('--d')}});
  const r=e.getBoundingClientRect(),p=e.parentElement;let vis=r.top<vh&&r.bottom>-20;
  if(vis&&p&&p.matches('.hr')){vis=r.left-p.getBoundingClientRect().left<p.clientWidth}
  if(vis||!io){e.style.setProperty('--d',Math.min(n++,11)*55+'ms');go(e)}else io.observe(e)})}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType==1&&n.classList.contains('pg'))reveal(n)}))).observe(app,{childList:true});
/* Kopfzeile: Kante und Schatten nach dem Scrollen; Notnetz, falls ein Element nicht eingeblendet wurde */
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{tk=0;const h=document.querySelector('.pg .hd');if(h)h.classList.toggle('sc',scrollY>8);
 document.querySelectorAll('.rvl:not(.go)').forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight*1.05&&r.bottom>0&&r.left<innerWidth)go(e)})})},{passive:true});
/* Tab-Leiste: Marker gleitet zum aktiven Eintrag */
function mark(){if(!tabEl)return;const a=tabEl.querySelector('.ztb.on');if(!a||!a.offsetWidth)return;let i=tabEl.querySelector('.tbi'),first=0;
 if(!i){i=document.createElement('i');i.className='tbi ini';tabEl.prepend(i);first=1}
 i.style.width=a.offsetWidth+'px';i.style.transform='translateX('+a.offsetLeft+'px)';
 if(first)requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.remove('ini')))}
const t0=tabs;tabs=function(){const r=t0.apply(this,arguments);mark();return r};
if('ResizeObserver' in window&&tabEl)new ResizeObserver(()=>{const i=tabEl.querySelector('.tbi');if(i)i.classList.add('ini');mark();if(i)requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.remove('ini')))}).observe(tabEl);
})();
