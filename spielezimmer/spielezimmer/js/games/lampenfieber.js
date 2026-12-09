
// Lampenfieber: Lampe verschieben, Schatten ins Grüne werfen, Rotes freihalten
function lampen(o){const s=bar(()=>lampen(o)),W=420,H=620,CXo=210,CYo=330,KMIN=1.8,KMAX=2.8,TR=20,ZR=[1.2,1,.85][o.d],ROT=[6,5,4][o.d],L2R=[10,8,6][o.d],cv=$('canvas','hk'),key='lf'+o.d,BX=W-62,BY=H-72,BR=44;cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d');
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const rect=(a,b,w,h)=>[a,b,a+w,b,a+w,b+h,a,b+h],rr=(cx,cy,w,h,an)=>{const c=Math.cos(an),n=Math.sin(an);return [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].flatMap(([px,py])=>[cx+px*c-py*n,cy+px*n+py*c])};
const star=()=>{const p=[];for(let i=0;i<10;i++){const r=i%2?27:50,an=-Math.PI/2+i*Math.PI/5;p.push(Math.cos(an)*r,Math.sin(an)*r)}return p};
const OBJ=[()=>[rect(-9,-12,18,64),rect(-26,-24,52,18),rect(-26,-52,12,32),rect(-6,-52,12,32),rect(14,-52,12,32)],
()=>[star()],
()=>[rr(0,-22,16,76,.32),rr(0,-22,16,76,-.32),rr(-19,34,22,22,0),rr(19,34,22,22,0),rr(-9,16,10,28,.3),rr(9,16,10,28,-.3)],
()=>[rect(-14,-48,28,100),rect(-40,-10,32,13),rect(-40,-36,13,40),rect(8,0,32,13),rect(27,-24,13,38),[-24,46,24,46,18,72,-18,72]],
()=>[rect(-26,-50,11,100),rect(15,-50,11,100),...[0,1,2,3,4].map(i=>rect(-26,-40+i*23,52,9))]];
let st=0,hold=0,t=0,rd=o.s|0,pts=0,lt=0,nb=0,lx=W/2,ly=150,k=KMIN,obj=-1,ang0=0,om=0,tt=0,Z=[],ok=0,cov=0,red=0,bt=0,gain=0,lu='',btn=-1,lamp=-1,tg={Lx:0,Ly:0,k:KMIN};
const ang=()=>rd>=ROT?ang0+om*t:0;
const polys=th=>OBJ[obj]().map(p=>{const out=[],c=Math.cos(th),n=Math.sin(th);for(let i=0;i<p.length;i+=2)out.push(CXo+(p[i]*c-p[i+1]*n)*1.2,CYo+(p[i]*n+p[i+1]*c)*1.2);return out});
const proj=(pl,Lx,Ly,kk)=>pl.map(p=>{const q=[];for(let i=0;i<p.length;i+=2)q.push(Lx+(p[i]-Lx)*kk,Ly+(p[i+1]-Ly)*kk);return q});
const inPoly=(px,py,p)=>{let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const xi=p[i],yi=p[i+1],xj=p[j],yj=p[j+1];if((yi>py)!=(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)c=!c}return c};
const inAny=(px,py,ps)=>ps.some(p=>inPoly(px,py,p));
const shadows=(Lx,Ly,kk,th)=>{const pl=polys(th);return [proj(pl,Lx,Ly,kk),rd>=L2R?proj(pl,W-Lx,Ly,kk):[]]};
const zp=(z,f)=>{const a=[[z.x,z.y]];for(let i=0;i<6;i++)a.push([z.x+Math.cos(i*1.0472)*z.r*.5*f,z.y+Math.sin(i*1.0472)*z.r*.5*f]);for(let i=0;i<12;i++)a.push([z.x+Math.cos(i*.5236)*z.r*.95*f,z.y+Math.sin(i*.5236)*z.r*.95*f]);return a};
const newRound=()=>{rd++;t=0;ok=0;k=KMIN;let n=OBJ.length,q;do{q=R(n)}while(q==obj&&n>1);obj=q;
if(rd>=ROT){om=Math.min(.55,.3+.04*(rd-ROT))*(Math.random()<.5?-1:1);ang0=Math.random()*6.28;tt=3+Math.random()*7}else{om=0;ang0=0;tt=0}
const ng=Math.min(3,1+(rd>3)+(rd>7)),nr=Math.min(3,1+(rd>2)+(rd>6)),okB=z=>z.x>z.r+8&&z.x<W-z.r-8&&z.y>z.r+60&&z.y<H-150-z.r,hit=(z,A)=>[...A].some(m=>Math.hypot(m.x-z.x,m.y-z.y)<m.r+z.r+10);
let G=[],Rz=[],Ls=[W/2,150],kS=2.3,found=0;
for(let at=0;at<160&&!found;at++){const lev=at<70?0:at<120?1:2;kS=1.9+Math.random()*.8;const sx=40+R(W-80),sy=80+R(H-270),lx2=CXo-(sx-CXo)/(kS-1),ly2=CYo-(sy-CYo)/(kS-1);
 if(lx2<24||lx2>W-24||ly2<24||ly2>H-24||Math.hypot(lx2-CXo,ly2-CYo)<80||(lx2>W-140&&ly2>H-160))continue;
 const th=rd>=ROT?ang0+om*tt:0,SCN=[[0,0,0,0],[6,0,0,0],[-6,0,0,0],[0,6,0,0],[0,-6,0,0],[0,0,.06,0],[0,0,-.06,0]].concat(rd>=ROT?[[0,0,0,.1],[0,0,0,-.1]]:[]),
 uns=SCN.map(([a,b,c,d2])=>{const h=shadows(lx2+a,ly2+b,kS+c,th+d2);return h[0].concat(h[1])}),U=lev==2?[uns[0]]:uns,xs=uns[0].flatMap(p=>p.filter((_,i)=>i%2==0)),ys=uns[0].flatMap(p=>p.filter((_,i)=>i%2==1)),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),
 tg1=lev?Math.max(1,ng-lev):ng,tr1=lev?Math.max(1,nr-lev):nr;
 G=[];for(let j=0;j<150&&G.length<tg1;j++){const cx=x0+Math.random()*(x1-x0),cy=y0+Math.random()*(y1-y0);for(let r=Math.round(26*ZR);r>=10;r-=3){const z={x:cx,y:cy,r,g:1};if(!okB(z)||hit(z,G))continue;if(zp(z,1).every(a=>U.every(w2=>inAny(a[0],a[1],w2)))){G.push(z);break}}}
 if(G.length<tg1)continue;
 Rz=[];for(let j=0;j<200&&Rz.length<tr1;j++){const cx=20+Math.random()*(W-40),cy=70+Math.random()*(H-230);if(j<120&&!G.some(m=>Math.hypot(m.x-cx,m.y-cy)<m.r+130))continue;for(let r=24;r>=10;r-=3){const z={x:cx,y:cy,r,g:0};if(!okB(z)||hit(z,[...G,...Rz]))continue;if(!zp({x:cx,y:cy,r:r+8},1).some(a=>U.some(w2=>inAny(a[0],a[1],w2)))){Rz.push(z);break}}}
 if(Rz.length<tr1)continue;
 Ls=[lx2,ly2];found=1}
if(!found){kS=2.3;Ls=[CXo,CYo+61];G=[{x:W/2,y:250,r:18,g:1}];Rz=[]}
Z=[...G,...Rz];tg={Lx:Ls[0],Ly:Ls[1],k:kS}};
const u=()=>{const m=`Runde ${rd} · ${Math.max(0,Math.ceil(TR-t))} s · Punkte ${pts} · 🏆 ${best}`;if(m!=lu){lu=m;s.innerHTML=m}};
const check=()=>{const sh=shadows(lx,ly,k,ang()),un=sh[0].concat(sh[1]);let gc=0,gt=0,rh=0;Z.forEach(z=>{const a=zp(z,z.g?1:1.1);if(z.g){a.forEach(p=>{gt++;if(inAny(p[0],p[1],un))gc++})}else if(a.some(p=>inAny(p[0],p[1],un)))rh=1});cov=gt?gc/gt:0;red=rh;return sh};
const mv=(px,py)=>{lx=Math.max(10,Math.min(W-10,px));ly=Math.max(10,Math.min(H-10,py))};
const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/(r.width||W),(e.clientY-r.top)*H/(r.height||H)]};
const start=()=>{if(st==0)st=1};
cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const [px,py]=pos(e);start();if(Math.hypot(px-BX,py-BY)<BR+14){btn=e.pointerId;hold=1}else{lamp=e.pointerId;mv(px,py);if(e.pointerType=='mouse')hold=1}};
cv.onpointermove=e=>{if(e.pointerType=='mouse'||e.pointerId==lamp){const [px,py]=pos(e);mv(px,py)}};
cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerId==btn){btn=-1;hold=0}if(e.pointerId==lamp)lamp=-1;if(e.pointerType=='mouse'&&btn<0)hold=0};cv.oncontextmenu=e=>e.preventDefault();
onkeydown=e=>{if(e.key==' '){e.preventDefault();start();hold=1}else if(e.key.startsWith('Arrow')){e.preventDefault();start();mv(lx+(e.key=='ArrowRight')*14-(e.key=='ArrowLeft')*14,ly+(e.key=='ArrowDown')*14-(e.key=='ArrowUp')*14)}};onkeyup=e=>{if(e.key==' ')hold=0};
const end=()=>{st=2;hold=0;if(pts>best){best=pts;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();later(()=>scoreEnd({title:nb?'Neuer Bestwert!':'Zeit abgelaufen',emoji:nb?'🏆':'💡',best:nb,sub:nb?'So viele Punkte hattest du hier noch nie!':'Der Schatten hat das Ziel nicht rechtzeitig getroffen.',stats:[['Runden',rd-1],['Punkte',pts],['Bestwert',best]]}),600)};
const tx=(m,xx,yy,f,c,al)=>{x.font=`800 ${f}px ui-rounded,system-ui,sans-serif`;x.textAlign=al||'center';x.fillStyle=c||'#fff';x.fillText(m,xx,yy)};
const fillP=(ps,c)=>{x.fillStyle=c;ps.forEach(p=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()})};
const draw=()=>{const sh=check(),th=ang();const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#efe3c8');g.addColorStop(1,'#d6c3a0');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#ffffff55';x.fillRect(0,0,W,6);x.fillStyle=t>TR-5?'#ef4444':'#7c3aed';x.fillRect(0,0,W*Math.max(0,1-t/TR),6);
fillP(sh[0],'rgba(28,20,52,.84)');fillP(sh[1],'rgba(30,70,170,.72)');
Z.forEach(z=>{x.beginPath();x.arc(z.x,z.y,z.r,0,7);x.fillStyle=z.g?'rgba(34,197,94,.30)':'rgba(239,68,68,.30)';x.fill();x.lineWidth=4;x.strokeStyle=z.g?'#15803d':'#b91c1c';x.setLineDash(z.g?[]:[8,5]);x.stroke();x.setLineDash([]);tx(z.g?'✓':'✕',z.x,z.y+8,z.r*.9,z.g?'#bbf7d0':'#fecaca')});
fillP(polys(th),'#c2813b');x.strokeStyle='#7c4a14';x.lineWidth=2;polys(th).forEach(p=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.stroke()});
x.setLineDash([6,6]);x.strokeStyle='#ffffffaa';x.lineWidth=2;x.beginPath();x.moveTo(lx,ly);x.lineTo(CXo+(CXo-lx)*(k-1),CYo+(CYo-ly)*(k-1));x.stroke();x.setLineDash([]);
const lamps=[[lx,ly,'#ffd166','#fff3c4']];if(rd>=L2R)lamps.push([W-lx,ly,'#60a5fa','#dbeafe']);
lamps.forEach(([a,b,c1,c2])=>{const rg=x.createRadialGradient(a,b,2,a,b,34);rg.addColorStop(0,c2);rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.beginPath();x.arc(a,b,34,0,7);x.fill();x.fillStyle=c1;x.beginPath();x.arc(a,b,13,0,7);x.fill();x.lineWidth=3;x.strokeStyle='#14213d';x.stroke()});
tx('Grün abgedeckt: '+Math.floor(cov*100)+' %',14,34,17,cov>=.9?'#15803d':'#3b2f1a','left');tx(red?'Rot berührt!':'Rot frei',W-14,34,17,red?'#b91c1c':'#3b2f1a','right');
x.beginPath();x.arc(BX,BY,BR,0,7);x.fillStyle=hold?'#7c3aed':'#2a2150';x.fill();x.lineWidth=4;x.strokeStyle='#a78bfa';x.stroke();x.beginPath();x.arc(BX,BY,BR+7,-Math.PI/2,-Math.PI/2+6.2832*(k-KMIN)/(KMAX-KMIN));x.lineWidth=5;x.strokeStyle='#ffd166';x.stroke();tx('💡',BX,BY-2,24);tx('Näher',BX,BY+22,13);
if(st==0){x.fillStyle='rgba(20,15,40,.78)';x.beginPath();x.roundRect(30,H/2-60,W-60,130,18);x.fill();tx('Lampe bewegen: Schatten ins Grüne,',W/2,H/2-22,18);tx('das Rote bleibt frei.',W/2,H/2+4,18);tx('Tippen zum Starten',W/2,H/2+46,22,'#ffd166')}
else if(st==3){tx('Geschafft!  +'+gain,W/2,H/2,38,'#15803d');}};
const go=now=>{const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;
if(st==1){t+=dt;k+=(hold?1:-1)*1.4*dt;k=Math.max(KMIN,Math.min(KMAX,k));check();
 if(cov>=.9&&!red)ok+=dt;else ok=0;
 if(ok>=.25){gain=100+Math.round((TR-t)*5);pts+=gain;st=3;bt=.9}else if(t>=TR){t=TR;end()}u()}
else if(st==3){bt-=dt;if(bt<=0){newRound();st=1}u()}
draw();if(st!=2)raf=requestAnimationFrame(go)};
newRound();u();raf=requestAnimationFrame(go);
lampen.dbg=()=>({Lx:tg.Lx,Ly:tg.Ly,k:k,ks:tg.k,rd:rd,st:st,t:t,tt:tt,cov:cov,red:red,pts:pts,Z:Z.length,obj:obj})}
registerGame({"id":"lampenfieber","n":"Lampenfieber","i":"💡","cat":"Action","c":["#fbbf24","#f97316"],"fl":"n","pl":"1","rules":"In der Mitte steht ein Gegenstand, deine Maus oder dein Finger ist die Lampe. Je nachdem, wo die Lampe steht, wandert der Schatten an der Wand. Halte die Maustaste (oder den Knopf „Näher“) gedrückt, dann rückt die Lampe näher heran und der Schatten wird größer. Grüne Zonen müssen vom Schatten gefüllt werden, rote müssen frei bleiben. Sind mindestens 90 % des Grünen bedeckt und nichts Rotes berührt, geht es in die nächste Runde (20 Sekunden pro Runde). Später dreht sich der Gegenstand, und eine zweite, bläuliche Lampe bewegt sich gespiegelt zu deiner. Dein Bestwert wird auf diesem Gerät gespeichert.","o":[["d","Schwierigkeit",[["Leicht",0],["Mittel",1],["Schwer",2]],1]],f:lampen});
HELP['Lampenfieber']={"z":"Wirf den Schatten des Gegenstands so an die Wand, dass er das Grüne füllt und das Rote frei lässt.","s":["Bewege die Lampe (Maus oder Finger). Steht sie links oben, fällt der Schatten nach rechts unten.","Halte die Maustaste, die Leertaste oder den Knopf „Näher“ gedrückt: Die Lampe rückt näher an den Gegenstand und der Schatten wird größer. Loslassen: Er schrumpft wieder.","Grüne Kreise (✓) müssen vom Schatten gefüllt werden, rote (✕) müssen frei bleiben.","Sind mindestens 90 % des Grünen abgedeckt und nichts Rotes berührt, kurz still halten: Die nächste Runde beginnt.","Jede Runde hat 20 Sekunden. Läuft die Zeit ab, ist das Spiel vorbei."],"k":"Maus bewegen und Taste halten. Auf dem iPad: Lampe mit dem Finger ziehen und mit einem zweiten Finger den Knopf „Näher“ halten. Tastatur: Pfeiltasten bewegen, Leertaste hält.","p":["Pro Runde gibt es 100 Punkte plus Bonus für übrige Sekunden.","Der Gegenstand wechselt zufällig: Gabel, Stern, Schere, Kaktus oder Leiter.","Ab einer späteren Runde dreht sich der Gegenstand, danach kommt eine zweite Lampe dazu. Beide Schatten zusammen müssen das Ziel treffen."],"o":["Schwierigkeit: Leicht (größere Grünzonen, Drehung und zweite Lampe später), Mittel oder Schwer (kleinere Zonen, früher Drehung und zweite Lampe)."],"t":["Die gestrichelte Linie zeigt, durch welchen Punkt der Schatten fällt.","Bewege die Lampe zuerst grob, dann mit „Näher“ die Größe feinjustieren.","Achte beim Drehen des Gegenstands auf den richtigen Moment, nicht nur auf die richtige Lampenposition."]};
