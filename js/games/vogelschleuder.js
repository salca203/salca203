
// Vogelschleuder: Physik und Level (einfache Starrkörper ohne Drehung: Kisten und Kugeln)
const SL={W:800,H:450,GY:400,AX:130,AY:328,G:.28,KD:.15,
MAT:{w:{hp:26,d:.6,pt:100},s:{hp:70,d:1.4,pt:200},i:{hp:10,d:.4,pt:50}},
box(m,cx,yb,w,h){const d=SL.MAT[m],ms=w*h*d.d/100;return{t:'b',x:cx,y:yb-h/2,w,h,vx:0,vy:0,m:ms,inv:1/ms,hp:d.hp,hp0:d.hp,mat:m,e:.1,fl:0}},
foe(cx,yb){const r=15,ms=5.6;return{t:'c',r,x:cx,y:yb-r,vx:0,vy:0,m:ms,inv:1/ms,hp:14,hp0:14,mat:'e',en:1,e:.2,fl:0}},
bird(k,x,y,r){r=r||14;const ms=k=='x'?9:7;return{t:'c',r,x,y,vx:0,vy:0,m:ms,inv:1/ms,mat:'v',bird:1,kind:k,e:.35,fl:0,age:0,used:0}},
// Turm: Stockwerke wie 'w+' (Material, + = Gegner im Stockwerk), top = Gegner obendrauf
tower(L,cx,span,fl,top){let b=SL.GY;fl.forEach(f=>{const m=f[0];L.push(SL.box(m,cx-span/2,b,16,58),SL.box(m,cx+span/2,b,16,58));if(f.includes('+'))L.push(SL.foe(cx,b));b-=58;L.push(SL.box(m,cx,b,span+40,14));b-=14});if(top)L.push(SL.foe(cx,b))},
wall(L,cx,h,m){L.push(SL.box(m,cx,SL.GY,18,h))},
LV:[
L=>{SL.tower(L,600,90,['w+'],1);return'ppp'},
L=>{SL.tower(L,610,100,['w+','w+'],1);return'pppz'},
L=>{SL.tower(L,570,90,['i+','i'],1);SL.tower(L,700,80,['w+'],1);return'pppb'},
L=>{SL.tower(L,600,110,['s','w+','i+'],1);return'pzbpx'},
L=>{SL.wall(L,500,110,'s');SL.tower(L,620,100,['w+','w+'],1);SL.tower(L,745,60,['i+'],1);return'pzbbx'},
L=>{SL.tower(L,515,70,['w+'],1);SL.tower(L,640,80,['i+','w+'],1);SL.tower(L,752,60,['s+'],1);return'pzbbxp'},
L=>{SL.wall(L,490,100,'i');SL.tower(L,615,140,['s+','w+','i+'],1);return'pzbxxp'},
L=>{SL.tower(L,560,100,['w+','w+','w+'],1);SL.tower(L,700,90,['s+','i+','w+'],1);return'pzbxxbp'},
L=>{SL.wall(L,470,130,'w');SL.wall(L,500,90,'s');SL.tower(L,640,120,['i+','s+','i+','w+'],1);L.push(SL.foe(765,SL.GY));return'pzbxxbpz'},
L=>{SL.tower(L,515,70,['s+','w+','i+'],1);SL.tower(L,640,80,['i+','s+','w+','i+'],1);SL.tower(L,752,60,['w+','i+'],1);return'pzbxxbpzx'}],
nLv:10,
level(n){const L=[],k=SL.LV[Math.min(SL.nLv,n)-1](L);let mx=500*(k.length-1);L.forEach(o=>{mx+=o.en?1000:SL.MAT[o.mat].pt});const w={b:L,ev:[],score:0,t:0};for(let i=0;i<120;i++)SL.step(w);w.b.forEach(o=>{o.vx=0;o.vy=0;o.fl=0});w.t=0;return{w,k,max:mx}},
col(a,b){
if(a.t=='c'&&b.t=='c'){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),r=a.r+b.r;if(d>=r)return null;if(d<1e-6)return{nx:0,ny:-1,p:r};return{nx:dx/d,ny:dy/d,p:r-d}}
if(a.t=='b'&&b.t=='b'){const ox=(a.w+b.w)/2-Math.abs(b.x-a.x),oy=(a.h+b.h)/2-Math.abs(b.y-a.y);if(ox<=0||oy<=0)return null;
if(ox<oy)return{nx:b.x>a.x?1:-1,ny:0,p:ox};return{nx:0,ny:b.y>a.y?1:-1,p:oy}}
const c=a.t=='c'?a:b,k=a.t=='c'?b:a,hx=k.w/2,hy=k.h/2,qx=Math.max(k.x-hx,Math.min(c.x,k.x+hx)),qy=Math.max(k.y-hy,Math.min(c.y,k.y+hy));let dx=c.x-qx,dy=c.y-qy,d=Math.hypot(dx,dy),nx,ny,p;
if(d>1e-6){if(d>=c.r)return null;nx=dx/d;ny=dy/d;p=c.r-d}
else{const ox=hx-Math.abs(c.x-k.x),oy=hy-Math.abs(c.y-k.y);if(ox<oy){nx=c.x>k.x?1:-1;ny=0;p=ox+c.r}else{nx=0;ny=c.y>k.y?1:-1;p=oy+c.r}}
// Normale zeigt von der Kiste zur Kugel; für (a,b) ggf. umdrehen
return a.t=='c'?{nx:-nx,ny:-ny,p}:{nx,ny,p}},
hit(w,a,b,vi){const ma=a.m,mu=b?ma*b.m/(ma+b.m):ma,E=.5*mu*vi*vi*SL.KD;[a,b].forEach(o=>{if(o&&o.hp!=null){o.hp-=E;o.fl=6}})},
res(w,a,b){const k=SL.col(a,b);if(!k)return;const{nx,ny,p}=k,is=a.inv+b.inv,cp=Math.max(p-.01,0)*.9/is;
a.x-=nx*cp*a.inv;a.y-=ny*cp*a.inv;b.x+=nx*cp*b.inv;b.y+=ny*cp*b.inv;
const rx=b.vx-a.vx,ry=b.vy-a.vy,vn=rx*nx+ry*ny;if(vn>=0)return;
const e=vn<-2?Math.min(a.e,b.e):0,j=-(1+e)*vn/is;
a.vx-=j*nx*a.inv;a.vy-=j*ny*a.inv;b.vx+=j*nx*b.inv;b.vy+=j*ny*b.inv;
const tx=-ny,ty=nx,vt=rx*tx+ry*ty,jt=Math.max(-.5*j,Math.min(.5*j,-vt/is));
a.vx-=jt*tx*a.inv;a.vy-=jt*ty*a.inv;b.vx+=jt*tx*b.inv;b.vy+=jt*ty*b.inv;
if(-vn>1.6)SL.hit(w,a,b,-vn);if(a.bird&&!a.hit)a.hit=w.t||1;if(b.bird&&!b.hit)b.hit=w.t||1},
gnd(w,o){const bt=o.t=='c'?o.y+o.r:o.y+o.h/2;if(bt<=SL.GY)return;o.y-=bt-SL.GY;
if(o.vy>0){const vi=o.vy;if(vi>1.6)SL.hit(w,o,null,vi);o.vy=o.t=='c'&&vi>1.5?-vi*o.e:0;o.vx*=o.t=='c'?.992:.93;if(o.bird&&!o.hit)o.hit=w.t||1}},
step(w){const B=w.b,S=3;w.t++;
for(let s=0;s<S;s++){for(const o of B){o.vy+=SL.G/S;o.x+=o.vx/S;o.y+=o.vy/S}
for(let it=0;it<6;it++){for(let i=0;i<B.length;i++){const a=B[i],ha=a.t=='c'?a.r:a.w/2;for(let j=i+1;j<B.length;j++){const b=B[j];if(a.bird&&b.bird)continue;
if(Math.abs(a.x-b.x)>ha+(b.t=='c'?b.r:b.w/2))continue;SL.res(w,a,b)}}for(const o of B)SL.gnd(w,o)}}
for(const o of B){if(o.fl>0)o.fl--;if(!o.bird&&Math.abs(o.vx)<.04&&Math.abs(o.vy)<.12){o.vx=0;if(Math.abs(o.vy)<.12)o.vy=0}}
w.b=B.filter(o=>{if(o.hp!=null&&o.hp<=0){const f=o.en?1000:SL.MAT[o.mat].pt;w.score+=f;w.ev.push({k:o.en?'foe':'blk',x:o.x,y:o.y,m:o.mat,pt:f});return false}return true})},
boom(w,b){const R=115;w.b.forEach(o=>{if(o.bird)return;const dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy),f=1-d/R;if(f<=0)return;const n=d||1;
o.vx+=dx/n*70*f*o.inv;o.vy+=dy/n*70*f*o.inv-1.5*f;o.hp-=70*f*f+4;o.fl=8});
w.ev.push({k:'boom',x:b.x,y:b.y});b.dead=1;w.b=w.b.filter(o=>o!==b)},
tap(w,b){if(!b||!b.bird||b.used)return;b.used=1;
if(b.kind=='z'){b.vx*=1.8;b.vy*=1.8;w.ev.push({k:'zip',x:b.x,y:b.y})}
else if(b.kind=='b'){const a=Math.atan2(b.vy,b.vx),s=Math.hypot(b.vx,b.vy);b.r=10;b.m=5;b.inv=.2;[-.3,.3].forEach(d=>{const c=SL.bird('b',b.x,b.y,10);c.used=1;c.age=b.age;c.vx=Math.cos(a+d)*s;c.vy=Math.sin(a+d)*s;c.m=5;c.inv=.2;w.b.push(c)});w.ev.push({k:'split',x:b.x,y:b.y})}
else if(b.kind=='x')SL.boom(w,b)},
foes(w){return w.b.filter(o=>o.en).length},
calm(w){return w.b.every(o=>o.bird||Math.hypot(o.vx,o.vy)<.3)}
};

function sling(o){
const s=bar(()=>sling(o)),{W,H,GY,AX,AY}=SL,cv=$('canvas','hk');cv.width=W;cv.height=H;app.append(cv);const x=cv.getContext('2d'),fx=FX();
const lv=Math.max(1,Math.min(SL.nLv,o.lv||1)),LS=()=>{try{return JSON.parse(localStorage.getItem('sl_st'))||{}}catch(e){return{}}},aid=o.a??1;
const {w,k,max}=SL.level(lv),T2=max*.5,T3=max*.78,K=k.split('');
let st='aim',qi=0,bird=null,bt=0,drag=0,P=[AX,AY],cur=null,ft=0,cw=0,winT=0,lt=0,acc=0,tick=0,shot=0,shake=0;
const COL={p:['#ff9a4d','#e2701f'],z:['#ffd93d','#e0a800'],b:['#4cc9ff','#1d92d6'],x:['#4a4a6a','#23233a']};
const u=()=>{const b=LS()[lv];s.innerHTML=`Level ${lv} · ${w.score} Punkte`+(b?` · ${'⭐'.repeat(b[0])}`:'')};
const nextB=()=>{bird=SL.bird(K[qi],AX,AY);bt=36;P=[AX,AY];st='aim';u()};nextB();
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
const clampP=()=>{let dx=P[0]-AX,dy=P[1]-AY;const d=Math.hypot(dx,dy);if(d>75){dx*=75/d;dy*=75/d}P=[AX+dx,Math.min(AY+dy,GY-16)]};
const foes=()=>SL.foes(w),vel=()=>[(AX-P[0])*.17,(AY-P[1])*.17];
cv.onpointerdown=e=>{const[px,py]=pt(e);if(st=='aim'&&bird&&bt<=0&&Math.hypot(px-AX,py-AY)<75){drag=1;P=[px,py];clampP();try{cv.setPointerCapture(e.pointerId)}catch(_){}}else if(st=='fly'&&cur&&w.b.includes(cur))SL.tap(w,cur)};
cv.onpointermove=e=>{if(drag){const[px,py]=pt(e);P=[px,py];clampP()}};
const rel=()=>{if(!drag)return;drag=0;const[vx,vy]=vel();if(Math.hypot(vx,vy)<1.6){P=[AX,AY];return}
cur=SL.bird(bird.kind,P[0],P[1]);cur.vx=vx;cur.vy=vy;w.b.push(cur);bird=null;st='fly';ft=0;cw=0;shot=1;P=[AX,AY]};
cv.onpointerup=rel;cv.onpointercancel=rel;
onkeydown=e=>{if((e.key==' '||e.key=='Enter')&&st=='fly'&&cur&&w.b.includes(cur)){e.preventDefault();SL.tap(w,cur)}};

const fin=win=>{st='done';const rest=K.length-qi-(win?1:0),pts=w.score+(win?Math.max(0,rest)*500:0),stars=win?(pts>=T3?3:pts>=T2?2:1):0,S=LS(),old=S[lv]||[0,0];
if(win){S[lv]=[Math.max(old[0],stars),Math.max(old[1],pts)];try{localStorage.setItem('sl_st',JSON.stringify(S))}catch(e){}}
const nb=win&&pts>old[1];u();
if(win){const last=lv>=SL.nLv;later(()=>endScreen({kind:'win',emoji:last?'🏆':'⭐',title:last?'Alle Level geschafft!':'Level geschafft!',sub:'⭐'.repeat(stars)+'☆'.repeat(3-stars),best:nb,stats:[['Punkte',pts],['Vögel übrig',Math.max(0,rest)]],review:true,againLabel:last?'↻ Von vorn':'Nächstes Level ▶',again:()=>{clear();sling({...o,lv:last?1:lv+1})}}),600)}
else later(()=>endScreen({kind:'lose',emoji:'🐥',title:'Die Vögel sind alle',sub:'Noch '+foes()+(foes()==1?' Schleim übrig':' Schleime übrig'),stats:[['Punkte',w.score]],review:true,againLabel:'↻ Nochmal',again:()=>{clear();sling({...o,lv})}}),600)};

const evs=()=>{for(const e of w.ev){
if(e.k=='blk'){const c={w:'#c98b4b',s:'#9ca3af',i:'#9be7ff'}[e.m];fx.burst(e.x,e.y,c,12,4,34,5);fx.text(e.x,e.y-14,e.pt,'#fff',16,40)}
else if(e.k=='foe'){fx.burst(e.x,e.y,'#7ddc6b',18,5,40,6);fx.burst(e.x,e.y,'#fff',8,3,30,4);fx.ring(e.x,e.y,'#7ddc6b',24,24);fx.text(e.x,e.y-20,e.pt,'#ffd166',24,55)}
else if(e.k=='boom'){fx.burst(e.x,e.y,'#ffb703',30,8,34,7);fx.burst(e.x,e.y,'#555',16,5,40,8);fx.ring(e.x,e.y,'#ffb703',60,26);shake=12}
else if(e.k=='zip'){fx.ring(e.x,e.y,'#ffd93d',20,16)}
else if(e.k=='split'){fx.ring(e.x,e.y,'#4cc9ff',18,16)}}w.ev.length=0;u()};

const step=()=>{tick++;SL.step(w);evs();
// Vögel: ausrollen lassen, dann entfernen. Bumm explodiert von selbst kurz nach dem Aufprall.
w.b.forEach(b=>{if(!b.bird)return;b.age++;const sp=Math.hypot(b.vx,b.vy),out=b.y>H+60||b.x>W+150||b.x<-150;
if(b.kind=='x'&&!b.used&&b.hit&&w.t-b.hit>110){b.used=1;SL.boom(w,b);return}
b.slow=(b.y+b.r>=GY-1&&sp<.35&&b.age>40)?(b.slow||0)+1:0;if(out||b.slow>45||b.age>900){b.gone=1}});
w.b=w.b.filter(b=>{if(b.gone){fx.burst(b.x,Math.min(b.y,GY-6),'#fff',6,2,24,4);return false}return true});evs();
if(st=='fly'){ft++;const alive=w.b.some(b=>b.bird),n=foes();
if(n==0){if(!winT)winT=ft;if(ft-winT>70&&(SL.calm(w)||ft-winT>220))fin(1)}
else if(!alive){cw++;if((SL.calm(w)&&cw>28)||cw>260){qi++;if(qi>=K.length)fin(0);else{nextB();cur=null}}}else cw=0}
if(bt>0)bt--};

// ---- Zeichnen
const bg=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#6ec1ff');g.addColorStop(1,'#d9f2ff');x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#fff6bf';x.beginPath();x.arc(690,72,32,0,7);x.fill();x.fillStyle='#ffffff99';
[[120,80,1],[380,52,.8],[560,110,.9]].forEach(([cx,cy,sc],i)=>{const dx=(tick*.08*sc+i*200)%(W+240)-120,X=cx+dx-cx;x.beginPath();x.ellipse(X,cy,46*sc,15*sc,0,0,7);x.ellipse(X+26*sc,cy-8*sc,28*sc,15*sc,0,0,7);x.ellipse(X-24*sc,cy-5*sc,24*sc,12*sc,0,0,7);x.fill()});
x.fillStyle='#9bd98e';x.beginPath();x.moveTo(0,GY-30);x.quadraticCurveTo(170,GY-130,360,GY-40);x.quadraticCurveTo(520,GY-110,W,GY-50);x.lineTo(W,GY);x.lineTo(0,GY);x.fill();
x.fillStyle='#7cc46f';x.beginPath();x.moveTo(0,GY-10);x.quadraticCurveTo(250,GY-70,470,GY-14);x.quadraticCurveTo(650,GY-50,W,GY-16);x.lineTo(W,GY);x.lineTo(0,GY);x.fill();
x.fillStyle='#6b4423';x.fillRect(0,GY,W,H-GY);x.fillStyle='#4fbf48';x.fillRect(0,GY,W,10);x.fillStyle='#3da53a';x.fillRect(0,GY+10,W,3)};
const rr=(a,b,c,d,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,c,d,r):x.rect(a,b,c,d)};
const crack=(o,hw,hh)=>{const c=1-o.hp/o.hp0;if(c<.3)return;x.strokeStyle='#0006';x.lineWidth=1.5;x.beginPath();const n=c>.65?3:c>.45?2:1;for(let i=0;i<n;i++){const a=(o.x*7+i*37)%1,sx=-hw+hw*2*((i*.37+.2+a*.2)%1),sy=-hh+hh*.3;x.moveTo(sx,-hh);x.lineTo(sx+hw*.15,sy);x.lineTo(sx-hw*.1,hh*.3);x.lineTo(sx+hw*.12,hh)}x.stroke()};
const blk=o=>{const hw=o.w/2,hh=o.h/2;x.save();x.translate(o.x,o.y);const f=o.fl>0;
if(o.mat=='w'){x.fillStyle=f?'#ffd9a3':'#c98b4b';rr(-hw,-hh,o.w,o.h,3);x.fill();x.strokeStyle='#8a5526';x.lineWidth=2;x.stroke();x.strokeStyle='#a8692f';x.lineWidth=1;x.beginPath();
if(o.w>o.h){for(let i=-hw+10;i<hw-4;i+=22){x.moveTo(i,-hh+2);x.lineTo(i+6,hh-2)}}else{for(let i=-hh+12;i<hh-4;i+=22){x.moveTo(-hw+2,i);x.lineTo(hw-2,i+3)}}x.stroke()}
else if(o.mat=='s'){x.fillStyle=f?'#e5e7eb':'#9ca3af';rr(-hw,-hh,o.w,o.h,4);x.fill();x.strokeStyle='#5b6472';x.lineWidth=2;x.stroke();x.fillStyle='#ffffff30';x.fillRect(-hw+3,-hh+3,o.w-6,4);x.fillStyle='#0000001c';[[-.4,.2],[.3,-.1],[.1,.35]].forEach(([a,b])=>{x.beginPath();x.arc(a*hw,b*hh,2.4,0,7);x.fill()})}
else{x.fillStyle=f?'#fff':'#b6ecff';x.globalAlpha=.85;rr(-hw,-hh,o.w,o.h,3);x.fill();x.globalAlpha=1;x.strokeStyle='#5cc3ee';x.lineWidth=2;x.stroke();x.strokeStyle='#ffffffbb';x.lineWidth=2;x.beginPath();x.moveTo(-hw+4,hh-4);x.lineTo(-hw+4+Math.min(14,o.w*.4),-hh+4);x.stroke()}
crack(o,hw,hh);x.restore()};
const eye=(cx,cy,r,dx,dy)=>{x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#1b1b2f';x.beginPath();x.arc(cx+dx,cy+dy,r*.48,0,7);x.fill()};
const drawBird=(bx,by,r,kind,dx,dy,sq)=>{const c=COL[kind],g=x.createRadialGradient(bx-r*.35,by-r*.4,r*.1,bx,by,r*1.1);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);
x.save();x.translate(bx,by);x.scale(1+(sq||0),1-(sq||0));
x.fillStyle=c[1];[-.5,0,.5].forEach(a=>{x.beginPath();x.ellipse(Math.sin(a)*r*.7-r*.1,-r*.95+Math.abs(a)*r*.25,r*.16,r*.34,a,0,7);x.fill()});
x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.fillStyle='#ffffff55';x.beginPath();x.ellipse(r*.05,r*.45,r*.62,r*.4,0,0,7);x.fill();
if(kind=='x'){x.fillStyle='#ffb703';x.fillRect(-r*.15,-r*1.25,r*.3,r*.35)}
eye(r*.05,-r*.2,r*.3,dx*.06,dy*.06);eye(r*.55,-r*.2,r*.34,dx*.06,dy*.06);
x.fillStyle=kind=='x'?'#ffb703':'#ffcf33';x.beginPath();x.moveTo(r*.5,r*.02);x.lineTo(r*1.12,r*.2);x.lineTo(r*.5,r*.4);x.closePath();x.fill();x.restore()};
const foe=o=>{const r=o.r,f=o.fl>0,g=x.createRadialGradient(o.x-r*.3,o.y-r*.4,2,o.x,o.y,r*1.1);g.addColorStop(0,f?'#eaffe0':'#a6ee8f');g.addColorStop(1,'#4fb83f');
x.fillStyle=g;x.beginPath();x.arc(o.x,o.y,r,0,7);x.fill();x.strokeStyle='#37912c';x.lineWidth=2;x.stroke();
x.fillStyle='#4fb83f';[-.6,0,.6].forEach(a=>{x.beginPath();x.arc(o.x+a*r,o.y-r*.95,r*.2,0,7);x.fill()});
const hurt=o.hp/o.hp0<.5;eye(o.x-r*.35,o.y-r*.15,r*.3,0,hurt?2:0);eye(o.x+r*.35,o.y-r*.15,r*.3,0,hurt?2:0);
x.strokeStyle='#27631f';x.lineWidth=2;x.lineCap='round';x.beginPath();if(hurt){x.moveTo(o.x-r*.3,o.y+r*.45);x.quadraticCurveTo(o.x,o.y+r*.25,o.x+r*.3,o.y+r*.45)}else{x.moveTo(o.x-r*.3,o.y+r*.3);x.quadraticCurveTo(o.x,o.y+r*.6,o.x+r*.3,o.y+r*.3)}x.stroke()};
const slingBack=()=>{x.lineCap='round';x.strokeStyle='#5a3718';x.lineWidth=11;x.beginPath();x.moveTo(AX+2,GY);x.lineTo(AX-2,AY+22);x.lineTo(AX-12,AY+4);x.stroke()};
const slingFront=()=>{x.lineCap='round';x.strokeStyle='#7a4b24';x.lineWidth=11;x.beginPath();x.moveTo(AX+2,GY);x.lineTo(AX+4,AY+26);x.lineTo(AX+14,AY+8);x.stroke()};
const bands=(front)=>{const q=bird?P:[AX,AY],a=front?[AX+14,AY+8]:[AX-12,AY+4];x.strokeStyle='#3b2414';x.lineWidth=front?6:5;x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(q[0]+(front?5:-3),q[1]);x.stroke()};
const aim=()=>{if(!(drag&&aid))return;const[vx,vy]=vel();let px=P[0],py=P[1],ax=vx,ay=vy;const N=aid==2?34:14;x.fillStyle='#ffffffd0';
for(let i=0;i<N*3;i++){ax+=0;ay+=SL.G;px+=ax;py+=ay;if(py>GY)break;if(i%3==2){const q=1-i/(N*3);x.globalAlpha=Math.max(.15,q);x.beginPath();x.arc(px,py,3.2*(.5+q/2),0,7);x.fill()}}x.globalAlpha=1};
const hud=()=>{x.textAlign='center';x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#14213d';x.fillStyle='#fff';x.font='900 26px ui-rounded,system-ui,sans-serif';x.strokeText(w.score,W/2,36);x.fillText(w.score,W/2,36);
for(let i=qi+1;i<K.length;i++){drawBird(AX-48-(i-qi-1)*30,GY-11,11,K[i],0,0)}
x.font='800 16px ui-rounded,system-ui,sans-serif';x.lineWidth=4;
let tip='';if(st=='aim'&&!shot)tip='Vogel nach hinten ziehen und loslassen';else if(st=='fly'&&cur&&!cur.used&&cur.kind!='p'&&w.b.includes(cur))tip='Tippen: '+{z:'Turbo',b:'Aufteilen',x:'Explosion'}[cur.kind];
if(tip){x.strokeText(tip,W/2,H-12);x.fillText(tip,W/2,H-12)}
x.textAlign='right';const S=LS()[lv];x.font='800 15px ui-rounded,system-ui,sans-serif';const t='Level '+lv+(S?'  '+'⭐'.repeat(S[0]):'');x.strokeText(t,W-12,24);x.fillText(t,W-12,24)};
const draw=()=>{x.save();if(shake>0){x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.85;if(shake<.5)shake=0}
bg();slingBack();w.b.filter(o=>o.t=='b').forEach(blk);w.b.filter(o=>o.en).forEach(foe);
w.b.filter(o=>o.bird).forEach(b=>{const sp=Math.hypot(b.vx,b.vy);drawBird(b.x,b.y,b.r,b.kind,b.vx,b.vy,0)});
if(bird){const q=bt>0?[AX,AY+bt*.9*Math.abs(Math.sin(bt*.3))*(bt/36)]:P,dx=AX-P[0],dy=AY-P[1];bands(0);drawBird(q[0],q[1],bird.r,bird.kind,drag?dx:6,drag?dy:0,drag?.06:0)}
slingFront();if(bird)bands(1);aim();fx.draw(x);x.restore();hud()};
const go=now=>{const d=Math.min(2.5,(now-(lt||now))/16.67);lt=now;acc+=d;while(acc>=1){step();acc-=1}fx.step(d);draw();raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}

HELP['Vogelschleuder']={z:'Triff mit deinen Vögeln alle grünen Schleime. Zerstöre dafür Holz, Eis und Stein, bis kein Schleim mehr übrig ist. Wer am Ende noch Vögel übrig hat, bekommt Bonuspunkte.',
s:['Ziehe den Vogel in der Schleuder nach hinten. Die gepunktete Linie zeigt dir die Flugbahn.','Lass los, dann fliegt der Vogel los. Je weiter du ziehst, desto stärker der Schuss.','Tippe im Flug auf den Bildschirm, um die Spezialfähigkeit des Vogels auszulösen.','Sind alle Schleime weg, hast du das Level geschafft. Sind alle Vögel verbraucht und es ist noch ein Schleim übrig, startest du das Level neu.'],
k:'Vogel mit dem Finger oder der Maus ziehen und loslassen. Im Flug antippen (oder Leertaste) für die Fähigkeit.',
p:['Orange (Pip): ein einfacher Vogel ohne Fähigkeit.','Gelb (Zack): Tippen gibt einen kräftigen Turbo nach vorn.','Blau (Blub): Tippen teilt ihn in drei kleine Vögel.','Dunkel (Bumm): Tippen löst eine Explosion aus, sonst explodiert er kurz nach dem Aufprall von selbst.','Punkte: Holz 100, Stein 200, Eis 50, Schleim 1000. Jeder übrige Vogel bringt 500. Es gibt bis zu drei Sterne pro Level.','Eis bricht leicht, Holz hält mehr aus, Stein ist am härtesten. Fallende Teile machen auch Schaden.'],
o:['Zielhilfe: Wie lang die Flugbahn beim Zielen angezeigt wird (Lang, Kurz oder Aus).','Start-Level: Mit welchem der 10 Level du beginnst. Nach einem geschafften Level geht es automatisch weiter.'],
t:['Triff die Stützen eines Turms, dann fällt er von allein um.','Heb dir den Blau-Vogel für Türme mit mehreren Schleimen auf.','Stein knackst du am besten mit dem dunklen Bumm-Vogel.']};
if(typeof THUMBS!='undefined')THUMBS['vogelschleuder']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCBzbGljZSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJrIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNWViOGZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTNmNWZmIi8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9ImIiIGN4PSIuMzUiIGN5PSIuMyIgcj0iLjgiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmYjM3YSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2UyNzAxZiIvPjwvcmFkaWFsR3JhZGllbnQ+PHJhZGlhbEdyYWRpZW50IGlkPSJnIiBjeD0iLjM1IiBjeT0iLjMiIHI9Ii44Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNiNmYyOWYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0ZmI4M2YiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNjQwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNrKSIvPjxjaXJjbGUgY3g9IjU0MCIgY3k9IjcwIiByPSIzNCIgZmlsbD0iI2ZmZjZiZiIvPjxwYXRoIGQ9Ik0wIDMwMFExNTAgMjAwIDMyMCAyOTBUNjQwIDI3MFY0MDBIMHoiIGZpbGw9IiM5YmQ5OGUiLz48cmVjdCB5PSIzMjAiIHdpZHRoPSI2NDAiIGhlaWdodD0iODAiIGZpbGw9IiM2YjQ0MjMiLz48cmVjdCB5PSIzMjAiIHdpZHRoPSI2NDAiIGhlaWdodD0iMTQiIGZpbGw9IiM0ZmJmNDgiLz48cGF0aCBkPSJNMTIyIDMyMkwxMTggMjUwTDEwNCAyMzJNMTIyIDMyMkwxMzAgMjU0TDE0NiAyMzYiIHN0cm9rZT0iIzZiNDIyMyIgc3Ryb2tlLXdpZHRoPSIxMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEwNCAyMzZMMTUwIDIzMiIgc3Ryb2tlPSIjM2IyNDE0IiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xNTAgMTQwUTI1MCA0MCAzNjAgMTIwIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWRhc2hhcnJheT0iMiAxNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIiBvcGFjaXR5PSIuODUiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNTAgMTUwKSI+PGNpcmNsZSByPSIyNiIgZmlsbD0idXJsKCNiKSIvPjxlbGxpcHNlIGN5PSIxMiIgcng9IjE3IiByeT0iMTEiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii4zNSIvPjxjaXJjbGUgY3g9IjIiIGN5PSItNiIgcj0iOCIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjE2IiBjeT0iLTYiIHI9IjkiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1IiBjeT0iLTUiIHI9IjQiIGZpbGw9IiMxYjFiMmYiLz48Y2lyY2xlIGN4PSIxOSIgY3k9Ii01IiByPSI0LjUiIGZpbGw9IiMxYjFiMmYiLz48cGF0aCBkPSJNMTQgMkwzNCA4TDE0IDE0eiIgZmlsbD0iI2ZmY2YzMyIvPjwvZz48cmVjdCB4PSI0NzAiIHk9IjI1MCIgd2lkdGg9IjIyIiBoZWlnaHQ9IjcyIiByeD0iNCIgZmlsbD0iI2M5OGI0YiIgc3Ryb2tlPSIjOGE1NTI2IiBzdHJva2Utd2lkdGg9IjMiLz48cmVjdCB4PSI1NjAiIHk9IjI1MCIgd2lkdGg9IjIyIiBoZWlnaHQ9IjcyIiByeD0iNCIgZmlsbD0iI2M5OGI0YiIgc3Ryb2tlPSIjOGE1NTI2IiBzdHJva2Utd2lkdGg9IjMiLz48cmVjdCB4PSI0NTAiIHk9IjIzMiIgd2lkdGg9IjE1MiIgaGVpZ2h0PSIyMCIgcng9IjQiIGZpbGw9IiM5Y2EzYWYiIHN0cm9rZT0iIzViNjQ3MiIgc3Ryb2tlLXdpZHRoPSIzIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTI2IDI5NikiPjxjaXJjbGUgcj0iMjYiIGZpbGw9InVybCgjZykiIHN0cm9rZT0iIzM3OTEyYyIgc3Ryb2tlLXdpZHRoPSIzIi8+PGNpcmNsZSBjeD0iLTEwIiBjeT0iLTQiIHI9IjgiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxMCIgY3k9Ii00IiByPSI4IiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iLTEwIiBjeT0iLTMiIHI9IjQiIGZpbGw9IiMxYjFiMmYiLz48Y2lyY2xlIGN4PSIxMCIgY3k9Ii0zIiByPSI0IiBmaWxsPSIjMWIxYjJmIi8+PHBhdGggZD0iTS05IDEwUTAgMTggOSAxMCIgc3Ryb2tlPSIjMjc2MzFmIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MjYgMjA2KSI+PGNpcmNsZSByPSIyMiIgZmlsbD0idXJsKCNnKSIgc3Ryb2tlPSIjMzc5MTJjIiBzdHJva2Utd2lkdGg9IjMiLz48Y2lyY2xlIGN4PSItOCIgY3k9Ii0zIiByPSI3IiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iOCIgY3k9Ii0zIiByPSI3IiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iLTgiIGN5PSItMiIgcj0iMy41IiBmaWxsPSIjMWIxYjJmIi8+PGNpcmNsZSBjeD0iOCIgY3k9Ii0yIiByPSIzLjUiIGZpbGw9IiMxYjFiMmYiLz48cGF0aCBkPSJNLTggOFEwIDE1IDggOCIgc3Ryb2tlPSIjMjc2MzFmIiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvZz48L3N2Zz4=';
registerGame({"id": "vogelschleuder", "n": "Vogelschleuder", "i": "🐤", "cat": "Action", "c": ["#38bdf8", "#16a34a"], "fl": "n", "pl": "1", "rules": "Zieh den Vogel zurück, lass los und erwische alle Schleime. Zerstöre Holz, Eis und Stein. Antippen im Flug löst die Spezialfähigkeit aus. 10 Level mit Sternen.", "o": [["a", "Zielhilfe", [["Lang", 2], ["Kurz", 1], ["Aus", 0]], 1], ["lv", "Start-Level", [["Level 1", 1], ["Level 3", 3], ["Level 5", 5], ["Level 8", 8]]]],f:sling});
