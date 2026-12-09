
// Felsenblitz: Kanone auf Rädern schießt automatisch nach oben auf nummerierte Felsen. Treffer zerlegen sie in kleinere Brocken.
(function(){
const fmt=n=>n>=1e6?(n/1e6).toFixed(2)+'M':n>=1e4?(n/1e3).toFixed(2)+'K':String(n);
function felsen(o){
const s=bar(()=>felsen(o)),W=400,H=700,GY=610,GR=.3,cv=$('canvas','hk'),key='fe'+o.d,HM=[.75,1,1.35][o.d];
cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d'),fx=FX();
let best=ld(key,0),cx=W/2,tx=W/2,sc=0,coins=0,wave=0,rocks=[],bl=[],cn=[],t=0,cd=20,spawnT=60,over=0,nb=0,wr=0,lt=performance.now(),hint=260,keys={},lvOld=0,fl=0,su='';
const lv=()=>Math.floor(coins/10),iv=()=>Math.max(3,9-Math.floor(lv()/3)),vol=()=>Math.min(4,1+Math.floor(lv()/5));
const rad=hp=>Math.max(24,Math.min(64,16+Math.sqrt(hp)*4.2)),mk=(hp,px,py,vx,vy)=>({x:px,y:py,vx,vy,hp,mx:hp,r:rad(hp),a:Math.random()*6,fl:0});
const hp0=()=>Math.max(3,Math.round((4+wave*3+R(wave+2))*HM));
const spawn=()=>{wave++;const n=1+Math.min(3,Math.floor(wave/3));for(let i=0;i<n;i++){const q=mk(hp0(),0,90+R(140)+i*60,0,-1),L=Math.random()<.5;q.x=L?-q.r:W+q.r;q.vx=L?2.2:-2.2;q.en=1;rocks.push(q)}};
const upd=()=>{const u='Punktzahl '+fmt(sc)+' · 🪙 '+coins+' · 🏆 '+fmt(Math.max(best,sc));if(u!=su){su=u;s.textContent=u}};
const die=()=>{if(over)return;over=1;fx.burst(cx,GY-24,'#ffb03b',40,7,45,6);fx.burst(cx,GY-24,'#555',20,5,50,7);if(sc>best){best=sc;nb=1;sv(key,best)}upd();
later(()=>scoreEnd({title:nb?'Neuer Bestwert!':'Game Over',emoji:nb?'🏆':'🪨',best:nb,sub:nb?'So viele Punkte hattest du noch nie!':'Ein Felsen hat deine Kanone erwischt.',stats:[['Punkte',sc],['Münzen',coins],['Welle',wave]]}),900)};
const kill=r=>{sc+=r.mx*2;fx.burst(r.x,r.y,'#9be37a',14,5,30,6);fx.text(r.x,r.y,'+'+r.mx*2,'#fff',22,40);
const nc=Math.min(6,Math.ceil(r.mx/8));for(let i=0;i<nc;i++)cn.push({x:r.x+(Math.random()-.5)*20,y:r.y,vx:(Math.random()-.5)*4,vy:-3-Math.random()*4,l:480});
if(r.mx>=4){const h=Math.max(2,Math.floor(r.mx/2));rocks.push(mk(h,r.x-r.r*.4,r.y,-(1.4+Math.random()),-5),mk(h,r.x+r.r*.4,r.y,1.4+Math.random(),-5))}};
const step=d=>{t+=d;if(hint>0)hint-=d;
const kd=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);if(kd)tx=Math.max(26,Math.min(W-26,tx+kd*12*d));
const mv=Math.max(-16*d,Math.min(16*d,tx-cx));cx+=mv;wr+=mv*.12;
cd-=d;if(cd<=0){cd=iv();const n=vol();for(let i=0;i<n;i++){const off=(i-(n-1)/2)*12;bl.push({x:cx+off,y:GY-52,vx:off*.05})}}
bl.forEach(b=>{b.y-=11*d;b.x+=b.vx*d});
spawnT-=d;if(spawnT<=0||(!rocks.length&&spawnT>45&&(spawnT=45))){spawn();spawnT=Math.max(260,620-wave*10)}
for(const r of rocks){r.vy+=GR*d;r.x+=r.vx*d;r.y+=r.vy*d;r.a+=r.vx*.02*d;if(r.fl>0)r.fl-=d;
if(r.en){if(r.x>r.r&&r.x<W-r.r)r.en=0}else{if(r.x<r.r){r.x=r.r;r.vx=Math.abs(r.vx)}if(r.x>W-r.r){r.x=W-r.r;r.vx=-Math.abs(r.vx)}}
if(r.y+r.r>=GY){r.y=GY-r.r;r.vy=-(11.5+r.r*.04)}}
for(const b of bl){for(const r of rocks){if(r.hp>0&&Math.hypot(b.x-r.x,b.y-r.y)<r.r+4){b.dead=1;r.hp--;sc++;r.fl=3;fx.burst(b.x,b.y,'#ffffffcc',2,2,10,3);break}}}
bl=bl.filter(b=>!b.dead&&b.y>-20);
const dead=rocks.filter(r=>r.hp<=0);if(dead.length){rocks=rocks.filter(r=>r.hp>0);dead.forEach(kill)}
for(const c of cn){c.vy+=GR*d;c.x+=c.vx*d;c.y+=c.vy*d;c.l-=d;if(c.x<8||c.x>W-8){c.vx=-c.vx;c.x=Math.max(8,Math.min(W-8,c.x))}if(c.y>GY-8){c.y=GY-8;c.vy=-c.vy*.45;c.vx*=.7;if(Math.abs(c.vy)<1)c.vy=0}
if(Math.abs(c.x-cx)<36&&c.y>GY-80){c.got=1;coins++;sc+=5;fx.burst(c.x,c.y,'#ffd166',5,3,18,4)}}
cn=cn.filter(c=>!c.got&&c.l>0);
if(lv()>lvOld){lvOld=lv();fx.text(cx,GY-90,'Feuerkraft '+lvOld+'!','#ffd166',24,60)}
for(const r of rocks){const px=Math.max(cx-22,Math.min(cx+22,r.x)),py=Math.max(GY-46,Math.min(GY,r.y));if(Math.hypot(r.x-px,r.y-py)<r.r-6){die();break}}
upd()};
const sc2=hp=>hp<12?'#46c93f':hp<30?'#2f9cf0':hp<60?'#a45cf2':hp<120?'#ff9a2e':'#ee4545';
const pal=hp=>hp<15?['#4ccf4a','#2e8f32','#9cf08f']:hp<40?['#b8d93a','#7e9a1e','#e1f58a']:hp<90?['#ffb03b','#c27a12','#ffd98a']:['#ef5350','#a82523','#ff9e96'];
const poly=(r,k,rot)=>{x.beginPath();for(let i=0;i<9;i++){const a=rot+i*6.2832/9,q=r*(i%2?1:.93);i?x.lineTo(Math.cos(a)*q,Math.sin(a)*q):x.moveTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath()};
const tx2=(m,px,py,f,al)=>{x.font=`900 ${f}px ui-rounded,system-ui,sans-serif`;x.textAlign=al||'center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=f/4;x.strokeStyle='#14213d';x.strokeText(m,px,py);x.fillStyle='#fff';x.fillText(m,px,py)};
const rr=(px,py,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath();x.fill()};
const draw=()=>{const g=x.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#6cc3ee');g.addColorStop(1,'#dff4ff');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#ffffffcc';for(let i=0;i<4;i++){const px=((i*170-t*.25)%640+640)%640-120,py=120+i*97%300;x.beginPath();x.arc(px,py,24,0,7);x.arc(px+28,py+6,19,0,7);x.arc(px-26,py+8,16,0,7);x.fill()}
x.fillStyle='#5aa3c9';x.beginPath();x.moveTo(0,GY);x.lineTo(70,430);x.lineTo(150,GY);x.lineTo(260,380);x.lineTo(380,GY);x.lineTo(W,450);x.lineTo(W,GY);x.fill();
x.fillStyle='#fff';x.beginPath();x.moveTo(260,380);x.lineTo(236,420);x.lineTo(260,410);x.lineTo(282,425);x.fill();
x.fillStyle='#3fae3a';x.fillRect(0,GY,W,H-GY);x.fillStyle='#57c94c';x.fillRect(0,GY,W,10);
if(!over){x.save();x.translate(cx,GY);x.fillStyle='#4b4f58';x.fillRect(-9,-62,18,40);x.fillStyle='#2f333b';x.fillRect(-12,-66,24,8);x.fillStyle='#5b606b';x.fillRect(-24,-34,48,16);
for(const wx of[-16,16]){x.save();x.translate(wx,-13);x.rotate(wr);x.fillStyle='#e07a1f';x.beginPath();x.arc(0,0,14,0,7);x.fill();x.strokeStyle='#2b2118';x.lineWidth=3;x.stroke();for(let i=0;i<6;i++){x.rotate(1.0472);x.beginPath();x.moveTo(0,0);x.lineTo(12,0);x.stroke()}x.restore()}x.restore()}
x.fillStyle='#2b2f3a';for(const b of bl){x.fillRect(b.x-3,b.y-8,6,12);x.beginPath();x.arc(b.x,b.y-8,3,Math.PI,0);x.fill()}
for(const c of cn){if(c.l<100&&Math.floor(c.l/6)%2)continue;x.fillStyle='#ffc23a';x.beginPath();x.arc(c.x,c.y,8,0,7);x.fill();x.strokeStyle='#b97a0c';x.lineWidth=2;x.stroke();x.fillStyle='#fff3b0';x.fillRect(c.x-1.5,c.y-4,3,8)}
for(const r of rocks){const c=sc2(r.hp),n=String(r.hp),pts=[];for(let i=0;i<9;i++){const a=i*6.2832/9,q=r.r*(i%2?1:.93);pts.push([Math.cos(a)*q,Math.sin(a)*q])}
x.save();x.translate(r.x,r.y);x.rotate(r.a);x.lineJoin='round';
for(let i=0;i<9;i++){const p1=pts[i],p2=pts[(i+1)%9],am=(i+.5)*6.2832/9+r.a,sh=Math.cos(am+2.356);x.beginPath();x.moveTo(-r.r*.1,-r.r*.1);x.lineTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.closePath();x.fillStyle=c;x.fill();x.fillStyle=sh>0?'rgba(255,255,255,'+(sh*.42).toFixed(2)+')':'rgba(0,0,0,'+(-sh*.38).toFixed(2)+')';x.fill()}
if(r.fl>0){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fillStyle='rgba(255,255,255,.65)';x.fill()}
x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.lineWidth=4;x.strokeStyle='#1b2540';x.stroke();x.restore();
const f=Math.round(n.length>2?r.r*.72:n.length>1?r.r*1.08:r.r*1.25);x.save();x.translate(r.x,r.y+2);x.rotate(-.16);x.font=`900 ${f}px ui-rounded,system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
x.lineWidth=f*.3;x.strokeStyle='#0f1730';x.strokeText(n,0,0);x.lineWidth=f*.16;x.strokeStyle='#0f1730';x.fillStyle='#fff';x.strokeText(n,0,0);x.fillText(n,0,0);x.restore()}
fx.draw(x);
rr(8,8,170,50,10,'#2b3550cc');x.fillStyle='#ffd166';x.font='800 12px ui-rounded,system-ui,sans-serif';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('PUNKTZAHL',18,26);tx2(fmt(sc),18,44,24,'left');
rr(W-150,8,142,50,10,'#2b3550cc');x.fillStyle='#ffc23a';x.beginPath();x.arc(W-130,26,9,0,7);x.fill();tx2(String(coins),W-114,26,18,'left');x.fillStyle='#ffd166';x.font='800 12px ui-rounded,system-ui,sans-serif';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('FEUERKRAFT '+lv(),W-140,50);
if(hint>0&&!over){x.globalAlpha=Math.min(1,hint/60);tx2('Ziehe die Kanone nach links und rechts',W/2,GY+60,15);x.globalAlpha=1}};
const px=e=>{const r=cv.getBoundingClientRect();tx=Math.max(26,Math.min(W-26,(e.clientX-r.left)/r.width*W))};
cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}px(e)};cv.onpointermove=e=>{if(e.buttons||e.pointerType=='touch')px(e)};
onkeydown=e=>{keys[e.key]=1;if(e.key.startsWith('Arrow'))e.preventDefault()};onkeyup=e=>{keys[e.key]=0};
const go=now=>{const d=Math.min(2.5,Math.max(0,(now-lt)/16.667));lt=now;if(!over)step(d);fx.step(d);draw();raf=requestAnimationFrame(go)};upd();raf=requestAnimationFrame(go)}

(function(){const rock=(cx,cy,r,n,c)=>{let p='';for(let i=0;i<9;i++){const a=i*6.2832/9+.3,q=r*(i%2?1:.93);p+=(i?'L':'M')+(cx+Math.cos(a)*q).toFixed(1)+' '+(cy+Math.sin(a)*q).toFixed(1)}
return `<path d="${p}Z" fill="${c}" stroke="#14213d" stroke-opacity=".35" stroke-width="5"/><text x="${cx}" y="${cy}" dy=".36em" text-anchor="middle" font-size="${r*.8}" font-weight="900" fill="#fff" stroke="#14213d" stroke-width="5" paint-order="stroke" font-family="system-ui,sans-serif">${n}</text>`};
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc3ee"/><stop offset="1" stop-color="#dff4ff"/></linearGradient></defs><rect width="640" height="400" fill="url(#s)"/><path d="M0 330L150 170L260 330L400 140L560 330Z" fill="#5aa3c9"/><rect y="320" width="640" height="80" fill="#3fae3a"/>${rock(170,120,52,76,'#4ccf4a')}${rock(430,200,64,135,'#ffb03b')}${rock(300,90,36,24,'#b8d93a')}<rect x="300" y="250" width="40" height="60" rx="6" fill="#4b4f58"/><rect x="270" y="296" width="100" height="26" rx="8" fill="#5b606b"/><circle cx="290" cy="318" r="20" fill="#e07a1f" stroke="#2b2118" stroke-width="5"/><circle cx="350" cy="318" r="20" fill="#e07a1f" stroke="#2b2118" stroke-width="5"/></svg>`;
THUMBS['felsenblitz']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();

HELP['Felsenblitz']={z:'Halte durch! Deine Kanone schießt von allein nach oben. Zerlege die nummerierten Felsen, bevor sie dich treffen, und sammle möglichst viele Punkte.',
s:['Ziehe den Finger (oder die Maus) nach links und rechts. Die Kanone rollt dorthin und feuert dabei automatisch.','Die Zahl auf dem Felsen zeigt, wie viele Treffer er aushält. Ist sie bei null, zerfällt er in zwei kleinere Brocken.','Die Brocken springen weiter. Weiche aus oder schieße sie zusammen, bevor sie dich berühren.','Berührt ein Felsen die Kanone, ist das Spiel vorbei.'],
k:'Ziehen oder tippen: Die Kanone fährt zu deinem Finger. Am Computer: Maustaste gedrückt halten und ziehen, oder die Pfeiltasten (auch A und D) nutzen.',
p:['Jeder Treffer gibt 1 Punkt, ein zerstörter Felsen gibt das Doppelte seiner Zahl.','Aus zerstörten Felsen fallen Münzen. Fahre darüber, um sie einzusammeln (5 Punkte pro Münze).','Alle 10 Münzen steigt deine Feuerkraft: Die Kanone schießt schneller, später mit mehreren Kugeln.','Mit jeder Welle werden die Felsen größer und zäher. Dein Bestwert wird auf diesem Gerät gespeichert.'],
o:['Schwierigkeit: Bei „Leicht" sind die Felsen weniger zäh, bei „Schwer" mehr.'],
t:['Bleib nicht am Rand stehen, dort wirst du leicht eingeklemmt.','Schieße große Felsen schon in der Luft zusammen, bevor sie landen.','Münzen verschwinden nach einer Weile, sammle sie schnell ein.']};

registerGame({id:'felsenblitz',n:'Felsenblitz',i:'🪨',cat:'Action',c:['#38bdf8','#16a34a'],fl:'n',pl:'1',
rules:'Deine Kanone schießt automatisch nach oben. Ziehe sie nach links und rechts, zerlege die nummerierten Felsen und weiche den Brocken aus. Aus Felsen fallen Münzen, die deine Feuerkraft erhöhen. Dein Bestwert wird auf diesem Gerät gespeichert.',
o:[['d','Schwierigkeit',[['Leicht',0],['Mittel',1],['Schwer',2]],1]],f:felsen});
})();


