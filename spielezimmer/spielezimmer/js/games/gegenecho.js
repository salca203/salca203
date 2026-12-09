
// Gegenecho: Rundenbasiertes Sternen-Rätsel. Das Echo macht deine Züge verspätet und verkehrt herum nach.
function gegenecho(o){const s=bar(()=>gegenecho(o)),W=420,H=560,N=7,C=56,GX=14,GY=96,BASE=[26,20,16][o.d],E2L=[7,6,5][o.d],cv=$('canvas','hk'),key='ge'+o.d+o.e,fx=FX();cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d');
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const DX=[0,0,1,0,-1],DY=[0,-1,0,1,0],opp=m=>m?(m+1)%4+1:0,mv=(c,m)=>{const a=c%N+DX[m],b=(c/N|0)+DY[m];return a<0||b<0||a>=N||b>=N?-1:b*N+a};
const step=(S,m,L)=>{const np=mv(S.p,m);if(np<0||L.wl[np])return null;let dead=0,mask=S.mask;const es=[],qs=[];
S.es.forEach((e0,i)=>{const q=S.qs[i],mm=opp(q[0]);let ne=e0;if(mm){const c=mv(e0,mm);if(c>=0&&!L.wl[c])ne=c}if(ne==np||(ne==S.p&&e0==np))dead=1;es.push(ne);qs.push(q.slice(1).concat(m))});
[np,...es].forEach(c=>{const b=L.sa[c];if(b>=0)mask&=~(1<<b)});return {S:{p:np,es,qs,mask},dead}};
const enc=S=>{let k=S.p;S.es.forEach(e=>k=k*49+e);S.qs.forEach(q=>{let v=0;q.forEach(m=>v=v*5+m);k=k*Math.pow(5,q.length)+v});return k*64+S.mask};
const solve=(S0,L,maxD,cap)=>{let cur=[S0],seen=new Set([enc(S0)]);if(!S0.mask)return 0;for(let d=1;d<=maxD;d++){const nx=[];for(const S of cur)for(let m=1;m<5;m++){const r=step(S,m,L);if(!r||r.dead)continue;if(!r.S.mask)return d;const k=enc(r.S);if(seen.has(k))continue;seen.add(k);if(seen.size>cap)return -1;nx.push(r.S)}cur=nx;if(!cur.length)return -1}return -1};
const limBase=lv=>Math.max(12,BASE-Math.floor((lv-1)/2));
const build=lv=>{const ne=o.e&&lv>=E2L?2:1,lb=limBase(lv);let ns=Math.min(6,3+Math.floor((lv-1)/3));
for(let at=0;at<400;at++){if(at>0&&at%50==0&&ns>2)ns--;const wl=Array(N*N).fill(0),nw=5+Math.min(5,Math.floor(lv/2));for(let i=0;i<nw;i++)wl[R(N*N)]=1;
const fr=[];for(let c=0;c<N*N;c++)if(!wl[c])fr.push(c);const sh=shuf(fr),dist=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0));
const p=sh[0],es=[];for(let i=1;i<sh.length&&es.length<ne;i++)if(dist(sh[i],p)>=3&&!es.includes(sh[i]))es.push(sh[i]);if(es.length<ne)continue;
const stars=sh.filter(c=>c!=p&&!es.includes(c)).slice(0,ns),sa=Array(N*N).fill(-1);stars.forEach((c,i)=>sa[c]=i);
const L={wl,sa,stars},S0={p,es,qs:es.map((_,i)=>Array(i?3:2).fill(0)),mask:(1<<ns)-1},opt=solve(S0,L,lb-2,60000);
if(opt>=ns+1)return {...L,S0,opt,lim:lb}}
const wl=Array(N*N).fill(0),sa=Array(N*N).fill(-1);sa[24]=0;return {wl,sa,stars:[24],S0:{p:3,es:[45],qs:[[0,0]],mask:1},opt:3,lim:lb}};
let st=1,lv=1,done=0,lives=3,moves=0,L=build(1),G=L.S0,tm=0,msg='',lt=0,nb=0,lu='',sx=0,sy=0,sd=0;
const dp=[[G.p%N,G.p/N|0]],de=G.es.map(e=>[e%N,e/N|0]);
const sync=()=>{dp[0]=[G.p%N,G.p/N|0];G.es.forEach((e,i)=>de[i]=[e%N,e/N|0]);de.length=G.es.length};
const reset=()=>{G=L.S0;moves=0;sync()};
const u=()=>{const m=`Level ${lv} · Züge ${Math.max(0,L.lim-moves)} · ${'❤️'.repeat(lives)||'💔'} · 🏆 ${best}`;if(m!=lu){lu=m;s.innerHTML=m}};
const end=()=>{st=2;if(done>best){best=done;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();later(()=>scoreEnd({title:nb?'Neuer Bestwert!':'Keine Versuche mehr',emoji:nb?'🏆':'🔊',best:nb,sub:nb?'So viele Level hast du hier noch nie geschafft!':'Das Echo war diesmal schneller.',stats:[['Level',done],['Bestwert',best]]}),500)};
const fail=m=>{lives--;msg=m;st=4;tm=1;u()};
const cxy=(a,b)=>[GX+a*C+C/2,GY+b*C+C/2];
const tryMove=m=>{if(st!=1)return;const pm=G.mask,r=step(G,m,L);if(!r)return;moves++;G=r.S;
const pc=[G.p,...G.es];L.stars.forEach((c,i)=>{if((pm>>i&1)&&!(G.mask>>i&1)){const q=cxy(c%N,c/N|0);fx.burst(q[0],q[1],'#ffd166',12,4);fx.text(q[0],q[1]-20,'★','#ffd166',24)}});
if(r.dead){const q=cxy(G.p%N,G.p/N|0);fx.burst(q[0],q[1],'#ef476f',18,5);fail('Echo hat dich erwischt!')}
else if(!G.mask){done++;msg='Geschafft!';st=3;tm=.8}
else if(moves>=L.lim)fail('Zuglimit erreicht!');u()};
onkeydown=e=>{const m={ArrowUp:1,w:1,ArrowRight:2,d:2,ArrowDown:3,s:3,ArrowLeft:4,a:4}[e.key];if(m){e.preventDefault();tryMove(m)}};
const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/(r.width||W),(e.clientY-r.top)*H/(r.height||H)]};
cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}[sx,sy]=pos(e);sd=1};
cv.onpointerup=e=>{if(!sd)return;sd=0;const [px,py]=pos(e);let dx=px-sx,dy=py-sy;if(Math.hypot(dx,dy)<22){const c=cxy(G.p%N,G.p/N|0);dx=px-c[0];dy=py-c[1]}if(Math.abs(dx)<1&&Math.abs(dy)<1)return;tryMove(Math.abs(dx)>Math.abs(dy)?(dx>0?2:4):(dy>0?3:1))};
cv.onpointercancel=()=>{sd=0};cv.oncontextmenu=e=>e.preventDefault();
const tx=(m,a,b,f,c,al)=>{x.font=`800 ${f}px ui-rounded,system-ui,sans-serif`;x.textAlign=al||'center';x.fillStyle=c||'#fff';x.fillText(m,a,b)};
const ECOL=['#f472b6','#fb923c'];
const draw=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b1740');g.addColorStop(1,'#0f2a4a');x.fillStyle=g;x.fillRect(0,0,W,H);
tx('Level '+lv,W/2,40,26);tx('Züge übrig: '+Math.max(0,L.lim-moves),W/2,68,17,L.lim-moves<=3?'#fb7185':'#cbd5ff');
for(let c=0;c<N*N;c++){const a=c%N,b=c/N|0,px=GX+a*C,py=GY+b*C;x.fillStyle=L.wl[c]?'#475569':((a+b)%2?'#2b2a5e':'#332f6c');x.beginPath();x.roundRect(px+2,py+2,C-4,C-4,9);x.fill();if(L.wl[c]){x.fillStyle='#64748b';x.beginPath();x.roundRect(px+8,py+8,C-16,C-16,6);x.fill()}}
L.stars.forEach((c,i)=>{if(G.mask>>i&1){const q=cxy(c%N,c/N|0);tx('⭐',q[0],q[1]+10,30)}});
const k=Math.min(1,.35);dp[0][0]+=(G.p%N-dp[0][0])*k;dp[0][1]+=((G.p/N|0)-dp[0][1])*k;G.es.forEach((e,i)=>{de[i][0]+=(e%N-de[i][0])*k;de[i][1]+=((e/N|0)-de[i][1])*k});
G.es.forEach((e,i)=>{const q=cxy(de[i][0],de[i][1]),m=opp(G.qs[i][0]);x.fillStyle=ECOL[i];x.globalAlpha=.88;x.beginPath();x.arc(q[0],q[1],C*.36,0,7);x.fill();x.globalAlpha=1;x.lineWidth=3;x.strokeStyle='#14213d';x.stroke();tx(i?'E2':'E',q[0],q[1]+7,20,'#14213d');
if(m){const ax=q[0]+DX[m]*C*.42,ay=q[1]+DY[m]*C*.42;x.fillStyle='#fff';x.beginPath();x.moveTo(ax+DX[m]*8,ay+DY[m]*8);x.lineTo(ax+DY[m]*7,ay+DX[m]*7);x.lineTo(ax-DY[m]*7,ay-DX[m]*7);x.fill()}});
const pq=cxy(dp[0][0],dp[0][1]);x.fillStyle='#22d3ee';x.beginPath();x.arc(pq[0],pq[1],C*.36,0,7);x.fill();x.lineWidth=3;x.strokeStyle='#14213d';x.stroke();tx('DU',pq[0],pq[1]+7,18,'#14213d');
fx.draw(x);
tx('Echo: '+G.qs.map((q,i)=>(i?3:2)+' Züge später, verkehrt').join(' · '),W/2,H-52,13,'#cbd5ff');tx('Pfeiltasten, Wischen oder Antippen',W/2,H-28,15,'#a5b4fc');
if(st==3||st==4){x.fillStyle='rgba(20,15,40,.8)';x.beginPath();x.roundRect(40,H/2-40,W-80,80,18);x.fill();tx(msg,W/2,H/2+10,26,st==3?'#4ade80':'#fb7185')}};
const go=now=>{const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;
if(st==3){tm-=dt;if(tm<=0){lv++;L=build(lv);reset();st=1;u()}}else if(st==4){tm-=dt;if(tm<=0){if(lives<=0){end()}else{reset();st=1;u()}}}
fx.step(dt*60);draw();if(st!=2)raf=requestAnimationFrame(go)};u();raf=requestAnimationFrame(go);
gegenecho.dbg=()=>({st,lv,done,lives,moves,L,G,tryMove,solve,step})}
registerGame({"id":"gegenecho","n":"Gegenecho","i":"🔊","cat":"Puzzle","c":["#f472b6","#6366f1"],"fl":"n","pl":"1","rules":"Du sammelst Sterne auf einem Raster, während dein Echo deine Züge mit zwei Schritten Verspätung und verkehrt herum nachmacht: Gehst du nach links, geht es zwei Züge später nach rechts. Das Spiel ist rundenbasiert, es passiert nichts, solange du nicht ziehst. Läuft das Echo gegen eine Wand, verfällt sein Zug. Sterne verschwinden, wenn du oder dein Echo darüber läuft. Sind alle Sterne weg, ist das Level geschafft. Berührt dich das Echo oder gehen dir die Züge aus, startet das Level nach einer Sekunde neu und du verlierst einen von drei Versuchen. Jedes Level wird zufällig erzeugt und ist garantiert lösbar. Das Zuglimit (am Anfang 20) wird langsam strenger. Ab Level 6 kommt ein zweites Echo mit drei Zügen Verspätung dazu. Dein Bestwert wird auf diesem Gerät gespeichert.","o":[["d","Zuglimit",[["Großzügig (26)",0],["Normal (20)",1],["Knapp (16)",2]],1],["e","Zweites Echo",[["Ja",1],["Nein",0]]]],f:gegenecho});
HELP['Gegenecho']={"z":"Sammle alle Sterne, ohne dass dich dein Echo berührt, und schaffe so viele Level wie möglich.","s":["Du bist das blaue „DU“. Mit jedem Zug gehst du einen Schritt in eine Richtung.","Dein Echo (rosa) wiederholt jeden deiner Züge mit zwei Zügen Verspätung, aber in Gegenrichtung: Du links, es rechts.","Der weiße Pfeil am Echo zeigt, wohin es in deinem nächsten Zug geht.","Sterne verschwinden, sobald du oder dein Echo darüber läuft. Alle Sterne weg = Level geschafft.","Berührt dich das Echo oder sind die Züge verbraucht, startet das Level neu und du verlierst einen Versuch."],"k":"Pfeiltasten oder WASD, Wischen auf dem Spielfeld, oder tippe in die Richtung, in die du gehen willst.","p":["Pro Spiel hast du 3 Versuche, gewertet werden geschaffte Level.","Läuft das Echo gegen eine Wand oder den Rand, verfällt sein Zug. Auch du kannst nicht durch Wände.","Jedes Level ist zufällig und lösbar. Das Zuglimit wird langsam strenger.","Ab Level 6 gibt es ein zweites Echo (E2) mit drei Zügen Verspätung."],"o":["Zuglimit: Großzügig (26), Normal (20) oder Knapp (16) am Anfang.","Zweites Echo: Ja oder Nein."],"t":["Klemme das Echo an einer Wand fest, damit es nicht stört.","Schicke das Echo in Ecken, die du selbst nicht erreichst: Es sammelt Sterne für dich.","Plane drei Züge voraus: Was du jetzt tust, macht das Echo erst später."]};
