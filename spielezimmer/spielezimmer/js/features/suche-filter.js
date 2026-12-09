
// Suche: Filter nach Spielerzahl
(function(){
let F='all';
const solo=n=>!META[n][4].includes('2');
const duo=n=>META[n][4].includes('2');
const byName=t=>GAMES.find(g=>g.n==t);
const apply=ls=>ls.querySelectorAll('.rw').forEach(r=>{const g=byName(r.querySelector('b')?.textContent);const ok=!g||F=='all'||(F=='solo'?solo(g.n):duo(g.n));r.classList.toggle('pfx',!ok)});
const ensure=()=>{const pg=document.querySelector('.pg');if(!pg)return;const zsb=pg.querySelector('.zsb');const ls=pg.querySelector('.ls');if(!zsb||!ls||pg.querySelector('.pfc'))return;
 const bar=document.createElement('div');bar.className='pfc';bar.setAttribute('role','group');bar.setAttribute('aria-label','Spielerzahl');
 const opts=[['all','Alle',()=>GAMES.length],['solo','Einzel',()=>GAMES.filter(g=>solo(g.n)).length],['duo','Zu zweit',()=>GAMES.filter(g=>duo(g.n)).length]];
 const bt={};
 const draw=()=>opts.forEach(([k])=>{bt[k].classList.toggle('on',F==k);bt[k].setAttribute('aria-pressed',F==k?'true':'false')});
 opts.forEach(([k,t,c])=>{const b=document.createElement('button');b.type='button';b.innerHTML=t+'<small>'+c()+'</small>';b.onclick=()=>{F=k;draw();apply(ls)};bt[k]=b;bar.append(b)});
 draw();zsb.after(bar);apply(ls);
};
new MutationObserver(()=>{ensure();const pg=document.querySelector('.pg .ls');if(pg&&document.querySelector('.pfc'))apply(pg)}).observe(app,{childList:true,subtree:true});
})();
