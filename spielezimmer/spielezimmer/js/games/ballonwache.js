
// Ballonwache (Tower Defense): 8 Tier-Türme, 3 Upgrade-Pfade je Turm, Drag & Drop
function td(o){RST=()=>td(o);const W=480,H=520,cv=$('canvas'),key='td3_'+o.k+o.d+o.l;cv.width=W;cv.height=H;const x=cv.getContext('2d');let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const MAPS=[[[-20,70],[410,70],[410,190],[70,190],[70,310],[410,310],[410,430],[-20,430]],[[240,-20],[240,100],[80,100],[80,260],[400,260],[400,420],[160,420],[160,540]],[[-20,60],[440,60],[440,460],[40,460],[40,160],[340,160],[340,360],[140,360],[140,260]]],P=MAPS[o.k||0],PW=34,SPD=[.9,1,1.1][o.d??1],CM=[1.2,1,.9][o.d??1],HPM=[.8,1,1.25][o.d??1];let N=[20,30,40][o.l||0],endless=0;
const seg=[];let L=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);seg.push([a,b,l,L]);L+=l}
const pos=d=>{for(const[a,b,l,s0]of seg)if(d<=s0+l){const t=(d-s0)/l;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}return P[P.length-1]};
const dpath=(px,py)=>{let m=1e9;for(const[a,b]of seg){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(px-a[0]-dx*t,py-a[1]-dy*t))}return m};
const T=[
{n:'Fuchs-Schütze',a:'Fuchs',e:'🦊',c:90,r:100,cd:30,dmg:1,sp:7,col:'#ea580c',d:'Schnelle Pfeile auf einzelne Ballons.'},
{n:'Bär-Kanone',a:'Bär',e:'🐻',c:240,r:105,cd:75,dmg:2,sp:5,spl:40,col:'#92400e',d:'Explosive Kugeln mit Flächenschaden.'},
{n:'Frost-Pinguin',a:'Pinguin',e:'🐧',c:170,r:80,cd:60,dmg:0,col:'#38bdf8',d:'Bremst alle Ballons in Reichweite.'},
{n:'Blitz-Eule',a:'Eule',e:'🦉',c:420,r:999,cd:90,dmg:4,cam:1,tg:2,col:'#a78bfa',d:'Trifft überall und sieht getarnte Ballons.'},
{n:'Igel-Stachler',a:'Igel',e:'🦔',c:200,r:75,cd:45,dmg:1,pl:2,col:'#78350f',d:'Schießt Stacheln in alle Richtungen.'},
{n:'Falke',a:'Falke',e:'🦅',c:280,r:130,cd:28,dmg:1,pl:3,sp:9,cam:1,col:'#b45309',d:'Federn durchbohren mehrere Ballons, sieht Getarnte.'},
{n:'Hase-Sprenger',a:'Hase',e:'🐰',c:260,r:95,cd:110,dmg:3,spl:38,col:'#9ca3af',d:'Legt Minen auf den Weg.'},
{n:'Biber-Bauer',a:'Biber',e:'🦫',c:350,r:0,cd:9999,dmg:0,inc:60,col:'#a16207',d:'Bringt nach jeder Welle Geld.'}];
// Upgrade-Pfade: 'Pfadname|Stufe:Wirkung|…' · d Schaden+ c Tempo× r Reichweite× p Durchschlag+ s Splash+ n Extra-Schüsse+ w Frostdauer+ z Einfrieren+ i Einkommen+ m Minen+ x Tarnung sehen b Bonusgeld+ q Handelsbonus u Rabatt
const PA=[
['Pfeilkunst|Spitzpfeile:d1p1|Stahlspitzen:d1p1|Hartholzbogen:d2p2|Drachenpfeil:d6p3c.8','Tempo|Leichter Köcher:c.85|Doppelschuss:n1|Schnellfeuer:c.7|Pfeilhagel:n2c.6','Späher|Adlerauge:r1.15x1|Fernbogen:r1.25|Jagdhorn:r1.1d1c.85|Waldgeist:r1.3d2n1'],
['Sprengkraft|Dicke Kugeln:d1s8|Pulverfass:d1s12|Feuerball:d3s15|Meteor:d10s30','Nachladen|Schneller Griff:c.85|Salve:n1|Dauerfeuer:c.65|Bärenwut:n2c.6','Reichweite|Zielfernrohr:r1.15x1|Langrohr:r1.2|Haubitze:r1.25d1|Fernartillerie:r1.4d3s10'],
['Eiskälte|Dicker Frost:w40|Kältewelle:w40r1.15|Eiszeit:w60z60|Nullpunkt:w90z120d2','Schneesturm|Scharfe Flocken:d1|Hagelkörner:d1c.8|Blizzard:d2c.7|Lawine:d5c.6r1.15','Kristall|Weitblick:r1.15x1|Polarlicht:r1.15|Eisfestung:r1.15w30|Gletscherherz:r1.2w40d1'],
['Blitzkraft|Starker Blitz:d3|Kettenblitz:d3n1|Donnerschlag:d10|Weltuntergang:d40c.8','Schärfe|Flügelschlag:c.8|Nachtjäger:c.75|Sturmauge:c.7n1|Gewitterkönig:c.5n2','Weisheit|Goldfeder:b8|Glücksfeder:b12|Uhu-Rat:b20d2|Orakel:b40d5'],
['Stacheln|Lange Stacheln:d1p1|Giftspitzen:d1p1|Stachelsturm:d2p2|Stachelkugel:d6p3','Rundumschlag|Mehr Stacheln:n2|Doppelring:n4c.9|Stachelregen:n6c.8|Igel-Inferno:n10c.6','Revier|Großes Revier:r1.15x1|Wachsam:r1.2|Schnelles Rollen:c.8r1.1|Eiserne Haut:c.7d2r1.1'],
['Krallen|Scharfe Krallen:d1|Sturzflug:d1p2|Raubvogel:d3p3|Himmelsjäger:d8p6','Flug|Windschnitt:c.85|Doppelflug:n1|Turbo:c.7|Jagdgeschwader:n3c.6','Sicht|Weitsicht:r1.15|Adlerblick:r1.2|Horst:r1.2d1|Himmelsherrscher:r1.5d2'],
['Sprengstoff|Starke Ladung:d2s6|Splittermine:d3s10|Großmine:d6s14|Mega-Mine:d20s24','Fertigung|Schnelle Hände:c.8|Minenfeld:m3|Fließband:c.6m4|Sprengfabrik:c.45m6','Reichweite|Weiter Wurf:r1.15|Langer Arm:r1.2|Fernzünder:r1.2d1|Hasenkönig:r1.3d3'],
['Holzwirtschaft|Mehr Holz:i40|Sägewerk:i80|Staudamm:i180|Biber-Konzern:i500','Handel|Kleiner Handel:q.05|Marktstand:q.07|Handelsroute:q.1|Börse:q.2','Bau|Bauplan:u.05|Großeinkauf:u.05|Genossenschaft:u.1|Biber-Bauhof:u.15']
].map(a=>a.map(p=>{const z=p.split('|');return{n:z[0],u:z.slice(1).map(v=>{const q=v.split(':');return{n:q[0],f:q[1]}})}}));
const MUL=[[1,2,4.5,11],[.9,1.8,4,10],[.8,1.5,3.5,9]],TG=['Erster','Letzter','Stärkster','Nächster'];
const COL=['','#ef4444','#3b82f6','#22c55e','#facc15','#ec4899','#a855f7','#b45309'],COLL=['','#fecaca','#bfdbfe','#bbf7d0','#fef9c3','#fbcfe8','#e9d5ff','#fcd9a8'],SP=[0,1.1,1.4,1.7,2,2.3,2.6,2.7,2.7,2.7,2.7];
const ZT=[0,{n:'Zeppelin',hp:220,sp:.5,loss:20,kt:0,cash:80,k:1,c:['#93c5fd','#2563eb','#1e3a8a']},{n:'Riesen-Zeppelin',hp:850,sp:.4,loss:40,kt:1,cash:220,k:1.3,c:['#fca5a5','#dc2626','#7f1d1d']},{n:'Mega-Zeppelin',hp:3600,sp:.3,loss:80,kt:2,cash:600,k:1.6,c:['#86efac','#15803d','#052e16']}];
let lives=[150,100,60][o.d??1],cash=[750,600,500][o.d??1],pend=[],wave=0,cleared=0,run=0,sq=[],sc=0,bl=[],towers=[],bu=[],fx=[],mines=[],sel=-1,selT=null,spd=1,auto=0,at=0,over=0,nb=0,msg='',mt=0,mx=-99,my=-99,acc=0,lt=0,drg=null,fr=0,Q=0,DISC=0,paused=0,AB=0;const ABM=2400;
let sd=(o.k||0)*77+13;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,trees=[],ponds=[],decor=[];
for(let i=0;i<400&&ponds.length<2;i++){const a=50+rnd()*(W-100),b=50+rnd()*(H-100),rx=30+rnd()*12,ry=20+rnd()*8;if(dpath(a,b)>rx+24&&!ponds.some(p=>Math.hypot(p.x-a,p.y-b)<110))ponds.push({x:a,y:b,rx,ry})}
const inPond=(a,b,m)=>ponds.some(p=>((a-p.x)/(p.rx+m))**2+((b-p.y)/(p.ry+m))**2<1);
for(let i=0;i<400&&trees.length<16;i++){const a=30+rnd()*(W-60),b=30+rnd()*(H-60);if(dpath(a,b)>58&&!inPond(a,b,26)&&!trees.some(t=>Math.hypot(t.x-a,t.y-b)<46))trees.push({x:a,y:b,s:.8+rnd()*.5})}
trees.sort((p,q)=>p.y-q.y);
for(let i=0;i<30;i++){const a=rnd()*W,b=rnd()*H;if(dpath(a,b)>40&&!inPond(a,b,6))decor.push({x:a,y:b,k:i%3})}
const el=(c,a,b,rx,ry,c1,c2)=>{const g=c.createRadialGradient(a-rx*.35,b-ry*.4,Math.min(rx,ry)*.1,a,b,Math.max(rx,ry)*1.05);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
const sh=(c,a,b,rx,ry,al)=>{c.globalAlpha=al;c.fillStyle='#000';c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill();c.globalAlpha=1};
const off=$('canvas');off.width=W;off.height=H;
(()=>{const c=off.getContext('2d');const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#82d256');g.addColorStop(1,'#4aa23a');c.fillStyle=g;c.fillRect(0,0,W,H);
c.fillStyle='#fff';c.globalAlpha=.05;for(let i=0;i<W;i+=48)c.fillRect(i,0,24,H);c.globalAlpha=1;
c.strokeStyle='#3d8a30';c.lineWidth=1.5;c.globalAlpha=.5;for(let i=0;i<110;i++){const a=rnd()*W,b=rnd()*H;if(dpath(a,b)<30||inPond(a,b,4))continue;c.beginPath();c.moveTo(a-3,b+3);c.lineTo(a,b-3);c.moveTo(a+1,b+3);c.lineTo(a+3,b-2);c.stroke()}c.globalAlpha=1;
for(const p of ponds){sh(c,p.x+3,p.y+5,p.rx+4,p.ry+4,.25);el(c,p.x,p.y,p.rx+5,p.ry+5,'#d9c58f','#a8915a');el(c,p.x,p.y,p.rx,p.ry,'#9be3fb','#0b8fc6');c.strokeStyle='#ffffff90';c.lineWidth=1.5;c.beginPath();c.ellipse(p.x-6,p.y-4,p.rx*.5,p.ry*.35,0,3.4,5.4);c.stroke();el(c,p.x+p.rx*.35,p.y+p.ry*.2,6,3.5,'#86efac','#15803d')}
for(const d of decor){if(d.k==0){c.fillStyle=['#fff','#fde047','#f9a8d4'][(d.x|0)%3];c.beginPath();c.arc(d.x,d.y,2.2,0,7);c.fill();c.fillStyle='#f59e0b';c.beginPath();c.arc(d.x,d.y,.9,0,7);c.fill()}else if(d.k==1){sh(c,d.x+2,d.y+4,8,3,.25);el(c,d.x,d.y,8,6,'#d1d5db','#6b7280')}else{sh(c,d.x+2,d.y+5,10,3,.2);el(c,d.x,d.y,10,7,'#4ade80','#166534')}}
c.lineJoin='round';c.lineCap='butt';const pp=()=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))};
pp();c.strokeStyle='#00000030';c.lineWidth=PW+16;c.save();c.translate(0,4);c.stroke();c.restore();
pp();c.strokeStyle='#6b5a3c';c.lineWidth=PW+8;c.stroke();pp();c.strokeStyle='#d9c79a';c.lineWidth=PW;c.stroke();
pp();c.strokeStyle='#efe3c0';c.lineWidth=PW-12;c.setLineDash([13,7]);c.stroke();c.setLineDash([]);
for(const t of trees){sh(c,t.x+5,t.y+14*t.s,20*t.s,7*t.s,.28);c.fillStyle='#6b3410';c.fillRect(t.x-3*t.s,t.y,6*t.s,14*t.s);el(c,t.x,t.y-4*t.s,18*t.s,16*t.s,'#86efac','#15803d');el(c,t.x-6*t.s,t.y-14*t.s,12*t.s,10*t.s,'#bbf7d0','#16a34a');el(c,t.x+7*t.s,t.y-13*t.s,11*t.s,9*t.s,'#a7f3d0','#15803d');el(c,t.x-2*t.s,t.y-22*t.s,8*t.s,7*t.s,'#d9f99d','#22c55e')}
const v=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.8);v.addColorStop(0,'#0000');v.addColorStop(1,'#00000040');c.fillStyle=v;c.fillRect(0,0,W,H)})();
const recalc=()=>{Q=Math.min(.6,towers.reduce((a,t)=>a+t.q,0));DISC=Math.min(.4,towers.reduce((a,t)=>a+t.u,0))};
if(!document.getElementById('tdcss')){const e=$('style');e.id='tdcss';e.textContent=`
#app>.tdr{animation:none}
.tdr{position:fixed;z-index:60;left:0;top:0;width:100%;height:var(--dvh,100vh);display:flex;background:#7b4d22;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);touch-action:none;overscroll-behavior:none;font-family:ui-rounded,system-ui,sans-serif;color:#fff}
.tds{position:relative;flex:1;min-width:0;margin:6px 0 6px 6px;border-radius:12px;overflow:hidden;background:#2f6b25;border:3px solid #5a3818;box-shadow:inset 0 0 0 2px #00000030}
.tds canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block}
.tdh{position:absolute;left:0;right:0;top:0;pointer-events:none;display:flex;justify-content:space-between;align-items:flex-start;padding:6px 10px}
.tdh>div{display:flex;gap:12px;align-items:center}
.tdh b,.tdh span{font-weight:900;color:#fff;text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000,0 3px 0 #000}
.tdh b{font-size:clamp(22px,4vh,32px)}.tdh .tdk{font-size:clamp(20px,3.6vh,28px)}.tdh small{display:block;font-size:11px;line-height:1;text-align:right;letter-spacing:.06em}
.tdg{pointer-events:auto;width:46px;height:46px;border-radius:12px;border:3px solid #fff;background:linear-gradient(#59b4ff,#1c6fd8);font-size:22px;box-shadow:0 3px 0 #0a3d8f}
.tdgm{position:absolute;top:60px;right:10px;display:flex;flex-direction:column;gap:6px;background:#5a3f23;border:3px solid #3b2610;border-radius:12px;padding:8px;z-index:3}
.tdgm button{background:#fff;color:#14213d;border-radius:10px;padding:11px 16px;font-weight:800;text-align:left}
.tdp{flex:none;width:clamp(172px,24vw,236px);display:flex;flex-direction:column;gap:8px;padding:8px;margin:0;background:linear-gradient(#a8763c,#7b4d22);border-left:4px solid #5a3818}
.tdb{background:#4a3320;border-radius:10px;font-weight:900;text-align:center;padding:9px 6px;font-size:17px;text-shadow:0 2px 0 #000;border-bottom:3px solid #2b1c0e}
.tdsh{flex:1 1 0;min-height:0;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start;touch-action:pan-y}
.tdc{position:relative;border-radius:12px;border:3px solid #d6ecff;background:linear-gradient(#66bcff,#1d70d9);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 2px 4px;touch-action:none;cursor:grab;box-shadow:0 3px 0 #0b3f8c}
.tdc.on{border-color:#ffd54a;box-shadow:0 0 0 3px #ffd54a,0 3px 0 #0b3f8c}
.tde{font-size:clamp(28px,5.2vh,42px);line-height:1.1}.tda{font-size:12px;font-weight:800;opacity:.95}
.tdq{font-weight:900;font-size:16px;text-shadow:-1.5px -1.5px 0 #000,1.5px -1.5px 0 #000,-1.5px 1.5px 0 #000,1.5px 1.5px 0 #000}
.tdi{overflow-y:auto;min-height:0;font-size:13px;line-height:1.35;touch-action:pan-y}.tdi.big{flex:1 1 0}
.tdn{display:flex;gap:8px;align-items:center;font-weight:800;margin-bottom:2px}
.tdu{display:block;width:100%;text-align:left;margin-top:6px;padding:7px 9px;border-radius:10px;border:3px solid #d6ecff;background:linear-gradient(#66bcff,#1d70d9);font-size:13px;line-height:1.25;box-shadow:0 2px 0 #0b3f8c;color:#fff}
.tdu b{display:block;font-size:13px}.tdu i{font-style:normal;letter-spacing:1px;color:#ffe066}.tdu small{display:block}.tdu:disabled{filter:grayscale(.85);opacity:.6}
.tdrow{display:grid;grid-template-columns:1fr 1fr;gap:6px}.tdrow .tdu{margin-top:6px}
.tdbt{display:flex;gap:8px}
.tdab,.tdgo{flex:1;height:68px;border-radius:16px;border:3px solid #fff;font-size:26px;font-weight:900;color:#fff;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-shadow:0 2px 0 #0007}
.tdab{background:linear-gradient(#ffd93d,#f59e0b);box-shadow:0 4px 0 #a86400}.tdgo{background:linear-gradient(#6ee26a,#1f9d1f);box-shadow:0 4px 0 #0f6a0f}
.tdgo small,.tdab small{font-size:11px;margin-top:3px;font-weight:800}
.tdm{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#000b;text-align:center;padding:20px}
.tdm h2{margin:0;font-size:30px}.tdm p{margin:0;max-width:420px;line-height:1.45}
.tdm button{border-radius:16px;padding:16px 26px;font-size:20px;font-weight:900;border:3px solid #fff;background:linear-gradient(#6ee26a,#1f9d1f);color:#fff;min-width:260px}.tdm button+button{background:linear-gradient(#66bcff,#1d70d9)}`;document.head.append(e)}
const u0=$('div'),root=$('div','tdr'),stage=$('div','tds'),side=$('div','tdp'),hud=$('div','tdh'),hl=$('b'),hc=$('b'),hr=$('b'),gear=$('button','tdg','⚙');
const L1=$('div'),R1=$('div'),rd=$('div'),rs=$('small','','RUNDE');L1.append($('span','tdk','❤️'),hl,$('span','tdk','🪙'),hc);rd.append(rs,hr);R1.append(rd,gear);hud.append(L1,R1);
const ban=$('div','tdb','Tiere'),shop=$('div','tdsh'),inf=$('div','tdi'),bot=$('div','tdbt'),sw=$('button','tdgo','▶'),wb=$('button','tdab','🌬');
const pb=$('button',0,'⏸ Pause'),aub=$('button',0,'Auto-Start: aus'),rb=$('button',0,'↻ Neu starten'),mb=$('button',0,'← Menü'),hb=$('button',0,'? Anleitung'),gm=$('div','tdgm');gm.hidden=true;gm.append(pb,aub,rb,mb,hb);
bot.append(wb,sw);side.append(ban,shop,inf,bot);stage.append(cv,hud,gm);root.append(stage,side);app.append(root);
const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;const k=Math.min(w/W,h/H);cv.style.width=Math.floor(W*k)+'px';cv.style.height=Math.floor(H*k)+'px'};
if(window.ResizeObserver)new ResizeObserver(fit).observe(stage);else addEventListener('resize',fit);fit();
const u=()=>{hl.textContent=lives;hc.textContent='$'+Math.floor(cash);hr.textContent=endless?wave+' ∞':wave+'/'+N};
const flash=t=>{msg=t;mt=100};
const sb=T.map((ty,i)=>{const b=$('button','tdc',`<span class="tde">${ty.e}</span><span class="tda">${ty.a}</span><span class="tdq">$${ty.c}</span>`);b.onpointerdown=e=>{if(over)return;e.preventDefault();drg={i,x0:e.clientX,y0:e.clientY,mv:0,was:sel==i};sel=i;selT=null;aim(e);ui()};shop.append(b);return b});
const swu=()=>{sw.innerHTML=(run?['▶','▶▶','▶▶▶'][spd-1]:'▶')+`<small>${run?'Tempo':'Welle '+(wave+1)}</small>`};
sw.onclick=()=>{if(over||paused)return;if(!run&&wave<N)startWave();else{spd=spd%3+1;swu()}};
gear.onclick=()=>{gm.hidden=!gm.hidden};
aub.onclick=()=>{auto=1-auto;aub.textContent='Auto-Start: '+(auto?'an':'aus');if(auto&&!run&&wave>0)at=30};pb.onclick=()=>{paused=1-paused;gm.hidden=true};
rb.onclick=()=>{clear();td(o)};mb.onclick=()=>{RS=1;menu()};hb.onclick=()=>{gm.hidden=true;helpModal(CURG)};
wb.onclick=()=>{if(AB>0||over||!bl.length)return;AB=ABM;for(const b of bl)b.d=Math.max(0,b.d-(b.boss?70:150));fx.push({x:W/2,y:H/2,r:10,l:30,col:'#e0f2fe',k:1,m:420});flash('Windstoß! Alle Ballons zurückgeweht')};
const base=ty=>({r:ty.r,cdm:ty.cd,dmg:ty.dmg,pl:ty.pl||1,spl:ty.spl||0,n:0,w:0,z:0,cam:ty.cam||0,b:0,inc:ty.inc||0,mn:0,q:0,u:0,tg:ty.tg||0});
const apply=(t,f)=>{for(const m of f.matchAll(/([a-z])(-?[\d.]+)/g)){const k=m[1],v=+m[2];if(k=='d')t.dmg+=v;else if(k=='c')t.cdm*=v;else if(k=='r')t.r*=v;else if(k=='p')t.pl+=v;else if(k=='s')t.spl+=v;else if(k=='n')t.n+=v;else if(k=='w')t.w+=v;else if(k=='z')t.z+=v;else if(k=='i')t.inc+=v;else if(k=='m')t.mn+=v;else if(k=='x')t.cam=1;else if(k=='b')t.b+=v;else if(k=='q')t.q+=v;else if(k=='u')t.u+=v}};
const upc=(t,p)=>Math.round(T[t.t].c*MUL[p][t.up[p]]*(1-DISC)/5)*5;
const canUp=(t,p)=>{const nt=t.up[p]+1;if(nt>4)return 0;const ot=t.up.filter((_,i)=>i!=p);if(nt>2&&ot.some(v=>v>2))return 0;if(t.up[p]==0&&ot.filter(v=>v>0).length>=2)return 0;return 1};
const doUp=(t,p)=>{if(!canUp(t,p))return 0;const c=upc(t,p);if(cash<c){flash('Nicht genug Geld');return 0}cash-=c;t.sp+=c;apply(t,PA[t.t][p].u[t.up[p]].f);t.up[p]++;recalc();u();return 1};
const sellv=t=>Math.round(t.sp*.7);
let upb=[];
const ui=()=>{sb.forEach((b,i)=>{b.classList.toggle('on',sel==i);b.style.opacity=cash<T[i].c?.55:1});upb=[];inf.innerHTML='';shop.hidden=!!selT;inf.classList.toggle('big',!!selT);ban.textContent=selT?T[selT.t].n:sel>=0?T[sel].n:'Tiere';
if(selT){const t=selT,ty=T[t.t];const st=t.t==7?`Einkommen +$${t.inc} pro Welle`:`Schaden ${t.dmg} · ${(60/t.cdm*(1+(t.t==4?0:t.n))).toFixed(1)}/s · Reichweite ${t.r>900?'∞':Math.round(t.r)}${t.cam?' · sieht Getarnte':''}`;
inf.append($('div','tdn',`<span style="font-size:28px">${ty.e}</span><span>${st}</span>`));
PA[t.t].forEach((pa,p)=>{const tr=t.up[p],nx=pa.u[tr],ok2=tr<4&&canUp(t,p),b=$('button','tdu',`<b>${pa.n} <i>${'●'.repeat(tr)}${'○'.repeat(4-tr)}</i></b><small>${tr>=4?'Voll ausgebaut ✔':ok2?nx.n+' · $'+upc(t,p):'🔒 gesperrt'}</small>`);b.disabled=!ok2;b.onclick=()=>{if(doUp(t,p))ui()};upb.push({b,t,p,ok2});inf.append(b)});
const r=$('div','tdrow');if(t.t!=7){const m=$('button','tdu','🎯 '+TG[t.tg]);m.onclick=()=>{t.tg=(t.tg+1)%4;m.textContent='🎯 '+TG[t.tg]};r.append(m)}
const vb=$('button','tdu',`Verkaufen +$${sellv(t)}`);vb.onclick=()=>{cash+=sellv(t);towers=towers.filter(z=>z!=t);mines=mines.filter(z=>z.own!=t);selT=null;recalc();u();ui()};r.append(vb);inf.append(r)}
else if(sel>=0)inf.textContent=T[sel].d+' Ziehe das Tier aufs Feld oder tippe eine freie Stelle an.';
swu()};
const ui2=()=>{sb.forEach((b,i)=>b.style.opacity=cash<T[i].c?.55:1);for(const z of upb)z.b.style.opacity=z.ok2&&cash<upc(z.t,z.p)?.55:1;wb.style.opacity=AB>0?.5:1;wb.innerHTML=AB>0?`${Math.ceil(AB/60)}s`:'🌬<small>Windstoß</small>';pb.textContent=paused?'▶ Weiter':'⏸ Pause'};
const zhp=k=>Math.round(ZT[k].hp*HPM*Math.pow(1.05,Math.max(0,wave-35)));
const mk=(d,hp,bs)=>{const p=pos(d);return{d,hp,mh:hp,boss:bs||0,sl:0,fz:0,cm:0,x:p[0],y:p[1]}};
const mkWave=n=>{const q=[],cnt=Math.round((6+n*2.4)*Math.min(2.5,1+Math.max(0,n-30)*.02)),mx=Math.min(6,1+Math.floor(n/5)),mn=Math.max(1,mx-2),pc=n>=16?Math.min(n>=40?.7:.5,(n-16+2)*.03):0;
for(let i=0;i<cnt;i++)q.push(Math.random()<pc?10:Math.random()<.35+n*.01?mx:mn+R(mx-mn+1));
const zs=[];if(n%10==0){const z=n>=60?3:n>=40?2:1,c=z==1?n/10:z==2?(n-30)/10:(n-50)/10;for(let i=0;i<c;i++)zs.push(100+z)}else if(n%5==0&&n>=15)zs.push(n>=55?102:101);
if(n>40&&n%5)zs.push(n>=70?103:n>=50?102:101);
zs.forEach((z,i)=>q.splice(Math.floor(q.length/2)+i*3,0,z));return q};
const startWave=()=>{if(run||over||wave>=N)return;wave++;sq=mkWave(wave);sc=0;run=1;u();ui()};
const spawn=t=>{if(t>100){const k=t-100;bl.push(mk(0,zhp(k),k));return}const b=mk(0,t);b.cm=wave>=8&&Math.random()<.3?1:0;bl.push(b)};
const pop=(b,c,n=6)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,v=1+Math.random()*2;fx.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:18,col:c,k:3})}};
const hit=(b,dm,bn)=>{if(b.dead)return;const real=Math.min(dm,b.hp),th=b.hp>6?7:Math.max(1,b.hp);b.hp-=dm;if(b.boss){pop(b,'#cbd5e1',2);if(b.hp<=0){b.dead=1;const z=ZT[b.boss],cs=Math.round(z.cash*CM);cash+=cs;pop(b,'#94a3b8',20);pop(b,'#facc15',14);fx.push({x:b.x,y:b.y,r:10,l:30,col:'#facc15',k:0});
for(let i=0;i<4;i++){const d=Math.max(0,b.d-i*16),c=z.kt?mk(d,zhp(z.kt),z.kt):mk(d,10);if(!z.kt&&wave>=25&&Math.random()<.3)c.cm=1;pend.push(c);pop(b,COL[1+R(7)],5)}
flash(z.n+' geplatzt – Ballons fliegen heraus! +$'+cs)}}else{cash+=real*2*CM*(1+Q)+(bn||0);pop(b,COL[th],b.hp<=0?8:3);if(b.hp<=0)b.dead=1}};
const ok=(px,py)=>px>16&&px<W-16&&py>16&&py<H-16&&dpath(px,py)>PW/2+16&&!towers.some(t=>Math.hypot(t.x-px,t.y-py)<32)&&!trees.some(t=>Math.hypot(t.x-px,t.y-py)<26)&&!inPond(px,py,12);
const place=(px,py)=>{const ty=T[sel];if(cash<ty.c){flash('Nicht genug Geld');return 0}if(!ok(px,py)){flash('Hier kann man nicht bauen');return 0}cash-=ty.c;const t={t:sel,x:px,y:py,up:[0,0,0],cd:20,sp:ty.c,ang:-1.57,rc:0,...base(ty)};towers.push(t);sel=-1;selT=t;recalc();u();ui();return 1};
const aim=e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)*W/r.width;my=(e.clientY-r.top)*H/r.height;if(drg&&e.pointerType=='touch')my-=44*H/r.height};
cv.onpointermove=e=>{if(!drg)aim(e)};cv.onpointerleave=()=>{if(!drg)mx=my=-99};
cv.onpointerdown=e=>{if(over)return;aim(e);const h=towers.find(t=>Math.hypot(t.x-mx,t.y-my)<19);if(h){selT=h;sel=-1;ui();return}if(sel>=0)place(mx,my);else{selT=null;ui()}};
const dm=e=>{if(!cv.isConnected){document.removeEventListener('pointermove',dm);document.removeEventListener('pointerup',du);return}if(!drg)return;aim(e);if(Math.hypot(e.clientX-drg.x0,e.clientY-drg.y0)>8)drg.mv=1};
const du=e=>{if(!cv.isConnected){document.removeEventListener('pointermove',dm);document.removeEventListener('pointerup',du);return}if(!drg)return;const d=drg;aim(e);drg=null;
if(d.mv){const r=cv.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-60&&e.clientY<=r.bottom){if(!place(mx,my)){sel=-1;ui()}}else{sel=-1;ui()}mx=my=-99}else{sel=d.was?-1:d.i;ui()}};
document.addEventListener('pointermove',dm);document.addEventListener('pointerup',du);
onkeydown=e=>{if(e.key==' '){e.preventDefault();startWave()}else if(e.key=='p')pb.onclick()};
const win=()=>{paused=1;const m=$('div','tdm',`<h2>🏆 Alle ${N} Wellen geschafft!</h2><p>Willst du weiterspielen? Im Endlos-Modus kommen immer mehr und stärkere Ballons und Zeppeline.</p>`),a=$('button',0,'▶ Weiterspielen (Endlos)'),c=$('button',0,'🏁 Beenden');a.onclick=()=>{m.remove();N=1e9;endless=1;paused=0;at=60;flash('Endlos-Modus! Wie weit kommst du?');u();ui()};c.onclick=()=>{m.remove();finish(1)};m.append(a,c);stage.append(m);ui()};
const finish=w=>{over=1;run=0;const sc2=cleared;if(sc2>best){best=sc2;nb=1;try{localStorage.setItem(key,best)}catch(e){}}u();ui();
if(w)endScreen({kind:'win',emoji:'🏆',title:'Alle Wellen geschafft!',sub:'Kein Ballon ist durchgekommen.',best:nb,delay:600,stats:[['Wellen',cleared],['Leben',lives]]});else scoreEnd({title:nb?'Neuer Bestwert!':endless?'Endlos beendet':'Durchgebrochen!',emoji:nb?'🏆':'🎈',best:nb,delay:600,sub:endless?'Endlos-Modus: Du bist bis Welle '+wave+' gekommen!':'Zu viele Ballons sind entkommen.',stats:[['Wellen geschafft',cleared],['Bestwert',best]]})};
const cands=(t,all)=>{const a=[];for(const b of bl){if(b.dead||(b.cm&&!t.cam&&!all))continue;const dd=Math.hypot(b.x-t.x,b.y-t.y);if(dd>t.r+(b.boss?10:0))continue;a.push([b,dd])}const m=t.tg;a.sort((p,q)=>m==0?q[0].d-p[0].d:m==1?p[0].d-q[0].d:m==2?q[0].hp-p[0].hp:p[1]-q[1]);return a.map(z=>z[0])};
const boom=(a,b,r,dm)=>{for(const z of bl)if(!z.dead&&Math.hypot(z.x-a,z.y-b)<=r+(z.boss?10:0))hit(z,dm);fx.push({x:a,y:b,r:6,l:14,col:'#fb923c',k:1,m:r})};
const step=()=>{if(run&&sq.length&&--sc<=0){spawn(sq.shift());sc=Math.max(8,34-wave*.6)}if(AB>0)AB--;
for(const b of bl){let v=(b.boss?ZT[b.boss].sp:SP[Math.max(1,b.hp)])*SPD*Math.min(1.45,1+Math.max(0,wave-35)*.006)*(b.sl>0?.5:1);if(b.fz>0){v=0;b.fz--}b.d+=v;if(b.sl>0)b.sl--;const p=pos(b.d);b.x=p[0];b.y=p[1];if(b.d>=L&&!b.dead){b.dead=1;lives-=b.boss?ZT[b.boss].loss:b.hp;flash('Ein Ballon ist durchgekommen!')}}
for(const t of towers){if(t.rc>0)t.rc--;if(t.t==7)continue;if(t.cd>0){t.cd--;continue}
if(t.t==6){const cnt=mines.filter(m=>m.own==t).length;if(cnt>=4+t.mn){t.cd=20;continue}let done=0;for(let i=0;i<14&&!done;i++){const p=pos(R(L));if(Math.hypot(p[0]-t.x,p[1]-t.y)<=t.r){mines.push({x:p[0],y:p[1],own:t,dmg:t.dmg,spl:t.spl});done=1}}t.cd=done?t.cdm:25;t.rc=6;continue}
const cs=cands(t,t.t==2);if(!cs.length)continue;t.cd=t.cdm;t.rc=8;const tg=cs[0];t.ang=Math.atan2(tg.y-t.y,tg.x-t.x);const ty=T[t.t];
if(t.t==0||t.t==1||t.t==5){for(let i=0;i<=t.n;i++){const b=cs[i%cs.length];bu.push({x:t.x,y:t.y-8,b,dmg:t.dmg,sp:ty.sp,spl:t.spl,pl:t.pl,k:t.t,h:[],cam:t.cam,a:t.ang})}}
else if(t.t==2){for(const b of cs){b.sl=Math.max(b.sl,90+t.w);if(t.z&&!b.boss)b.fz=Math.max(b.fz,t.z);if(t.dmg>0)hit(b,t.dmg)}fx.push({x:t.x,y:t.y,r:10,l:20,col:'#7dd3fc',k:1,m:t.r})}
else if(t.t==3){for(let i=0;i<=t.n&&i<cs.length;i++){hit(cs[i],t.dmg,t.b);fx.push({x:t.x,y:t.y-14,x2:cs[i].x,y2:cs[i].y,l:9,col:'#ddd6fe',k:2,s:R(999)})}}
else if(t.t==4){const k=8+t.n;for(let i=0;i<k;i++){const a=i/k*6.283+fr*.01;bu.push({x:t.x,y:t.y-8,vx:Math.cos(a)*5,vy:Math.sin(a)*5,a,dmg:t.dmg,pl:t.pl,life:Math.ceil((t.r+8)/5),h:[],str:1,cam:t.cam,k:4})}}}
for(const q of bu){if(q.str){q.x+=q.vx;q.y+=q.vy;if(--q.life<=0){q.dead=1;continue}for(const b of bl){if(b.dead||q.h.includes(b)||(b.cm&&!q.cam))continue;if(Math.hypot(b.x-q.x,b.y-q.y)<(b.boss?20:11)){hit(b,q.dmg);q.h.push(b);if(--q.pl<=0){q.dead=1;break}}}continue}
if(q.b.dead){q.dead=1;continue}const dx=q.b.x-q.x,dy=q.b.y-q.y,dd=Math.hypot(dx,dy);q.a=Math.atan2(dy,dx);
if(dd<=q.sp+6){if(q.spl){boom(q.b.x,q.b.y,q.spl,q.dmg);q.dead=1}else{hit(q.b,q.dmg);q.h.push(q.b);if(--q.pl>0){let nn=null,nd=75;for(const z of bl)if(!z.dead&&!q.h.includes(z)&&(!z.cm||q.cam)){const d2=Math.hypot(z.x-q.x,z.y-q.y);if(d2<nd){nd=d2;nn=z}}if(nn)q.b=nn;else q.dead=1}else q.dead=1}}else{q.x+=dx/dd*q.sp;q.y+=dy/dd*q.sp}}
for(const m of mines){if(bl.some(b=>!b.dead&&Math.hypot(b.x-m.x,b.y-m.y)<15)){m.dead=1;boom(m.x,m.y,m.spl,m.dmg)}}
bu=bu.filter(q=>!q.dead);mines=mines.filter(m=>!m.dead);bl=bl.filter(b=>!b.dead);if(pend.length){bl.push(...pend);pend.length=0}
for(const f of fx){f.l--;if(f.k==1)f.r+=(f.m-f.r)*.2;else if(f.k==0)f.r+=.6;else if(f.k==3){f.x+=f.vx;f.y+=f.vy;f.vy+=.15}}fx=fx.filter(f=>f.l>0);if(mt>0)mt--;
if(lives<=0){lives=0;finish(0);return}
if(run&&!sq.length&&!bl.length){run=0;cleared=wave;const inc=towers.reduce((a,t)=>a+t.inc,0),bn=50+wave*4+inc;cash+=bn;if(cleared>best){best=cleared;nb=1;try{localStorage.setItem(key,best)}catch(e){}}if(wave>=N){win();return}at=90;flash('Welle '+wave+' geschafft! +'+bn+' 💰');ui()}
if(!run&&auto&&wave>0&&wave<N&&--at<=0)startWave();
u()};
const circ=(a,b,r,c,al)=>{x.globalAlpha=al??1;x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.globalAlpha=1};
const tri=(a,b,c,d,e,f,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.fill()};
const eye=(a,b,r,bk)=>{if(bk){x.strokeStyle='#111';x.lineWidth=1.3;x.beginPath();x.moveTo(a-r,b);x.lineTo(a+r,b);x.stroke()}else{circ(a,b,r,'#111');circ(a-r*.3,b-r*.3,r*.35,'#fff')}};
// Tier-Türme (Pseudo-3D: Sockel, Kugelkörper, Licht/Schatten, Blinzeln, Atmen)
const tw=(t,gh)=>{const X=t.x,Y=t.y,A=gh?.55:1,mxT=Math.max(...t.up),sum=t.up[0]+t.up[1]+t.up[2],bk=(fr+(X|0))%190<7,cy=Y-8+Math.sin((fr+X)/18)*.8;
if(sum>0&&!gh){const g=['','#86efac','#86efac','#fde047','#f0abfc'][mxT];x.globalAlpha=.3+Math.sin(fr/15)*.08;el(x,X,Y+8,24,10,g,'#0000');x.globalAlpha=1}
x.globalAlpha=A;sh(x,X+3,Y+13,19,7,.3*A);x.globalAlpha=A;
x.fillStyle='#8d867c';x.fillRect(X-16,Y+2,32,8);el(x,X,Y+10,16,6,'#a8a196','#8d867c');el(x,X,Y+2,16,6,'#e7e1d3','#b8b1a2');
const rc=t.rc>0;
if(t.t==0){el(x,X-12,cy+4,6,4,'#fed7aa','#ea580c');el(x,X,cy,11,11,'#fdba74','#c2410c');tri(X-9,cy-6,X-6,cy-18,X-1,cy-9,'#c2410c');tri(X+9,cy-6,X+6,cy-18,X+1,cy-9,'#c2410c');el(x,X,cy+3,6.5,4.5,'#fff','#fde7d0');circ(X,cy+2,1.6,'#222');eye(X-4,cy-2,1.8,bk);eye(X+4,cy-2,1.8,bk);
x.save();x.translate(X,cy);x.rotate(t.ang);x.strokeStyle='#92400e';x.lineWidth=3;x.beginPath();x.arc(8-(rc?2:0),0,11,-1.1,1.1);x.stroke();x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.moveTo(8+11*Math.cos(-1.1),11*Math.sin(-1.1));x.lineTo(8+11*Math.cos(1.1),11*Math.sin(1.1));x.stroke();x.restore()}
else if(t.t==1){circ(X-9,cy-8,4.5,'#7c4a21');circ(X+9,cy-8,4.5,'#7c4a21');el(x,X,cy,12,11.5,'#d6a77a','#7c4a21');el(x,X,cy+3,6,4.5,'#f5deb3','#d6a77a');circ(X,cy+2,1.8,'#222');eye(X-4.5,cy-3,1.8,bk);eye(X+4.5,cy-3,1.8,bk);
x.save();x.translate(X,cy+2);x.rotate(t.ang);const g=x.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#6b7280');g.addColorStop(.5,'#374151');g.addColorStop(1,'#111827');x.fillStyle=g;x.fillRect(2,-5,19-(rc?3:0),10);x.fillStyle='#9ca3af';x.fillRect(18-(rc?3:0),-6,4,12);x.restore()}
else if(t.t==2){el(x,X,cy,11,12,'#e0f2fe','#38bdf8');el(x,X,cy+3,7,8,'#fff','#e2e8f0');tri(X-3,cy+1,X+3,cy+1,X,cy+5,'#fb923c');eye(X-4,cy-3,2.2,bk);eye(X+4,cy-3,2.2,bk);tri(X-9,cy-7,X+9,cy-7,X,cy-17,'#0ea5e9');circ(X,cy-18,2.5,'#fff');const p=1+Math.sin(fr/12)*.12;el(x,X+14,cy-10,5*p,5*p,'#ecfeff','#22d3ee')}
else if(t.t==3){el(x,X-11,cy+2,5,9,'#c4b5fd','#6d28d9');el(x,X+11,cy+2,5,9,'#c4b5fd','#6d28d9');el(x,X,cy,10.5,11.5,'#ddd6fe','#7c3aed');tri(X-9,cy-6,X-7,cy-16,X-2,cy-9,'#5b21b6');tri(X+9,cy-6,X+7,cy-16,X+2,cy-9,'#5b21b6');circ(X-4.5,cy-2,4.2,'#fff');circ(X+4.5,cy-2,4.2,'#fff');eye(X-4.5,cy-2,2,bk);eye(X+4.5,cy-2,2,bk);tri(X-2,cy+2,X+2,cy+2,X,cy+6,'#fbbf24');
x.save();x.translate(X,cy);x.rotate(t.ang);x.strokeStyle='#78350f';x.lineWidth=2.5;x.beginPath();x.moveTo(6,0);x.lineTo(22,0);x.stroke();circ(24,0,4+(rc?2:0),'#fde047');x.restore()}
else if(t.t==4){for(let i=0;i<9;i++){const a=-3.3+i*.41,c=Math.cos(a),s2=Math.sin(a);tri(X+c*8-s2*3,cy+s2*8+c*3,X+c*8+s2*3,cy+s2*8-c*3,X+c*(rc?20:17),cy+s2*(rc?20:17),'#44403c')}el(x,X,cy,11,10,'#b08d5c','#5b4026');el(x,X,cy+3,7,6,'#f5deb3','#d6b88a');circ(X,cy+3,1.8,'#111');eye(X-4,cy-1,1.7,bk);eye(X+4,cy-1,1.7,bk);circ(X-7,cy+10,2.5,'#5b4026');circ(X+7,cy+10,2.5,'#5b4026')}
else if(t.t==5){const fl=Math.sin(fr/(rc?3:9))*3;el(x,X-15,cy-2,10,4+fl,'#d6b98a','#7a5c3b');el(x,X+15,cy-2,10,4+fl,'#d6b98a','#7a5c3b');tri(X-4,cy+8,X+4,cy+8,X,cy+17,'#7a5c3b');el(x,X,cy,8,11,'#e5d3b0','#7a5c3b');for(let i=0;i<3;i++){x.strokeStyle='#92400e';x.lineWidth=1;x.beginPath();x.moveTo(X-4,cy+2+i*3);x.lineTo(X+4,cy+2+i*3);x.stroke()}el(x,X,cy-10,6.5,6.5,'#fff3dc','#c9a56a');tri(X-2.5,cy-8,X+2.5,cy-8,X,cy-3,'#fbbf24');eye(X-3,cy-11,1.6,bk);eye(X+3,cy-11,1.6,bk)}
else if(t.t==6){el(x,X-5,cy-15,3.5,10,'#d1d5db','#6b7280');el(x,X+5,cy-15,3.5,10,'#d1d5db','#6b7280');el(x,X-5,cy-15,1.6,7,'#fbcfe8','#f9a8d4');el(x,X+5,cy-15,1.6,7,'#fbcfe8','#f9a8d4');circ(X-12,cy+6,3.5,'#fff');el(x,X,cy,10.5,11,'#e5e7eb','#6b7280');el(x,X,cy+4,6,4.5,'#fff','#f3f4f6');circ(X,cy+2.5,1.5,'#f472b6');eye(X-4,cy-2,1.8,bk);eye(X+4,cy-2,1.8,bk);x.fillStyle='#fff';x.fillRect(X-1.5,cy+5,3,3);circ(X+12,cy+6,4,'#1f2937');x.strokeStyle='#92400e';x.lineWidth=1.5;x.beginPath();x.moveTo(X+12,cy+2);x.lineTo(X+14,cy-1);x.stroke();circ(X+14,cy-1,1.5,(fr>>3)%2?'#ef4444':'#fde047')}
else{el(x,X-14,cy+7,7,3.5,'#7c4a21','#4a2c10');el(x,X,cy,11.5,11,'#d4a574','#7c4a21');circ(X-8,cy-8,3.5,'#7c4a21');circ(X+8,cy-8,3.5,'#7c4a21');el(x,X,cy+4,6,4.5,'#f5deb3','#d6a77a');x.fillStyle='#fff';x.fillRect(X-2.5,cy+5,2.5,4);x.fillRect(X,cy+5,2.5,4);circ(X,cy+3,1.7,'#222');eye(X-4,cy-2,1.8,bk);eye(X+4,cy-2,1.8,bk);x.fillStyle='#facc15';x.beginPath();x.ellipse(X,cy-6,10,6,0,3.14,6.28);x.fill();x.fillRect(X-11,cy-6,22,2.5);const sw2=Math.sin(fr/8)*.5;x.save();x.translate(X+13,cy+2);x.rotate(sw2);x.fillStyle='#92400e';x.fillRect(-1,-9,2,11);x.fillStyle='#6b7280';x.fillRect(-4,-11,8,4);x.restore()}
if(mxT>=4){tri(X-6,cy-17,X-6,cy-23,X-3,cy-19,'#fbbf24');tri(X-3,cy-19,X,cy-25,X+3,cy-19,'#fbbf24');tri(X+3,cy-19,X+6,cy-23,X+6,cy-17,'#fbbf24');x.fillStyle='#f59e0b';x.fillRect(X-6,cy-18,12,2)}
for(let i=0;i<Math.min(sum,6);i++)circ(X-10+i*4,Y+17,1.7,'#facc15');x.globalAlpha=1};
const balloon=b=>{if(b.boss){const zz=ZT[b.boss];x.save();x.translate(b.x,b.y);x.scale(zz.k,zz.k);x.translate(-b.x,-b.y);sh(x,b.x+8,b.y+26,28,6,.2);const g=x.createLinearGradient(0,b.y-17,0,b.y+17);g.addColorStop(0,zz.c[0]);g.addColorStop(.55,zz.c[1]);g.addColorStop(1,zz.c[2]);x.fillStyle=g;x.beginPath();x.ellipse(b.x,b.y,31,16,0,0,7);x.fill();x.fillStyle='#fde047';x.globalAlpha=.9;x.fillRect(b.x-6,b.y-15,5,30);x.fillRect(b.x+6,b.y-15,5,30);x.globalAlpha=1;tri(b.x-26,b.y-4,b.x-38,b.y-16,b.x-34,b.y+2,'#475569');tri(b.x-26,b.y+4,b.x-38,b.y+16,b.x-34,b.y-2,'#475569');el(x,b.x-6,b.y-7,18,5,'#ffffff90','#ffffff00');x.fillStyle='#1e293b';x.fillRect(b.x-8,b.y+14,16,7);x.fillStyle='#000';x.globalAlpha=.5;x.fillRect(b.x-26,b.y-30,52,5);x.globalAlpha=1;x.fillStyle='#22c55e';x.fillRect(b.x-26,b.y-30,52*Math.max(0,b.hp/b.mh),5);if(b.sl>0){x.strokeStyle='#bae6fd';x.lineWidth=2;x.beginPath();x.ellipse(b.x,b.y,34,19,0,0,7);x.stroke()}x.restore();return}
const h=b.hp>6?7:Math.max(1,b.hp);sh(x,b.x+7,b.y+22,7,2.5,.2);if(b.cm)x.globalAlpha=.5;x.strokeStyle='#ffffffaa';x.lineWidth=1;x.beginPath();x.moveTo(b.x,b.y+11);x.quadraticCurveTo(b.x+4,b.y+16,b.x,b.y+22);x.stroke();tri(b.x,b.y+9,b.x-3,b.y+14,b.x+3,b.y+14,COL[h]);
el(x,b.x,b.y,9.5,11.5,COLL[h],COL[h]);x.fillStyle='#00000022';x.beginPath();x.ellipse(b.x+2,b.y+3,7,8,0,0,3.2);x.fill();el(x,b.x-3.5,b.y-5,2.6,4,'#ffffffcc','#ffffff00');if(h==7){x.strokeStyle='#78350f';x.lineWidth=1;x.beginPath();x.moveTo(b.x-2,b.y-9);x.lineTo(b.x+1,b.y-3);x.lineTo(b.x-3,b.y+3);x.moveTo(b.x+5,b.y-2);x.lineTo(b.x+2,b.y+5);x.stroke()}if(b.cm){x.setLineDash([3,3]);x.strokeStyle='#fff';x.lineWidth=1.2;x.beginPath();x.ellipse(b.x,b.y,11,13,0,0,7);x.stroke();x.setLineDash([])}x.globalAlpha=1;if(b.fz>0){x.strokeStyle='#e0f2fe';x.lineWidth=2.5;x.beginPath();x.ellipse(b.x,b.y,12,14,0,0,7);x.stroke()}else if(b.sl>0){x.strokeStyle='#7dd3fc';x.lineWidth=1.5;x.beginPath();x.ellipse(b.x,b.y,12,14,0,0,7);x.stroke()}};
const draw=()=>{fr++;x.drawImage(off,0,0,W,H);for(let i=0;i<3;i++){const cx=(fr*.12+i*230)%(W+260)-130;x.globalAlpha=.07;x.fillStyle='#000';x.beginPath();x.ellipse(cx,90+i*180,100,38,0,0,7);x.fill();x.globalAlpha=1}
const rng=selT||(sel>=0&&mx>0?{x:mx,y:my,r:T[sel].r,pv:1}:null);
for(const m of mines){sh(x,m.x+1,m.y+3,6,2,.3);circ(m.x,m.y,5,'#1f2937');circ(m.x-1.5,m.y-1.5,1.5,'#6b7280');circ(m.x,m.y-5,1.6,(fr>>4)%2?'#ef4444':'#7f1d1d')}
for(const t of [...towers].sort((a,b)=>a.y-b.y))tw(t);
if(rng&&!over&&rng.r>0){const g=rng.pv?ok(rng.x,rng.y):1;if(rng.r<900){circ(rng.x,rng.y,rng.r,g?'#fff':'#ef4444',.18);x.strokeStyle=g?'#fff':'#ef4444';x.globalAlpha=.7;x.lineWidth=2;x.beginPath();x.arc(rng.x,rng.y,rng.r,0,7);x.stroke();x.globalAlpha=1}if(rng.pv)tw({t:sel,x:rng.x,y:rng.y,up:[0,0,0],ang:-1.57,rc:0},1)}
else if(rng&&rng.pv&&sel>=0)tw({t:sel,x:rng.x,y:rng.y,up:[0,0,0],ang:-1.57,rc:0},1);
if(selT){x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.ellipse(selT.x,selT.y+8,22,10,0,0,7);x.stroke()}
for(const b of [...bl].sort((p,q)=>p.y-q.y))balloon(b);
for(const q of bu){if(q.k==0){x.strokeStyle='#fef3c7';x.lineWidth=2;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-Math.cos(q.a)*9,q.y-Math.sin(q.a)*9);x.stroke();circ(q.x,q.y,1.6,'#92400e')}else if(q.k==1)el(x,q.x,q.y,5,5,'#9ca3af','#111827');else if(q.k==5){x.save();x.translate(q.x,q.y);x.rotate(q.a);el(x,0,0,6,2.2,'#fff7e6','#b45309');x.restore()}else{x.strokeStyle='#44403c';x.lineWidth=2;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-Math.cos(q.a)*7,q.y-Math.sin(q.a)*7);x.stroke()}}
for(const f of fx){if(f.k==2){x.strokeStyle=f.col;x.lineWidth=4;x.beginPath();x.moveTo(f.x,f.y);const n=4;for(let i=1;i<n;i++){const t=i/n;x.lineTo(f.x+(f.x2-f.x)*t+((f.s*i)%9-4),f.y+(f.y2-f.y)*t+((f.s*(i+2))%9-4))}x.lineTo(f.x2,f.y2);x.stroke();x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}else if(f.k==3){x.globalAlpha=Math.min(1,f.l/10);x.fillStyle=f.col;x.fillRect(f.x-1.5,f.y-1.5,3,3);x.globalAlpha=1}else{x.strokeStyle=f.col;x.globalAlpha=Math.min(1,f.l/14);x.lineWidth=f.k==1?3:2;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.stroke();x.globalAlpha=1}}
if(paused){x.fillStyle='#0008';x.fillRect(0,0,W,H);x.font='800 34px ui-rounded,system-ui,sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('Pause',W/2,H/2)}
if(mt>0&&msg){x.font='800 17px ui-rounded,system-ui,sans-serif';x.textAlign='center';x.lineWidth=5;x.strokeStyle='#14213d';x.fillStyle='#fff';x.strokeText(msg,W/2,H-16);x.fillText(msg,W/2,H-16)}};
const go=now=>{const d=Math.min(60,now-(lt||now));lt=now;acc+=d*spd;let n=0;while(acc>=16.67&&n<9){acc-=16.67;if(!over&&!paused)step();n++}if(n>=9)acc=0;draw();if(fr%10==0)ui2();raf=requestAnimationFrame(go)};
cv.dbg={st:()=>({lives,cash,wave,towers,bl,PA,T,run,over,endless,paused,cleared,sq}),step,place:(i,a,b)=>{sel=i;return place(a,b)},up:(t,p)=>doUp(t,p),startWave,ok,addCash:v=>{cash+=v},cont:()=>{N=1e9;endless=1;paused=0}};
u();ui();raf=requestAnimationFrame(go)}

HELP['Ballonwache']={z:'Halte alle Ballon-Wellen auf, bevor sie das Ende des Weges erreichen. Ziehe Tier-Türme aufs Feld, verbessere sie über drei Upgrade-Pfade und überstehe Zeppeline und getarnte Ballons.',
s:['Ziehe unten ein Tier mit Finger oder Maus auf eine freie Stelle neben dem Weg. Die Vorschau zeigt Reichweite und ob die Stelle frei ist (weiß = ok, rot = blockiert).','Tippe auf „Welle starten“. Die Ballons laufen den Weg entlang, deine Tiere schießen automatisch.','Tippe ein Tier an, um es zu verbessern, das Ziel zu wechseln oder es zu verkaufen.','Schaffst du alle Wellen, bevor deine Leben aufgebraucht sind, hast du gewonnen. Danach darfst du im Endlos-Modus weiterspielen, bis die Ballons dich schlagen.'],
k:'Tier aus der Leiste aufs Feld ziehen (oder antippen und dann eine freie Stelle antippen). Tier antippen: Upgrades, Zielmodus 🎯 und Verkaufen. ⏩ schaltet das Tempo (×1 bis ×3), „Auto“ startet jede Welle von selbst, ⏸ pausiert. 🌬 Windstoß weht alle Ballons ein Stück zurück (lädt sich wieder auf). Am Computer: Leertaste = nächste Welle, P = Pause.',
p:['Jedes Tier hat 3 Upgrade-Pfade mit je 4 Stufen. Ein Pfad darf bis Stufe 4 ausgebaut werden, ein zweiter bis Stufe 2, der dritte bleibt dann gesperrt.','Ballons haben mehrere Schichten (rot bis violett). Ab Welle 8 gibt es getarnte Ballons (gestrichelter Rand): Nur Tiere mit „sieht Getarnte“ können sie anvisieren, z. B. Eule, Falke oder Upgrade „Adlerauge“. Flächenschaden trifft sie trotzdem.','Alle paar Wellen kommt ein Zeppelin mit sehr vielen Lebenspunkten. Wenn er platzt, fliegen 4 Ballons heraus: aus dem Zeppelin 4 Keramik-Ballons, aus dem Riesen-Zeppelin 4 Zeppeline, aus dem Mega-Zeppelin 4 Riesen-Zeppeline. Kommt er durch, kostet er 20, 40 oder 80 Leben.','Fuchs: schnelle Pfeile. Bär: Flächenschaden. Pinguin: bremst und friert ein. Eule: trifft überall. Igel: Stacheln in alle Richtungen. Falke: durchbohrt viele Ballons. Hase: legt Minen. Biber: bringt Geld, Handelsbonus und Rabatt auf Upgrades.','Zielmodi: Erster, Letzter, Stärkster, Nächster. Bäume und Teiche blockieren den Bauplatz.'],
o:['Karte: Schlangenpfad, Zickzack oder Spirale.','Schwierigkeit: bestimmt Leben, Startgeld, Tempo und Zähigkeit der Ballons.','Länge: 20, 30 oder 40 Wellen, danach optional Endlos.'],
t:['Baue Türme an Kurven, dort sind sie länger in Reichweite.','Der Pinguin macht alle anderen Tiere stärker, weil Ballons länger im Schussfeld bleiben.','Ein früher Biber zahlt sich über viele Wellen aus.','Spare dir den Windstoß für Zeppeline oder den Moment auf, in dem viele Ballons durchbrechen.']};

registerGame({"id": "ballonwache", "n": "Ballonwache", "i": "🎈", "cat": "Action", "c": ["#22c55e", "#0ea5e9"], "fl": "n", "pl": "1", "rules": "Tower Defense mit 8 Tier-Türmen, je 3 Upgrade-Pfaden, getarnten Ballons, Zeppelinen, Zielmodi und Windstoß. Ziehe die Tiere von rechts per Drag & Drop neben den Weg. Wenn ein Zeppelin platzt, fliegen Ballons heraus. Nach der letzten Welle kannst du im Endlos-Modus weiterspielen.", "o": [["k", "Karte", [["Schlangenpfad", 0], ["Zickzack", 1], ["Spirale", 2]], 0], ["d", "Schwierigkeit", [["Leicht · 150 Leben", 0], ["Mittel · 100 Leben", 1], ["Schwer · 60 Leben", 2]], 1], ["l", "Länge", [["20 Wellen, dann Endlos", 0], ["30 Wellen, dann Endlos", 1], ["40 Wellen, dann Endlos", 2]], 0]],f:td});
if(typeof THUMBS!='undefined')THUMBS['ballonwache']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCBzbGljZSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmY5ZTRmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMGM3YTllIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjY0MCIgaGVpZ2h0PSI0MDAiIGZpbGw9InVybCgjZykiLz48ZyBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMDciPjxjaXJjbGUgY3g9IjkwIiBjeT0iOTAiIHI9IjQ2Ii8+PGNpcmNsZSBjeD0iNTQwIiBjeT0iMzIwIiByPSI1OCIvPjxjaXJjbGUgY3g9IjMzMCIgY3k9IjYwIiByPSIzNCIvPjwvZz48cGF0aCBkPSJNLTIwIDkwSDUyMFYyMDBIMTIwVjMxMEg2ODAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzhhNmEzYSIgc3Ryb2tlLXdpZHRoPSI2NCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik0tMjAgOTBINTIwVjIwMEgxMjBWMzEwSDY4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZGNjMzhhIiBzdHJva2Utd2lkdGg9IjU0IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PGc+PGNpcmNsZSBjeD0iMzAwIiBjeT0iMTcwIiByPSIxNTAiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii4wIi8+PGNpcmNsZSBjeD0iMjYwIiBjeT0iMTUwIiByPSIyMiIgZmlsbD0iI2U1ZTdlYiIvPjxjaXJjbGUgY3g9IjI2MCIgY3k9IjE1MCIgcj0iMTciIGZpbGw9IiNkOTc3MDYiLz48cmVjdCB4PSIyNjAiIHk9IjE0NiIgd2lkdGg9IjIyIiBoZWlnaHQ9IjgiIHJ4PSIzIiBmaWxsPSIjMTExODI3IiB0cmFuc2Zvcm09InJvdGF0ZSgtMjAgMjYwIDE1MCkiLz48Y2lyY2xlIGN4PSI0MjAiIGN5PSIyNzAiIHI9IjIyIiBmaWxsPSIjZTVlN2ViIi8+PGNpcmNsZSBjeD0iNDIwIiBjeT0iMjcwIiByPSIxNyIgZmlsbD0iI2E3OGJmYSIvPjxyZWN0IHg9IjQyMCIgeT0iMjY2IiB3aWR0aD0iMzAiIGhlaWdodD0iOCIgcng9IjMiIGZpbGw9IiMxMTE4MjciIHRyYW5zZm9ybT0icm90YXRlKC0xNTAgNDIwIDI2NikiLz48Y2lyY2xlIGN4PSIxMzAiIGN5PSIxNTAiIHI9IjIyIiBmaWxsPSIjZTVlN2ViIi8+PGNpcmNsZSBjeD0iMTMwIiBjeT0iMTUwIiByPSIxNyIgZmlsbD0iIzM4YmRmOCIvPjwvZz48ZyBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIuNiIgc3Ryb2tlLXdpZHRoPSIyIj48cGF0aCBkPSJNMTgwIDExMnYyNk0zMDAgMTEydjI2TTQ0MCAxMTJ2MjZNMzMwIDIyNHYyNiIvPjwvZz48ZWxsaXBzZSBjeD0iMTgwIiBjeT0iOTAiIHJ4PSIxNyIgcnk9IjIxIiBmaWxsPSIjZWY0NDQ0Ii8+PGVsbGlwc2UgY3g9IjI0MCIgY3k9IjkwIiByeD0iMTciIHJ5PSIyMSIgZmlsbD0iIzNiODJmNiIvPjxlbGxpcHNlIGN4PSIzMDAiIGN5PSI5MCIgcng9IjE3IiByeT0iMjEiIGZpbGw9IiMyMmM1NWUiLz48ZWxsaXBzZSBjeD0iMzgwIiBjeT0iOTAiIHJ4PSIxNyIgcnk9IjIxIiBmaWxsPSIjZmFjYzE1Ii8+PGVsbGlwc2UgY3g9IjQ0MCIgY3k9IjkwIiByeD0iMTciIHJ5PSIyMSIgZmlsbD0iI2VjNDg5OSIvPjxlbGxpcHNlIGN4PSIzMzAiIGN5PSIyMDAiIHJ4PSIxNyIgcnk9IjIxIiBmaWxsPSIjZWY0NDQ0Ii8+PGVsbGlwc2UgY3g9IjQ2MCIgY3k9IjIwMCIgcng9IjE3IiByeT0iMjEiIGZpbGw9IiMzYjgyZjYiLz48ZyBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuNTUiPjxlbGxpcHNlIGN4PSIxNzQiIGN5PSI4MiIgcng9IjUiIHJ5PSI3Ii8+PGVsbGlwc2UgY3g9IjIzNCIgY3k9IjgyIiByeD0iNSIgcnk9IjciLz48ZWxsaXBzZSBjeD0iMjk0IiBjeT0iODIiIHJ4PSI1IiByeT0iNyIvPjxlbGxpcHNlIGN4PSIzNzQiIGN5PSI4MiIgcng9IjUiIHJ5PSI3Ii8+PGVsbGlwc2UgY3g9IjQzNCIgY3k9IjgyIiByeD0iNSIgcnk9IjciLz48L2c+PGNpcmNsZSBjeD0iMjYyIiBjeT0iOTAiIHI9IjAiLz48ZyBmaWxsPSIjZmI5MjNjIj48Y2lyY2xlIGN4PSIzMDAiIGN5PSIxMTAiIHI9IjUiLz48L2c+PC9zdmc+';

