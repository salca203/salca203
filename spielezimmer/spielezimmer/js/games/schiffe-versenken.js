
function schiffe(o){if(o.m==2){o={...o,m:1};names=['Du','Computer']}if(o.m==3&&!o.net)return schiffeLobby(o);const NET=o.net,s=bar(()=>NET?schiffeLobby({...o,net:0}):schiffe(o)),LAND=innerWidth>innerHeight*1.15,W=LAND?960:540,H=LAND?540:920,cv=$('canvas','hk skc');cv.width=W;cv.height=H;s.style.cssText='display:flex;gap:16px;justify-content:center;flex-wrap:wrap';app.append(cv);const x=cv.getContext('2d');
const N=10,DF=o.d??1,REP=1,FL=o.f==1?[['Kreuzer',4],['Zerstörer',3],['Patrouillenboot',2]]:[['Schlachtschiff',5],['Kreuzer',4],['Zerstörer',3],['U-Boot',3],['Patrouillenboot',2]];
const BIG=LAND?{x:470,y:70,c:46}:{x:30,y:66,c:48},MINI=LAND?{x:58,y:96,c:34}:{x:140,y:640,c:26},TR=LAND?{x:56,y:118,dy:68,c:36}:{x:56,y:606,dy:54,c:31};
const COL={'Schlachtschiff':['#a9b6c3','#566474'],'Kreuzer':['#b2bdc9','#5f6f80'],'Zerstörer':['#9db1c4','#506478'],'U-Boot':['#5f8a70','#27402f'],'Patrouillenboot':['#d8b088','#7d5a3c']};
// ---- Sound & Haptik
let snd=ld('sk-snd',1),AC=null;
const au=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state=='suspended')AC.resume();return AC};
const nz=(d,f0,f1,v)=>{if(!snd||!au())return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const sr=AC.createBufferSource();sr.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(f0,AC.currentTime);f.frequency.exponentialRampToValueAtTime(f1,AC.currentTime+d);const g=AC.createGain();g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);sr.connect(f);f.connect(g);g.connect(AC.destination);sr.start()};
const tn=(f0,f1,d,v,ty,dl=0)=>{if(!snd||!au())return;const t0=AC.currentTime+dl,os=AC.createOscillator(),g=AC.createGain();os.type=ty||'sine';os.frequency.setValueAtTime(f0,t0);os.frequency.exponentialRampToValueAtTime(f1,t0+d);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);os.connect(g);g.connect(AC.destination);os.start(t0);os.stop(t0+d)};
const SF={tick:()=>tn(880,640,.05,.06,'square'),err:()=>tn(180,120,.12,.08,'sawtooth'),fire:()=>{nz(.28,1400,150,.3);tn(200,50,.3,.3)},splash:()=>nz(.55,4000,400,.25),boom:()=>{nz(.8,2200,70,.55);tn(120,32,.7,.55)},sunk:()=>{SF.boom();tn(330,90,.9,.18,'triangle',.1)},win:()=>[523,659,784,1047].forEach((f,i)=>tn(f,f,.25,.15,'triangle',i*.14)),lose:()=>[392,330,277,196].forEach((f,i)=>tn(f,f*.97,.35,.15,'sawtooth',i*.22)),place:()=>tn(300,200,.09,.1,'triangle')};
const sfx=k=>{if(quick)return;try{SF[k]()}catch(e){}};
let HL=null;const HP=p=>{if(!snd||quick)return;try{if(navigator.vibrate){navigator.vibrate(p);return}if(!HL){HL=document.createElement('label');HL.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');HL.append(i);document.body.append(HL)}const n=Array.isArray(p)?Math.ceil(p.length/2):1;for(let k=0;k<n;k++)setTimeout(()=>{try{HL.click()}catch(e){}},k*80)}catch(e){}};
// ---- Spielzustand
const mkB=()=>({ships:FL.map(([n,l],i)=>({n,len:l,i,x:-1,y:-1,h:1,hits:0,sunk:0,placed:0})),shots:Array(100).fill(0)});
const TWO=o.m==2,pl=[mkB(),mkB()],NM=['Spieler 1','Spieler 2'],sh2=[0,0];let me=pl[0],en=pl[1],cur=0,cover=null;
const cellsOf=(sh,x0=sh.x,y0=sh.y,h=sh.h)=>Array.from({length:sh.len},(_,k)=>[x0+(h?k:0),y0+(h?0:k)]);
const fits=(b,sh,x0,y0,h)=>cellsOf(sh,x0,y0,h).every(([a,c])=>a>=0&&c>=0&&a<N&&c<N&&!b.ships.some(q=>q!=sh&&q.placed&&cellsOf(q).some(([m,n])=>m==a&&n==c)));
const shipAt=(b,a,c)=>b.ships.find(q=>q.placed&&cellsOf(q).some(([m,n])=>m==a&&n==c));
const rndPlace=b=>{b.ships.forEach(q=>q.placed=0);for(const q of b.ships)for(let g=0;g<600;g++){const h=Math.random()<.5?1:0,px=R(N),py=R(N);if(fits(b,q,px,py,h)){q.x=px;q.y=py;q.h=h;q.placed=1;break}}};
let quick=0,hold=0,started=0,ph='place',turn='me',busy=0,over=0,aim=null,hov=null,aiAim=null,shots=0,hits=0,aiShots=0,el=0,t=0,drg=null,P=[],Q=[],shot=null,ban=null,shake=0,px=0,py=0,tk=0,raf=0,last=performance.now();
const lt=(sec,fn)=>Q.push({t:sec,fn}),banner=(text,col)=>{ban={text,col:col||'#fff',t:0,max:1.5}};
const bar2=$('div','bar sk2'),bRnd=$('button','sm','🔀 Zufällig'),bClr=$('button','sm','↩ Zurücksetzen'),bGo=$('button','start skg',TWO?'✅ Fertig':NET?'✅ Bereit':'⚓ Schlacht starten'),bFire=$('button','start skf','🎯 Feuer!'),bSnd=$('button','sm',snd?'🔊':'🔇');
bar2.append(bRnd,bClr,bGo,bFire,bSnd);app.append(bar2);bFire.hidden=true;bGo.disabled=true;
const upd=()=>{bGo.disabled=!me.ships.every(q=>q.placed)};
bRnd.onclick=()=>{rndPlace(me);HP(15);sfx('place');upd()};bClr.onclick=()=>{me.ships.forEach(q=>q.placed=0);HP(10);upd()};
bSnd.onclick=()=>{snd=snd?0:1;sv('sk-snd',snd);bSnd.textContent=snd?'🔊':'🔇';sfx('tick');HP(10)};
const handoff=(who,sub,cb)=>{cover={who,sub,cb,t:0};bar2.hidden=true;bFire.hidden=true;aim=null;hov=null;drg=null;HP([30,40,30]);sfx('tick')};
const swap=c=>{cur=c;me=pl[c];en=pl[1-c]};
bGo.onclick=()=>{if(!me.ships.every(q=>q.placed)||cover)return;if(NET){ready();return}
 if(TWO){if(cur==0)handoff('Spieler 2','Gib das Gerät weiter. Spieler 2 platziert jetzt seine Flotte.',()=>{swap(1);upd();st()});else handoff('Spieler 1','Die Schlacht beginnt. Spieler 1 schießt zuerst.',()=>{swap(0);ph='battle';turn='me';bRnd.hidden=bClr.hidden=bGo.hidden=true;banner('Schlacht beginnt!','#ffd166');sfx('boom');st()});return}
 ph='battle';rndPlace(en);bRnd.hidden=bClr.hidden=bGo.hidden=true;banner('Schlacht beginnt!','#ffd166');HP([30,40,60]);sfx('boom');st()};
bFire.onclick=()=>{if(aim&&!busy&&turn=='me'&&!hold)shoot(aim[1]*N+aim[0]);else{HP([15,25,15]);sfx('err');banner(NET&&!started?'Warte auf den Gegner …':hold?'Schuss unterwegs …':busy?'Einen Moment …':'Gegner ist am Zug','#fca5a5')}};
// ---- Eingabe
const pt=e=>{const r=cv.getBoundingClientRect();px=(e.clientX-r.left)*W/r.width;py=(e.clientY-r.top)*H/r.height};
const cellOf=(g,a=px,b=py)=>{const i=Math.floor((a-g.x)/g.c),j=Math.floor((b-g.y)/g.c);return i>=0&&j>=0&&i<N&&j<N?[i,j]:null};
const trayPos=i=>({x:TR.x,y:TR.y+i*TR.dy});
const rot=(sh,k)=>{const nh=sh.h?0:1,cx=sh.h?sh.x+k:sh.x,cy=sh.h?sh.y:sh.y+k,bx=nh?cx-k:cx,by=nh?cy:cy-k;for(const d of[0,1,-1,2,-2])for(const[a,b]of[[bx+d,by],[bx,by+d]])if(fits(me,sh,a,b,nh)){sh.x=a;sh.y=b;sh.h=nh;HP(10);sfx('tick');return}HP([20,30,20]);sfx('err');banner('Kein Platz zum Drehen','#fca5a5')};
cv.onpointerdown=e=>{au();pt(e);if(cover){if(cover.t>.6){const c=cover;cover=null;bar2.hidden=false;c.cb();HP(12);sfx('tick')}return}if(over||busy)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(ph=='place'){const c=cellOf(BIG),sh=c&&shipAt(me,c[0],c[1]);if(sh){drg={sh,k:sh.h?c[0]-sh.x:c[1]-sh.y,g:1,mv:0,sx:px,sy:py};HP(8)}
  else for(const q of me.ships){if(q.placed)continue;const p=trayPos(q.i);if(px>=p.x&&px<=p.x+q.len*TR.c&&py>=p.y&&py<=p.y+TR.c){drg={sh:q,k:Math.min(q.len-1,Math.floor((px-p.x)/TR.c)),g:0,mv:0,sx:px,sy:py};HP(8);sfx('tick');break}}}
 else if(turn=='me'&&!hold){const c=cellOf(BIG);if(!c){aim=null;bFire.hidden=true;return}const i=c[1]*N+c[0];if(en.shots[i]){HP([15,25,15]);sfx('err');return}
  if(e.pointerType=='mouse'||(aim&&aim[0]==c[0]&&aim[1]==c[1]))shoot(i);else{aim=c;bFire.hidden=false;HP(8);sfx('tick')}}else if(cellOf(BIG)){HP([15,25,15]);sfx('err');banner(NET&&!started?'Warte auf den Gegner …':hold?'Schuss unterwegs …':'Gegner ist am Zug','#fca5a5')}};
cv.onpointermove=e=>{pt(e);if(cover)return;if(drg&&Math.hypot(px-drg.sx,py-drg.sy)>8)drg.mv=1;hov=ph=='battle'&&e.pointerType=='mouse'?cellOf(BIG):null};
cv.onpointerup=e=>{pt(e);if(!drg)return;const d=drg;drg=null;if(!d.mv){if(d.g)rot(d.sh,d.k);return}
 const c=cellOf(BIG);if(c){const nx=d.sh.h?c[0]-d.k:c[0],ny=d.sh.h?c[1]:c[1]-d.k;if(fits(me,d.sh,nx,ny,d.sh.h)){d.sh.x=nx;d.sh.y=ny;d.sh.placed=1;HP(14);sfx('place')}else{HP([20,30,20]);sfx('err')}}else if(d.g){d.sh.placed=0;HP(10)}upd()};
cv.onpointercancel=()=>{drg=null};cv.onpointerleave=()=>{hov=null};
// ---- KI
const aiPick=()=>{const sh=me.shots,un=[],open=[];for(let i=0;i<100;i++){if(!sh[i])un.push(i);else if(sh[i]==2){const q=shipAt(me,i%N,i/N|0);if(q&&!q.sunk)open.push(i)}}
 const nb=i=>{const a=i%N,b=i/N|0,r=[];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=a+dx,n=b+dy;if(m>=0&&n>=0&&m<N&&n<N&&!sh[n*N+m])r.push(n*N+m)}return r},pick=a=>a[R(a.length)];
 if(DF==0){if(open.length&&Math.random()<.65){const c=open.flatMap(nb);if(c.length)return pick(c)}return pick(un)}
 if(DF==1){if(open.length){const S=new Set(open),r=new Set();for(const i of open){const a=i%N,b=i/N|0;for(const[dx,dy]of[[1,0],[0,1]]){if(a+dx<N&&b+dy<N&&S.has((b+dy)*N+a+dx)){let m=a,n=b;while(m-dx>=0&&n-dy>=0&&S.has((n-dy)*N+m-dx)){m-=dx;n-=dy}let m2=a,n2=b;while(m2+dx<N&&n2+dy<N&&S.has((n2+dy)*N+m2+dx)){m2+=dx;n2+=dy}for(const[ex,ey]of[[m-dx,n-dy],[m2+dx,n2+dy]])if(ex>=0&&ey>=0&&ex<N&&ey<N&&!sh[ey*N+ex])r.add(ey*N+ex)}}}if(r.size)return pick([...r]);const c=open.flatMap(nb);if(c.length)return pick(c)}
  const par=un.filter(i=>((i%N)+(i/N|0))%2==0);return pick(par.length?par:un)}
 const rem=me.ships.filter(q=>!q.sunk).map(q=>q.len),dead=new Set(),OS=new Set(open),wg=Array(100).fill(0);me.ships.filter(q=>q.sunk).forEach(q=>cellsOf(q).forEach(([a,b])=>dead.add(b*N+a)));
 for(const L of rem)for(let y0=0;y0<N;y0++)for(let x0=0;x0<N;x0++)for(const h of[1,0]){const cs=[];let ok=1;for(let k=0;k<L;k++){const a=x0+(h?k:0),b=y0+(h?0:k);if(a>=N||b>=N){ok=0;break}const id=b*N+a;if(sh[id]==1||dead.has(id)){ok=0;break}cs.push(id)}if(!ok)continue;const cv2=cs.filter(id=>OS.has(id)).length,w=1+cv2*cv2*25;for(const id of cs)if(!sh[id])wg[id]+=w}
 let best=-1,bl=[];for(const i of un){if(wg[i]>best){best=wg[i];bl=[i]}else if(wg[i]==best)bl.push(i)}return pick(bl)};
// ---- Schuss & Treffer
const gOf=w=>w=='me'?BIG:MINI,ctr=(g,i)=>({x:g.x+(i%N+.5)*g.c,y:g.y+((i/N|0)+.5)*g.c});
const fire=(who,i,rs)=>{if(busy||over||cover)return;busy=1;aim=null;bFire.hidden=true;const c=ctr(gOf(who),i);if(who=='me'){shots++;sh2[cur]++}else aiShots++;sfx('fire');HP(who=='me'?14:0);
 shot={x0:who=='me'?W*.2:W*.8,y0:who=='me'?H+30:-30,x1:c.x,y1:c.y,t:0,dur:.65,who,i,rs}};
const addP=p=>P.push(Object.assign({t:0},p));
const splash=(a,b,c)=>{addP({k:'ring',x:a,y:b,R:c*.95,max:.9,col:'255,255,255'});addP({k:'ring',x:a,y:b,R:c*.6,max:.6,col:'200,230,255'});for(let i=0;i<16;i++)addP({k:'drop',x:a,y:b,vx:(Math.random()-.5)*120,vy:-90-Math.random()*110,g:330,max:.9,r:1.5+Math.random()*2.5})};
const boom=(a,b,c,big)=>{addP({k:'flash',x:a,y:b,R:c*(big?1.9:1.2),max:.35});addP({k:'ring',x:a,y:b,R:c*(big?1.5:1),max:.55,col:'255,170,60'});for(let i=0;i<(big?26:18);i++){const an=Math.random()*7,sp=40+Math.random()*130;addP({k:'spark',x:a,y:b,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-40,g:160,max:.6+Math.random()*.6,r:1.5+Math.random()*2.5,col:'255,'+(140+R(110))+',40'})}for(let i=0;i<5;i++)addP({k:'smoke',x:a+(Math.random()-.5)*c*.4,y:b,vx:(Math.random()-.5)*14,vy:-18-Math.random()*20,max:1.6+Math.random(),r:c*.2})};
const impact=(who,i,rs)=>{const tb=who=='me'?en:me,g=gOf(who),c=ctr(g,i),a=i%N,b=i/N|0;let sh,hit,again=0;if(rs){hit=rs[0]>0;if(rs[0]==2&&tb.ships[rs[1]]){sh=tb.ships[rs[1]];sh.x=rs[2];sh.y=rs[3];sh.h=rs[4];sh.placed=1;sh.hits=sh.len-1}}else{sh=shipAt(tb,a,b);hit=!!sh}
 if(!hit){tb.shots[i]=1;splash(c.x,c.y,g.c);sfx('splash');HP(who=='me'?10:0);banner(who=='me'?'Wasser …':'Gegner verfehlt','#bfe3ff')}
 else{tb.shots[i]=2;if(sh)sh.hits++;again=REP;if(who=='me')hits++;shake=who=='me'?7:9;boom(c.x,c.y,g.c);
  if(sh&&sh.hits>=sh.len){sh.sunk=1;shake=15;sfx('sunk');HP(who=='me'?[40,50,40,50,140]:[80,50,80,50,200]);banner((who=='me'?'Versenkt: ':'Dein Schiff versenkt: ')+sh.n+'!','#ff6b4a');cellsOf(sh).forEach(([m,n],k)=>lt(.08*k,()=>{const q=ctr(g,n*N+m);boom(q.x,q.y,g.c,1)}))}
  else{sfx('boom');HP(who=='me'?[35,40,35]:[60,40,60]);banner(who=='me'?'Treffer!':'Du wurdest getroffen!','#ffb84a')}}
 const mine=en.ships.every(q=>q.sunk),lost=me.ships.every(q=>q.sunk);
 if(mine||lost){over=1;lt(1.4,()=>{if(cv.isConnected)finish(mine)});return}
 if(NET){const sh0=who=='me'?MY:1-MY;lt(quick?0:1,()=>{busy=0;turnS=again?sh0:1-sh0;turn=turnS==MY?'me':'ai';st();pump()});return}
 if(TWO){if(again)lt(1,()=>{busy=0});else lt(1.3,()=>handoff(NM[1-cur],'ist an der Reihe. Gib das Gerät weiter.',()=>{swap(1-cur);busy=0;turn='me';st()}));return}
 const next=again?who:who=='me'?'ai':'me';lt(1,()=>{busy=0;turn=next;if(next=='ai')aiTurn()})};
const aiTurn=()=>{const i=aiPick();aiAim=i;lt(.8,()=>{aiAim=null;fire('ai',i)})};
const mmss=q=>Math.floor(q/60)+':'+String(Math.floor(q%60)).padStart(2,'0');
const finish=w=>{if(NET){const sm=[['Schüsse',shots],['Treffer',Math.round(hits/Math.max(1,shots)*100)+'%'],['Zeit',mmss(el)]];if(w){sfx('win');HP([60,80,60,80,220]);endScreen({kind:'win',emoji:'⚓',title:'Flotte versenkt!',sub:'Alle Schiffe deines Gegners liegen auf dem Meeresgrund.',stats:sm,review:true,delay:300,againLabel:'↻ Neue Partie'})}else{sfx('lose');HP([300]);endScreen({kind:'lose',emoji:'🌊',title:'Flotte versenkt',sub:'Dein Gegner hat alle deine Schiffe getroffen.',stats:sm,review:true,delay:300,againLabel:'↻ Neue Partie'})}return}if(TWO){sfx('win');HP([60,80,60,80,220]);endScreen({kind:'win',emoji:'🏆',title:NM[cur]+' gewinnt!',sub:'Alle Schiffe von '+NM[1-cur]+' sind versenkt.',stats:[['Schüsse '+NM[0],sh2[0]],['Schüsse '+NM[1],sh2[1]],['Zeit',mmss(el)]],review:true,delay:300});return}if(w){sfx('win');HP([60,80,60,80,220]);const key='sk-b'+DF+(o.f||0)+REP,b0=ld(key,0),nb=!b0||shots<b0;if(nb)sv(key,shots);endScreen({kind:'win',emoji:'⚓',title:'Flotte versenkt!',sub:'Alle gegnerischen Schiffe liegen auf dem Meeresgrund.',stats:[['Schüsse',shots],['Treffer',Math.round(hits/Math.max(1,shots)*100)+'%'],['Zeit',mmss(el)]],best:nb&&shots>0,review:true,delay:300})}
 else{sfx('lose');HP([300]);endScreen({kind:'lose',emoji:'🌊',title:'Flotte versenkt',sub:'Der Gegner hat alle deine Schiffe getroffen.',stats:[['Schüsse',shots],['Treffer',Math.round(hits/Math.max(1,shots)*100)+'%'],['Zeit',mmss(el)]],review:true,delay:300})}};
// ---- Update
const step=dt=>{t+=dt;if(cover)cover.t+=dt;if(ph=='battle'&&!over&&!cover)el+=dt;for(let i=Q.length-1;i>=0;i--){Q[i].t-=dt;if(Q[i].t<=0){const f=Q.splice(i,1)[0];f.fn()}}
 if(shot){shot.t+=dt/shot.dur;if(shot.t>=1){const q=shot;shot=null;impact(q.who,q.i,q.rs)}}
 for(const p of P){p.t+=dt;if(p.k=='drop'||p.k=='spark'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}else if(p.k=='smoke'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*6}}
 P=P.filter(p=>p.t<p.max);if(ban){ban.t+=dt;if(ban.t>ban.max)ban=null}shake=Math.max(0,shake-dt*30);
 for(const[b,g]of[[en,BIG],[me,ph=='place'?BIG:MINI]])for(let i=0;i<100;i++)if(b.shots[i]==2&&Math.random()<dt*1.6){const q=shipAt(b,i%N,i/N|0);if(q&&!q.sunk){const c=ctr(g,i);addP({k:'smoke',x:c.x,y:c.y-g.c*.2,vx:(Math.random()-.5)*10,vy:-16-Math.random()*14,max:1.4+Math.random(),r:g.c*.12})}}};
// ---- Zeichnen
const hull=(L,th)=>{x.beginPath();x.moveTo(-L/2+6,-th/2);x.lineTo(L/2-th*.75,-th/2);x.quadraticCurveTo(L/2-2,-th*.32,L/2,0);x.quadraticCurveTo(L/2-2,th*.32,L/2-th*.75,th/2);x.lineTo(-L/2+6,th/2);x.quadraticCurveTo(-L/2-3,0,-L/2+6,-th/2);x.closePath()};
const shipAtPos=(sh,cx,cy,c,h,op={})=>{const L=sh.len*c,th=c*.76,cl=COL[sh.n]||COL.Kreuzer;x.save();x.translate(cx,cy);if(!h)x.rotate(Math.PI/2);if(op.sunk)x.rotate(.05);x.globalAlpha=op.a??1;
 hull(L,th);x.strokeStyle='#ffffff66';x.lineWidth=5;x.stroke();x.save();x.translate(2,4);hull(L,th);x.fillStyle='#0005';x.fill();x.restore();
 const gr=x.createLinearGradient(0,-th/2,0,th/2);gr.addColorStop(0,cl[0]);gr.addColorStop(1,cl[1]);hull(L,th);x.fillStyle=gr;x.fill();x.strokeStyle='#1b2631';x.lineWidth=1.5;x.stroke();
 if(sh.n=='U-Boot'){x.fillStyle='#17281e';x.beginPath();x.ellipse(-L*.05,0,L*.12,th*.28,0,0,7);x.fill();x.strokeStyle='#0e1a13';x.lineWidth=2;x.beginPath();x.moveTo(-L*.05,0);x.lineTo(L*.06,0);x.stroke()}
 else if(sh.n=='Patrouillenboot'){x.fillStyle='#f1e5d3';x.fillRect(-L*.12,-th*.26,L*.26,th*.52);x.fillStyle='#4aa3d8';x.fillRect(L*.08,-th*.2,L*.05,th*.4)}
 else{x.fillStyle='#ffffff30';hull(L*.86,th*.72);x.fill();const tu=(px2)=>{x.fillStyle='#37424e';x.beginPath();x.arc(px2,0,th*.2,0,7);x.fill();x.strokeStyle='#161d24';x.lineWidth=2;x.beginPath();x.moveTo(px2,0);x.lineTo(px2+th*.4,0);x.stroke()};
  const tp=sh.n=='Schlachtschiff'?[L*.3,L*.12,-L*.32]:sh.n=='Kreuzer'?[L*.28,-L*.3]:[L*.28];tp.forEach(tu);x.fillStyle='#e6edf3';x.fillRect(-L*.14,-th*.24,L*.16,th*.48);x.fillStyle='#37424e';x.beginPath();x.arc(-L*.2,0,th*.12,0,7);x.fill()}
 if(op.sunk){hull(L,th);x.fillStyle='#000a';x.fill();x.strokeStyle='#ef4444';x.lineWidth=2;x.beginPath();x.moveTo(-L*.3,-th*.3);x.lineTo(-L*.1,th*.1);x.lineTo(L*.1,-th*.2);x.lineTo(L*.3,th*.3);x.stroke()}
 x.restore()};
const flame=(cx,cy,c,sd)=>{x.save();x.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const f=t*8+sd*1.7+k*2.1,r=c*(.2+.07*Math.sin(f)),ox=Math.sin(f*.7)*c*.07,oy=-k*c*.08-Math.abs(Math.sin(f))*c*.06,gr=x.createRadialGradient(cx+ox,cy+oy,0,cx+ox,cy+oy,r*1.7);gr.addColorStop(0,'rgba(255,240,150,.95)');gr.addColorStop(.4,'rgba(255,140,30,.7)');gr.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=gr;x.beginPath();x.arc(cx+ox,cy+oy,r*1.7,0,7);x.fill()}x.restore()};
const water=g=>{const w=N*g.c;x.save();x.beginPath();x.rect(g.x,g.y,w,w);x.clip();const gr=x.createLinearGradient(g.x,g.y,g.x+w*.3,g.y+w);gr.addColorStop(0,'#2f9ad8');gr.addColorStop(1,'#0c5389');x.fillStyle=gr;x.fillRect(g.x,g.y,w,w);
 x.strokeStyle='#ffffff26';x.lineWidth=1.6;for(let k=0;k<10;k++){x.beginPath();for(let a=0;a<=w;a+=8){const yy=g.y+(k+.5)*w/10+Math.sin(a*.05+t*1.3+k*1.3)*3;a?x.lineTo(g.x+a,yy):x.moveTo(g.x+a,yy)}x.stroke()}
 x.strokeStyle='#ffffff30';x.lineWidth=1;for(let i=0;i<=N;i++){x.beginPath();x.moveTo(g.x+i*g.c,g.y);x.lineTo(g.x+i*g.c,g.y+w);x.moveTo(g.x,g.y+i*g.c);x.lineTo(g.x+w,g.y+i*g.c);x.stroke()}x.restore();
 x.strokeStyle='#5b3a1e';x.lineWidth=8;x.strokeRect(g.x-4,g.y-4,w+8,w+8);x.strokeStyle='#e2c58a';x.lineWidth=2;x.strokeRect(g.x-1,g.y-1,w+2,w+2);
 x.font=`700 ${Math.max(10,g.c*.36)}px system-ui`;x.fillStyle='#cfe6f7';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<N;i++){x.fillText('ABCDEFGHIJ'[i],g.x+(i+.5)*g.c,g.y-g.c*.42);x.fillText(i+1,g.x-g.c*.44,g.y+(i+.5)*g.c)}};
const marks=(b,g,own)=>{for(let i=0;i<100;i++){const v=b.shots[i];if(!v)continue;const c=ctr(g,i),q=shipAt(b,i%N,i/N|0);
 if(v==1){const k=(t*.55+i*.37)%1;x.strokeStyle=`rgba(255,255,255,${.5*(1-k)})`;x.lineWidth=2;x.beginPath();x.arc(c.x,c.y,g.c*(.1+.25*k),0,7);x.stroke();x.fillStyle='#ffffffcc';x.beginPath();x.arc(c.x,c.y,g.c*.09,0,7);x.fill()}
 else if(q&&q.sunk){x.fillStyle='#00000066';x.beginPath();x.arc(c.x,c.y,g.c*.22,0,7);x.fill()}else flame(c.x,c.y,g.c,i)}};
const cross=(cl,col,g,pulse)=>{const a=g.x+cl[0]*g.c,b=g.y+cl[1]*g.c,c=g.c,k=1+.08*Math.sin(t*7)*pulse;x.save();x.translate(a+c/2,b+c/2);x.scale(k,k);x.strokeStyle=col;x.lineWidth=Math.max(2,c*.07);x.lineCap='round';const r=c*.5;for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.beginPath();x.moveTo(sx*r,sy*(r-c*.28));x.lineTo(sx*r,sy*r);x.lineTo(sx*(r-c*.28),sy*r);x.stroke()}x.beginPath();x.arc(0,0,c*.16,0,7);x.stroke();x.restore();x.fillStyle=col.replace(')',',.12)').replace('rgb','rgba');x.fillRect(g.x,b,N*c,c);x.fillRect(a,g.y,c,N*c)};
const fleetRow=(b,x0,y0,cs,lab,own)=>{x.font='700 12px system-ui';x.textAlign='left';x.textBaseline='middle';x.fillStyle='#9fb8cc';x.fillText(lab,x0,y0+cs/2);let a=x0+(LAND?96:78);for(const q of b.ships){for(let k=0;k<q.len;k++){x.fillStyle=q.sunk?'#ef4444':own&&b.shots[(q.y+(q.h?0:k))*N+q.x+(q.h?k:0)]==2?'#f59e0b':'#8ea4b8';x.fillRect(a+k*(cs+1),y0,cs,cs)}a+=q.len*(cs+1)+8}};
const draw=()=>{x.save();const g0=x.createLinearGradient(0,0,0,H);g0.addColorStop(0,'#0b2747');g0.addColorStop(1,'#04101f');x.fillStyle=g0;x.fillRect(0,0,W,H);
 x.strokeStyle='#ffffff0d';x.lineWidth=2;for(let k=0;k<14;k++){x.beginPath();for(let a=0;a<=W;a+=16){const yy=k*H/13+Math.sin(a*.02+t*.8+k)*5;a?x.lineTo(a,yy):x.moveTo(a,yy)}x.stroke()}
 if(shake>0)x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 x.textAlign='left';x.textBaseline='middle';x.font='800 16px system-ui';
 const hd=(txt,a,b,on,col)=>{x.textAlign='left';x.fillStyle=on?col:'#8fb4d4';x.shadowColor=on?col:'transparent';x.shadowBlur=on?12:0;x.fillText(txt,a,b);x.shadowBlur=0};
 if(ph=='place'){hd(TWO?'⚓ '+NM[cur].toUpperCase()+' · PLATZIERE DEINE FLOTTE':'⚓ PLATZIERE DEINE FLOTTE',BIG.x,BIG.y-34,1,'#ffd166');water(BIG);me.ships.forEach(q=>{if(q.placed&&!(drg&&drg.mv&&drg.sh==q))shipAtPos(q,BIG.x+(q.x+(q.h?q.len/2:.5))*BIG.c,BIG.y+(q.y+(q.h?.5:q.len/2))*BIG.c,BIG.c,q.h)});
  x.font='600 13px system-ui';x.fillStyle='#9fb8cc';x.textAlign='left';x.fillText('Schiff ziehen · Tippen zum Drehen · Raus ziehen = zurück',TR.x,TR.y-(LAND?44:22));
  me.ships.forEach(q=>{const p=trayPos(q.i);x.fillStyle='#ffffff10';x.fillRect(p.x-8,p.y-5,LAND?372:430,TR.c+10);if(!(drg&&drg.sh==q&&drg.g==0&&drg.mv))shipAtPos(q,p.x+q.len*TR.c/2,p.y+TR.c/2,TR.c,1,{a:q.placed?.25:1});x.font='700 13px system-ui';x.fillStyle=q.placed?'#6fdc8c':'#cfe6f7';x.textAlign='left';x.fillText((q.placed?'✓ ':'')+q.n+' · '+q.len,p.x+5*TR.c+14,p.y+TR.c/2)});
  if(drg&&drg.mv){const c=cellOf(BIG),sh=drg.sh,k=drg.k;if(c){const nx=sh.h?c[0]-k:c[0],ny=sh.h?c[1]:c[1]-k,ok=fits(me,sh,nx,ny,sh.h);x.fillStyle=ok?'#22c55e66':'#ef444477';for(const[a,b]of cellsOf(sh,nx,ny,sh.h))if(a>=0&&b>=0&&a<N&&b<N)x.fillRect(BIG.x+a*BIG.c,BIG.y+b*BIG.c,BIG.c,BIG.c);if(ok)shipAtPos(sh,BIG.x+(nx+(sh.h?sh.len/2:.5))*BIG.c,BIG.y+(ny+(sh.h?.5:sh.len/2))*BIG.c,BIG.c,sh.h,{a:.85})}
   if(!c||true){const cs=BIG.c,ox=sh.h?(sh.len/2-k-.5)*cs:0,oy=sh.h?0:(sh.len/2-k-.5)*cs;shipAtPos(sh,px+ox,py+oy-14,cs,sh.h,{a:c?.55:.95})}}
  marks(me,BIG,1)}
 else{hd(TWO?'🎯 GEWÄSSER VON '+NM[1-cur].toUpperCase():'🎯 GEGNERISCHE GEWÄSSER',BIG.x,BIG.y-(LAND?36:38),turn=='me'&&!busy&&!over,'#ffd166');water(BIG);
  en.ships.forEach(q=>{if(q.placed&&(q.sunk||over))shipAtPos(q,BIG.x+(q.x+(q.h?q.len/2:.5))*BIG.c,BIG.y+(q.y+(q.h?.5:q.len/2))*BIG.c,BIG.c,q.h,{sunk:q.sunk,a:q.sunk?.9:.8})});marks(en,BIG,0);
  if(hov&&!busy&&turn=='me'&&!en.shots[hov[1]*N+hov[0]])cross(hov,'rgb(255,255,255)',BIG,0);if(aim)cross(aim,'rgb(255,209,102)',BIG,1);
  hd(TWO?'🚢 DEINE FLOTTE · '+NM[cur]:'🚢 DEINE FLOTTE',MINI.x,MINI.y-(LAND?36:34),turn=='ai'||busy&&turn=='ai','#ff8a7a');water(MINI);
  me.ships.forEach(q=>shipAtPos(q,MINI.x+(q.x+(q.h?q.len/2:.5))*MINI.c,MINI.y+(q.y+(q.h?.5:q.len/2))*MINI.c,MINI.c,q.h,{sunk:q.sunk}));marks(me,MINI,1);if(aiAim!=null)cross([aiAim%N,aiAim/N|0],'rgb(255,90,70)',MINI,1);
  const fy=LAND?MINI.y+N*MINI.c+36:BIG.y+N*BIG.c+14;fleetRow(en,LAND?58:30,fy,LAND?12:11,'Gegner',0);fleetRow(me,LAND?58:30,fy+(LAND?24:20),LAND?12:11,'Du',1)}
 if(shot){const k=shot.t,a=shot.x0+(shot.x1-shot.x0)*k,b=shot.y0+(shot.y1-shot.y0)*k-Math.sin(Math.PI*k)*200,sc=1.4-.7*k;x.fillStyle='#0004';x.beginPath();x.ellipse(shot.x0+(shot.x1-shot.x0)*k,shot.y0+(shot.y1-shot.y0)*k,7*sc,3*sc,0,0,7);x.fill();for(let j=1;j<6;j++){const kk=Math.max(0,k-j*.025),a2=shot.x0+(shot.x1-shot.x0)*kk,b2=shot.y0+(shot.y1-shot.y0)*kk-Math.sin(Math.PI*kk)*200;x.fillStyle=`rgba(255,200,120,${.4-j*.06})`;x.beginPath();x.arc(a2,b2,5*sc-j*.5,0,7);x.fill()}x.fillStyle='#2b2f36';x.strokeStyle='#ffd27a';x.lineWidth=2;x.beginPath();x.arc(a,b,6*sc,0,7);x.fill();x.stroke()}
 for(const p of P){const k=p.t/p.max,al=Math.max(0,1-k);if(p.k=='ring'){x.strokeStyle=`rgba(${p.col},${.8*al})`;x.lineWidth=3*al+1;x.beginPath();x.arc(p.x,p.y,p.R*k,0,7);x.stroke()}
  else if(p.k=='flash'){const r=p.R*(.5+k),gr=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);gr.addColorStop(0,`rgba(255,250,200,${al})`);gr.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=gr;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill()}
  else if(p.k=='drop'){x.fillStyle=`rgba(220,240,255,${al})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
  else if(p.k=='spark'){x.fillStyle=`rgba(${p.col},${al})`;x.beginPath();x.arc(p.x,p.y,p.r*(1-k*.5),0,7);x.fill()}
  else{x.fillStyle=`rgba(60,60,66,${.5*al})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}}
 if(ban){const k=ban.t/ban.max,sc=k<.12?.6+k/.12*.5:1.1-Math.min(.1,(k-.12)*.5),al=k>.75?(1-k)/.25:1,cy=BIG.y+(LAND?N*BIG.c/2:N*BIG.c/2);x.save();x.globalAlpha=al;x.translate(BIG.x+N*BIG.c/2,cy);x.scale(sc,sc);x.font='900 '+(LAND?38:34)+'px system-ui';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='#000b';x.lineJoin='round';x.strokeText(ban.text,0,0);x.fillStyle=ban.col;x.fillText(ban.text,0,0);x.restore()}
 x.restore();
 if(cover){x.fillStyle='#06182f';x.fillRect(0,0,W,H);x.strokeStyle='#ffffff10';x.lineWidth=2;for(let k=0;k<14;k++){x.beginPath();for(let a=0;a<=W;a+=16){const yy=k*H/13+Math.sin(a*.02+t*.8+k)*5;a?x.lineTo(a,yy):x.moveTo(a,yy)}x.stroke()}
  x.textAlign='center';x.textBaseline='middle';x.font='90px system-ui';x.fillText('📱',W/2,H/2-110+Math.sin(t*3)*6);x.font='900 '+(LAND?44:38)+'px system-ui';x.lineWidth=7;x.strokeStyle='#000b';x.strokeText(cover.who,W/2,H/2-10);x.fillStyle='#ffd166';x.fillText(cover.who,W/2,H/2-10);
  x.font='600 '+(LAND?20:17)+'px system-ui';x.fillStyle='#cfe6f7';const ws=cover.sub.split(' ');let ln='',yy=H/2+40;for(const w of ws){if((ln+w).length>(LAND?46:30)){x.fillText(ln,W/2,yy);yy+=26;ln=''}ln+=w+' '}x.fillText(ln,W/2,yy);
  if(cover.t>.6){x.globalAlpha=.6+.4*Math.sin(t*5);x.font='800 20px system-ui';x.fillStyle='#fff';x.fillText('👆 Tippen, wenn du bereit bist',W/2,yy+56);x.globalAlpha=1}}};
const st=()=>{if(NET){const off=(netLost?'<span>⚠ Verbindung verloren</span>':connDown?'<span>⚠ Verbinde …</span>':!oppOn?'<span>⚠ Gegner offline</span>':'');if(broken){s.innerHTML='<span>Flotte dieses Geräts verloren – Partie nicht fortsetzbar</span>';return}if(ph=='place'){s.innerHTML=`<span>${me.ships.filter(q=>q.placed).length}/${FL.length} Schiffe platziert</span>`+off;return}if(!started){s.innerHTML='<span>Warte auf Gegner …</span>'+off;return}s.innerHTML=`<span>${over?'Spiel beendet':turn=='me'?'🎯 Du bist dran':'⏳ Gegner am Zug'}</span><span>🚢 ${me.ships.filter(q=>!q.sunk).length} · 🏴 ${en.ships.filter(q=>!q.sunk).length}</span><span>⏱ ${mmss(el)}</span>`+off;return}if(ph=='place'){s.innerHTML=`<span>${TWO?NM[cur]+': ':''}${me.ships.filter(q=>q.placed).length}/${FL.length} Schiffe platziert</span>`;return}if(TWO){s.innerHTML=`<span>${NM[cur]} am Zug</span><span>🎯 ${sh2[0]} : ${sh2[1]}</span><span>⏱ ${mmss(el)}</span>`;return}s.innerHTML=`<span>🎯 ${shots} Schüsse</span><span>🚢 ${me.ships.filter(q=>!q.sunk).length} · 🏴 ${en.ships.filter(q=>!q.sunk).length}</span><span>⏱ ${mmss(el)}</span>`};
const go=n=>{if(!cv.isConnected)return;const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);draw();if(++tk%10==0)st();raf=requestAnimationFrame(go)};

// ---- Online: Zustand wird aus Schüssen und Antworten beider Seiten abgeleitet (Reihenfolge egal, Duplikate egal)
// Einträge (höchstens 4 ganze Zahlen): [1,sitz] bereit · [2,sitz,nr,feld] Schuss · [3,sitz,nr,w] Antwort: w=0 Wasser, 1 Treffer, ab 2 versenkt (Schiff, Lage in einer Zahl verpackt). Flottengröße und Startspieler stecken im Raumcode.
const MY=o.seat|0,OP=1-MY,FK='sz_f_'+(o.code||''),S=[[],[]],A=[[],[]],nS=[0,0],seen=new Set(),mine=[];let oppOn=!!o.opp,turnS=o.first|0,rdyMe=0,rdyOp=0,broken=0,connDown=0,netLost=0,holdT=0,stall=0;
const key=m=>m[0]+':'+m[1]+(m[0]>1?':'+m[2]:''),pk=r=>r[0]==2?2+r[1]+8*(r[2]+10*r[3]+100*r[4]):r[0],unpk=v=>{if(v<2)return[v];const p=v-2,r=p>>3;return[2,p&7,r%10,(r/10|0)%10,r/100|0]};
const emit=m=>{seen.add(key(m));mine.push(m);NET.send({t:'mv',m})};
const rx=m=>{if(!Array.isArray(m)||m.length<2||m.length>8||!m.every(Number.isInteger))return;const ty=m[0],sd=m[1];if(ty<0||ty>3||(sd!=0&&sd!=1))return;
 if(ty>1&&(m[2]<0||m[2]>200))return;if(ty==2&&(m.length!=4||m[3]<0||m[3]>=100))return;if(ty==3&&(m.length!=4||m[3]<0||m[3]>1700))return;
 const k=key(m);if(seen.has(k)){if(ty==2&&sd!=MY&&A[MY][m[2]])NET.send({t:'mv',m:[3,MY,m[2],pk(A[MY][m[2]])]});return}seen.add(k);if(sd==MY)mine.push(m);
 if(ty==1){if(sd==MY)rdyMe=1;else rdyOp=1}else if(ty==2)S[sd][m[2]]=m[3];else if(ty==3)A[sd][m[2]]=unpk(m[3])};
const probe=c=>{const q=shipAt(me,c%N,c/N|0);if(!q)return[0];const n=cellsOf(q).filter(([a,b])=>me.shots[b*N+a]==2).length+1;return n>=q.len?[2,q.i,q.x,q.y,q.h]:[1]};
const play=(w,c,rs)=>{if(quick){busy=1;if(w=='me')shots++;else aiShots++;impact(w,c,rs)}else fire(w,c,rs)};
const pump=()=>{if(!NET||busy||over||cover)return;if(!started){quick=0;return}
 const t=turnS,k=nS[t],c=S[t][k];if(c==null){quick=0;return}
 if(t==MY){const rs=A[OP][k];if(!rs){quick=0;return}nS[t]++;hold=0;turn='me';play('me',c,rs);return}
 const ok=c>=0&&c<100&&!me.shots[c];let rs=A[MY][k];if(!rs){rs=ok?probe(c):[0];A[MY][k]=rs;emit([3,MY,k,pk(rs)])}
 nS[t]++;if(!ok){turnS=MY;turn='me';st();pump();return}turn='ai';play('ai',c,rs)};
const startCheck=()=>{if(started||!rdyMe||!rdyOp||broken)return;started=1;turn=turnS==MY?'me':'ai';if(!quick){banner('Schlacht beginnt!','#ffd166');sfx('boom');HP([30,40,60])}st();pump()};
const ready=()=>{if(rdyMe||!me.ships.every(q=>q.placed))return;rdyMe=1;ph='battle';turn='ai';bRnd.hidden=bClr.hidden=bGo.hidden=true;aim=null;drg=null;try{sessionStorage.setItem(FK,JSON.stringify(me.ships.map(q=>[q.x,q.y,q.h])))}catch(e){}HP(30);sfx('place');emit([1,MY]);st();startCheck()};
const shoot=i=>{if(!NET){fire('me',i);return}if(!started||busy||hold||over||turn!='me'||en.shots[i]||S[MY].length>nS[MY])return;const k=S[MY].length;aim=null;bFire.hidden=true;hold=1;holdT=Date.now();HP(14);S[MY][k]=i;emit([2,MY,k,i]);st();pump()};
if(NET){quick=(o.pre||[]).length?1:0;
 let sf=null;try{sf=JSON.parse(sessionStorage.getItem(FK)||'null')}catch(e){}
 if(Array.isArray(sf)&&sf.length==FL.length&&sf.every(a=>Array.isArray(a)&&a.length==3)){sf.forEach((a,i)=>{const q=me.ships[i];q.x=a[0]|0;q.y=a[1]|0;q.h=a[2]?1:0;q.placed=1});if(me.ships.every(q=>fits(me,q,q.x,q.y,q.h))){rdyMe=1;ph='battle';turn='ai';bRnd.hidden=bClr.hidden=bGo.hidden=true}else me.ships.forEach(q=>q.placed=0)}
 (o.pre||[]).forEach(rx);
  if(rdyMe&&!seen.has('1:'+MY))emit([1,MY]);else if(!rdyMe&&seen.has('1:'+MY)){broken=1;over=1;quick=0}
 NET.h=m=>{if(m.t=='hi'){oppOn=!!m.opp;connDown=0;const mv=(m.moves||[]).filter(Array.isArray),have=new Set(mv.filter(x=>x.length>1).map(key));mine.forEach(x=>{if(!have.has(key(x)))NET.send({t:'mv',m:x})});mv.forEach(rx)}
  else if(m.t=='mv')rx(m.m);
  else if(m.t=='opp')oppOn=!!m.on;
  else if(m.t=='off')connDown=1;
  else if(m.t=='gone'||m.t=='err')netLost=1;
  st();startCheck();pump()};
 const wd=setInterval(()=>{if(!cv.isConnected){clearInterval(wd);return}if(over||!(hold||(rdyMe&&!started))){stall=0;return}if(++stall>=4){stall=0;mine.forEach(x=>NET.send({t:'mv',m:x}));if(hold)banner('Warte auf Antwort …','#bfe3ff')}},1500);
 startCheck()}
cv.dbg={shoot,draw,step,state:()=>({started,turnS,hold,ph,turn,busy,over,shots,aiShots,me,en,cover:!!cover,cur,pl,sh2}),rnd:()=>{rndPlace(me);upd()},start:()=>bGo.onclick(),fire,N};st();raf=requestAnimationFrame(go)}
function schiffeLobby(o){netClose();const s=bar(()=>schiffeLobby(o));s.textContent='Online-Schiffe versenken';
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',w=$('div','nl'),mkb=$('button','start','Neues Spiel erstellen'),inp=$('input'),jn=$('button','start','Beitreten'),row=$('div','row');
inp.placeholder='CODE';inp.maxLength=5;inp.autocapitalize='characters';inp.setAttribute('autocomplete','off');inp.setAttribute('autocorrect','off');inp.spellcheck=false;row.append(inp,jn);
w.append($('p',0,'Erstelle ein Spiel und gib den Code an deinen Gegner weiter – oder gib hier den Code ein, den du bekommen hast. Die Flottengröße bestimmt, wer das Spiel erstellt. Deine Schiffe bleiben auf deinem Gerät.'),mkb,$('div','or','oder'),row,frPanel('schiffe-versenken',f=>run(frCode(f.secret,'schiffe-versenken',(f.n&&f.n[ 'schiffe-versenken'])||0),0,f)));app.append(w);
const run=(code,create,fr)=>{w.innerHTML='';if(fr)w.append($('p','stt','👥 Spiel mit '+fr.name));const st=$('p','stt','Verbinde …'),big=$('div','code');let me=-1,went=0;
if(create&&!fr)big.textContent=code;if(fr)big.style.display='none';
const back=()=>{const b=$('button','sm','Zurück');b.onclick=()=>schiffeLobby(o);w.append(b)};w.append(big);if(create&&!fr){const cp=$('button','sm','📋 Code kopieren');cp.onclick=()=>{try{navigator.clipboard.writeText(code).then(()=>{cp.textContent='✓ Kopiert'})}catch(e){cp.textContent='Code markieren und abtippen'}};w.append(cp)}w.append(st);if(fr&&create)w.append(frInviteBtn(fr,'Schiffe versenken'));
if(RELAY.includes('DEIN-NAME')){st.textContent='Der Server ist noch nicht eingerichtet: Trage in der HTML-Datei bei RELAY die Adresse deines Workers ein.';back();return}
const n=netOpen(code,create),launch=(mv,opp)=>{if(went)return;went=1;frAfter(code,me,fr,'schiffe-versenken');clear();const cf=cfgOf(code);schiffe({...o,m:3,f:cf[0],r:1,net:n,seat:me,first:cf[1],code,opp,pre:mv})};
n.h=m=>{if(m.t=='err'&&fr&&((m.e=='nf'&&!create)||((m.e=='taken'||m.e=='full')&&create&&(fr.t=(fr.t||0)+1)<4))){return run(code,create?0:1,fr)}if(m.t=='err'){st.textContent=m.e=='nf'?'Diesen Raum gibt es nicht.':m.e=='full'||m.e=='taken'?'Der Raum ist schon belegt.':'Verbindung abgelehnt.';back()}
else if(m.t=='gone'){st.textContent='Keine Verbindung zum Server. Stimmt die Adresse bei RELAY, und ist der Worker veröffentlicht?';back()}
else if(m.t=='off')st.textContent='Verbinde …';
else if(m.t=='hi'){me=m.seat;const mv=(m.moves||[]).filter(Array.isArray);if(m.opp||mv.length)launch(mv,!!m.opp);else st.textContent=fr?'Warte auf '+fr.name+' … (er/sie muss bei sich auf deinen Namen tippen)':me==0?'Warte auf Gegner … (gib ihm den Code)':'Warte auf Gegner …'}
else if(m.t=='opp'&&m.on&&me>=0)launch([],true)};
};
const cfgOf=c=>{const i=AL.indexOf(c[0]);return[i&1,(i>>1)&1]},mkCode=(f,fs)=>{const c=Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>AL[x%32]);c[0]=AL[(AL.indexOf(c[0])&~3)|(f?1:0)|(fs?2:0)];return c.join('')};mkb.onclick=()=>run(mkCode(o.f==1,Math.random()<.5),1);
jn.onclick=()=>{const c=inp.value.trim().toUpperCase();if(/^[A-HJ-NP-Z2-9]{5}$/.test(c))run(c,0);else inp.focus()}}
registerGame({id:'schiffe-versenken',n:'Schiffe versenken',i:'🚢',cat:'Brettspiele',c:['#0284c7','#0f172a'],fl:'',pl:'1–2',rules:'Platziere deine Flotte und versenke alle Schiffe des Gegners, bevor er deine findet. Gegen den Computer oder online per Raumcode gegen ein anderes Gerät, mit Animationen, Vibration und Sound.',o:[['m','Gegner',[['Computer',1],['Online',3]]],['d','Computer-Stärke',[['Leicht',0],['Mittel',1],['Schwer',2]],1],['f','Flotte',[['Klassisch · 5 Schiffe',0],['Kurz · 3 Schiffe',1]],0]],f:schiffe});
HELP['Schiffe versenken']={z:'Versenke alle Schiffe des Computers, bevor er alle deine Schiffe versenkt.',
s:['Ziehe deine Schiffe aufs Feld oder tippe auf „Zufällig“. Tippe ein Schiff an, um es zu drehen. Ziehst du es vom Feld herunter, geht es zurück zur Flotte.','Tippe auf „Schlacht starten“. Dann tippst du ein Feld im gegnerischen Gewässer an, um zu zielen, und tippst es noch einmal (oder „Feuer!“) zum Schießen. Am Computer genügt ein Klick.','Ein Treffer brennt, Wasser zeigt Wellenringe. Ist jedes Feld eines Schiffs getroffen, ist es versenkt. Wer zuerst alle Schiffe des anderen versenkt, gewinnt.'],
k:'Schiff ziehen = platzieren, Schiff antippen = drehen. Zielen: Feld antippen, nochmal antippen oder 🎯 Feuer! drücken. 🔊/🔇 schaltet Sound und Vibration.',
p:['Schiffe dürfen sich nicht überlappen, aber berühren.','Nach einem Treffer darfst du nochmal schießen.','Auf dem iPad und Android-Handy vibriert das Gerät bei Treffern (je nach System und Einstellungen).','Leicht: Der Computer schießt meist zufällig. Mittel: Er sucht nach Treffern systematisch weiter. Schwer: Er rechnet Wahrscheinlichkeiten aus.'],
o:['Gegner: gegen den Computer oder Online.','Online: Einer erstellt ein Spiel und gibt den 5-stelligen Code weiter, der andere gibt ihn bei „Beitreten“ ein. Die Flottengröße gilt so, wie sie der Ersteller eingestellt hat. Deine Schiffe bleiben auf deinem Gerät, übertragen werden nur Schüsse und Ergebnisse. Wer anfängt, wird ausgelost.','Computer-Stärke: Leicht, Mittel, Schwer (nur gegen den Computer).','Flotte: Klassisch (5 Schiffe) oder Kurz (3 Schiffe).'],
t:['Verteile deine Schiffe breit, statt sie in eine Ecke zu packen.','Hast du ein Schiff getroffen, probiere die Felder daneben, um die Richtung zu finden.','Schieße nicht in ein enges Muster, der Computer lernt es nicht, aber Zufallsverteilung trifft kleine Schiffe schlechter.']};
(function(){const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9ad8"/><stop offset="1" stop-color="#0a3f6f"/></linearGradient><radialGradient id="f"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#ff8a1e"/><stop offset="1" stop-color="#ff3c00" stop-opacity="0"/></radialGradient></defs><rect width="640" height="400" fill="url(#g)"/><g stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none"><path d="M0 80Q80 60 160 80T320 80T480 80T640 80"/><path d="M0 180Q80 160 160 180T320 180T480 180T640 180"/><path d="M0 300Q80 280 160 300T320 300T480 300T640 300"/></g><g stroke="#fff" stroke-opacity=".25"><path d="M0 100H640M0 200H640M0 300H640M120 0V400M240 0V400M360 0V400M480 0V400M600 0V400"/></g><path d="M70 230h230l36-24 -36-26H70z" fill="#8a97a5" stroke="#1b2631" stroke-width="5" transform="translate(40 -10)"/><rect x="160" y="196" width="60" height="28" fill="#e6edf3" rx="4"/><circle cx="270" cy="212" r="14" fill="#37424e"/><circle cx="130" cy="212" r="12" fill="#37424e"/><path d="M360 300h150l30-20-30-20H360z" fill="#7b8794" stroke="#1b2631" stroke-width="4"/><circle cx="470" cy="150" r="70" fill="url(#f)"/><circle cx="470" cy="150" r="14" fill="#fff"/><circle cx="560" cy="330" r="22" fill="none" stroke="#fff" stroke-width="5" stroke-opacity=".8"/><circle cx="560" cy="330" r="9" fill="#fff"/></svg>';if(typeof THUMBS!='undefined')THUMBS['schiffe-versenken']='data:image/svg+xml;base64,'+btoa(svg)})();
