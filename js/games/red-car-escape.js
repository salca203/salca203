
// Red Car Escape: Schiebe-Puzzle (Rush-Hour-Prinzip), jede Aufgabe ist lösbar
const RCCOL=['#38bdf8','#2dc26b','#ffd166','#a855f7','#f97316','#14b8a6','#f472b6','#94a3b8','#84cc16','#60a5fa','#fbbf24','#fb7185','#22d3ee'];
// Kürzeste Lösung per Breitensuche; ein Zug = ein Auto beliebig weit verschieben. vs: [{x,y,l,h}], Rückgabe {m:Züge,path:[[auto,neuePos],…]} oder null
function rcSolve(vs,want,cap){
const n=vs.length,H=vs.map(v=>v.h),L=vs.map(v=>v.l),F=vs.map(v=>v.h?v.y:v.x),p0=vs.map(v=>v.h?v.x:v.y),M=cap||60000;
const enc=p=>{let k=0;for(let i=0;i<n;i++)k=k*6+p[i];return k};
const seen=new Map(),Q=[p0],par=[-1],mv=[null];seen.set(enc(p0),0);
for(let q=0;q<Q.length;q++){const p=Q[q];
 if(p[0]==4){let m=0,path=[];for(let c=q;par[c]>=0;c=par[c]){m++;if(want)path.push(mv[c])}return{m,path:path.reverse()}}
 const g=new Uint8Array(36);for(let i=0;i<n;i++)for(let k=0;k<L[i];k++)g[H[i]?F[i]*6+p[i]+k:(p[i]+k)*6+F[i]]=1;
 for(let i=0;i<n;i++){for(const d of[-1,1]){for(let s=1;s<6;s++){const np=p[i]+d*s;let ok;if(d<0){if(np<0)break;ok=!g[H[i]?F[i]*6+np:np*6+F[i]]}else{const e=np+L[i]-1;if(e>5)break;ok=!g[H[i]?F[i]*6+e:e*6+F[i]]}
 if(!ok)break;const t=p.slice();t[i]=np;const k=enc(t);if(!seen.has(k)){seen.set(k,Q.length);Q.push(t);par.push(q);mv.push([i,np]);if(Q.length>M)return null}}}}}
return null}
// Zufällige Aufgabe: zufällige Autos auf dem Feld, dann wird der ganze Zustandsraum durchsucht und eine Stellung mit der gewünschten Mindestzugzahl gewählt. Jede Aufgabe ist lösbar, die Zugzahl wird exakt berechnet.
function rcGen(lv){
const T=[[4,8],[9,13],[13,19],[18,45]][lv],mid=(T[0]+T[1])/2,t0=Date.now(),budget=900;
const occ=vs=>{const g=new Uint8Array(36);for(const v of vs)for(let k=0;k<v.l;k++)g[v.h?v.y*6+v.x+k:(v.y+k)*6+v.x]++;return g};
const fits=(vs,v)=>{const g=occ(vs);for(let k=0;k<v.l;k++){if(v.h?v.x+k>5:v.y+k>5)return false;if(g[v.h?v.y*6+v.x+k:(v.y+k)*6+v.x])return false}return true};
let best=null,bm=-99;
while(Date.now()-t0<budget){
 const N=[7,9,10,11][lv]+R(3),vs=[{x:4,y:2,l:2,h:true}];
 for(let t=0;t<400&&vs.length<N;t++){const h=Math.random()>.6,l=Math.random()<.35?3:2,v={x:R(h?7-l:6),y:R(h?6:7-l),l,h};if(h&&v.y==2)continue;if(fits(vs,v))vs.push(v)}
 const n=vs.length,H=vs.map(v=>v.h),L=vs.map(v=>v.l),F=vs.map(v=>v.h?v.y:v.x),p0=vs.map(v=>v.h?v.x:v.y);
 const enc=p=>{let k=0;for(let i=0;i<n;i++)k=k*6+p[i];return k};
 const nb=(p,fn)=>{const g=new Uint8Array(36);for(let i=0;i<n;i++)for(let k=0;k<L[i];k++)g[H[i]?F[i]*6+p[i]+k:(p[i]+k)*6+F[i]]=1;
  for(let i=0;i<n;i++)for(const d of[-1,1])for(let s=1;s<6;s++){const np=p[i]+d*s,e=d<0?np:np+L[i]-1;if(e<0||e>5)break;if(g[H[i]?F[i]*6+e:e*6+F[i]])break;const t=p.slice();t[i]=np;fn(t)}};
 const S=[p0],seen=new Set([enc(p0)]);
 for(let q=0;q<S.length&&S.length<70000;q++)nb(S[q],t=>{const k=enc(t);if(!seen.has(k)){seen.add(k);S.push(t)}});
 // exakte Mindestzugzahl für jede Stellung: Suche von allen Zielstellungen (rotes Auto ganz rechts) aus
 const dist=new Map(),Q=[];S.forEach(p=>{if(p[0]==4){dist.set(enc(p),0);Q.push(p)}});
 for(let q=0;q<Q.length;q++){const d=dist.get(enc(Q[q]));nb(Q[q],t=>{const k=enc(t);if(!dist.has(k)){dist.set(k,d+1);Q.push(t)}})}
 const cand=[];let mx=-1,mp=null;S.forEach(p=>{const d=dist.get(enc(p));if(d===undefined||p[0]==4)return;if(d>=T[0]&&d<=T[1])cand.push([p,d]);if(Math.abs(d-mid)<Math.abs(mx-mid)||mp===null){mx=d;mp=p}});
 const mk=p=>vs.map((v,i)=>({...v,x:H[i]?p[i]:v.x,y:H[i]?v.y:p[i]}));
 if(cand.length){const ds=[...new Set(cand.map(c=>c[1]))],dd=ds[R(ds.length)],cc=cand.filter(c=>c[1]==dd),[p,d]=cc[R(cc.length)];return{vs:mk(p),opt:d}}
 if(mp&&Math.abs(mx-mid)<Math.abs(bm-mid)){best=mk(mp);bm=mx}
}
if(best)return{vs:best,opt:bm};
const f=[{x:0,y:2,l:2,h:true},{x:3,y:1,l:3,h:false},{x:2,y:3,l:2,h:false}];return{vs:f,opt:rcSolve(f).m}}

function rcar(o){
const LV=o.d,s=bar(()=>rcar(o)),brd=$('div','rcb'),ctl=$('div','mjc'),bH=$('button','sm','💡 Tipp'),bU=$('button','sm','↩ Zurück'),bR=$('button','sm','⟲ Zurücksetzen');ctl.append(bH,bU,bR);
const ex=$('div','rcx','➜');brd.append(ex);app.append(brd,ctl);
let vs=[],pos=[],init=[],els=[],opt=0,mvs=0,hist=[],done=0,bz=1,drag=null,hints=0,msg='';
const cell=()=>brd.getBoundingClientRect().width/6,pct=x=>x*100/6+'%';
const place=i=>{const v=vs[i],e=els[i];e.style.left=pct(v.h?pos[i]:v.x);e.style.top=pct(v.h?v.y:pos[i]);e.style.width=pct(v.h?v.l:1);e.style.height=pct(v.h?1:v.l)};
const upd=()=>{s.innerHTML=bz?'Aufgabe wird erstellt …':msg||`Züge ${mvs} · Optimal ${opt}`;bU.disabled=!hist.length||done;bH.disabled=bR.disabled=bz||done};
const occ=ex=>{const g=new Int8Array(36).fill(-1);vs.forEach((v,i)=>{if(i==ex)return;for(let k=0;k<v.l;k++)g[v.h?v.y*6+pos[i]+k:(pos[i]+k)*6+v.x]=i});return g};
const range=i=>{const v=vs[i],g=occ(i);let lo=pos[i],hi=pos[i];while(lo>0&&g[v.h?v.y*6+lo-1:(lo-1)*6+v.x]<0)lo--;while(hi+v.l<6&&g[v.h?v.y*6+hi+v.l:(hi+v.l)*6+v.x]<0)hi++;return[lo,hi]};
const build=()=>{const r=rcGen(LV);vs=r.vs;opt=r.opt;pos=vs.map(v=>v.h?v.x:v.y);init=pos.slice();
 vs.forEach((v,i)=>{const e=$('div','rcv'+(i?'':' rd')+(v.l==3?' t3':'')+(v.h?' hz':' vt'),'<i></i>');if(i)e.style.setProperty('--c',RCCOL[(i-1)%RCCOL.length]);els[i]=e;place(i);brd.append(e);
  e.onpointerdown=ev=>{if(done||bz||drag)return;const[lo,hi]=range(i);drag={i,id:ev.pointerId,x:ev.clientX,y:ev.clientY,p:pos[i],lo,hi,c:cell(),d:0};try{e.setPointerCapture(ev.pointerId)}catch(_){}e.classList.add('drg');e.classList.remove('hint');msg='';if(!els[0].classList.contains('hint'))void 0};
  e.onpointermove=ev=>{if(!drag||drag.i!=i||ev.pointerId!=drag.id)return;const d=(v.h?ev.clientX-drag.x:ev.clientY-drag.y)/drag.c,np=Math.max(drag.lo,Math.min(drag.hi,drag.p+d));drag.d=np-drag.p;e.style.transform=v.h?`translate3d(${drag.d*drag.c}px,0,0)`:`translate3d(0,${drag.d*drag.c}px,0)`};
  const up=ev=>{if(!drag||drag.i!=i||ev.pointerId!=drag.id)return;const D=drag;drag=null;e.classList.remove('drg');const np=Math.max(D.lo,Math.min(D.hi,Math.round(D.p+D.d))),res=(D.p+D.d-np)*D.c;
   pos[i]=np;place(i);e.style.transition='none';e.style.transform=v.h?`translate3d(${res}px,0,0)`:`translate3d(0,${res}px,0)`;void e.offsetWidth;e.style.transition='';e.style.transform='';
   if(np!=D.p){mvs++;hist.push([i,D.p]);if(pos[0]==4)win();else upd()}};
  e.onpointerup=up;e.onpointercancel=up});
 bz=0;upd()};
const win=()=>{done=1;bz=1;upd();const e=els[0];e.style.transition='left .55s ease-in,opacity .55s';e.style.left=pct(6);e.style.opacity='0';s.innerHTML=`🎉 Raus in ${mvs} Zügen`;
 later(()=>endScreen({kind:'win',emoji:'🚗',title:mvs<=opt?'Perfekt! Optimale Lösung':'Ausgeparkt!',sub:mvs<=opt?'Schneller geht es nicht.':'Mit weniger Zügen geht es sogar noch besser: '+opt+' sind möglich.',stats:[['Deine Züge',mvs],['Bestwert',opt],['Tipps',hints]]}),700)};
bU.onclick=()=>{if(done||bz||!hist.length)return;const[i,p]=hist.pop();mvs--;pos[i]=p;place(i);msg='';upd()};
bR.onclick=()=>{if(done||bz)return;pos=init.slice();vs.forEach((_,i)=>place(i));mvs=0;hist=[];msg='';upd()};
bH.onclick=()=>{if(done||bz)return;const r=rcSolve(vs.map((v,i)=>({...v,x:v.h?pos[i]:v.x,y:v.h?v.y:pos[i]})),1);if(!r||!r.path.length)return;const[i,np]=r.path[0],v=vs[i];hints++;els.forEach(e=>e.classList.remove('hint'));void els[i].offsetWidth;els[i].classList.add('hint');msg='💡 '+(i?'Das blinkende Auto':'Das rote Auto')+' nach '+(v.h?(np>pos[i]?'rechts':'links'):(np>pos[i]?'unten':'oben'))+' schieben';upd()};
upd();later(build,60)}
registerGame({"id":"red-car-escape","n":"Red Car Escape","i":"🚗","cat":"Puzzle","c":["#dc2626","#1e3a8a"],"fl":"","pl":"1","rules":"Schiebe die Autos vor und zurück und befreie das rote Auto, damit es rechts aus dem Parkplatz fahren kann. Autos bewegen sich nur in ihrer Fahrtrichtung. Ein Zug zählt, egal wie weit du ein Auto schiebst. Mit „Tipp“ blinkt das Auto, das du als Nächstes bewegen solltest.","o":[["d","Schwierigkeit",[["Leicht",0],["Mittel",1],["Schwer",2],["Experte",3]],1]],"css":true,f:rcar});

if(typeof THUMBS!='undefined')THUMBS['red-car-escape']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCBzbGljZSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZGMyNjI2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InMiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iLjQiLz48c3RvcCBvZmZzZXQ9Ii41IiBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNjQwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNnKSIvPjxyZWN0IHg9IjIyNCIgeT0iMTQiIHdpZHRoPSIzNzIiIGhlaWdodD0iMzcyIiByeD0iMTgiIGZpbGw9IiMyYjI1NjAiLz48cmVjdCB4PSIyMzAiIHk9IjIwIiB3aWR0aD0iMzYwIiBoZWlnaHQ9IjM2MCIgcng9IjE0IiBmaWxsPSIjMTcxMzNhIi8+PHJlY3QgeD0iNTg2IiB5PSIxNDAiIHdpZHRoPSIxNCIgaGVpZ2h0PSI2MCIgZmlsbD0iIzE3MTMzYSIvPjxwYXRoIGQ9Ik02MTUgMTcwbC0xNCAtMTR2Mjh6IiBmaWxsPSIjZmZkMTY2Ii8+PHJlY3QgeD0iMjM0IiB5PSIxNDQiIHdpZHRoPSIxMTIiIGhlaWdodD0iNTIiIHJ4PSIxMiIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjIzNCIgeT0iMTQ0IiB3aWR0aD0iMTEyIiBoZWlnaHQ9IjUyIiByeD0iMTIiIGZpbGw9InVybCgjcykiLz48cmVjdCB4PSIyNTguMCIgeT0iMTU0LjIiIHdpZHRoPSI2MC4wIiBoZWlnaHQ9IjMwLjAiIHJ4PSI4IiBmaWxsPSIjMGIxMDI2IiBvcGFjaXR5PSIuNzIiLz48cmVjdCB4PSIyMzQiIHk9IjI0IiB3aWR0aD0iMTEyIiBoZWlnaHQ9IjUyIiByeD0iMTIiIGZpbGw9IiMzOGJkZjgiLz48cmVjdCB4PSIyMzQiIHk9IjI0IiB3aWR0aD0iMTEyIiBoZWlnaHQ9IjUyIiByeD0iMTIiIGZpbGw9InVybCgjcykiLz48cmVjdCB4PSIyNTguMCIgeT0iMzQuMiIgd2lkdGg9IjYwLjAiIGhlaWdodD0iMzAuMCIgcng9IjgiIGZpbGw9IiMwYjEwMjYiIG9wYWNpdHk9Ii43MiIvPjxyZWN0IHg9IjM1NCIgeT0iMjQiIHdpZHRoPSIxNzIiIGhlaWdodD0iNTIiIHJ4PSIxMiIgZmlsbD0iI2ZmZDE2NiIvPjxyZWN0IHg9IjM1NCIgeT0iMjQiIHdpZHRoPSIxNzIiIGhlaWdodD0iNTIiIHJ4PSIxMiIgZmlsbD0idXJsKCNzKSIvPjxyZWN0IHg9IjM5MC4wIiB5PSIzNC4yIiB3aWR0aD0iOTAuMCIgaGVpZ2h0PSIzMC4wIiByeD0iOCIgZmlsbD0iIzBiMTAyNiIgb3BhY2l0eT0iLjcyIi8+PHJlY3QgeD0iNDE0IiB5PSI4NCIgd2lkdGg9IjUyIiBoZWlnaHQ9IjExMiIgcng9IjEyIiBmaWxsPSIjMmRjMjZiIi8+PHJlY3QgeD0iNDE0IiB5PSI4NCIgd2lkdGg9IjUyIiBoZWlnaHQ9IjExMiIgcng9IjEyIiBmaWxsPSJ1cmwoI3MpIi8+PHJlY3QgeD0iNDI0LjIiIHk9IjEwOC4wIiB3aWR0aD0iMzAuMCIgaGVpZ2h0PSI2MC4wIiByeD0iOCIgZmlsbD0iIzBiMTAyNiIgb3BhY2l0eT0iLjcyIi8+PHJlY3QgeD0iMzU0IiB5PSI4NCIgd2lkdGg9IjUyIiBoZWlnaHQ9IjExMiIgcng9IjEyIiBmaWxsPSIjYTg1NWY3Ii8+PHJlY3QgeD0iMzU0IiB5PSI4NCIgd2lkdGg9IjUyIiBoZWlnaHQ9IjExMiIgcng9IjEyIiBmaWxsPSJ1cmwoI3MpIi8+PHJlY3QgeD0iMzY0LjIiIHk9IjEwOC4wIiB3aWR0aD0iMzAuMCIgaGVpZ2h0PSI2MC4wIiByeD0iOCIgZmlsbD0iIzBiMTAyNiIgb3BhY2l0eT0iLjcyIi8+PHJlY3QgeD0iMjM0IiB5PSIyMDQiIHdpZHRoPSI1MiIgaGVpZ2h0PSIxMTIiIHJ4PSIxMiIgZmlsbD0iI2Y5NzMxNiIvPjxyZWN0IHg9IjIzNCIgeT0iMjA0IiB3aWR0aD0iNTIiIGhlaWdodD0iMTEyIiByeD0iMTIiIGZpbGw9InVybCgjcykiLz48cmVjdCB4PSIyNDQuMiIgeT0iMjI4LjAiIHdpZHRoPSIzMC4wIiBoZWlnaHQ9IjYwLjAiIHJ4PSI4IiBmaWxsPSIjMGIxMDI2IiBvcGFjaXR5PSIuNzIiLz48cmVjdCB4PSIyOTQiIHk9IjI2NCIgd2lkdGg9IjExMiIgaGVpZ2h0PSI1MiIgcng9IjEyIiBmaWxsPSIjMTRiOGE2Ii8+PHJlY3QgeD0iMjk0IiB5PSIyNjQiIHdpZHRoPSIxMTIiIGhlaWdodD0iNTIiIHJ4PSIxMiIgZmlsbD0idXJsKCNzKSIvPjxyZWN0IHg9IjMxOC4wIiB5PSIyNzQuMiIgd2lkdGg9IjYwLjAiIGhlaWdodD0iMzAuMCIgcng9IjgiIGZpbGw9IiMwYjEwMjYiIG9wYWNpdHk9Ii43MiIvPjxyZWN0IHg9IjQ3NCIgeT0iMTQ0IiB3aWR0aD0iNTIiIGhlaWdodD0iMTEyIiByeD0iMTIiIGZpbGw9IiNmNDcyYjYiLz48cmVjdCB4PSI0NzQiIHk9IjE0NCIgd2lkdGg9IjUyIiBoZWlnaHQ9IjExMiIgcng9IjEyIiBmaWxsPSJ1cmwoI3MpIi8+PHJlY3QgeD0iNDg0LjIiIHk9IjE2OC4wIiB3aWR0aD0iMzAuMCIgaGVpZ2h0PSI2MC4wIiByeD0iOCIgZmlsbD0iIzBiMTAyNiIgb3BhY2l0eT0iLjcyIi8+PHJlY3QgeD0iNTM0IiB5PSIyNjQiIHdpZHRoPSI1MiIgaGVpZ2h0PSIxMTIiIHJ4PSIxMiIgZmlsbD0iIzk0YTNiOCIvPjxyZWN0IHg9IjUzNCIgeT0iMjY0IiB3aWR0aD0iNTIiIGhlaWdodD0iMTEyIiByeD0iMTIiIGZpbGw9InVybCgjcykiLz48cmVjdCB4PSI1NDQuMiIgeT0iMjg4LjAiIHdpZHRoPSIzMC4wIiBoZWlnaHQ9IjYwLjAiIHJ4PSI4IiBmaWxsPSIjMGIxMDI2IiBvcGFjaXR5PSIuNzIiLz48cmVjdCB4PSI0MTQiIHk9IjI2NCIgd2lkdGg9IjExMiIgaGVpZ2h0PSI1MiIgcng9IjEyIiBmaWxsPSIjODRjYzE2Ii8+PHJlY3QgeD0iNDE0IiB5PSIyNjQiIHdpZHRoPSIxMTIiIGhlaWdodD0iNTIiIHJ4PSIxMiIgZmlsbD0idXJsKCNzKSIvPjxyZWN0IHg9IjQzOC4wIiB5PSIyNzQuMiIgd2lkdGg9IjYwLjAiIGhlaWdodD0iMzAuMCIgcng9IjgiIGZpbGw9IiMwYjEwMjYiIG9wYWNpdHk9Ii43MiIvPjxyZWN0IHg9IjIzNCIgeT0iMzI0IiB3aWR0aD0iMTEyIiBoZWlnaHQ9IjUyIiByeD0iMTIiIGZpbGw9IiM2MGE1ZmEiLz48cmVjdCB4PSIyMzQiIHk9IjMyNCIgd2lkdGg9IjExMiIgaGVpZ2h0PSI1MiIgcng9IjEyIiBmaWxsPSJ1cmwoI3MpIi8+PHJlY3QgeD0iMjU4LjAiIHk9IjMzNC4yIiB3aWR0aD0iNjAuMCIgaGVpZ2h0PSIzMC4wIiByeD0iOCIgZmlsbD0iIzBiMTAyNiIgb3BhY2l0eT0iLjcyIi8+PC9zdmc+';

