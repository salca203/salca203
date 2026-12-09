
// Wippkreise: Zwei Kreise teilen sich Luft, folge den Geisterkreisen
function wipp(o){const s=bar(()=>wipp(o)),W=420,H=560,CX=[120,300],CY=235,T=30,RM=110,S=Math.PI*RM*RM/.9,TOL=[.1,.07,.05][o.d],FM=[.8,1,1.15][o.d],cv=$('canvas','hk'),key='wk'+o.d+o.r,f1=n=>n.toFixed(1).replace('.',',');cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d');
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const rad=a=>Math.sqrt(a*S/Math.PI);
let st=0,hold=0,t=0,a=.5,sc=0,lt=0,nb=0,pat=R(3),p1=Math.random()*6.28,p2=Math.random()*6.28,w1=.35+Math.random()*.2,w2=.9+Math.random()*.5,pv=Math.random()*6.28,jt=0,jv=.5,jc=.5,flip=0,fw=0,fe=0,tf=o.r?6+Math.random()*3:1e9,ta=.5,inn=0,lu='',v=.6;
const bub=Array.from({length:7},(_,i)=>i/7);
const u=()=>{const m=`Zeit ${Math.max(0,Math.ceil(T-t))} s · Im Ziel ${f1(sc)} s · 🏆 ${f1(best/10)} s`;if(m!=lu){lu=m;s.innerHTML=m}};u();
const tgt=dt=>{let q;if(pat==0)q=.5+.3*Math.sin(t*w1+p1)+.1*Math.sin(t*w2+p2);else if(pat==1){if(t>=jt){jt=t+1.4+Math.random()*1.4;jv=.15+Math.random()*.7;if(Math.abs(jv-jc)<.2)jv=Math.max(.15,Math.min(.85,jc>.5?jv-.3:jv+.3))}jc+=(jv-jc)*Math.min(1,dt*6);q=jc}else q=.5+.32*Math.sin(t*(1.6+.4*Math.sin(t*.3)));return Math.max(.14,Math.min(.86,q))};
const begin=()=>{if(st==0)st=1;hold=1};
const end=()=>{st=2;hold=0;const r=Math.round(sc*10);if(r>best){best=r;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();
later(()=>scoreEnd({title:nb?'Neuer Bestwert!':'Zeit abgelaufen',emoji:nb?'🏆':'🫧',best:nb,sub:nb?'So lange warst du hier noch nie im Ziel!':'Die Geisterkreise sind dir davongeschwommen.',stats:[['Im Ziel',f1(sc)+' s'],['Treffer',Math.round(100*sc/T)+' %'],['Bestwert',f1(best/10)+' s']]}),600)};
cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}begin()};
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>{hold=0};cv.oncontextmenu=e=>e.preventDefault();
onkeydown=e=>{if(e.key==' '||e.key=='ArrowDown'){e.preventDefault();if(!e.repeat)begin()}};onkeyup=e=>{if(e.key==' '||e.key=='ArrowDown')hold=0};
const tx=(m,xx,yy,f,c,al)=>{x.font=`800 ${f}px ui-rounded,system-ui,sans-serif`;x.textAlign=al||'center';x.fillStyle=c||'#fff';x.fillText(m,xx,yy)};
const draw=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b1740');g.addColorStop(1,'#0f2a4a');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#ffffff22';x.fillRect(0,0,W,6);x.fillStyle=t>T-5?'#fb7185':'#a78bfa';x.fillRect(0,0,W*Math.max(0,1-t/T),6);
const ty=CY+RM+52,dir=(hold?1:-1)*(flip?-1:1);
x.fillStyle='#ffffff14';x.beginPath();x.roundRect(CX[0],ty-16,CX[1]-CX[0],32,16);x.fill();x.strokeStyle='#ffffff33';x.lineWidth=2;x.stroke();
bub.forEach(b=>{const bx=CX[0]+16+b*(CX[1]-CX[0]-32);x.fillStyle='#bfe9ff';x.beginPath();x.arc(bx,ty,5,0,7);x.fill()});
tx(dir>0?'◀ Luft fließt nach A':'Luft fließt nach B ▶',W/2,ty+38,15,'#cbd5ff');
const rA=rad(a),rB=rad(1-a);
x.lineWidth=5;x.setLineDash([9,7]);x.strokeStyle=inn?'#4ade80':'#ffffffb0';
x.beginPath();x.arc(CX[0],CY,rad(ta),0,7);x.stroke();x.beginPath();x.arc(CX[1],CY,rad(1-ta),0,7);x.stroke();x.setLineDash([]);
const cA=x.createRadialGradient(CX[0]-rA*.3,CY-rA*.3,rA*.1,CX[0],CY,rA);cA.addColorStop(0,'#ff9aa8');cA.addColorStop(1,'#ef476f');
const cB=x.createRadialGradient(CX[1]-rB*.3,CY-rB*.3,rB*.1,CX[1],CY,rB);cB.addColorStop(0,'#8be0ff');cB.addColorStop(1,'#118ab2');
x.fillStyle=cA;x.globalAlpha=.9;x.beginPath();x.arc(CX[0],CY,rA,0,7);x.fill();x.fillStyle=cB;x.beginPath();x.arc(CX[1],CY,rB,0,7);x.fill();x.globalAlpha=1;
tx('A',CX[0],CY+10,30);tx('B',CX[1],CY+10,30);
if(st==0){tx('Gedrückt halten zum Starten',W/2,50,22,'#ffd166')}
else if(flip||fw){const bl=fw&&Math.floor(t*6)%2;if(!bl){tx('Rohr vertauscht!',W/2,48,26,'#fb7185');tx(fw?'gleich pumpt das Halten andersherum':'Halten pumpt jetzt andersherum',W/2,72,15,'#fecdd3')}}
else tx('Halten: A wächst · Loslassen: B wächst',W/2,50,16,'#cbd5ff');
tx('Strömung: '+(v<.5?'zäh':v<.85?'normal':'pfeilschnell'),W/2,H-92,15,'#cbd5ff');
tx('Zeit im Zielbereich',W/2,H-64,14,'#cbd5ff');x.fillStyle='#ffffff22';x.beginPath();x.roundRect(30,H-52,W-60,18,9);x.fill();
if(sc>0){x.fillStyle=inn?'#4ade80':'#34d399';x.beginPath();x.roundRect(30,H-52,Math.max(18,(W-60)*sc/T),18,9);x.fill()}};
const go=now=>{const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;
if(st==1){t+=dt;
if(o.r){if(!flip&&!fw&&t>=tf-1)fw=1;if(fw&&t>=tf){fw=0;flip=1;fe=t+3.5}if(flip&&t>=fe){flip=0;tf=t+6+Math.random()*4}}
v=(.25+.75*(.5+.5*Math.sin(t*.4+pv)))*FM;a+=(hold?1:-1)*(flip?-1:1)*v*dt;a=Math.max(.1,Math.min(.9,a));
ta=tgt(dt);inn=Math.abs(a-ta)<TOL;if(inn)sc+=dt;
const dd=(hold?1:-1)*(flip?-1:1);for(let i=0;i<bub.length;i++){bub[i]-=dd*v*dt*.8;bub[i]=(bub[i]%1+1)%1}
if(t>=T){t=T;end()}u()}
draw();if(st!=2)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}
registerGame({"id":"wippkreise","n":"Wippkreise","i":"🫧","cat":"Action","c":["#38bdf8","#f472b6"],"fl":"n","pl":"1","rules":"Zwei Kreise teilen sich eine feste Menge Luft. Halte die Maustaste, die Leertaste oder den Finger gedrückt: Dann fließt Luft von B nach A. Loslassen: Sie fließt zurück. Die gestrichelten Geisterkreise zeigen die Zielgrößen und ändern ständig ihre Größe. Je länger deine Kreise darauf passen, desto voller wird die Leiste. Eine Runde dauert 30 Sekunden. Manchmal blinkt „Rohr vertauscht!“, dann pumpt das Halten die Luft andersherum. Dein Bestwert wird auf diesem Gerät gespeichert.","o":[["d","Schwierigkeit",[["Leicht",0],["Mittel",1],["Schwer",2]],1],["r","Rohr vertauscht",[["Ja",1],["Nein",0]]]],f:wipp});
HELP['Wippkreise']={"z":"Halte die Luft zwischen zwei Kreisen so im Gleichgewicht, dass sie möglichst lange auf den gestrichelten Geisterkreisen liegen.","s":["Halte die Maustaste, die Leertaste oder den Finger gedrückt: Die Luft fließt von B nach A, A wächst und B schrumpft.","Lass los: Die Luft fließt zurück, B wächst und A schrumpft.","Die gestrichelten Kreise zeigen, wie groß A und B gerade sein sollen. Sie bewegen sich ständig.","Passen deine Kreise auf die Geisterkreise, werden sie grün und die Leiste unten füllt sich.","Nach 30 Sekunden zählt die Zeit, die du im Ziel warst."],"k":"Maustaste, Leertaste oder Finger gedrückt halten.","p":["Gewertet wird die Zeit im Zielbereich, höchstens 30 Sekunden.","Die Strömung wechselt zwischen zäh und pfeilschnell.","Blinkt „Rohr vertauscht!“, pumpt das Halten kurze Zeit andersherum."],"o":["Schwierigkeit: Leicht (großer Zielbereich), Mittel oder Schwer (kleiner Zielbereich, schnellere Strömung).","Rohr vertauscht: Ja oder Nein."],"t":["Halte nicht dauerhaft, sondern pumpe in kurzen Stößen, dann überschießt du nicht.","Schau auf die Geisterkreise und fahre ihnen etwas voraus.","Achte auf die Warnung, bevor das Rohr vertauscht wird."]};
