
const TWLV=[
{n:'Erste Schritte',t:[[90,240,1,0,2,25],[630,240,2,0,2,10],[240,130,0,0,1,8],[240,350,0,0,1,8],[380,240,0,0,2,14],[510,120,0,0,1,10],[510,360,0,0,1,10]]},
{n:'Die Mega-Burg',t:[[90,390,1,0,2,25],[630,90,2,0,2,18],[360,240,0,1,3,26],[210,130,0,0,1,8],[250,330,0,0,1,9],[510,130,0,0,1,12],[540,370,0,0,2,12]]},
{n:'Raketenstart',t:[[80,240,1,0,2,25],[640,240,2,0,2,18],[250,110,0,0,1,8],[250,370,0,0,1,8],[380,240,0,2,1,14],[510,110,0,0,1,10],[510,370,0,0,1,10]]},
{n:'Panzerfabrik',t:[[90,110,1,3,2,25],[630,370,2,0,2,30],[240,250,0,0,2,14],[380,110,0,0,1,10],[500,240,0,1,3,30],[380,380,0,0,1,10],[160,390,0,0,1,8],[600,110,0,0,1,12]]},
{n:'Zwei Fronten',t:[[90,240,1,0,2,28],[630,100,2,0,2,14],[630,380,2,3,2,14],[250,110,0,0,1,8],[250,370,0,0,1,8],[380,240,0,1,3,34],[510,240,0,0,1,12]]},
{n:'Raketenwall',t:[[80,390,1,1,3,40],[640,90,2,2,2,24],[640,250,2,0,2,20],[250,130,0,0,1,8],[270,300,0,3,1,14],[430,390,0,0,2,14],[450,170,0,0,1,12],[570,400,0,0,1,10]]},
{n:'Panzer gegen Burg',t:[[90,240,1,3,2,28],[630,240,2,1,3,38],[240,110,0,0,1,8],[240,370,0,0,1,8],[360,240,0,2,1,15],[480,110,0,3,1,14],[480,370,0,0,1,12]]},
{n:'Großes Spiel',g:{n:12,w:[4,2,2,2],s:0}},
{n:'Raketenhölle',g:{n:12,w:[3,1,4,1],s:0}},
{n:'Burgenkrieg',g:{n:14,w:[2,4,1,2],s:1}},
{n:'Panzerarmee',g:{n:14,w:[2,1,1,5],s:3}},
{n:'Das Finale',g:{n:16,w:[3,2,3,3],s:1,eb:12}}];
function tw(o){const s=bar(()=>tw(o)),W=720,H=480,cv=$('canvas','hk');cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d');
const DF=[{gr:.75,iv:3.6,st:.75,ps:1.3,ag:.2},{gr:.9,iv:2.6,st:.9,ps:1.1,ag:.5},{gr:1.05,iv:1.7,st:1.05,ps:1.05,ag:.8}][o.d??1];
const TY=[{n:'Turm',g:.6,cap:50,def:1,iv:.8,sp:75,dmg:1,cost:1},{n:'Mega-Burg',g:.9,cap:110,def:1.5,iv:.8,sp:75,dmg:1,cost:1},{n:'Raketenstation',g:.5,cap:50,def:1,iv:.9,sp:170,dmg:1,cost:1,rk:1},{n:'Panzerfabrik',g:.55,cap:60,def:1,iv:1.6,sp:42,dmg:4,cost:2}];
const mr=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gen=(sd,g)=>{const r=mr(sd),tot=g.w.reduce((a,b)=>a+b,0),pk=()=>{let q=r()*tot;for(let i=0;i<4;i++){q-=g.w[i];if(q<0)return i}return 0};const s0=g.s,b0=s0==1?40:28,sz0=s0==1?3:2,out=[[80,H/2,1,s0,sz0,b0],[W-80,H/2,2,s0,sz0,b0+(g.eb||0)]];
 for(let k=0;out.length<g.n&&k<5000;k++){const ty=pk(),sz=ty==1?3:1+Math.floor(r()*3),px=140+r()*(W/2-160),py=40+r()*(H-80),rr=15+sz*7;if(Math.abs(px-W/2)<30||Math.hypot(2*px-W,2*py-H)<2*rr+34)continue;
  const A=[[px,py],[W-px,H-py]];if(out.every(q=>A.every(a=>Math.hypot(q[0]-a[0],q[1]-a[1])>rr+15+q[4]*7+30))){const tr=6+Math.floor(r()*14)+sz*4+(ty==1?15:0);out.push([px,py,0,ty,sz,tr],[W-px,H-py,0,ty,sz,tr])}}return out};
const li=o.l==99?null:o.l||0,lv=li==null?{n:'Zufallskarte',g:{n:8+2*R(4),w:[1+R(4),1+R(3),1+R(4),1+R(4)],s:[0,0,1,3][R(4)]}}:TWLV[li];
const sd0=li==null?Math.floor(Math.random()*1e9):(li+1)*7919;
const build=d=>d.map(([px,py,ow,ty,sz,tr])=>({x:px,y:py,ow,ty,sz,tr:tr*(ow==1?DF.ps:ow==2?DF.st:1),r:15+sz*7,cap:TY[ty].cap*(.4+.3*sz),gr:TY[ty].g*(.6+.4*sz),links:[],mx:1}));
const sdist=(a,b,c)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,u=Math.max(0,Math.min(1,((c.x-a.x)*dx+(c.y-a.y)*dy)/l));return Math.hypot(a.x+u*dx-c.x,a.y+u*dy-c.y)};
const blkIn=(L,a,b)=>L.some(c=>c!=a&&c!=b&&sdist(a,b,c)<c.r+3);
const conn=L=>{const seen=new Set([L[0]]),q=[L[0]];while(q.length){const a=q.pop();for(const b of L)if(!seen.has(b)&&!blkIn(L,a,b)){seen.add(b);q.push(b)}}return L.every(t=>seen.has(t))};
let T;for(let k=0;k<60;k++){T=build(lv.t||gen(sd0+k,lv.g));if(lv.t||conn(T))break}
const U=[],blk=(a,b)=>blkIn(T,a,b);
const OC=['#9ca3af','#3b82f6','#ef4444'],OD=['#6b7280','#1d4ed8','#b91c1c'];
let drag=null,mv=0,px=0,py=0,over=0,el=0,ait=1.5,tick=0,raf=0,last=performance.now(),spd=1,msg='Ziehe von deinem Turm zu einem anderen Turm',mt=8,ph=0;
const row=$('div','bar'),spb=$('button','sm','⏩ ×1');spb.onclick=()=>{spd=spd%3+1;spb.textContent='⏩ ×'+spd};row.append(spb);app.append(row);
const pt=e=>{const r=cv.getBoundingClientRect();px=(e.clientX-r.left)*W/r.width;py=(e.clientY-r.top)*H/r.height};
const at=()=>T.find(t=>Math.hypot(t.x-px,t.y-py)<t.r+12);
const addLink=(a,b)=>{if(!a||!b||a==b||a.ow<1)return;const i=a.links.findIndex(l=>l.to==b);if(i>=0){a.links.splice(i,1);return}
 if(blk(a,b)){msg='Ein anderer Turm liegt im Weg';mt=3;return}
 if(TY[a.ty].rk&&b.ow==a.ow){msg='Raketen treffen nur Gegner und freie Türme';mt=3;return}
 while(a.links.length>=a.mx)a.links.shift();a.links.push({to:b,t:0});if(a.mx<3&&a.links.length==a.mx&&a.tr<(a.mx==1?20:31)){msg=a.mx==1?'Ab 20 Truppen sind 2 Verbindungen möglich':'Ab 31 Truppen sind 3 Verbindungen möglich';mt=3}};
cv.onpointerdown=e=>{if(over)return;e.preventDefault();pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}const t=at();drag=t&&t.ow==1?t:null;mv=0};
cv.onpointermove=e=>{pt(e);if(drag&&Math.hypot(px-drag.x,py-drag.y)>drag.r)mv=1};
cv.onpointerup=e=>{pt(e);if(over){drag=null;return}const t=at();if(drag){if(mv){if(t&&t!=drag)addLink(drag,t)}else if(drag.links.length){drag.links.length=0;msg='Verbindungen gelöst';mt=2}}drag=null;mv=0};
cv.onpointercancel=()=>{drag=null};
const ai=()=>{for(const t of T.filter(q=>q.ow==2)){const u=TY[t.ty];if(t.tr<7)t.links.length=0;
 t.links=t.links.filter(l=>l.to.ow!=2&&!(u.rk&&l.to.ow==0&&l.to.tr<=0));
 for(let g=0;t.links.length<t.mx&&t.tr>=9&&g<3;g++){let b=null;for(const q of T){if(q==t||q.ow==2||t.links.some(l=>l.to==q)||blk(t,q)||(u.rk&&q.ow==0&&q.tr<=0))continue;
  const d=Math.hypot(q.x-t.x,q.y-t.y),val=q.sz*(q.ty==1?2.2:q.ty==2?1.5:q.ty==3?1.4:1);
  let sc=u.rk?(q.ow==1?-q.tr*1.2:-q.tr*.15)+d*.06:(q.tr*TY[q.ty].def+d*.07)/val-(q.ow==1?DF.ag*6:0);sc+=Math.random()*6;if(!b||sc<b.sc)b={q,sc}}
  if(b)t.links.push({to:b.q,t:0});else break}}};
const arrive=f=>{const t=f.to;if(t.ow==f.ow){if(!f.rk)t.tr+=f.dmg==4?2:1;return}
 const d=f.dmg/TY[t.ty].def;if(f.rk){t.tr=Math.max(0,t.tr-d);if(t.tr<=0&&t.ow){t.ow=0;t.links.length=0}}
 else{t.tr-=d;if(t.tr<0){t.ow=f.ow;t.tr=Math.max(1,-t.tr);t.links.length=0;t.mx=1}}};
const step=dt=>{el+=dt;ph+=dt;if(mt>0)mt-=dt;
 for(const t of T){if(!t.ow){t.links.length=0;continue}const u=TY[t.ty];
  if(t.tr<t.cap)t.tr+=t.gr*(t.ow==2?DF.gr:1)*dt;else t.tr-=.8*dt;
  const m=t.tr>30?3:t.tr>=20?2:1;if(m>t.mx)t.mx=m;else if(m<t.mx&&t.tr<(t.mx==3?27:17))t.mx=m;
  while(t.links.length>t.mx)t.links.shift();if(u.rk)t.links=t.links.filter(l=>l.to.ow!=t.ow);
  for(const l of t.links){l.t+=dt;if(l.t>=u.iv&&t.tr>=u.cost+1){l.t=0;t.tr-=u.cost;U.push({ow:t.ow,ty:t.ty,x:t.x,y:t.y,to:l.to,dmg:u.dmg,sp:u.sp,rk:u.rk,ang:0})}}}
 for(const f of U){const d=Math.hypot(f.to.x-f.x,f.to.y-f.y),m=f.sp*dt;if(d<=m+f.to.r*.5){f.done=1;arrive(f)}else{f.x+=(f.to.x-f.x)/d*m;f.y+=(f.to.y-f.y)/d*m;f.ang=Math.atan2(f.to.y-f.y,f.to.x-f.x)}}
 for(let i=U.length-1;i>=0;i--)if(U[i].done)U.splice(i,1);
 ait-=dt;if(ait<=0){ait=DF.iv;ai()}
 if(!over){const my=T.some(t=>t.ow==1)||U.some(f=>f.ow==1),en=T.some(t=>t.ow==2)||U.some(f=>f.ow==2);
  if(!en){over=1;const nx=li!=null&&li<TWLV.length-1;endScreen({kind:'win',emoji:'🏰',title:'Level geschafft!',sub:lv.n+' erobert.',stats:[['Zeit',Math.floor(el/60)+':'+String(Math.floor(el%60)).padStart(2,'0')],['Türme',T.filter(t=>t.ow==1).length]],delay:500,againLabel:nx?'▶ Nächstes Level':'↻ Nochmal',again:nx?()=>{clear();tw({...o,l:li+1})}:null})}
  else if(!my){over=1;endScreen({kind:'lose',emoji:'💥',title:'Verloren',sub:'Der Gegner hat alle deine Türme erobert.',delay:500})}}};
const body=(t,c,d)=>{const r=t.r,X=t.x,Y=t.y;x.fillStyle='#0003';x.beginPath();x.ellipse(X+4,Y+r*.8,r,r*.45,0,0,7);x.fill();
 if(t.ty==1){x.fillStyle=d;x.fillRect(X-r,Y-r,2*r,2*r);x.fillStyle=c;x.fillRect(X-r+4,Y-r+4,2*r-8,2*r-8);x.fillStyle=d;for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])x.fillRect(X-r-2+a*(2*r-8),Y-r-2+b*(2*r-8),10,10);x.strokeStyle='#fde047';x.lineWidth=3;x.strokeRect(X-r+3,Y-r+3,2*r-6,2*r-6)}
 else if(t.ty==3){x.fillStyle=d;x.fillRect(X-r,Y-r*.8,2*r,r*1.7);x.fillStyle=c;x.fillRect(X-r+4,Y-r*.8+4,2*r-8,r*1.7-8);x.fillStyle=d;x.fillRect(X+r*.35,Y-r*1.35,r*.35,r*.6)}
 else{x.fillStyle=d;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle=c;x.beginPath();x.arc(X,Y,r-4,0,7);x.fill();x.fillStyle=d;
  if(t.ty==2){for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;x.beginPath();x.moveTo(X+Math.cos(a-.3)*r,Y+Math.sin(a-.3)*r);x.lineTo(X+Math.cos(a)*(r+9),Y+Math.sin(a)*(r+9));x.lineTo(X+Math.cos(a+.3)*r,Y+Math.sin(a+.3)*r);x.fill()}}
  else for(let i=0;i<8;i++){const a=i*Math.PI/4;x.fillRect(X+Math.cos(a)*(r-1)-3,Y+Math.sin(a)*(r-1)-3,6,6)}}
 x.fillStyle='#ffffff30';x.beginPath();x.arc(X-r*.25,Y-r*.3,r*.4,0,7);x.fill()};
const tower=t=>{body(t,OC[t.ow],OD[t.ow]);x.textAlign='center';x.textBaseline='middle';const ic=['','👑','🚀','⚙️'][t.ty];if(ic){x.font='15px system-ui';x.fillText(ic,t.x,t.y-t.r-(t.ty==2?11:t.ty==3?17:7))}
 x.font='900 '+(13+t.sz*2)+'px system-ui';x.lineWidth=3;x.strokeStyle='#000b';x.fillStyle='#fff';const n=String(Math.floor(t.tr));x.strokeText(n,t.x,t.y);x.fillText(n,t.x,t.y);
 if(t.ow){for(let i=0;i<t.mx;i++){const cx=t.x+(i-(t.mx-1)/2)*10,cy=t.y+t.r+10;x.beginPath();x.arc(cx,cy,3.5,0,7);if(i<t.links.length){x.fillStyle='#fde047';x.fill()}else{x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}}}
 if(t==drag){x.strokeStyle='#fde047';x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.arc(t.x,t.y,t.r+8,0,7);x.stroke();x.setLineDash([])}};
const arrow=(a,b,col,rk)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),ux=(b.x-a.x)/d,uy=(b.y-a.y)/d,x0=a.x+ux*a.r,y0=a.y+uy*a.r,x1=b.x-ux*(b.r+4),y1=b.y-uy*(b.r+4);x.strokeStyle=col;x.lineWidth=3;x.lineCap='round';x.setLineDash([8,8]);x.lineDashOffset=-ph*30;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.setLineDash([]);
 x.fillStyle=col;x.beginPath();x.moveTo(x1,y1);x.lineTo(x1-ux*12+uy*7,y1-uy*12-ux*7);x.lineTo(x1-ux*12-uy*7,y1-uy*12+ux*7);x.fill()};
const draw=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#4d9a3c');g.addColorStop(1,'#2f6b25');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#00000012';for(let i=0;i<40;i++){x.beginPath();x.arc((i*97)%W,(i*61)%H,14+(i%5)*6,0,7);x.fill()}
 for(const t of T)for(const l of t.links)arrow(t,l.to,TY[t.ty].rk?'#fb923caa':t.ow==1?'#bfdbfecc':'#fecacacc');
 T.forEach(tower);
 if(drag&&mv){const tg=at(),bd=tg&&tg!=drag&&blk(drag,tg);x.strokeStyle=bd?'#f87171':'#fde047';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(drag.x,drag.y);x.lineTo(px,py);x.stroke();if(tg&&tg!=drag){x.beginPath();x.arc(tg.x,tg.y,tg.r+10,0,7);x.stroke()}}
 for(const f of U){x.save();x.translate(f.x,f.y);x.rotate(f.ang);if(f.rk){x.fillStyle='#fb923c';x.beginPath();x.moveTo(-9,-3);x.lineTo(-3,0);x.lineTo(-9,3);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-4,-3);x.lineTo(6,0);x.lineTo(-4,3);x.fill();x.strokeStyle=OC[f.ow];x.lineWidth=1.5;x.stroke()}
  else if(f.dmg==4){x.fillStyle=OD[f.ow];x.fillRect(-8,-5,16,10);x.fillStyle=OC[f.ow];x.fillRect(-6,-3,10,6);x.fillStyle='#222';x.fillRect(2,-1,9,2)}
  else{x.fillStyle=OC[f.ow];x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.arc(0,0,4,0,7);x.fill();x.stroke()}x.restore()}
 if(mt>0&&!over){x.font='800 14px system-ui';x.textAlign='center';x.fillStyle='#000a';x.fillRect(W/2-190,H-34,380,24);x.fillStyle='#fff';x.fillText(msg,W/2,H-21)}};
const st=()=>{const a=T.filter(t=>t.ow==1),b=T.filter(t=>t.ow==2);s.innerHTML=`<span>${lv.n}</span><span>🔵 ${a.length} · ${Math.floor(a.reduce((q,t)=>q+t.tr,0))}</span><span>🔴 ${b.length} · ${Math.floor(b.reduce((q,t)=>q+t.tr,0))}</span><span>⏱ ${Math.floor(el/60)}:${String(Math.floor(el%60)).padStart(2,'0')}</span>`};
const go=n=>{if(!cv.isConnected)return;const dt=Math.min(.05,(n-last)/1000);last=n;if(!over)for(let i=0;i<spd;i++)step(dt);draw();if(++tick%10==0)st();raf=requestAnimationFrame(go)};
cv.dbg={step,st:()=>({T,U,over,el}),addLink,ai,blk,conn:()=>conn(T)};st();raf=requestAnimationFrame(go)}
registerGame({id:'tower-war',n:'Tower War',i:'🏰',cat:'Action',c:['#2563eb','#dc2626'],fl:'n',pl:'1',rules:'Verbinde deine Türme mit anderen Türmen: Dann marschiert ständig eine Truppe los. Türme, Mega-Burgen, Raketenstationen und Panzerfabriken – erobere alle gegnerischen Türme!',o:[['l','Level',TWLV.map((v,i)=>[(i+1)+' · '+v.n,i]).concat([['🎲 Zufallskarte',99]]),0],['d','Gegner',[['Leicht',0],['Mittel',1],['Schwer',2]],1]],f:tw});
HELP['Tower War']={z:'Erobere alle Türme des Computers. Du verbindest deine Türme mit anderen Türmen, dann schicken sie ständig Truppen los.',
s:['Ziehe mit dem Finger von einem deiner blauen Türme zu einem anderen Turm. Ab jetzt wird dauernd eine Truppe nach der anderen auf den Weg geschickt.','Eine Truppe bekämpft eine gegnerische Truppe im Zielturm. Sind dort keine Truppen mehr übrig, gehört der Turm dir. Verbindungen zu eigenen Türmen verstärken diese.','Du gewinnst, wenn alle roten Türme erobert sind. Verlierst du alle blauen Türme, ist das Spiel vorbei.'],
k:'Von deinem Turm zum Ziel ziehen = Verbindung herstellen. Verbindungen dürfen nicht durch andere Türme laufen (rote Linie = Weg blockiert). Dieselbe Verbindung noch einmal ziehen = lösen. Eigenen Turm antippen = alle seine Verbindungen lösen. ⏩ schaltet das Tempo.',
p:['Anzahl der Verbindungen: bis 19 Truppen im Turm 1, von 20 bis 30 zwei, ab 31 drei. Fallen die Truppen darunter, werden überzählige Verbindungen gekappt. Die gelben Punkte unter dem Turm zeigen, wie viele Verbindungen frei sind.','🏰 Turm: Standard, schickt Soldaten. 👑 Mega-Burg: groß, bildet viele Truppen, Angreifer machen nur 2/3 Schaden.','🚀 Raketenstation: schießt schnelle Raketen. Raketen vernichten Truppen, erobern aber keinen Turm. Ist ein Turm leer, wird er frei und du musst ihn mit Soldaten besetzen.','⚙️ Panzerfabrik: baut langsame Panzer. Jeder kostet 2 Truppen, macht aber 4 Schaden.'],
o:['Level: 12 Level mit immer neuen Türmen und Truppen, dazu eine Zufallskarte.','Gegner: Leicht, Mittel oder Schwer. Schwere Gegner entscheiden schneller, bilden mehr Truppen und greifen deine Türme gezielter an.'],
t:['Erobere zuerst nahe, schwach besetzte Türme, so wächst deine Armee.','Eine Mega-Burg lohnt sich: Sie hält viel aus und bildet viele Truppen.','Mit einer Raketenstation machst du eine starke gegnerische Burg leer, danach besetzen Soldaten sie.','Lieber einen Turm mit vielen Truppen weiter verbinden, damit er 2 oder 3 Verbindungen nutzen kann.']};
(function(){const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d9a3c"/><stop offset="1" stop-color="#2f6b25"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/><path d="M200 200H440M190 190L300 100M450 210L340 300" stroke="#fde047" stroke-width="9" stroke-dasharray="6 16" stroke-linecap="round" fill="none"/><g stroke="#fff" stroke-width="5"><circle cx="130" cy="200" r="70" fill="#3b82f6"/><rect x="440" y="130" width="140" height="140" fill="#ef4444"/><circle cx="320" cy="85" r="42" fill="#9ca3af"/><circle cx="320" cy="320" r="42" fill="#9ca3af"/></g><g font-family="system-ui" font-weight="900" font-size="46" fill="#fff" text-anchor="middle"><text x="130" y="218">30</text><text x="510" y="218">40</text><text x="320" y="100" font-size="28">12</text><text x="320" y="335" font-size="28">12</text></g></svg>';if(typeof THUMBS!='undefined')THUMBS['tower-war']='data:image/svg+xml;base64,'+btoa(svg)})();
