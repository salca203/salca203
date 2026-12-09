
// Nonogramm (Picross): Fülle Felder nach den Zahlen am Rand. Jedes Rätsel ist allein mit Logik lösbar, geraten werden muss nie.
// Kern ohne DOM: Hinweise einer Zeile, Zeilen-Löser (alle sicheren Felder), Prüfung auf reine Logik-Lösbarkeit, Generator.
function ngClues(line){const r=[];let c=0;for(const v of line){if(v==1)c++;else if(c){r.push(c);c=0}}if(c)r.push(c);return r.length?r:[0]}
// kn[i]: 0 unbekannt, 1 gefüllt, 2 leer. Ergebnis: neue Belegung (nur sichere Felder) oder null bei Widerspruch.
function ngLine(cl,kn){
const n=kn.length,b=cl[0]==0?[]:cl,k=b.length,K=kn.concat([2]),m=n+1;
const pre=Array.from({length:m+1},()=>new Uint8Array(k+1)),suf=Array.from({length:m+2},()=>new Uint8Array(k+2));
const fits=(i,L)=>{if(i+L>=m)return false;for(let x=i;x<i+L;x++)if(K[x]==2)return false;return K[i+L]!=1};
pre[0][0]=1;
for(let i=0;i<m;i++)for(let j=0;j<=k;j++){if(!pre[i][j])continue;if(K[i]!=1)pre[i+1][j]=1;if(j<k&&fits(i,b[j]))pre[i+b[j]+1][j+1]=1}
if(!pre[m][k])return null;
suf[m][k]=1;
for(let i=m-1;i>=0;i--)for(let j=0;j<=k;j++){if(K[i]!=1&&suf[i+1][j])suf[i][j]=1;if(j<k&&fits(i,b[j])&&suf[i+b[j]+1][j+1])suf[i][j]=1}
const cE=new Uint8Array(n),cF=new Uint8Array(n),df=new Int32Array(n+1);
for(let i=0;i<n;i++)for(let j=0;j<=k;j++)if(pre[i][j]&&K[i]!=1&&suf[i+1][j]){cE[i]=1;break}
for(let j=0;j<k;j++)for(let s=0;s<n;s++)if(pre[s][j]&&fits(s,b[j])&&suf[s+b[j]+1][j+1]){df[s]++;df[s+b[j]]--;if(s+b[j]<n)cE[s+b[j]]=1}
let a=0;const out=new Array(n);
for(let i=0;i<n;i++){a+=df[i];cF[i]=a>0?1:0;if(!cE[i]&&!cF[i])return null;out[i]=cE[i]&&cF[i]?0:cF[i]?1:2}
return out}
function ngSolvable(rc,cc,N){const g=Array.from({length:N},()=>new Array(N).fill(0));let ch=1;
while(ch){ch=0;
for(let r=0;r<N;r++){const o=ngLine(rc[r],g[r]);if(!o)return false;for(let c=0;c<N;c++)if(o[c]&&!g[r][c]){g[r][c]=o[c];ch=1}}
for(let c=0;c<N;c++){const o=ngLine(cc[c],g.map(r=>r[c]));if(!o)return false;for(let r=0;r<N;r++)if(o[r]&&!g[r][c]){g[r][c]=o[r];ch=1}}}
return g.every(r=>r.every(v=>v))}
function ngGen(N,dens){
for(let t=0;t<3000;t++){
const s=Array.from({length:N},()=>Array.from({length:N},()=>Math.random()<dens?1:0));
const rc=s.map(ngClues),cc=Array.from({length:N},(_,c)=>ngClues(s.map(r=>r[c])));
if(rc.some(x=>x[0]==0)||cc.some(x=>x[0]==0))continue;
if(ngSolvable(rc,cc,N))return{s,rc,cc}}
// Notlösung (praktisch nie nötig): Vollständig gefülltes Bild ist immer eindeutig
const s=Array.from({length:N},()=>new Array(N).fill(1));
return{s,rc:s.map(ngClues),cc:s.map(ngClues)}}

function nono(o){const s=bar(()=>nono(o)),N=o.s,key='ng'+N,{s:sol,rc,cc}=ngGen(N,N==5?.58:.55),
st=Array.from({length:N},()=>new Array(N).fill(0)),total=sol.flat().reduce((a,b)=>a+b,0),
mr=Math.max(...rc.map(x=>x.length)),mc=Math.max(...cc.map(x=>x.length)),
ow=$('div','ngo'),w=$('div','ngw'),corner=$('div'),ccEl=$('div','ngcc'),rcEl=$('div','ngrc'),b=$('div','ngb'),
cnt=$('div','gxk'),row=$('div','gxbt'),mf=$('button','sm on','■ Füllen'),mx=$('button','sm','✕ Leer'),
und=$('button','sm','↶ Zurück'),tip=$('button','sm','💡 Tipp'),chk=$('button','sm','✓ Prüfen'),clr=$('button','sm','↻ Löschen'),
cells=[],rl=[],cl=[],hist=[];
let mode=1,done=0,t0=Date.now(),best=0,hints=0,down=0,pm=1,pv=1,sx=0,sy=0,lock=null,last=0,cur=null,bad=0;
try{best=+localStorage.getItem(key)||0}catch(e){}
const fm=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0'),same=(a,c)=>a.length==c.length&&a.every((v,i)=>v==c[i]);
w.style.cssText=ow.style.cssText=`--mr:${mr};--mc:${mc};--n:${N};--t:${mr+N};--u:calc(100cqw / var(--t))`;
ow.style.setProperty('--ar',(mr+N)/(mc+N));
b.className+=N>10?' s15':N>5?' s10':' s5';
rc.forEach(c=>{const e=$('div','ngrl');c.forEach(v=>e.append($('i',0,v)));rl.push(e);rcEl.append(e)});
cc.forEach(c=>{const e=$('div','ngcl');c.forEach(v=>e.append($('i',0,v)));cl.push(e);ccEl.append(e)});
const lineOk=(r,c)=>{rl[r].classList.toggle('ok',same(ngClues(st[r].map(v=>v==1?1:0)),rc[r]));cl[c].classList.toggle('ok',same(ngClues(st.map(x=>x[c]==1?1:0)),cc[c]))};
const upd=()=>{const f=st.flat().filter(v=>v==1).length;cnt.className='gxk';cnt.innerHTML=`■ <b>${f}</b> von ${total} Feldern gefüllt`};
const unbad=()=>{if(bad){bad=0;cells.forEach(e=>e.classList.remove('ngx'))}};
const paintCell=(i,v)=>{const r=i/N|0,c=i%N;st[r][c]=v;const e=cells[i];e.classList.toggle('f',v==1);e.classList.toggle('m',v==2);e.removeAttribute('data-h');lineOk(r,c)};
const finish=()=>{if(done)return;for(let r=0;r<N;r++)if(!same(ngClues(st[r].map(v=>v==1?1:0)),rc[r]))return;for(let c=0;c<N;c++)if(!same(ngClues(st.map(x=>x[c]==1?1:0)),cc[c]))return;win()};
const apply=(i,first)=>{const r=i/N|0,c=i%N,v=st[r][c];let nv=-1;
if(pm==1){if(pv==1&&(v==0||(first&&v==2)))nv=1;else if(pv==0&&v==1)nv=0}
else{if(pv==2&&v==0)nv=2;else if(pv==0&&v==2)nv=0}
if(nv<0)return;cur.push([i,v]);paintCell(i,nv)};
const hl=(i,on)=>{if(i<0)return;rl[i/N|0].classList.toggle('hl',on);cl[i%N].classList.toggle('hl',on)};
const at=e=>{const t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest&&t.closest('.ngc');return c&&b.contains(c)?+c.dataset.i:-1};
b.onpointerdown=e=>{if(done||e.button>0&&e.button!=2)return;const i=at(e);if(i<0)return;e.preventDefault();unbad();
pm=e.button==2?2:mode;const v=st[i/N|0][i%N];pv=pm==1?(v==1?0:1):(v==2?0:2);sx=i/N|0;sy=i%N;lock=null;down=1;last=i;cur=[];hl(i,1);
try{b.setPointerCapture(e.pointerId)}catch(_){}apply(i,1);upd()};
b.onpointermove=e=>{if(!down||done)return;const i=at(e);if(i<0||i==last)return;const r=i/N|0,c=i%N;
if(!lock){if(r==sx&&c==sy)return;lock=Math.abs(r-sx)>=Math.abs(c-sy)?'c':'r'}
const p=lock=='r'?c:r,q=lock=='r'?last%N:last/N|0;if(lock=='r'&&r!=sx||lock=='c'&&c!=sy){return}
hl(last,0);hl(i,1);for(let k=q;k!=p;){k+=p>q?1:-1;apply(lock=='r'?sx*N+k:k*N+sy,0)}last=i;upd()};
const up=()=>{if(!down)return;down=0;hl(last,0);rl.concat(cl).forEach(e=>e.classList.remove('hl'));if(cur&&cur.length)hist.push(cur);cur=null;upd();finish()};
b.onpointerup=up;b.onpointercancel=up;b.oncontextmenu=e=>e.preventDefault();
for(let i=0;i<N*N;i++){const e=$('div','ngc'+((i%N)%5==4&&i%N<N-1&&N>5?' c5r':'')+(((i/N|0)%5==4&&(i/N|0)<N-1&&N>5)?' c5b':''));e.dataset.i=i;cells.push(e);b.append(e)}
const setMode=m=>{mode=m;mf.classList.toggle('on',m==1);mx.classList.toggle('on',m==2)};
mf.onclick=()=>setMode(1);mx.onclick=()=>setMode(2);
und.onclick=()=>{if(done||!hist.length)return;unbad();hist.pop().reverse().forEach(([i,v])=>paintCell(i,v));upd()};
clr.onclick=()=>{if(done)return;unbad();const ch=[];cells.forEach((e,i)=>{if(st[i/N|0][i%N])ch.push([i,st[i/N|0][i%N]])});if(!ch.length)return;hist.push(ch);ch.forEach(([i])=>paintCell(i,0));upd()};
chk.onclick=()=>{if(done)return;unbad();const w2=[];st.forEach((r,y)=>r.forEach((v,x)=>{if(v==1&&!sol[y][x])w2.push(y*N+x)}));
if(!w2.length){cnt.className='gxk';cnt.innerHTML='👍 Bisher ist alles richtig';return}
bad=1;w2.forEach(i=>cells[i].classList.add('ngx'));cnt.className='gxk err';cnt.innerHTML=w2.length==1?'1 falsches Feld (rot)':w2.length+' falsche Felder (rot)';void cnt.offsetWidth;later(()=>{if(bad){unbad();upd()}},2600)};
tip.onclick=()=>{if(done)return;unbad();const l=[];st.forEach((r,y)=>r.forEach((v,x)=>{if((sol[y][x]==1)!=(v==1)||(v==2&&sol[y][x]==1))l.push(y*N+x)}));if(!l.length)return;
const i=l[R(l.length)],r=i/N|0,c=i%N;hints++;hist.push([[i,st[r][c]]]);paintCell(i,sol[r][c]?1:2);cells[i].dataset.h=1;upd();finish()};
const win=()=>{done=1;const t=Math.round((Date.now()-t0)/1000);let nb=0,m='🖼️ Geschafft in '+fm(t);
if(!hints&&(!best||t<best)){best=t;nb=1;try{localStorage.setItem(key,t)}catch(e){}m+=' · neue Bestzeit!'}
s.innerHTML=m;cnt.className='gxk';cnt.innerHTML='🖼️ Bild gelöst!';rl.concat(cl).forEach(e=>e.classList.add('ok'));b.classList.add('solved');
cells.forEach((e,i)=>{const r=i/N|0,c=i%N;e.classList.remove('m');if(sol[r][c]){e.style.setProperty('--h',(r*11+c*17)%360);later(()=>e.classList.add('fw'),(r+c)*35)}});
[mf,mx,und,tip,chk,clr].forEach(x=>x.disabled=true);
later(()=>endScreen({kind:'win',emoji:'🖼️',best:nb,title:'Bild gelöst!',sub:nb?'Neue Bestzeit für '+N+'×'+N+'!':hints?'Mit '+hints+(hints==1?' Tipp':' Tipps')+' gelöst. Für eine Bestzeit geht es ohne.':'Alle Zahlen stimmen.',stats:[['Zeit',fm(t)],['Bestzeit',best?fm(best):'–']].concat(hints?[['Tipps',hints]]:[]),review:1}),1300+N*70)};
row.append(mf,mx,und,tip,chk,clr);
w.append(corner,ccEl,rcEl,b);ow.append(w);app.append(ow,cnt,row);upd();
const tick=()=>{if(!done){s.innerHTML='🧩 '+fm(Math.round((Date.now()-t0)/1000))+(best?' · Bestzeit '+fm(best):'');later(tick,1000)}};tick()}

registerGame({id:'nonogramm',n:'Nonogramm',i:'🖼️',cat:'Puzzle',c:['#6366f1','#312e81'],fl:'',pl:'1',rules:'Fülle Felder nach den Zahlen am Rand. Jede Zahl sagt, wie viele Felder in einer Reihe am Stück gefüllt sind. Am Ende entsteht ein Bild. Jedes Rätsel lässt sich allein mit Logik lösen.',o:[['s','Größe',[['Leicht · 5×5',5],['Mittel · 10×10',10],['Schwer · 15×15',15]],1]],f:nono});
HELP['Nonogramm']={z:'Fülle die richtigen Felder des Rasters, bis alle Zahlen am Rand stimmen. Dabei entsteht ein verstecktes Bild.',
s:['Die Zahlen links gehören zur Zeile, die Zahlen oben zur Spalte. Eine Zahl sagt, wie viele Felder dort direkt hintereinander gefüllt sind. „3 1“ heißt: erst drei gefüllte Felder am Stück, danach mindestens ein leeres Feld, dann ein einzelnes gefülltes.','Tippe auf ein Feld, um es zu füllen. Noch einmal tippen macht es wieder leer. Du kannst auch mit dem Finger über mehrere Felder ziehen, dann werden alle in einer Reihe auf einmal gefüllt.','Mit „✕ Leer“ markierst du Felder, die sicher leer bleiben. Das hilft dir beim Denken und zählt nicht für die Lösung.','Sobald eine Zeile oder Spalte zu ihren Zahlen passt, werden die Zahlen blass. Sind alle Reihen richtig, ist das Bild gelöst und die Zeit wird gespeichert.'],
k:'Tippen oder Ziehen auf dem Raster. Mit der Maus füllt die linke Taste, die rechte Taste markiert ein leeres Feld. „↶ Zurück“ nimmt den letzten Zug zurück, „↻ Löschen“ leert das ganze Raster.',
p:['Jedes Rätsel hat genau eine Lösung und lässt sich ohne Raten finden.','„✓ Prüfen“ färbt falsch gefüllte Felder kurz rot.','„💡 Tipp“ löst ein Feld für dich. Mit Tipps gibt es keine neue Bestzeit.','Die Bestzeit wird für jede Größe einzeln gespeichert.'],
o:['Größe: Leicht hat 5×5 Felder, Mittel 10×10 und Schwer 15×15.'],
t:['Fang bei Reihen mit großen Zahlen an: Bei einer 8 in einer 10er-Reihe stehen die mittleren Felder immer fest.','Eine Zahl, die fast die ganze Reihe füllt, lässt nur wenig Spielraum. Dort findest du am meisten.','Wechsle oft zwischen Zeilen und Spalten. Ein Feld, das du in der Zeile gefunden hast, hilft sofort in der Spalte.','Markiere sichere leere Felder mit ✕. So siehst du schneller, wo noch Platz für eine Zahl ist.']};
(function(){const P=['0110110','1111111','1111111','0111110','0011100','0001000'],cs=P.map(r=>ngClues([...r].map(Number))),rs=[0,1,2,3,4,5,6].map(c=>ngClues(P.map(r=>+r[c]))),C=38,gx=244,gy=124;let m='';
P.forEach((r,y)=>[...r].forEach((v,x)=>{m+=`<rect x="${gx+x*C+2}" y="${gy+y*C+2}" width="${C-4}" height="${C-4}" rx="7" fill="${v==1?'#ffd166':'#ffffff'}" opacity="${v==1?1:.14}"/>`}));
cs.forEach((c,y)=>{c.slice().reverse().forEach((v,k)=>{m+=`<text x="${gx-14-k*26}" y="${gy+y*C+C/2+8}" text-anchor="end" font-family="system-ui,sans-serif" font-weight="800" font-size="24" fill="#c7d2fe">${v}</text>`})});
rs.forEach((c,x)=>{c.slice().reverse().forEach((v,k)=>{m+=`<text x="${gx+x*C+C/2}" y="${gy-12-k*26}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="24" fill="#c7d2fe">${v}</text>`})});
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#312e81"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/>${m}</svg>`;
THUMBS['nonogramm']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();
