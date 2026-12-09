
// Gerechte Torte: ein gerader Schnitt, gleich viele Kirschen je Farbe auf beiden Seiten
function torte(o){const s=bar(()=>torte(o)),W=420,H=620,C=[210,235],CR=150,TC=o.t,N=[2,2,2,4,4,4,6,6,8,8],cv=$('canvas','hk'),key='gt'+o.t;cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d');
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
let st=0,ci=-1,t=0,pts=0,solved=0,lt=0,nb=0,A=null,M=null,drag=null,bt=0,lk=0,msg='',lu='',cut=null,ch=[],cd=[],sol=null,kind='',gain=0;
const u=()=>{const m=`Torte ${Math.max(1,ci+1)}/10 · ${Math.max(0,Math.ceil(TC-t))} s · Punkte ${pts} · 🏆 ${best}`;if(m!=lu){lu=m;s.innerHTML=m}};
const gen=()=>{ci++;t=0;A=null;cut=null;msg='';lk=0;sol=null;const n=N[ci],nc=ci<5?0:ci<7?2:3;
for(let at=0;at<300;at++){const pl=[],put=()=>{for(let j=0;j<60;j++){const a=Math.random()*6.283,r0=Math.sqrt(Math.random())*(CR-34),p={x:C[0]+Math.cos(a)*r0,y:C[1]+Math.sin(a)*r0};if(pl.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>30)){pl.push(p);return p}}return null};
 const cc=[],dd=[];let fail=0;for(let i=0;i<n*2&&!fail;i++){const p=put();if(!p)fail=1;else{p.c=i<n?0:1;cc.push(p)}}for(let i=0;i<nc&&!fail;i++){const p=put();if(!p)fail=1;else dd.push(p)}if(fail)continue;
 const sols=[];for(let a=0;a<180;a++){const th=a*Math.PI/180,nx=Math.cos(th),ny=Math.sin(th);for(let d=-120;d<=120;d+=4){let bad=0,r=0,b=0;for(const p of cc){const e=nx*(p.x-C[0])+ny*(p.y-C[1])-d;if(Math.abs(e)<15){bad=1;break}if(e>0){p.c?b++:r++}}if(bad)continue;for(const p of dd)if(Math.abs(nx*(p.x-C[0])+ny*(p.y-C[1])-d)<13){bad=1;break}if(bad)continue;if(r==n/2&&b==n/2)sols.push([nx,ny,d])}}
 if(sols.length<(n<=2?30:n<=4?18:8))continue;ch=cc;cd=dd;sol=sols[R(sols.length)];break}
if(!sol){ch=[{x:150,y:185,c:0},{x:270,y:285,c:0},{x:150,y:285,c:1},{x:270,y:185,c:1}];cd=[];sol=[1,0,0]}
u()};
const line=(P,Q)=>{const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]),ux=(Q[0]-P[0])/L,uy=(Q[1]-P[1])/L;let nx=-uy,ny=ux;if(Math.abs(ny)>=Math.abs(nx)){if(ny>0){nx=-nx;ny=-ny}}else if(nx>0){nx=-nx;ny=-ny}
const sd=[[0,0],[0,0]];let bad='';ch.forEach(p=>{const e=nx*(p.x-P[0])+ny*(p.y-P[1]);if(Math.abs(e)<15)bad='Kirsche';sd[e>0?0:1][p.c]++});cd.forEach(p=>{if(Math.abs(nx*(p.x-P[0])+ny*(p.y-P[1]))<13&&!bad)bad='Kerze'});
const n2=ch.length/4;return {ux,uy,nx,ny,sd,bad,ok:!bad&&sd[0][0]==n2&&sd[0][1]==n2&&sd[1][0]==n2&&sd[1][1]==n2,lab:Math.abs(ny)>=Math.abs(nx)?['Obere','Untere']:['Linke','Rechte']}};
const cutAt=(P,Q)=>{if(Math.hypot(Q[0]-P[0],Q[1]-P[1])<30){msg='Setze die beiden Punkte weiter auseinander';return}
const r=line(P,Q);cut={P,Q,r};A=null;
if(r.ok){gain=50+Math.round(50*(TC-t)/TC);pts+=gain;solved++;st=3;kind='ok';bt=1.2;msg=''}
else{lk=.9;msg=r.bad=='Kirsche'?'Der Schnitt trifft eine Kirsche!':r.bad=='Kerze'?'Der Schnitt trifft eine Kerze!':'Ungerecht! Die Seiten sind nicht gleich.'}u()};
const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/(r.width||W),(e.clientY-r.top)*H/(r.height||H)]};
cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);if(st==0){st=1;return}if(st!=1||lk>0)return;M=p;
 if(A&&p[1]>H-58&&Math.abs(p[0]-W/2)<70){A=null;msg='';return}
 if(!A){A=p;drag=p;msg=''}else cutAt(A,p)};
cv.onpointermove=e=>{M=pos(e)};
cv.onpointerup=cv.onpointercancel=e=>{if(drag&&A&&st==1&&e.type=='pointerup'){const p=pos(e);if(Math.hypot(p[0]-drag[0],p[1]-drag[1])>40)cutAt(A,p)}drag=null};cv.oncontextmenu=e=>{e.preventDefault();A=null};
onkeydown=e=>{if(e.key=='Escape'){A=null;msg=''}};
const end=()=>{st=2;if(pts>best){best=pts;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();later(()=>scoreEnd({title:nb?'Neuer Bestwert!':solved==10?'Alle gerecht geteilt!':'Alle Torten verteilt',emoji:nb?'🏆':'🍰',best:nb,sub:nb?'So viele Punkte hattest du hier noch nie!':'Die Geschwister sind satt.',stats:[['Gerecht geteilt',solved+' von 10'],['Punkte',pts],['Bestwert',best]]}),600)};
const tx=(m,xx,yy,f,c,al)=>{x.font=`800 ${f}px ui-rounded,system-ui,sans-serif`;x.textAlign=al||'center';x.fillStyle=c||'#fff';x.fillText(m,xx,yy)};
const dot=(xx,yy,c,r)=>{x.beginPath();x.arc(xx,yy,r,0,7);x.fillStyle=c?'#2563eb':'#e11d48';x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke();if(c){x.beginPath();x.arc(xx,yy,r*.38,0,7);x.strokeStyle='#fff';x.stroke()}};
const draw=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b1740');g.addColorStop(1,'#0f2a4a');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#ffffff22';x.fillRect(0,0,W,6);x.fillStyle=t>TC-4?'#fb7185':'#a78bfa';x.fillRect(0,0,W*Math.max(0,1-t/TC),6);
x.fillStyle='#fbf3e4';x.beginPath();x.arc(C[0],C[1],CR+9,0,7);x.fill();x.fillStyle='#f3c08d';x.beginPath();x.arc(C[0],C[1],CR,0,7);x.fill();x.fillStyle='#fde9d2';x.beginPath();x.arc(C[0],C[1],CR-12,0,7);x.fill();x.lineWidth=5;x.strokeStyle='#f9a8d4';x.setLineDash([2,12]);x.lineCap='round';x.beginPath();x.arc(C[0],C[1],CR-6,0,7);x.stroke();x.setLineDash([]);
cd.forEach(p=>{x.fillStyle='#38bdf8';x.beginPath();x.roundRect(p.x-5,p.y-12,10,26,3);x.fill();x.fillStyle='#fff';x.fillRect(p.x-5,p.y-4,10,4);x.fillRect(p.x-5,p.y+6,10,4);x.fillStyle='#fb923c';x.beginPath();x.ellipse(p.x,p.y-18,5,8,0,0,7);x.fill();x.fillStyle='#fde047';x.beginPath();x.ellipse(p.x,p.y-17,2.5,4.5,0,0,7);x.fill()});
ch.forEach(p=>{x.strokeStyle='#4d7c0f';x.lineWidth=3;x.beginPath();x.moveTo(p.x,p.y-8);x.quadraticCurveTo(p.x+4,p.y-20,p.x+11,p.y-24);x.stroke();dot(p.x,p.y,p.c,11);x.fillStyle='#ffffff99';x.beginPath();x.arc(p.x-4,p.y-4,2.5,0,7);x.fill()});
let pv=null,show=null;if(cut&&lk>0)show=cut;else if(A&&M&&st==1&&Math.hypot(M[0]-A[0],M[1]-A[1])>=30){pv={P:A,Q:M,r:line(A,M)};show=pv}
if(show){const {P,Q,r}=show,L=Math.hypot(Q[0]-P[0],Q[1]-P[1]),ux=(Q[0]-P[0])/L,uy=(Q[1]-P[1])/L;x.lineCap='round';x.lineWidth=cut&&show==cut?5:3;x.strokeStyle=show==cut?(r.ok?'#4ade80':'#fb7185'):(r.bad?'#fb7185':'#fff');if(show==pv)x.setLineDash([9,7]);x.beginPath();x.moveTo(P[0]-ux*900,P[1]-uy*900);x.lineTo(P[0]+ux*900,P[1]+uy*900);x.stroke();x.setLineDash([])}
if(A&&st==1){x.beginPath();x.arc(A[0],A[1],7,0,7);x.fillStyle='#ffd166';x.fill();x.lineWidth=2;x.strokeStyle='#14213d';x.stroke()}
const r=show?show.r:null,face=i=>{if(st==3&&kind=='ok')return '🥳';if(!r)return '🙂';const a=r.sd[i][0]+r.sd[i][1],b=r.sd[1-i][0]+r.sd[1-i][1];return a>b?'😋':a<b?(b-a>=3?'😭':'😢'):'🙂'};
[0,1].forEach(i=>{const cx=14+i*202;x.fillStyle='#ffffff14';x.beginPath();x.roundRect(cx,H-186,190,112,16);x.fill();x.strokeStyle='#ffffff26';x.lineWidth=2;x.stroke();
tx(r?r.lab[i]+' Hälfte':(i?'Seite 2':'Seite 1'),cx+95,H-162,15,'#cbd5ff');tx(face(i),cx+46,H-100,44);
[0,1].forEach(c=>{const yy=H-132+c*34;dot(cx+112,yy,c,10);tx(r?String(r.sd[i][c]):'–',cx+142,yy+8,24);if(r&&r.sd[0][c]==r.sd[1][c])tx('✓',cx+172,yy+8,22,'#4ade80')})});
if(msg)tx(msg,W/2,H-196,17,'#fecdd3');else if(st==1)tx(A?'Zweiten Punkt setzen (oder ziehen)':'Tippe zwei Punkte für den Schnitt',W/2,H-196,16,'#cbd5ff');
if(A&&st==1){x.fillStyle='#ffffff1c';x.beginPath();x.roundRect(W/2-70,H-52,140,38,19);x.fill();tx('↺ Neu ansetzen',W/2,H-27,16,'#fff')}
if(st==0){x.fillStyle='rgba(20,15,40,.8)';x.beginPath();x.roundRect(24,H/2-110,W-48,150,18);x.fill();tx('Ein gerader Schnitt: Jede Seite bekommt',W/2,H/2-72,17);tx('gleich viele Kirschen jeder Farbe.',W/2,H/2-48,17);tx('Zwei Antippen legen die Linie fest.',W/2,H/2-14,16,'#cbd5ff');tx('Tippen zum Starten',W/2,H/2+22,22,'#ffd166')}
else if(st==3){x.fillStyle='rgba(20,15,40,.55)';x.beginPath();x.roundRect(40,C[1]-34,W-80,64,16);x.fill();tx(kind=='ok'?'Gerecht!  +'+gain:'Zeit abgelaufen',W/2,C[1]+10,34,kind=='ok'?'#4ade80':'#fb7185')}};
const go=now=>{const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;
if(st==1){t+=dt;if(lk>0){lk-=dt;if(lk<=0){cut=null}}if(t>=TC){t=TC;st=3;kind='time';bt=1.1;A=null;msg='';cut=null}u()}
else if(st==3){bt-=dt;if(bt<=0){if(ci>=9)end();else{gen();st=1}}}
draw();if(st!=2)raf=requestAnimationFrame(go)};
gen();ci=0;u();raf=requestAnimationFrame(go);
torte.dbg=()=>({ci:ci,st:st,pts:pts,solved:solved,sol:sol,n:ch.length/2,cd:cd.length,t:t,C:C})}
registerGame({"id":"gerechte-torte","n":"Gerechte Torte","i":"🍰","cat":"Puzzle","c":["#fb7185","#f59e0b"],"fl":"n","pl":"1","rules":"Eine Torte, zwei hungrige Geschwister und Kirschen in zwei Farben. Mit einem einzigen geraden Schnitt muss jede Seite von jeder Farbe gleich viele Kirschen bekommen. Zwei Antippen (oder Klicken, oder Ziehen) legen die Schnittlinie fest. Beim Bewegen siehst du eine Vorschau mit Zähler pro Seite. Der Schnitt darf keine Kirsche treffen. Ab Torte 6 stehen Kerzen auf dem Kuchen, durch die der Schnitt nicht führen darf. Stimmt es, gibt es Punkte und eine neue Torte, sonst darfst du neu ansetzen, bis die Zeit abläuft. Es gibt 10 Torten. Dein Bestwert wird auf diesem Gerät gespeichert.","o":[["t","Zeit pro Torte",[["Entspannt (25 s)",25],["Normal (15 s)",15],["Knapp (10 s)",10]],1]],f:torte});
HELP['Gerechte Torte']={"z":"Teile die Torte mit einem geraden Schnitt so, dass beide Seiten von jeder Kirschenfarbe gleich viele bekommen.","s":["Tippe oder klicke einen ersten Punkt und dann einen zweiten Punkt. Durch beide Punkte geht die Schnittlinie quer über die ganze Torte. Du kannst auch ziehen.","Vor dem zweiten Punkt zeigt eine Vorschau, wie viele rote und blaue Kirschen auf jeder Seite landen. Ein Häkchen zeigt, dass eine Farbe gleich verteilt ist.","Stimmt es bei beiden Farben, ist der Schnitt gerecht: Es gibt Punkte und die nächste Torte kommt.","Stimmt es nicht, darfst du neu ansetzen, solange die Zeit läuft. Danach geht es zur nächsten Torte.","Es gibt 10 Torten, am Ende zählen deine Punkte."],"k":"Zweimal antippen oder klicken, oder vom ersten zum zweiten Punkt ziehen. „Neu ansetzen“ oder Esc bricht den ersten Punkt ab.","p":["Pro Torte gibt es 50 Punkte plus bis zu 50 Bonuspunkte für übrige Zeit.","Der Schnitt darf keine Kirsche und keine Kerze treffen.","Das Kind mit den wenigsten Kirschen macht ein immer längeres Gesicht, das andere strahlt."],"o":["Zeit pro Torte: Entspannt (25 s), Normal (15 s) oder Knapp (10 s)."],"t":["Beginne mit einer Linie durch die Mitte und drehe sie, bis eine Farbe stimmt.","Ein Schnitt zwischen zwei Kirschen hat oft mehr Spielraum als einer, der knapp daneben liegt.","Setze die beiden Punkte weit auseinander, dann ist die Linie genauer."]};
