
// Schlangen-Arena: endlose Arena mit Computer-Schlangen. Steuerung per Finger/Maus, Boost, Rangliste, Minikarte.
function sla(o){const s=bar(()=>sla(o)),W=720,H=720,AR=1700,AMB=560,LV=o.lv,NB=o.b,key='snA'+LV+'_'+NB,cv=$('canvas','hk');
cv.width=W;cv.height=H;app.append(cv);
const bt=$('button','start','⚡ Boost (gedrückt halten)');bt.style.cssText='display:block;width:100%;margin:10px 0 0;touch-action:none';app.append(bt);
const x=cv.getContext('2d'),fx=FX();let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const PAL=[['#ff4d6d','#ffb3c1'],['#4cc9f0','#bdeeff'],['#ffd166','#fff0b3'],['#06d6a0','#b5f5df'],['#b44fd8','#e8c0f7'],['#f97316','#fdcaa0'],['#a3e635','#e3f8a8'],['#f472b6','#fbd0e6'],['#60a5fa','#c3dbfd'],['#fb7185','#fed0d6']],
NM=['Zisch','Nudel','Kringel','Mamba','Otto','Blitz','Wurm','Pixel','Ringel','Fips','Nelly','Bolle','Momo','Zick','Zack','Lilli','Kobra','Rolf','Schlingel','Pünktchen'],
rad=m=>Math.min(28,7+Math.sqrt(m)*.85),spc=m=>rad(m)*.5+1.5,nsg=m=>Math.min(420,Math.floor(10+m*.3));
let sn=[],orbs=[],me,st=0,lt=0,tgt=null,kl=0,kr=0,kb=0,mb=0,bb=0,zoom=.95,shake=0,tt=0,kills=0,pk=10,who='',cx=0,cy=0,fr=0,rk=1,al=1,top=[];
const rnd=k=>{const an=Math.random()*6.283,d=Math.sqrt(Math.random())*(AR-60)*(k||1);return[Math.cos(an)*d,Math.sin(an)*d]},
orb=(px,py,v,c,amb)=>orbs.push({x:px,y:py,v,c,amb:amb?1:0,t:tt,ph:Math.random()*6.28}),
u=()=>s.innerHTML=`Länge ${Math.round(me.m)} · Platz ${rk}/${al} · 🏆${Math.max(best,Math.round(pk))}`,
mk=im=>({me:im,m:10,c:im?PAL[1]:PAL[R(PAL.length)],name:im?'Du':NM[R(NM.length)],alive:true,bs:0,bo:0,bc:0,tk:R(6),ta:0,ht:0,hs:null,rt:0,k:0,sp:im?2.1:[1.85,2,2.1][LV],seg:[],h:null,a:0}),
place=(b,far)=>{let px=0,py=0,i=0;if(b.me){px=(Math.random()-.5)*300;py=(Math.random()-.5)*300}else do{const p=rnd(.8);px=p[0];py=p[1];i++}while(i<40&&sn.some(q=>q!==b&&q.alive&&q.h&&Math.hypot(q.h.x-px,q.h.y-py)<far));
 b.a=Math.random()*6.283;b.ta=b.a;b.seg=[];const n=nsg(b.m),sp=spc(b.m);for(let j=0;j<n;j++)b.seg.push({x:px-Math.cos(b.a)*sp*j,y:py-Math.sin(b.a)*sp*j});b.h=b.seg[0]},
rank=()=>{const a=sn.filter(q=>q.alive).sort((p,q)=>q.m-p.m);top=a.slice(0,5);al=a.length;rk=me.alive?a.indexOf(me)+1:al+1};
me=mk(true);place(me,0);sn.push(me);
for(let i=0;i<NB;i++){const b=mk(false);b.m=10+R(30);place(b,600);sn.push(b)}
for(let i=0;i<AMB;i++){const p=rnd();orb(p[0],p[1],Math.random()<.1?3:1,PAL[R(PAL.length)][R(2)],1)}
rank();u();
const turnTo=(b,ta,r)=>{let df=ta-b.a;df=Math.atan2(Math.sin(df),Math.cos(df));b.a+=Math.max(-r,Math.min(r,df))},
drop=(px,py,v,c)=>orb(px,py,v,c,0),
move=(b,d)=>{const sp=spc(b.m),h=b.h;let v=b.sp;b.bo=b.bs&&b.m>12?1:0;
 if(b.bo){v*=1.9;b.bc+=.1*d;if(b.bc>=1){b.bc-=1;b.m-=1;const t=b.seg[b.seg.length-1];drop(t.x,t.y,1,b.c[0])}}
 h.x+=Math.cos(b.a)*v*d;h.y+=Math.sin(b.a)*v*d;
 const n=nsg(b.m);while(b.seg.length<n){const t=b.seg[b.seg.length-1];b.seg.push({x:t.x,y:t.y})}while(b.seg.length>n)b.seg.pop();
 for(let i=1;i<b.seg.length;i++){const p=b.seg[i-1],q=b.seg[i],dx=p.x-q.x,dy=p.y-q.y,dd=Math.hypot(dx,dy);if(dd>sp){const f=(dd-sp)/dd;q.x+=dx*f;q.y+=dy*f}}},
eat=(b,d)=>{const r=rad(b.m),h=b.h,mg=r+30;let g=0;for(let i=orbs.length-1;i>=0;i--){const q=orbs[i],dx=h.x-q.x,dy=h.y-q.y,d2=dx*dx+dy*dy;if(d2<mg*mg){const dd=Math.sqrt(d2)||1;
  if(dd<r*.8+4){g+=q.v;if(b.me)fx.burst(q.x,q.y,q.c,2,2.5,14,3);if(q.amb){const p=rnd();q.x=p[0];q.y=p[1];q.v=Math.random()<.1?3:1;q.t=tt}else{orbs[i]=orbs[orbs.length-1];orbs.pop()}}
  else{const k=Math.min(dd,6*d);q.x+=dx/dd*k;q.y+=dy/dd*k}}}
 if(g){b.m=Math.min(2000,b.m+g);if(b.me&&b.m>pk)pk=b.m}},
end=()=>{const sc=Math.round(pk);let nb=0;if(sc>best){best=sc;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();
 later(()=>scoreEnd({title:nb?'Neuer Bestwert!':'Ausgeschieden!',emoji:nb?'🏆':'🐍',best:nb,sub:who,stats:[['Länge',sc],['Besiegt',kills],['Bestwert',best]]}),900)},
kill=(b,by)=>{b.alive=false;const n=b.seg.length,v=Math.max(1,Math.round(b.m/(n/2)*.9));
 for(let i=0;i<n;i+=2){const p=b.seg[i];drop(p.x+(Math.random()-.5)*10,p.y+(Math.random()-.5)*10,v,b.c[i%4<2?0:1])}
 fx.burst(b.h.x,b.h.y,b.c[0],20,6,42,6);fx.burst(b.h.x,b.h.y,'#fff',8,4,26,4);fx.ring(b.h.x,b.h.y,b.c[1],44);
 if(by){by.k++;if(by.me){kills++;fx.text(b.h.x,b.h.y-30,b.name+' besiegt!','#fff',22,60)}}
 if(b.me){st=2;shake=14;who=by?by.name+' hat dich besiegt.':'Du bist gegen die Arenawand gestoßen.';end()}else b.rt=120+R(120)},
danger=(b,ang,LA)=>{const r=rad(b.m),ca=Math.cos(ang),sa=Math.sin(ang);let dg=0;
 for(const f of[.5,1]){const px=b.h.x+ca*LA*f,py=b.h.y+sa*LA*f;if(Math.hypot(px,py)>AR-r-30)dg+=5;
  for(const c of sn){if(c===b||!c.alive)continue;const lim=r+rad(c.m)+16,l2=lim*lim,sg=c.seg;for(let i=0;i<sg.length;i+=2){const dx=sg[i].x-px,dy=sg[i].y-py;if(dx*dx+dy*dy<l2){dg++;if(dg>8)return dg}}}}
 return dg},
think=b=>{const r=rad(b.m),LA=60+r*3,h=b.h,vis=170+LV*90;let da=b.a,bo=null,bs=1e18;b.bs=0;
 for(const q of orbs){const dx=q.x-h.x,dy=q.y-h.y,d2=dx*dx+dy*dy;if(d2<vis*vis){const sc=d2/(q.v*q.v+.5);if(sc<bs){bs=sc;bo=q}}}
 if(LV>0&&b.ht<=0&&Math.random()<.05*LV){let nd=480,t=null;for(const c of sn){if(c===b||!c.alive)continue;const dd=Math.hypot(c.h.x-h.x,c.h.y-h.y);if(dd<nd){nd=dd;t=c}}if(t){b.hs=t;b.ht=22}}
 if(b.ht>0&&b.hs&&b.hs.alive){b.ht--;const t=b.hs,dd=Math.hypot(t.h.x-h.x,t.h.y-h.y),ld=Math.min(260,dd*.7+30);da=Math.atan2(t.h.y+Math.sin(t.a)*ld-h.y,t.h.x+Math.cos(t.a)*ld-h.x);b.bs=(b.m>25&&dd<340)?1:0}
 else{b.ht=0;if(bo)da=Math.atan2(bo.y-h.y,bo.x-h.x);else da=b.a+(Math.random()-.5)*1.4}
 if(Math.hypot(h.x,h.y)>AR-350)da=Math.atan2(-h.y,-h.x);
 const sg=Math.random()<.5?1:-1,offs=[0,.45,-.45,.9,-.9,1.4,-1.4,2.3];let pick=da,min=99;
 for(const f of offs){const a=da+f*sg,dg=danger(b,a,LA);if(dg<min){min=dg;pick=a;if(!dg)break}}
 if(min>0)b.bs=0;b.ta=pick};
const lerpTurn=b=>.085*(1-Math.min(.35,(rad(b.m)-7)*.012)),
upd=d=>{fr++;
 if(me.alive){const tr=lerpTurn(me)*d;if(kl||kr)me.a+=(kr-kl)*tr;else if(tgt!=null)turnTo(me,tgt,tr);me.bs=(mb||bb||kb)?1:0;move(me,d);eat(me,d)}
 for(const b of sn){if(b.me)continue;
  if(!b.alive){b.rt-=d;if(b.rt<=0){b.alive=true;b.m=10;b.k=0;b.name=NM[R(NM.length)];b.c=PAL[R(PAL.length)];b.ht=0;place(b,700)}continue}
  b.tk-=d;if(b.tk<=0){think(b);b.tk=6+R(4)}
  turnTo(b,b.ta,(.05+.015*LV)*d*(1-Math.min(.35,(rad(b.m)-7)*.012)));move(b,d);eat(b,d)}
 // Zusammenstöße: Wer mit dem Kopf in einen fremden Körper fährt oder die Wand berührt, scheidet aus
 for(const a of sn){if(!a.alive)continue;const h=a.h,r=rad(a.m);
  if(Math.hypot(h.x,h.y)>AR-r*.6){kill(a,null);continue}
  let hit=null;for(const c of sn){if(c===a||!c.alive)continue;const lim=(r+rad(c.m))*.75,l2=lim*lim,sg=c.seg;
   if(Math.abs(sg[0].x-h.x)>1400)continue;
   for(let i=1;i<sg.length;i+=2){const dx=sg[i].x-h.x,dy=sg[i].y-h.y;if(dx*dx+dy*dy<l2){hit=c;break}}if(hit)break}
  if(hit)kill(a,hit)}
 if(fr%10==0){rank();u()}
 if(fr%60==0){for(let i=orbs.length-1;i>=0;i--){const q=orbs[i];if(!q.amb&&tt-q.t>2700){orbs[i]=orbs[orbs.length-1];orbs.pop()}}}};
// Eingaben: Finger/Maus zeigt die Richtung, Maus-Klick oder Boost-Knopf beschleunigt
const ang=e=>{const r=cv.getBoundingClientRect(),dx=((e.clientX-r.left)/r.width-.5)*W,dy=((e.clientY-r.top)/r.height-.5)*H;return Math.hypot(dx,dy)>10?Math.atan2(dy,dx):null};
cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}const a=ang(e);if(a!=null){tgt=a;kl=kr=0}if(st==0){st=1;return}if(e.pointerType=='mouse')mb=1};
cv.onpointermove=e=>{if(st==0)return;if(e.pointerType=='mouse'||e.buttons){const a=ang(e);if(a!=null)tgt=a}};
cv.onpointerup=cv.onpointercancel=()=>{mb=0};
bt.onpointerdown=e=>{e.preventDefault();bb=1;if(st==0)st=1};bt.onpointerup=bt.onpointercancel=bt.onpointerleave=()=>{bb=0};
onkeydown=e=>{const k=e.key;if(k=='ArrowLeft'||k=='a'||k=='A'){kl=1;tgt=null}else if(k=='ArrowRight'||k=='d'||k=='D'){kr=1;tgt=null}else if(k==' '||k=='ArrowUp'||k=='w'||k=='W'||k=='Shift')kb=1;else return;e.preventDefault();if(st==0)st=1};
onkeyup=e=>{const k=e.key;if(k=='ArrowLeft'||k=='a'||k=='A')kl=0;else if(k=='ArrowRight'||k=='d'||k=='D')kr=0;else if(k==' '||k=='ArrowUp'||k=='w'||k=='W'||k=='Shift')kb=0};
// Zeichnen
const eyes=(b,r)=>{const h=b.h,ex=Math.cos(b.a),ey=Math.sin(b.a);for(const sd of[-1,1]){const px=h.x+ex*r*.4-ey*r*.5*sd,py=h.y+ey*r*.4+ex*r*.5*sd;x.fillStyle='#fff';x.beginPath();x.arc(px,py,r*.38,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(px+ex*r*.14,py+ey*r*.14,r*.2,0,7);x.fill()}},
snake=(b,vw,vh)=>{const r=rad(b.m),sg=b.seg,n=sg.length;
 if(b.bo){x.fillStyle=b.c[0]+'30';for(let i=0;i<n;i+=3){const p=sg[i];x.beginPath();x.arc(p.x,p.y,r*1.6,0,7);x.fill()}}
 for(let i=n-1;i>=0;i--){const p=sg[i];if(Math.abs(p.x-cx)>vw+r||Math.abs(p.y-cy)>vh+r)continue;const rr=r*Math.min(1,.55+(n-1-i)*.06);
  x.fillStyle=Math.floor(i/3)%2?b.c[1]:b.c[0];x.beginPath();x.arc(p.x,p.y,rr,0,7);x.fill();x.fillStyle='#00000026';x.beginPath();x.arc(p.x+rr*.15,p.y+rr*.2,rr*.7,0,7);x.fill()}
 x.fillStyle=b.c[0];x.beginPath();x.arc(b.h.x,b.h.y,r,0,7);x.fill();eyes(b,r);
 if(!b.me){x.font=`800 ${Math.round(13/zoom)}px ui-rounded,system-ui,sans-serif`;x.textAlign='center';x.lineWidth=4;x.strokeStyle='#0b0820';x.lineJoin='round';x.strokeText(b.name,b.h.x,b.h.y-r-9);x.fillStyle='#fff';x.fillText(b.name,b.h.x,b.h.y-r-9)}},
txt=(t,px,py,sz,al,c)=>{x.font=`800 ${sz}px ui-rounded,system-ui,sans-serif`;x.textAlign=al;x.lineWidth=4;x.strokeStyle='#0b0820cc';x.lineJoin='round';x.strokeText(t,px,py);x.fillStyle=c||'#fff';x.fillText(t,px,py)},
draw=()=>{const h=me.h;cx=h.x;cy=h.y;const tz=Math.max(.62,1-(rad(me.m)-7)*.017);zoom+=(tz-zoom)*.05;
 x.save();x.fillStyle='#07051a';x.fillRect(0,0,W,H);if(shake>.3)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 x.translate(W/2,H/2);x.scale(zoom,zoom);x.translate(-cx,-cy);const vw=W/2/zoom+40,vh=H/2/zoom+40;
 x.fillStyle='#15113a';x.beginPath();x.arc(0,0,AR,0,7);x.fill();
 const gs=90,gx0=Math.floor((cx-vw)/gs)*gs,gy0=Math.floor((cy-vh)/gs)*gs;x.fillStyle='#ffffff12';
 for(let gy=gy0;gy<cy+vh;gy+=gs)for(let gx=gx0+((gy/gs)&1?45:0);gx<cx+vw;gx+=gs)if(gx*gx+gy*gy<AR*AR)x.fillRect(gx-2,gy-2,4,4);
 x.strokeStyle='#ef476f33';x.lineWidth=60;x.beginPath();x.arc(0,0,AR+30,0,7);x.stroke();x.strokeStyle='#ef476f';x.lineWidth=14;x.beginPath();x.arc(0,0,AR+7,0,7);x.stroke();
 for(const q of orbs){if(Math.abs(q.x-cx)>vw||Math.abs(q.y-cy)>vh)continue;const rr=3.5+Math.sqrt(q.v)*1.7+Math.sin(tt*.08+q.ph)*.6;x.fillStyle=q.c+'44';x.beginPath();x.arc(q.x,q.y,rr*1.9,0,7);x.fill();x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,rr,0,7);x.fill()}
 for(const b of sn)if(b.alive&&!b.me)snake(b,vw,vh);if(me.alive)snake(me,vw,vh);
 fx.draw(x);x.restore();
 // Rangliste und Minikarte
 x.fillStyle='#0b082088';x.fillRect(W-176,8,168,28+top.length*21);txt('Rangliste',W-18,28,15,'right','#ffd166');
 top.forEach((b,i)=>txt(`${i+1}. ${b.name} ${Math.round(b.m)}`,W-18,50+i*21,14,'right',b.me?'#ffd166':'#fff'));
 const mx=W-62,my=H-62;x.fillStyle='#0b082099';x.beginPath();x.arc(mx,my,48,0,7);x.fill();x.strokeStyle='#ef476f';x.lineWidth=2;x.stroke();
 for(const b of sn){if(!b.alive)continue;x.fillStyle=b.me?'#fff':b.c[0];x.beginPath();x.arc(mx+b.h.x/AR*46,my+b.h.y/AR*46,b.me?3.5:2,0,7);x.fill()}
 if(st==0){x.fillStyle='#0b0820aa';x.fillRect(0,H/2-70,W,140);txt('Tippe oder klicke zum Starten',W/2,H/2-14,26,'center');txt('Finger oder Maus zeigen die Richtung · Halten = Boost',W/2,H/2+24,17,'center','#c4b5fd')}};
const go=now=>{const d=Math.min(2,(now-(lt||now))/16.667);lt=now;if(st){tt+=d;upd(d)}fx.step(d);if(shake>0)shake*=Math.pow(.86,d);draw();raf=requestAnimationFrame(go)};
cv.dbg={get me(){return me},get sn(){return sn},get st(){return st},upd};raf=requestAnimationFrame(go)}

registerGame({"id":"schlangenarena","n":"Schlangen-Arena","i":"🐍","cat":"Action","c":["#7c3aed","#1e1b4b"],"fl":"t","pl":"1","rules":"Steuere deine Schlange mit Finger oder Maus, friss leuchtende Punkte und werde riesig. Bringe Gegner dazu, in deinen Körper zu fahren.","o":[["b","Gegner",[["Wenige",6],["Mittel",10],["Viele",15]],1],["lv","Stärke",[["Leicht",0],["Normal",1],["Schwer",2]],1]],f:sla});

// Vorschaubild
(function(){const sk=(d,c1,c2,hx,hy)=>`<path d="${d}" fill="none" stroke="${c1}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c2}" stroke-width="26" stroke-linecap="round" stroke-dasharray="1 36"/><circle cx="${hx}" cy="${hy}" r="21" fill="${c1}"/><circle cx="${hx+6}" cy="${hy-9}" r="8" fill="#fff"/><circle cx="${hx+6}" cy="${hy+9}" r="8" fill="#fff"/><circle cx="${hx+9}" cy="${hy-9}" r="4" fill="#111"/><circle cx="${hx+9}" cy="${hy+9}" r="4" fill="#111"/>`;
let d='';[[90,90,'#ffd166'],[520,60,'#06d6a0'],[330,330,'#ff4d6d'],[560,300,'#ffd166'],[60,300,'#4cc9f0'],[250,60,'#f97316'],[420,200,'#b44fd8'],[150,210,'#06d6a0'],[600,170,'#ff4d6d'],[470,370,'#4cc9f0']].forEach(p=>d+=`<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="${p[2]}" opacity=".3"/><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${p[2]}"/>`);
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="g" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#2b2170"/><stop offset="1" stop-color="#0d0a2b"/></radialGradient></defs><rect width="640" height="400" fill="url(#g)"/>${d}`+sk('M60 330C140 380 240 300 300 250C360 200 380 130 460 150C530 168 560 120 580 70','#4cc9f0','#bdeeff',580,70)+sk('M610 380C540 330 470 360 420 320C370 280 400 230 330 210','#ff4d6d','#ffb3c1',330,210)+`</svg>`;
if(typeof THUMBS!='undefined')THUMBS['schlangenarena']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();


