
// Same Game: Gruppen gleichfarbiger Steine entfernen, Steine rutschen nach, leere Spalten schließen sich
function sameGame(o){const N=o.n,K=o.k,s=bar(()=>sameGame(o)),PAL=['Roter Kreis','Blaues Quadrat','Gelbe Raute','Grünes Dreieck','Lila Sechseck'],key='sg'+N+'_'+K,wrap=$('div','sgw'),b=$('div','sgb'),row=$('div','gxbt'),und=$('button','sm','↶ Zurück');
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
let g=[],sc=0,hist=[],sel=[],bz=0,over=0,used=0;
b.style.setProperty('--n',N);row.append(und);wrap.append(b);app.append(wrap,row);
const mat=()=>g.map(r=>r.map(t=>t?t.v:-1)),left=()=>g.flat().filter(Boolean).length,
moves=v=>v.some((r,y)=>r.some((x,c)=>x>=0&&(x==r[c+1]||(v[y+1]&&x==v[y+1][c])))),
pts=n=>(n-1)*(n-1),bonus=N*N*10,
u=()=>{s.innerHTML=`Punkte ${sc}${sel.length?` <b style="color:var(--y)">+${pts(sel.length)}</b>`:''} · Übrig ${left()}${best?' · 🏆 '+best:''}`;und.disabled=bz||!hist.length},
pos=(t,r,c)=>{t.r=r;t.c=c;t.e.style.transform=`translate(${c*100}%,${r*100}%)`},
clr=()=>{sel.forEach(t=>t.e.classList.remove('sel'));sel=[]},
grp=t=>{const v=t.v,seen=new Set([t.r*N+t.c]),q=[[t.r,t.c]];for(let i=0;i<q.length;i++){const[y,x]=q[i];for(const[dy,dx]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=y+dy,z=x+dx;if(a<0||z<0||a>=N||z>=N||seen.has(a*N+z))continue;const n=g[a][z];if(n&&n.v==v){seen.add(a*N+z);q.push([a,z])}}}return q.map(([y,x])=>g[y][x])},
pick=q=>{clr();sel=q;q.forEach(t=>t.e.classList.add('sel'));u()},
mk=(v,r,c,fresh)=>{const e=$('button','sgt sgc'+v+(fresh?' in':''),'<i></i>');e.setAttribute('aria-label',PAL[v]);if(fresh)e.style.setProperty('--d',(r+c)*22+'ms');const t={e,v,r,c};pos(t,r,c);e.onclick=()=>tap(t);e.onpointerenter=ev=>{if(ev.pointerType=='mouse'&&!bz&&!over){const q=grp(t);if(q.length>1)pick(q);else{clr();u()}}};b.append(e);return t},
build=(v,fresh)=>{b.innerHTML='';g=v.map((r,y)=>r.map((x,c)=>x<0?null:mk(x,y,c,fresh)));sel=[]},
shake=t=>{t.e.classList.remove('shk');void t.e.offsetWidth;t.e.classList.add('shk')},
fall=()=>{let m=0;for(let c=0;c<N;c++){let w=N-1;for(let r=N-1;r>=0;r--){const t=g[r][c];if(!t)continue;if(w!=r){g[w][c]=t;g[r][c]=null;pos(t,w,c);m=1}w--}}return m},
slide=()=>{let w=0,m=0;for(let c=0;c<N;c++){if(!g[N-1][c])continue;if(w!=c){for(let r=0;r<N;r++){const t=g[r][c];g[r][w]=t;g[r][c]=null;if(t)pos(t,r,w)}m=1}w++}return m},
finish=()=>{over=1;const rem=left();let nb=0;if(!rem)sc+=bonus;if(!used&&sc>best){best=sc;nb=1;try{localStorage.setItem(key,best)}catch(e){}}
s.innerHTML=rem?`Keine Züge mehr · Übrig ${rem}`:`🎉 Alles abgeräumt!`;
later(()=>endScreen({kind:rem||nb?(nb?'win':'draw'):'win',emoji:rem?(nb?'🏆':'🧩'):'✨',best:nb,review:true,title:rem?(nb?'Neuer Bestwert!':'Keine Züge mehr'):'Alles abgeräumt!',sub:rem?rem+(rem==1?' Stein':' Steine')+' übrig.':'Bonus: +'+bonus+' Punkte',stats:[['Punkte',sc],['Übrig',rem],['Bestwert',best]]}),650)},
take=()=>{const q=sel;if(!q.length)return;bz=1;hist.push({v:mat(),sc});const n=q.length,p=pts(n);sc+=p;
const cx=q.reduce((a,t)=>a+t.c+.5,0)/n/N*100,cy=q.reduce((a,t)=>a+t.r+.5,0)/n/N*100,f=$('div','sgp','+'+p);f.style.left=cx+'%';f.style.top=cy+'%';b.append(f);later(()=>f.remove(),900);
q.forEach(t=>{g[t.r][t.c]=null;t.e.classList.remove('sel');t.e.classList.add('out')});sel=[];u();
later(()=>{q.forEach(t=>t.e.remove());const m1=fall();later(()=>{const m2=slide();later(()=>{bz=0;if(!moves(mat()))finish();u()},m2?330:40)},m1?310:0)},250)},
tap=t=>{if(bz||over)return;if(sel.includes(t)){take();return}const q=grp(t);if(q.length<2){clr();shake(t);u();return}pick(q)};
b.onpointerleave=e=>{if(e.pointerType=='mouse'&&!bz){clr();u()}};
und.onclick=()=>{if(bz||!hist.length)return;const h=hist.pop();used=1;over=0;sc=h.sc;build(h.v,0);u()};
let v;do{v=Array.from({length:N},()=>Array.from({length:N},()=>R(K)))}while(!moves(v));
build(v,1);u();
b.dbg={get g(){return g},get sc(){return sc},get over(){return over},tap,take,grp}}
registerGame({"id":"same-game","n":"Same Game","i":"🔷","cat":"Puzzle","c":["#7c3aed","#0ea5e9"],"fl":"n","pl":"1","rules":"Entferne Gruppen gleichfarbiger Steine und räume das Feld möglichst leer. Je größer die Gruppe, desto mehr Punkte gibt es.","o":[["n","Größe",[["8×8",8],["10×10",10],["12×12",12]],1],["k","Farben",[["3 Farben (leicht)",3],["4 Farben",4],["5 Farben (schwer)",5]],1]],f:sameGame});
HELP['Same Game']={z:'Räume das Feld ab: Entferne zusammenhängende Steine gleicher Farbe und sammle möglichst viele Punkte.',
s:['Tippe einen Stein an: Alle zusammenhängenden Steine derselben Farbe leuchten auf. Oben siehst du, wie viele Punkte die Gruppe bringt.','Tippe die leuchtende Gruppe noch einmal an, dann verschwindet sie. Am Computer genügt ein Klick, weil die Gruppe schon beim Darüberfahren leuchtet.','Steine darüber rutschen nach unten. Ist eine ganze Spalte leer, rücken die Spalten rechts davon nach links.','Das Spiel endet, wenn nirgends mehr zwei gleichfarbige Steine nebeneinander liegen.'],
k:'Antippen: erst auswählen, dann entfernen. „↶ Zurück“ nimmt den letzten Zug zurück.',
p:['Zusammenhängend heißt waagerecht oder senkrecht nebeneinander, nicht schräg. Einzelne Steine lassen sich nicht entfernen.','Eine Gruppe aus n Steinen gibt (n − 1)² Punkte: 2 Steine = 1, 3 = 4, 5 = 16, 10 = 81. Große Gruppen lohnen sich sehr.','Räumst du das ganze Feld leer, gibt es einen Bonus von 10 Punkten pro Feld (bei 10×10 also 1000).','Der Bestwert wird für jede Kombination aus Größe und Farben gespeichert, aber nur, wenn du nie „Zurück“ benutzt hast.'],
o:['Größe: 8×8, 10×10 oder 12×12.','Farben: 3 (leicht), 4 oder 5 (schwer). Weniger Farben bilden größere Gruppen. Jede Farbe hat auch eine eigene Form.'],
t:['Entferne nicht gleich jede kleine Gruppe: Lass Farben wachsen, bis große Gruppen entstehen.','Nimm Steine weg, die zwei gleichfarbige Gruppen trennen, dann rutschen diese zusammen.','Spare dir die größte Gruppe einer Farbe auf und mache sie durch andere Züge noch größer.']};
(function(){const C=[['#ef476f','c'],['#118ab2','s'],['#ffd166','d'],['#06d6a0','t'],['#b44fd8','h']],G=[[1,1,2,2,2,0,0,3,3,3],[1,1,1,2,0,0,0,4,3,3],[4,1,1,2,0,3,3,4,4,3],[4,4,0,0,0,3,1,1,4,4],[2,4,4,0,3,3,1,1,1,2],[2,2,4,0,3,2,2,1,1,2]],S=62,x0=10,y0=14;let m='';
const shape=(k,cx,cy,r,f)=>k=='c'?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`:k=='s'?`<rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" rx="${r*.45}" fill="${f}"/>`:k=='d'?`<polygon points="${cx},${cy-r-3} ${cx+r+3},${cy} ${cx},${cy+r+3} ${cx-r-3},${cy}" fill="${f}"/>`:k=='t'?`<polygon points="${cx},${cy-r} ${cx+r+3},${cy+r-2} ${cx-r-3},${cy+r-2}" fill="${f}"/>`:`<polygon points="${[0,1,2,3,4,5].map(i=>(cx+Math.cos(Math.PI/3*i)*(r+2)).toFixed(1)+','+(cy+Math.sin(Math.PI/3*i)*(r+2)).toFixed(1)).join(' ')}" fill="${f}"/>`;
const hl=new Set(['0,5','0,6','1,4','1,5','1,6','2,4']);
G.forEach((r,y)=>r.forEach((v,x)=>{const cx=x0+x*S+S/2,cy=y0+y*S+S/2,[f,k]=C[v],on=hl.has(y+','+x);m+=`<g${on?' filter="url(#gl)"':''}>${shape(k,cx,cy,on?25:22,f)}<ellipse cx="${cx-6}" cy="${cy-8}" rx="8" ry="5" fill="#fff" opacity=".35"/></g>`}));
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1b6e"/><stop offset="1" stop-color="#0f0b2e"/></linearGradient><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#fff"/></filter></defs><rect width="640" height="400" fill="url(#bg)"/>${m}</svg>`;
if(typeof THUMBS!='undefined')THUMBS['same-game']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();
