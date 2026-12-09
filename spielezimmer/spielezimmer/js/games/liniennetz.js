
// Liniennetz: verbinde Stationen mit Linien, damit Fahrgäste zu ihrer Zielform kommen
function netz(o){
const s=bar(()=>netz(o)),W=480,H=640,cv=$('canvas','hk'),key='mn_ln'+(o.d??1);cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d'),fx=FX();
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const D=o.d??1,SPAWN=[7,5.5,4.2][D],OVT=[34,25,18][D],COLS=['#e63946','#2a9d8f','#f4a261','#457b9d','#8e5bd9','#6a994e'],WEEK=40;
let st=[],ln=[],maxL=3,cap=6,score=0,week=1,wt=0,stT=9,paused=0,spd=1,over=0,up=null,conf=-1,confT=0,lt=0,drag=null,ptr=[0,0],nb=0,hint=1;
const rnd=(a,b)=>a+Math.random()*(b-a),u=()=>{s.innerHTML=`Fahrgäste ${score} · Woche ${week} · 🏆 ${best}`};
const mk=(px,py,sh)=>{const q={id:st.length,x:px,y:py,sh,pax:[],ov:0,t:rnd(1,SPAWN)};st.push(q);return q};
const newSt=()=>{const kinds=['c','t','s'];if(st.length>=6)kinds.push('d');if(st.length>=10)kinds.push('p');const sh=Math.random()<.4?'c':kinds[R(kinds.length)];
for(let i=0;i<60;i++){const px=rnd(48,W-48),py=rnd(100,H-110);if(st.every(q=>Math.hypot(q.x-px,q.y-py)>100)){mk(px,py,sh);fx.ring(px,py,'#333',30,20);return}}};
mk(W*.3,H*.42,'c');mk(W*.72,H*.34,'t');mk(W*.52,H*.66,'s');u();
const adj=()=>{const a=st.map(()=>[]);ln.forEach(l=>{for(let i=0;i<l.s.length-1;i++){a[l.s[i]].push(l.s[i+1]);a[l.s[i+1]].push(l.s[i])}});return a};
// Kürzester Weg zur nächsten Station mit der Zielform: gibt die nächste Station auf dem Weg zurück
const hop=(from,sh,A)=>{const pv={[from]:null},qu=[from];while(qu.length){const c=qu.shift();if(c!=from&&st[c].sh==sh){let n=c;while(pv[n]!=from)n=pv[n];return n}for(const n of A[c])if(!(n in pv)){pv[n]=c;qu.push(n)}}return null};
const xchg=(tr,S,ns)=>{const A=adj();
tr.pax=tr.pax.filter(p=>{if(S.sh==p.d){score++;fx.text(S.x,S.y-26,'+1','#2a9d8f',16,30);u();return false}const nh=hop(S.id,p.d,A);if(nh==ns)return true;S.pax.push(p);return false});
for(let i=0;i<S.pax.length&&tr.pax.length<cap;){const p=S.pax[i];if(hop(S.id,p.d,A)==ns){tr.pax.push(p);S.pax.splice(i,1)}else i++}};
const arrive=(l,tr,idx)=>{const n=l.s.length;
if(tr.dir>0&&idx==n-1){tr.dir=-1;tr.i=idx-1;tr.t=1}else if(tr.dir<0&&idx==0){tr.dir=1;tr.i=0;tr.t=0}
else if(tr.dir>0){tr.i=idx;tr.t=0}else{tr.i=idx-1;tr.t=1}
const ni=idx+tr.dir;xchg(tr,st[l.s[idx]],l.s[ni]);tr.dw=.4};
const upTrain=(l,tr,dt)=>{if(tr.dw>0){tr.dw-=dt;return}const n=l.s.length;if(n<2)return;if(tr.i>n-2){tr.i=n-2;tr.t=1}
const a=st[l.s[tr.i]],b=st[l.s[tr.i+1]],len=Math.hypot(b.x-a.x,b.y-a.y)||1;tr.t+=tr.dir*72*dt/len;
if(tr.dir>0&&tr.t>=1){tr.t=1;arrive(l,tr,tr.i+1)}else if(tr.dir<0&&tr.t<=0){tr.t=0;arrive(l,tr,tr.i)}};
const shapes=()=>[...new Set(st.map(q=>q.sh))];
const offer=()=>{const p=[];if(maxL<6)p.push('line');if(ln.length)p.push('train');p.push('cap');const a=[];while(a.length<2&&p.length)a.push(p.splice(R(p.length),1)[0]);return a};
const apply=k=>{if(k=='line')maxL++;else if(k=='cap')cap+=3;else if(k=='train'){let bl=ln[0],bs=-1;ln.forEach(l=>{const w=l.s.reduce((t,id)=>t+st[id].pax.length,0);if(w>bs){bs=w;bl=l}});bl.trains.push({i:0,t:0,dir:1,pax:[],dw:0})}up=null};
const NM={line:['🚇','Neue Linie','Eine Linie mehr zum Bauen'],train:['🚆','Zusätzlicher Zug','Auf der vollsten Linie'],cap:['👥','Größere Wagen','+3 Plätze pro Zug']};
const lose=()=>{over=1;if(score>best){best=score;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();later(()=>scoreEnd({title:nb?'Neuer Rekord!':'Netz überlastet',emoji:nb?'🏆':'🚇',best:nb,sub:'Nach '+week+(week==1?' Woche':' Wochen'),stats:[['Fahrgäste',score],['Wochen',week]]}),800)};
const tick=dt=>{stT-=dt;if(stT<=0){newSt();stT=Math.max(8,18-week*1.1)*[1.15,1,.85][D]}
const sp=shapes();
st.forEach(q=>{q.t-=dt;if(q.t<=0){q.t=rnd(.6,1.4)*SPAWN*(1-Math.min(.4,week*.03));const ds=sp.filter(z=>z!=q.sh);if(ds.length)q.pax.push({d:ds[R(ds.length)]})}
if(q.pax.length>=8){q.ov+=dt/OVT;if(q.ov>=1&&!over){q.ov=1;lose()}}else q.ov=Math.max(0,q.ov-dt/5)});
ln.forEach(l=>l.trains.forEach(t=>upTrain(l,t,dt)));
wt+=dt;if(wt>=WEEK){wt=0;week++;u();up=offer()}
if(confT>0){confT-=dt;if(confT<=0)conf=-1}};

const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
const hitSt=(px,py)=>{let b=null,bd=36;st.forEach(q=>{const d=Math.hypot(q.x-px,q.y-py);if(d<bd){bd=d;b=q}});return b};
const chip=i=>[W/2+(i-2.5)*54,H-36];
const upBtn=i=>[W/2-140+i*150,H/2-50,130,130];
cv.onpointerdown=e=>{const[px,py]=pt(e);ptr=[px,py];if(over)return;
if(up){up.forEach((k,i)=>{const[bx,by,bw,bh]=upBtn(i);if(px>=bx&&px<=bx+bw&&py>=by&&py<=by+bh)apply(k)});return}
if(py<46&&px<64){paused=!paused;return}if(py<46&&px>W-70){spd=spd==1?2:1;return}
if(py>H-72){for(let i=0;i<ln.length;i++){const[cx,cy]=chip(i);if(Math.hypot(px-cx,py-cy)<26){if(conf==i){ln.splice(i,1);conf=-1}else{conf=i;confT=2.2}return}}return}
if(paused)return;const S=hitSt(px,py);if(!S)return;let L=null,front=0;
for(const l of ln){if(l.s[l.s.length-1]==S.id){L=l;break}if(l.s[0]==S.id){L=l;front=1;break}}
if(L)drag={S,L,front};else if(ln.length<maxL)drag={S,L:null,col:COLS.find(c=>!ln.some(l=>l.col==c))};
if(drag){hint=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}}};
cv.onpointermove=e=>{ptr=pt(e)};
const rel=()=>{if(!drag)return;const d=drag,T=hitSt(ptr[0],ptr[1]);drag=null;if(!T||T.id==d.S.id)return;
if(!d.L){ln.push({s:[d.S.id,T.id],col:d.col,trains:[{i:0,t:0,dir:1,pax:[],dw:0}]});return}
const l=d.L,nb2=d.front?l.s[1]:l.s[l.s.length-2];
if(T.id==nb2){if(l.s.length<=2){ln.splice(ln.indexOf(l),1);return}
if(d.front){l.s.shift();l.trains.forEach(t=>{t.i--;if(t.i<0){t.i=0;t.t=0}})}else{l.s.pop();l.trains.forEach(t=>{if(t.i>l.s.length-2){t.i=l.s.length-2;t.t=1}})}return}
if(l.s.includes(T.id))return;
if(d.front){l.s.unshift(T.id);l.trains.forEach(t=>t.i++)}else l.s.push(T.id)};
cv.onpointerup=rel;cv.onpointercancel=rel;

// ---- Zeichnen
const shp=(px,py,r,sh)=>{x.beginPath();if(sh=='c')x.arc(px,py,r,0,7);else{const n={t:3,s:4,d:4,p:5}[sh],rot={t:-Math.PI/2,s:Math.PI/4,d:0,p:-Math.PI/2}[sh],rr=sh=='s'?r*1.15:sh=='d'?r*1.25:r*1.15;for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n;x[i?'lineTo':'moveTo'](px+Math.cos(a)*rr,py+Math.sin(a)*rr)}x.closePath()}};
const font=(w,sz)=>x.font=`${w} ${sz}px ui-rounded,system-ui,sans-serif`;
const rrect=(a,b,c,d,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,c,d,r):x.rect(a,b,c,d)};
const draw=()=>{x.fillStyle='#f4f1ea';x.fillRect(0,0,W,H);x.fillStyle='#00000010';for(let a=30;a<W;a+=40)for(let b=30;b<H;b+=40){x.fillRect(a,b,2,2)}
x.lineCap='round';x.lineJoin='round';
ln.forEach(l=>{x.strokeStyle=l.col;x.lineWidth=9;x.beginPath();l.s.forEach((id,i)=>x[i?'lineTo':'moveTo'](st[id].x,st[id].y));x.stroke()});
if(drag){const T=hitSt(ptr[0],ptr[1]),c=drag.L?drag.L.col:drag.col;x.globalAlpha=.55;x.strokeStyle=c;x.lineWidth=9;x.beginPath();x.moveTo(drag.S.x,drag.S.y);x.lineTo(T?T.x:ptr[0],T?T.y:ptr[1]);x.stroke();x.globalAlpha=1}
st.forEach(q=>{x.fillStyle='#fff';x.strokeStyle='#222';x.lineWidth=3.5;shp(q.x,q.y,13,q.sh);x.fill();x.stroke();
if(q.ov>0){x.strokeStyle='#e63946';x.lineWidth=5;x.beginPath();x.arc(q.x,q.y,24,-Math.PI/2,-Math.PI/2+q.ov*2*Math.PI);x.stroke()}
q.pax.slice(0,12).forEach((p,i)=>{x.fillStyle='#555';shp(q.x+24+(i%4)*11,q.y-12+Math.floor(i/4)*11,4.2,p.d);x.fill()})});
ln.forEach(l=>l.trains.forEach(tr=>{const n=l.s.length;if(n<2)return;const i=Math.min(tr.i,n-2),a=st[l.s[i]],b=st[l.s[i+1]],px=a.x+(b.x-a.x)*tr.t,py=a.y+(b.y-a.y)*tr.t,ang=Math.atan2(b.y-a.y,b.x-a.x);
x.save();x.translate(px,py);x.rotate(ang);x.fillStyle=l.col;x.strokeStyle='#fff';x.lineWidth=3;rrect(-16,-9,32,18,5);x.fill();x.stroke();x.rotate(-ang);x.fillStyle='#fff';
tr.pax.slice(0,12).forEach((p,k)=>{shp(-9+(k%4)*6,-3+Math.floor(k/4)*6,2.5,p.d);x.fill()});x.restore();
if(tr.pax.length>=cap){x.fillStyle='#e63946';x.beginPath();x.arc(px,py-14,3,0,7);x.fill()}}));
fx.draw(x);
// HUD
x.textAlign='center';font(900,30);x.fillStyle='#222';x.fillText(score,W/2,36);x.fillStyle='#0002';x.fillRect(W/2-60,46,120,5);x.fillStyle='#222';x.fillRect(W/2-60,46,120*wt/WEEK,5);
font(800,22);x.textAlign='left';x.fillText(paused?'▶':'⏸',16,34);x.textAlign='right';font(800,17);x.fillText(spd==2?'⏩ ×2':'⏩ ×1',W-14,33);
for(let i=0;i<6;i++){const[cx,cy]=chip(i);if(i<ln.length){x.fillStyle=ln[i].col;x.beginPath();x.arc(cx,cy,conf==i?20:16,0,7);x.fill();if(conf==i){x.fillStyle='#fff';font(900,18);x.textAlign='center';x.fillText('✕',cx,cy+6)}}
else if(i<maxL){x.strokeStyle='#22222266';x.lineWidth=3;x.setLineDash([4,4]);x.beginPath();x.arc(cx,cy,15,0,7);x.stroke();x.setLineDash([])}
else{x.fillStyle='#0002';x.beginPath();x.arc(cx,cy,5,0,7);x.fill()}}
x.textAlign='center';font(700,15);x.fillStyle='#444';
const msg=hint?'Ziehe von einer Station zur nächsten, um eine Linie zu bauen':conf>=0?'Nochmal tippen, um die Linie zu löschen':'';if(msg)x.fillText(msg,W/2,H-76);
if(paused&&!up){x.fillStyle='#f4f1eacc';x.fillRect(0,0,W,H);x.fillStyle='#222';font(900,34);x.textAlign='center';x.fillText('Pause',W/2,H/2)}
if(up){x.fillStyle='#f4f1eadd';x.fillRect(0,0,W,H);x.fillStyle='#222';font(900,28);x.textAlign='center';x.fillText('Woche '+week+' geschafft',W/2,H/2-90);font(700,16);x.fillText('Wähle eine Belohnung',W/2,H/2-64);
up.forEach((k,i)=>{const[bx,by,bw,bh]=upBtn(i);x.fillStyle='#fff';x.strokeStyle='#222';x.lineWidth=3;rrect(bx,by,bw,bh,16);x.fill();x.stroke();x.fillStyle='#222';font(900,38);x.fillText(NM[k][0],bx+bw/2,by+50);font(800,16);x.fillText(NM[k][1],bx+bw/2,by+82);font(600,12);x.fillStyle='#555';x.fillText(NM[k][2],bx+bw/2,by+104)})}};
const loop=now=>{const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;if(!paused&&!up&&!over)for(let k=0;k<spd;k++)tick(dt);fx.step(dt*60);draw();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}

HELP['Liniennetz']={z:'Baue ein U-Bahn-Netz und bring möglichst viele Fahrgäste an ihr Ziel. Jeder Fahrgast will zu einer Station mit seiner Form (Kreis, Dreieck, Quadrat, Raute oder Fünfeck). Das Spiel endet, wenn eine Station zu lange überfüllt ist.',
s:['Ziehe mit dem Finger von einer Station zur nächsten, um eine Linie zu bauen. Auf der Linie fährt automatisch ein Zug hin und her.','Neue Stationen tauchen mit der Zeit auf. Verbinde sie, bevor sich dort zu viele Fahrgäste sammeln.','Fahrgäste steigen ein, wenn der Zug in Richtung ihres Ziels fährt, und steigen bei Bedarf zum Umsteigen aus.','Nach jeder Woche (Balken oben) wählst du eine Belohnung: neue Linie, zusätzlicher Zug oder größere Wagen.','Wird eine Station voll (ab 8 Wartenden), füllt sich ein roter Ring. Schließt er sich, ist das Spiel vorbei.'],
k:'Ziehen: an einer Station beginnen. Eine Linie verlängern: vom Ende der Linie zu einer neuen Station ziehen. Das Ende zurücknehmen: vom Ende zur vorletzten Station ziehen. Linie löschen: unten auf die Farbe tippen und nochmal tippen. Oben links pausierst du, oben rechts stellst du das Tempo ein.',
p:['Punkte: Jeder Fahrgast, der sein Ziel erreicht, zählt einen Punkt.','Umsteigen: Fahrgäste suchen sich selbst den kürzesten Weg durch dein Netz, auch über mehrere Linien.','Ein roter Punkt über dem Zug bedeutet: voll.'],
o:['Schwierigkeit: Leicht, Mittel oder Schwer. Sie bestimmt, wie schnell Fahrgäste und neue Stationen auftauchen und wie lange eine Station überfüllt sein darf.'],
t:['Verbinde Stationen mit gleicher Form nicht nur untereinander, sondern bring verschiedene Formen zusammen.','Knotenpunkte, an denen sich Linien kreuzen, entlasten das Netz.','Mit der Zeit lohnt es sich, Linien umzubauen.']};
if(typeof THUMBS!='undefined')THUMBS['liniennetz']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCBzbGljZSI+PHJlY3Qgd2lkdGg9IjY0MCIgaGVpZ2h0PSI0MDAiIGZpbGw9IiNmNGYxZWEiLz48ZyBmaWxsPSIjMDAwMDAwMGYiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjIiLz48Y2lyY2xlIGN4PSIzMCIgY3k9Ijc4IiByPSIyIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIxMjYiIHI9IjIiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjE3NCIgcj0iMiIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMjIyIiByPSIyIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIyNzAiIHI9IjIiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjMxOCIgcj0iMiIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzY2IiByPSIyIi8+PGNpcmNsZSBjeD0iNzgiIGN5PSIzMCIgcj0iMiIvPjxjaXJjbGUgY3g9Ijc4IiBjeT0iNzgiIHI9IjIiLz48Y2lyY2xlIGN4PSI3OCIgY3k9IjEyNiIgcj0iMiIvPjxjaXJjbGUgY3g9Ijc4IiBjeT0iMTc0IiByPSIyIi8+PGNpcmNsZSBjeD0iNzgiIGN5PSIyMjIiIHI9IjIiLz48Y2lyY2xlIGN4PSI3OCIgY3k9IjI3MCIgcj0iMiIvPjxjaXJjbGUgY3g9Ijc4IiBjeT0iMzE4IiByPSIyIi8+PGNpcmNsZSBjeD0iNzgiIGN5PSIzNjYiIHI9IjIiLz48Y2lyY2xlIGN4PSIxMjYiIGN5PSIzMCIgcj0iMiIvPjxjaXJjbGUgY3g9IjEyNiIgY3k9Ijc4IiByPSIyIi8+PGNpcmNsZSBjeD0iMTI2IiBjeT0iMTI2IiByPSIyIi8+PGNpcmNsZSBjeD0iMTI2IiBjeT0iMTc0IiByPSIyIi8+PGNpcmNsZSBjeD0iMTI2IiBjeT0iMjIyIiByPSIyIi8+PGNpcmNsZSBjeD0iMTI2IiBjeT0iMjcwIiByPSIyIi8+PGNpcmNsZSBjeD0iMTI2IiBjeT0iMzE4IiByPSIyIi8+PGNpcmNsZSBjeD0iMTI2IiBjeT0iMzY2IiByPSIyIi8+PGNpcmNsZSBjeD0iMTc0IiBjeT0iMzAiIHI9IjIiLz48Y2lyY2xlIGN4PSIxNzQiIGN5PSI3OCIgcj0iMiIvPjxjaXJjbGUgY3g9IjE3NCIgY3k9IjEyNiIgcj0iMiIvPjxjaXJjbGUgY3g9IjE3NCIgY3k9IjE3NCIgcj0iMiIvPjxjaXJjbGUgY3g9IjE3NCIgY3k9IjIyMiIgcj0iMiIvPjxjaXJjbGUgY3g9IjE3NCIgY3k9IjI3MCIgcj0iMiIvPjxjaXJjbGUgY3g9IjE3NCIgY3k9IjMxOCIgcj0iMiIvPjxjaXJjbGUgY3g9IjE3NCIgY3k9IjM2NiIgcj0iMiIvPjxjaXJjbGUgY3g9IjIyMiIgY3k9IjMwIiByPSIyIi8+PGNpcmNsZSBjeD0iMjIyIiBjeT0iNzgiIHI9IjIiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIxMjYiIHI9IjIiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIxNzQiIHI9IjIiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIyMjIiIHI9IjIiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIyNzAiIHI9IjIiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIzMTgiIHI9IjIiLz48Y2lyY2xlIGN4PSIyMjIiIGN5PSIzNjYiIHI9IjIiLz48Y2lyY2xlIGN4PSIyNzAiIGN5PSIzMCIgcj0iMiIvPjxjaXJjbGUgY3g9IjI3MCIgY3k9Ijc4IiByPSIyIi8+PGNpcmNsZSBjeD0iMjcwIiBjeT0iMTI2IiByPSIyIi8+PGNpcmNsZSBjeD0iMjcwIiBjeT0iMTc0IiByPSIyIi8+PGNpcmNsZSBjeD0iMjcwIiBjeT0iMjIyIiByPSIyIi8+PGNpcmNsZSBjeD0iMjcwIiBjeT0iMjcwIiByPSIyIi8+PGNpcmNsZSBjeD0iMjcwIiBjeT0iMzE4IiByPSIyIi8+PGNpcmNsZSBjeD0iMjcwIiBjeT0iMzY2IiByPSIyIi8+PGNpcmNsZSBjeD0iMzE4IiBjeT0iMzAiIHI9IjIiLz48Y2lyY2xlIGN4PSIzMTgiIGN5PSI3OCIgcj0iMiIvPjxjaXJjbGUgY3g9IjMxOCIgY3k9IjEyNiIgcj0iMiIvPjxjaXJjbGUgY3g9IjMxOCIgY3k9IjE3NCIgcj0iMiIvPjxjaXJjbGUgY3g9IjMxOCIgY3k9IjIyMiIgcj0iMiIvPjxjaXJjbGUgY3g9IjMxOCIgY3k9IjI3MCIgcj0iMiIvPjxjaXJjbGUgY3g9IjMxOCIgY3k9IjMxOCIgcj0iMiIvPjxjaXJjbGUgY3g9IjMxOCIgY3k9IjM2NiIgcj0iMiIvPjxjaXJjbGUgY3g9IjM2NiIgY3k9IjMwIiByPSIyIi8+PGNpcmNsZSBjeD0iMzY2IiBjeT0iNzgiIHI9IjIiLz48Y2lyY2xlIGN4PSIzNjYiIGN5PSIxMjYiIHI9IjIiLz48Y2lyY2xlIGN4PSIzNjYiIGN5PSIxNzQiIHI9IjIiLz48Y2lyY2xlIGN4PSIzNjYiIGN5PSIyMjIiIHI9IjIiLz48Y2lyY2xlIGN4PSIzNjYiIGN5PSIyNzAiIHI9IjIiLz48Y2lyY2xlIGN4PSIzNjYiIGN5PSIzMTgiIHI9IjIiLz48Y2lyY2xlIGN4PSIzNjYiIGN5PSIzNjYiIHI9IjIiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSIzMCIgcj0iMiIvPjxjaXJjbGUgY3g9IjQxNCIgY3k9Ijc4IiByPSIyIi8+PGNpcmNsZSBjeD0iNDE0IiBjeT0iMTI2IiByPSIyIi8+PGNpcmNsZSBjeD0iNDE0IiBjeT0iMTc0IiByPSIyIi8+PGNpcmNsZSBjeD0iNDE0IiBjeT0iMjIyIiByPSIyIi8+PGNpcmNsZSBjeD0iNDE0IiBjeT0iMjcwIiByPSIyIi8+PGNpcmNsZSBjeD0iNDE0IiBjeT0iMzE4IiByPSIyIi8+PGNpcmNsZSBjeD0iNDE0IiBjeT0iMzY2IiByPSIyIi8+PGNpcmNsZSBjeD0iNDYyIiBjeT0iMzAiIHI9IjIiLz48Y2lyY2xlIGN4PSI0NjIiIGN5PSI3OCIgcj0iMiIvPjxjaXJjbGUgY3g9IjQ2MiIgY3k9IjEyNiIgcj0iMiIvPjxjaXJjbGUgY3g9IjQ2MiIgY3k9IjE3NCIgcj0iMiIvPjxjaXJjbGUgY3g9IjQ2MiIgY3k9IjIyMiIgcj0iMiIvPjxjaXJjbGUgY3g9IjQ2MiIgY3k9IjI3MCIgcj0iMiIvPjxjaXJjbGUgY3g9IjQ2MiIgY3k9IjMxOCIgcj0iMiIvPjxjaXJjbGUgY3g9IjQ2MiIgY3k9IjM2NiIgcj0iMiIvPjxjaXJjbGUgY3g9IjUxMCIgY3k9IjMwIiByPSIyIi8+PGNpcmNsZSBjeD0iNTEwIiBjeT0iNzgiIHI9IjIiLz48Y2lyY2xlIGN4PSI1MTAiIGN5PSIxMjYiIHI9IjIiLz48Y2lyY2xlIGN4PSI1MTAiIGN5PSIxNzQiIHI9IjIiLz48Y2lyY2xlIGN4PSI1MTAiIGN5PSIyMjIiIHI9IjIiLz48Y2lyY2xlIGN4PSI1MTAiIGN5PSIyNzAiIHI9IjIiLz48Y2lyY2xlIGN4PSI1MTAiIGN5PSIzMTgiIHI9IjIiLz48Y2lyY2xlIGN4PSI1MTAiIGN5PSIzNjYiIHI9IjIiLz48Y2lyY2xlIGN4PSI1NTgiIGN5PSIzMCIgcj0iMiIvPjxjaXJjbGUgY3g9IjU1OCIgY3k9Ijc4IiByPSIyIi8+PGNpcmNsZSBjeD0iNTU4IiBjeT0iMTI2IiByPSIyIi8+PGNpcmNsZSBjeD0iNTU4IiBjeT0iMTc0IiByPSIyIi8+PGNpcmNsZSBjeD0iNTU4IiBjeT0iMjIyIiByPSIyIi8+PGNpcmNsZSBjeD0iNTU4IiBjeT0iMjcwIiByPSIyIi8+PGNpcmNsZSBjeD0iNTU4IiBjeT0iMzE4IiByPSIyIi8+PGNpcmNsZSBjeD0iNTU4IiBjeT0iMzY2IiByPSIyIi8+PGNpcmNsZSBjeD0iNjA2IiBjeT0iMzAiIHI9IjIiLz48Y2lyY2xlIGN4PSI2MDYiIGN5PSI3OCIgcj0iMiIvPjxjaXJjbGUgY3g9IjYwNiIgY3k9IjEyNiIgcj0iMiIvPjxjaXJjbGUgY3g9IjYwNiIgY3k9IjE3NCIgcj0iMiIvPjxjaXJjbGUgY3g9IjYwNiIgY3k9IjIyMiIgcj0iMiIvPjxjaXJjbGUgY3g9IjYwNiIgY3k9IjI3MCIgcj0iMiIvPjxjaXJjbGUgY3g9IjYwNiIgY3k9IjMxOCIgcj0iMiIvPjxjaXJjbGUgY3g9IjYwNiIgY3k9IjM2NiIgcj0iMiIvPjwvZz48ZyBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjE2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMTAgMTIwTDI3MCAyMDBMNDQwIDExMEw1NDAgMjIwIiBzdHJva2U9IiNlNjM5NDYiLz48cGF0aCBkPSJNMTMwIDMwMEwyNzAgMjAwTDM4MCAzMDBMNTQwIDIyMCIgc3Ryb2tlPSIjMmE5ZDhmIi8+PHBhdGggZD0iTTI3MCAyMDBMMjcwIDYwIiBzdHJva2U9IiM0NTdiOWQiLz48L2c+PGcgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMjIyIiBzdHJva2Utd2lkdGg9IjYiPjxjaXJjbGUgY3g9IjExMCIgY3k9IjEyMCIgcj0iMjQiLz48cGF0aCBkPSJNMTMwIDMwMEwxNTIgMzM2SDEwOHoiLz48cmVjdCB4PSIyNDgiIHk9IjE3OCIgd2lkdGg9IjQ0IiBoZWlnaHQ9IjQ0Ii8+PHBhdGggZD0iTTQ0MCA4NEw0NjYgMTEwTDQ0MCAxMzZMNDE0IDExMHoiLz48Y2lyY2xlIGN4PSIzODAiIGN5PSIzMDAiIHI9IjI0Ii8+PHBhdGggZD0iTTU0MCAxOTJMNTY4IDI0Mkg1MTJ6Ii8+PHBhdGggZD0iTTI3MCAzNkwyOTQgNjBMMjcwIDg0TDI0NiA2MHoiLz48L2c+PGcgZmlsbD0iIzU1NSI+PGNpcmNsZSBjeD0iMTQ2IiBjeT0iMTA4IiByPSI3Ii8+PHBhdGggZD0iTTE2MiAxMTJsOCAxNGgtMTZ6Ii8+PHJlY3QgeD0iMzA4IiB5PSIxNjQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNTUgMTUwKSByb3RhdGUoLTI4KSI+PHJlY3QgeD0iLTM0IiB5PSItMTgiIHdpZHRoPSI2OCIgaGVpZ2h0PSIzNiIgcng9IjkiIGZpbGw9IiNlNjM5NDYiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI1Ii8+PGcgZmlsbD0iI2ZmZiI+PGNpcmNsZSBjeD0iLTE2IiBjeT0iLTQiIHI9IjYiLz48cmVjdCB4PSItNCIgeT0iLTEwIiB3aWR0aD0iMTIiIGhlaWdodD0iMTIiLz48cGF0aCBkPSJNMTggLTEwbDggMTRoLTE2eiIvPjwvZz48L2c+PC9zdmc+';
registerGame({"id": "liniennetz", "n": "Liniennetz", "i": "🚇", "cat": "Puzzle", "c": ["#2a9d8f", "#264653"], "fl": "n", "pl": "1", "rules": "Verbinde Stationen mit Linien und bring die Fahrgäste zu ihrer Zielform. Neue Stationen tauchen auf, bis das Netz überlastet ist. Wie viele Fahrgäste schaffst du?", "o": [["d", "Schwierigkeit", [["Leicht", 0], ["Mittel", 1], ["Schwer", 2]], 1]],f:netz});
