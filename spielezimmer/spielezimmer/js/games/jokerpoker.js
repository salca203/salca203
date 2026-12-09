
// Jokerpoker: Poker-Roguelike. Spiele Pokerhände gegen Blinds, kaufe Joker und verbessere Hände.
function jkp(o){const s=bar(()=>jkp(o)),LEN=o.l,key='snJ'+LEN,box=$('div','jr');app.append(box);
let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const SU=['♠','♥','♦','♣'],rk=v=>({11:'J',12:'Q',13:'K',14:'A'})[v]||v,cv=c=>c.v<=10?c.v:c.v<14?10:11,
HN=['Hohe Karte','Paar','Zwei Paare','Drilling','Straße','Flush','Full House','Vierling','Straight Flush'],
BH=[[5,1],[10,2],[20,2],[30,3],[30,4],[35,4],[40,4],[60,7],[100,8]],UP=[[10,1],[15,1],[20,1],[20,2],[30,3],[15,2],[25,2],[30,3],[40,4]],
BASE=[200,500,1200,2800,6000,12000,22000,40000],RWD=[3,4,5],MUL=[1,1.5,2],BN=['Kleine Blind','Große Blind','Boss-Blind'];
const fx=(t,n)=>t, fmt=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?Math.round(n/100)/10+'k':n;
// Joker: k = wirkt pro zählender Karte, h = wirkt auf die ganze Hand, w = nach gewonnener Blind (liefert Geld), x = multipliziert
const JD={
spar:{n:'Spar-Joker',ic:'🃏',cost:4,d:'+4 Mult',h:s=>{s.m+=4}},
chip:{n:'Chip-Clown',ic:'🤡',cost:4,d:'+30 Chips',h:s=>{s.c+=30}},
paar:{n:'Paar-Fan',ic:'👯',cost:5,d:'+8 Mult, wenn die Hand ein Paar enthält',h:(s,x)=>{if(x.has2)s.m+=8}},
drei:{n:'Dreier-Glück',ic:'🍀',cost:6,d:'+14 Mult, wenn die Hand einen Drilling enthält',h:(s,x)=>{if(x.has3)s.m+=14}},
herz:{n:'Herzensbrecher',ic:'💘',cost:5,d:'Jedes zählende ♥: +3 Mult',k:(s,c)=>{if(c.s==1)s.m+=3}},
pik:{n:'Spatenfreund',ic:'⛏️',cost:5,d:'Jedes zählende ♠: +25 Chips',k:(s,c)=>{if(c.s==0)s.c+=25}},
karo:{n:'Karo-Kasse',ic:'💎',cost:5,d:'Jedes zählende ♦: +3 Mult',k:(s,c)=>{if(c.s==2)s.m+=3}},
kreuz:{n:'Kleeblatt-Klaus',ic:'☘️',cost:5,d:'Jedes zählende ♣: +25 Chips',k:(s,c)=>{if(c.s==3)s.c+=25}},
gesicht:{n:'Gesichtsleser',ic:'🧐',cost:6,d:'Jede zählende Bildkarte: +5 Mult',k:(s,c)=>{if(c.v>=11&&c.v<=13)s.m+=5}},
ass:{n:'Ass-Sammler',ic:'🅰️',cost:6,d:'Jedes zählende Ass: +50 Chips',k:(s,c)=>{if(c.v==14)s.c+=50}},
strasse:{n:'Straßenkünstler',ic:'🎭',cost:8,d:'×3 Mult bei einer Straße',x:1,h:(s,x)=>{if(x.type==4||x.type==8)s.m*=3}},
flush:{n:'Flush-Fieber',ic:'🌊',cost:8,d:'×2 Mult bei einem Flush',x:1,h:(s,x)=>{if(x.type==5||x.type==8)s.m*=2}},
letzte:{n:'Letzte Chance',ic:'⏳',cost:7,d:'×3 Mult bei der letzten Hand',x:1,h:(s,x)=>{if(x.G.hands==0)s.m*=3}},
minimal:{n:'Minimalist',ic:'🔍',cost:5,d:'+60 Chips, wenn du genau 1 Karte spielst',h:(s,x)=>{if(x.n==1)s.c+=60}},
handgier:{n:'Hand-Gier',ic:'🖐️',cost:6,d:'+3 Mult pro übrige Hand',h:(s,x)=>{s.m+=3*x.G.hands}},
ablage:{n:'Ablage-Fuchs',ic:'🦊',cost:5,d:'+4 Mult pro übrige Ablage',h:(s,x)=>{s.m+=4*x.G.disc}},
wachs:{n:'Pflänzchen',ic:'🌱',cost:7,d:'Wächst nach jeder Blind um +2 Mult (zählt immer)',h:(s,x,j)=>{s.m+=j.v||0},w:j=>{j.v=(j.v||0)+2;return 0},val:j=>'jetzt +'+(j.v||0)+' Mult'},
bank:{n:'Sparschwein',ic:'🐷',cost:5,d:'+3 $ nach jeder Blind',w:()=>3},
reich:{n:'Goldesel',ic:'🫏',cost:7,d:'+1 Mult pro 3 $, die du besitzt',h:(s,x)=>{s.m+=Math.floor(x.G.money/3)}}};
const BOSS=[{n:'Der Kartenhai',d:'Eine Hand weniger',h:1},{n:'Die Sparsame',d:'2 Ablagen weniger',dc:2},{n:'Die Kurzsichtige',d:'Nur 6 Handkarten',hs:6},{n:'Die Herzlose',d:'♥ gibt keine Chips und löst nichts aus',su:1},{n:'Der Pik-Bann',d:'♠ gibt keine Chips und löst nichts aus',su:0},{n:'Die Karo-Sperre',d:'♦ gibt keine Chips und löst nichts aus',su:2}];
const css=$('style',0,`.jr{max-width:520px;margin:0 auto;color:#fff;font-weight:700}.jr *{box-sizing:border-box}
.jr .qpn{background:#1b2f3c;border-radius:14px;padding:10px 12px;margin-bottom:8px}.jr .qbl{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.jr .qbl small{opacity:.7;font-weight:600}
.jr .qpg{height:10px;background:#0006;border-radius:6px;overflow:hidden;margin-top:6px}.jr .qpg i{display:block;height:100%;background:linear-gradient(90deg,#ffd166,#f97316);transition:width .4s}
.jr .qsb{display:flex;gap:6px;align-items:center;margin-bottom:4px}.jr .qsb b{flex:1;text-align:center;border-radius:12px;padding:6px 4px;font-size:28px}.jr .qch{background:#1d6fd6}.jr .qmu{background:#e0364f}.jr .qsb span{font-size:22px;opacity:.8}
.jr .qhn{text-align:center;font-size:16px;min-height:24px;margin-bottom:6px;color:#ffe9a8}
.jr .qjk{display:flex;gap:6px;margin-bottom:8px}.jr .qj{flex:1;min-width:0;height:86px;border-radius:10px;background:#3b2a63;border:2px solid #7c5cff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;text-align:center;padding:2px;transition:transform .15s}.jr .qj i{font-style:normal;font-size:26px;line-height:1.1}
.jr .qj.qe{background:#ffffff10;border:2px dashed #ffffff33}.jr .qj.qon{outline:3px solid #ffd166}.jr .qj.qhl{transform:translateY(-8px) scale(1.07);box-shadow:0 0 14px #ffd166}
.jr .qhd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px auto 8px;max-width:380px}.jr .qpl{display:flex;gap:6px;justify-content:center;margin:14px 0 8px;min-height:110px}.jr .qpl .qc{width:17.5%}
.jr .qc{aspect-ratio:5/7;background:#fff;color:#111;border-radius:10px;position:relative;display:flex;align-items:center;justify-content:center;transition:transform .12s;box-shadow:0 3px 0 #0005;cursor:pointer}
.jr .qc.qr{color:#d11}.jr .qc.qon{transform:translateY(-12px);box-shadow:0 0 0 3px #ffd166,0 6px 12px #0006}.jr .qc b{position:absolute;top:3px;left:6px;font-size:19px;line-height:1}.jr .qc span{font-size:34px}.jr .qpl .qc b{font-size:15px}.jr .qpl .qc span{font-size:24px}
.jr .qc.qdx{opacity:.45}.jr .qc.qhl{transform:translateY(-14px) scale(1.1);box-shadow:0 0 18px #ffd166}.jr .qc.qdim{opacity:.55}
.jr .qbt{display:flex;gap:8px;margin-top:6px}.jr .qbt button,.jr .qbg{flex:1;padding:14px 6px;border-radius:14px;font-size:18px;color:#fff;font-weight:800}.jr .qbt button:disabled,.jr .qbg:disabled{opacity:.4}
.jr .qpb{background:#2a9bff}.jr .qdb{background:#e0364f}.jr .qsm2{background:#ffffff22}.jr .qgb{background:#22a559}
.jr .qft{display:flex;justify-content:space-between;font-size:15px;margin:8px 2px;opacity:.9}
.jr .qof{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:8px}.jr .qof>div{background:#2b2150;border:2px solid #7c5cff;border-radius:12px;padding:8px;text-align:center;font-size:13px;display:flex;flex-direction:column;gap:4px;justify-content:space-between}.jr .qof i{font-style:normal;font-size:30px}
.jr .qof button{padding:8px;border-radius:10px;background:#22a559;color:#fff;font-weight:800;font-size:15px}.jr .qof button:disabled{opacity:.4}
.jr .qcs div{display:flex;justify-content:space-between;padding:4px 0;font-size:17px}.jr h3{margin:4px 0 8px;font-size:20px}`);
let G,busy=false,jsel=null;
const newDeck=()=>{const d=[];for(let s=0;s<4;s++)for(let v=2;v<=14;v++)d.push({v,s,id:s+'_'+v});return shuf(d)},
evalH=cs=>{const n=cs.length,cnt={};cs.forEach(c=>cnt[c.v]=(cnt[c.v]||0)+1);const g=Object.entries(cnt).map(([v,k])=>[+v,k]).sort((a,b)=>b[1]-a[1]||b[0]-a[0]),
 fl=n==5&&cs.every(c=>c.s==cs[0].s),vs=[...new Set(cs.map(c=>c.v))].sort((a,b)=>a-b),st=n==5&&vs.length==5&&(vs[4]-vs[0]==4||(vs[4]==14&&vs[0]==2&&vs[3]==5)),top=g[0][1],sec=g[1]?g[1][1]:0;let t;
 if(st&&fl)t=8;else if(top==4)t=7;else if(top==3&&sec==2)t=6;else if(fl)t=5;else if(st)t=4;else if(top==3)t=3;else if(top==2&&sec==2)t=2;else if(top==2)t=1;else t=0;
 const sc=t==0?[cs.reduce((a,b)=>b.v>a.v?b:a)]:(t==1||t==2||t==3||t==7)?cs.filter(c=>cnt[c.v]>=2):cs;
 return{t,sc,has2:top>=2,has3:top>=3}},
deb=c=>G.boss&&G.boss.su==c.s,
base=t=>[BH[t][0]+UP[t][0]*G.lv[t],BH[t][1]+UP[t][1]*G.lv[t]],
calc=pl=>{const e=evalH(pl),b=base(e.t),st={c:b[0],m:b[1]},steps=[{c:st.c,m:st.m,txt:HN[e.t]+' · Lv.'+(G.lv[e.t]+1)}],ctx={type:e.t,has2:e.has2,has3:e.has3,n:pl.length,G};
 const rec=(extra,txt)=>steps.push({...extra,c:st.c,m:st.m,txt});
 for(const cd of e.sc){if(deb(cd)){rec({card:cd.id},'gesperrt');continue}st.c+=cv(cd);rec({card:cd.id},'+'+cv(cd)+' Chips');
  G.jokers.forEach((j,ji)=>{const d=JD[j.id];if(!d.k)return;const c0=st.c,m0=st.m;d.k(st,cd,ctx,j);if(st.c!=c0)rec({card:cd.id,jk:ji},'+'+(st.c-c0)+' Chips');else if(st.m!=m0)rec({card:cd.id,jk:ji},'+'+(st.m-m0)+' Mult')})}
 G.jokers.forEach((j,ji)=>{const d=JD[j.id];if(!d.h)return;const c0=st.c,m0=st.m;d.h(st,ctx,j);if(st.c!=c0)rec({jk:ji},'+'+(st.c-c0)+' Chips');else if(st.m!=m0)rec({jk:ji},d.x?'× '+(+(st.m/m0).toFixed(1))+' Mult':'+'+(st.m-m0)+' Mult')});
 return{e,steps,total:Math.floor(st.c*st.m)}},
draw=()=>{while(G.hand.length<G.hs&&G.deck.length)G.hand.push(G.deck.pop());sortH()},
sortH=()=>{G.hand.sort(G.sort=='s'?(a,b)=>a.s-b.s||b.v-a.v:(a,b)=>b.v-a.v||a.s-b.s)},
startBlind=()=>{const bi=G.bi,tg=BASE[G.ante]*MUL[bi];G.target=Math.round(tg/10)*10;G.score=0;G.boss=bi==2?BOSS[R(BOSS.length)]:null;const bs=G.boss||{};
 G.hands=4-(bs.h||0);G.disc=3-(bs.dc||0);G.hs=bs.hs||8;G.deck=newDeck();G.hand=[];G.sel=new Set();G.an=null;G.state='play';busy=false;jsel=null;draw();render()},
fin=w=>{const sc=G.cleared;let nb=0;if(sc>best){best=sc;nb=1;try{localStorage.setItem(key,best)}catch(e){}}
 endScreen({kind:w?'win':'lose',emoji:w?'🏆':'🃏',title:w?'Run geschafft!':'Ausgeschieden',best:nb,sub:w?'Alle Blinds sind besiegt. Starke Joker-Kombination!':`${BN[G.bi]} nicht geschafft: ${fmt(G.score)} von ${fmt(G.target)} Punkten.`,stats:[['Geschaffte Blinds',sc],['Bester Zug',G.bm],['Bestwert',best]],delay:w?0:500})},
win=()=>{busy=true;const bi=G.bi,lines=[[BN[bi]+' geschafft',RWD[bi]]];let tot=RWD[bi];if(G.hands>0){lines.push([G.hands+' übrige Hände',G.hands]);tot+=G.hands}
 const it=Math.min(5,Math.floor(G.money/5));if(it){lines.push(['Zinsen (1 $ pro 5 $)',it]);tot+=it}
 G.jokers.forEach(j=>{const d=JD[j.id];if(d.w){const g=d.w(j);if(g){lines.push([d.n,g]);tot+=g}}});G.money+=tot;G.cleared++;G.state='cash';G.cash={lines,tot};render()},
resolve=()=>{G.an=null;if(G.score>=G.target){win();return}if(G.hands<=0||(!G.hand.length&&!G.deck.length)){fin(false);return}draw();busy=false;render()},
step=()=>{const a=G.an;a.i++;if(a.i<a.steps.length){const t=a.steps[a.i];a.c=t.c;a.m=t.m;a.txt=t.txt;a.hc=t.card||null;a.hj=t.jk==null?null:t.jk;render();later(step,a.i==0?650:420)}
 else{a.txt='= '+fmt(a.total)+' Punkte';a.hc=null;a.hj=null;G.score+=a.total;G.bm=Math.max(G.bm,a.total);render();later(resolve,1000)}},
play=()=>{if(busy||!G.sel.size)return;busy=true;const pl=G.hand.filter(c=>G.sel.has(c.id));G.hand=G.hand.filter(c=>!G.sel.has(c.id));G.sel=new Set();G.hands--;const r=calc(pl);
 G.an={cards:pl,sc:r.e.sc.map(c=>c.id),steps:r.steps,i:-1,c:0,m:0,txt:'',hc:null,hj:null,total:r.total};jsel=null;step()},
discard=()=>{if(busy||!G.sel.size||G.disc<=0)return;G.disc--;G.hand=G.hand.filter(c=>!G.sel.has(c.id));G.sel=new Set();draw();if(!G.hand.length&&!G.deck.length){fin(false);return}render()},
roll=()=>{const own=G.jokers.map(j=>j.id),pool=shuf(Object.keys(JD).filter(k=>!own.includes(k)));G.offers=pool.slice(0,3).map(id=>({k:'j',id,cost:JD[id].cost}));G.offers.push({k:'b',t:R(9),cost:3})},
shop=()=>{G.state='shop';jsel=null;roll();render()},
next=()=>{if(G.bi==2&&G.ante==LEN-1){fin(true);return}G.bi++;if(G.bi>2){G.bi=0;G.ante++}shop()},
buy=i=>{const f=G.offers[i];if(!f||G.money<f.cost)return;if(f.k=='j'){if(G.jokers.length>=5)return;G.jokers.push({id:f.id,v:0})}else G.lv[f.t]++;G.money-=f.cost;G.offers[i]=null;render()},
sell=()=>{if(jsel==null)return;const j=G.jokers[jsel];G.money+=Math.floor(JD[j.id].cost/2);G.jokers.splice(jsel,1);jsel=null;render()};
G={ante:0,bi:0,money:6,jokers:[],lv:Array(9).fill(0),cleared:0,bm:0,sort:'v',state:'play',hand:[],sel:new Set()};
// Anzeige
const tab=()=>{const w=$('div');w.append($('h3',0,'Hände'));HN.map((n,t)=>t).reverse().forEach(t=>{const b=base(t);w.append($('div','sub',`<b>${HN[t]}</b> · Lv.${G.lv[t]+1} · ${b[0]} Chips × ${b[1]} Mult`))});const b=$('button','start','Schließen');b.onclick=()=>md.hidden=true;w.append(b);modal(w)},
cardEl=(c,cls,fn)=>{const e=$('div','qc'+(c.s==1||c.s==2?' qr':'')+(cls?' '+cls:''),`<b>${rk(c.v)}</b><span>${SU[c.s]}</span>`);if(fn)e.onclick=fn;return e},
jokerRow=(sellable)=>{const r=$('div','qjk');for(let i=0;i<5;i++){const j=G.jokers[i];if(!j){r.append($('div','qj qe'));continue}const d=JD[j.id],e=$('div','qj'+(jsel==i?' qon':'')+(G.an&&G.an.hj==i?' qhl':''),`<i>${d.ic}</i>${d.n}`);e.onclick=()=>{if(busy)return;jsel=jsel==i?null:i;render()};r.append(e)}return r},
jInfo=sellable=>{if(jsel==null||!G.jokers[jsel])return null;const j=G.jokers[jsel],d=JD[j.id],p=$('div','qpn',`<b>${d.ic} ${d.n}</b><br><span style="font-weight:600">${d.d}${d.val?' ('+d.val(j)+')':''}</span>`);if(sellable){const b=$('button','sm','Verkaufen für '+Math.floor(d.cost/2)+' $');b.style.marginTop='8px';b.onclick=sell;p.append($('br'),b)}return p},
render=()=>{const ui=$('div');box.innerHTML='';box.append(css,ui);s.innerHTML=`Ante ${G.ante+1}/${LEN} · $${G.money} · 🏆 ${Math.max(best,G.cleared)}`;
 if(G.state=='cash'){const p=$('div','qpn qcs');p.append($('h3',0,'✅ '+BN[G.bi]+' geschafft!'));G.cash.lines.forEach(l=>p.append($('div',0,`<span>${l[0]}</span><span>+${l[1]} $</span>`)));p.append($('div',0,`<b>Du bekommst</b><b>+${G.cash.tot} $</b>`));ui.append(p);const b=$('button','qbg qgb',G.bi==2&&G.ante==LEN-1?'Run abschließen 🏆':'Zum Laden 🛒');b.style.cssText='width:100%;display:block';b.onclick=next;ui.append(b);return}
 if(G.state=='shop'){const nb=G.bi+1>2?0:G.bi+1,na=G.bi+1>2?G.ante+1:G.ante;ui.append($('div','qpn',`<div class="qbl"><b>🛒 Laden</b><b>$ ${G.money}</b></div><small>Nächste: ${BN[nb]} · Ziel ${fmt(Math.round(BASE[na]*MUL[nb]/10)*10)}</small>`));
  const of=$('div','qof');G.offers.forEach((f,i)=>{if(!f){of.append($('div',0,'<i>✔️</i>Gekauft'));return}let h,ok=G.money>=f.cost;if(f.k=='j'){const d=JD[f.id];h=`<i>${d.ic}</i><b>${d.n}</b><span>${d.d}</span>`;if(G.jokers.length>=5)ok=false}else h=`<i>📘</i><b>Übungsheft: ${HN[f.t]}</b><span>+${UP[f.t][0]} Chips, +${UP[f.t][1]} Mult (jetzt Lv.${G.lv[f.t]+1})</span>`;const e=$('div',0,h),b=$('button',0,f.cost+' $ kaufen');b.disabled=!ok;b.onclick=()=>buy(i);e.append(b);of.append(e)});ui.append(of);
  const rr=$('button','qbg qsm2','🔄 Neu mischen (2 $)');rr.style.cssText='width:100%;display:block;margin-bottom:8px;padding:10px';rr.disabled=G.money<2;rr.onclick=()=>{G.money-=2;roll();render()};ui.append(rr);
  ui.append($('div','sub','Deine Joker (tippen zum Verkaufen). Platz für 5.'),jokerRow(1));const ji=jInfo(1);if(ji)ui.append(ji);
  const g=$('button','qbg qgb','Nächste Blind ▶');g.style.cssText='width:100%;display:block;margin-top:8px';g.onclick=()=>{G.state='play';startBlind()};ui.append(g);return}
 const a=G.an,bl=G.boss;
 ui.append($('div','qpn',`<div class="qbl"><b>${BN[G.bi]}${bl?' · '+bl.n:''}</b><small>Ziel ${fmt(G.target)} · Preis ${RWD[G.bi]} $</small></div>${bl?`<small style="color:#ffb3c1">${bl.d}</small>`:''}<div class="qpg"><i style="width:${Math.min(100,G.score/G.target*100)}%"></i></div><div class="qbl" style="margin-top:4px"><b>${fmt(G.score)}</b><small>von ${fmt(G.target)}</small></div>`));
 let c='—',m='—',txt='';if(a){c=a.c;m=a.m;txt=a.txt}else if(G.sel.size){const cs=G.hand.filter(x=>G.sel.has(x.id)),e=evalH(cs),b=base(e.t);c=b[0]+e.sc.reduce((q,x)=>q+(deb(x)?0:cv(x)),0);m=b[1];txt=HN[e.t]+' · Lv.'+(G.lv[e.t]+1)}else txt='Wähle bis zu 5 Karten';
 const sb=$('div','qsb');sb.append($('b','qch',c),$('span',0,'×'),$('b','qmu',m));ui.append(sb,$('div','qhn',txt),jokerRow(0));const ji=jInfo(0);if(ji)ui.append(ji);
 if(a){const pl=$('div','qpl');a.cards.forEach(cd=>pl.append(cardEl(cd,(a.sc.includes(cd.id)?'qon':'qdim')+(a.hc==cd.id?' qhl':''))));ui.append(pl)}
 else{const hd=$('div','qhd');G.hand.forEach(cd=>hd.append(cardEl(cd,(G.sel.has(cd.id)?'qon':'')+(deb(cd)?' qdx':''),()=>{if(busy)return;if(G.sel.has(cd.id))G.sel.delete(cd.id);else if(G.sel.size<5)G.sel.add(cd.id);render()})));ui.append(hd)}
 const bt=$('div','qbt'),p=$('button','qpb',`Spielen (${G.hands})`),d=$('button','qdb',`Abwerfen (${G.disc})`);p.disabled=busy||!G.sel.size;d.disabled=busy||!G.sel.size||G.disc<=0;p.onclick=play;d.onclick=discard;bt.append(p,d);ui.append(bt);
 const b2=$('div','qbt'),so=$('button','sm2','Sortieren: '+(G.sort=='v'?'Wert':'Farbe')),inf=$('button','sm2','ℹ️ Hände');so.onclick=()=>{G.sort=G.sort=='v'?'s':'v';sortH();render()};inf.onclick=tab;b2.append(so,inf);b2.querySelectorAll('button').forEach(x=>x.style.padding='10px');ui.append(b2);
 ui.append($('div','qft',`<span>Kartenstapel ${G.deck.length}</span><span>Bester Zug ${fmt(G.bm)}</span>`))};
startBlind()}

registerGame({"id":"jokerpoker","n":"Jokerpoker","i":"🃏","cat":"Brettspiele","c":["#7c3aed","#be185d"],"fl":"t","pl":"1","rules":"Spiele Pokerhände gegen steigende Ziele. Kaufe Joker und verbessere deine Hände, um immer höhere Punktzahlen zu erreichen.","o":[["l","Länge",[["Kurz (3 Runden)",3],["Normal (5 Runden)",5],["Lang (8 Runden)",8]],0]],f:jkp});
registerGame({"id":"librecorsa","n":"LibreCorsa","i":"🏎️","cat":"Action","c":["#2563eb","#0f172a"],"fl":"t","pl":"1","rules":"Ein umfangreicher Rennsimulator direkt im Browser. Fahre Zeitrennen, Rennen gegen KI oder spiele online mit anderen. Das Spiel öffnet sich in einem neuen Tab auf der offiziellen Website.","o":[],"external":"https://librecorsa.org/play",f:()=>{}});


// Vorschaubild
(function(){const cd=(x,y,r,t,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-55" y="-78" width="110" height="156" rx="12" fill="#fff" stroke="#00000033" stroke-width="3"/><text x="-42" y="-48" font-size="34" font-weight="900" font-family="sans-serif" fill="${c}">${t[0]}</text><text x="0" y="22" font-size="64" text-anchor="middle" font-family="sans-serif" fill="${c}">${t[1]}</text></g>`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="g" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#2a0b4d"/></radialGradient></defs><rect width="640" height="400" fill="url(#g)"/><g opacity=".15" fill="#fff"><circle cx="60" cy="60" r="30"/><circle cx="580" cy="340" r="44"/><circle cx="600" cy="70" r="20"/></g>`+cd(210,215,-16,['K','♠'],'#111')+cd(320,205,0,['A','♥'],'#d11')+cd(430,215,16,['Q','♦'],'#d11')+`<g transform="translate(320 70)"><path d="M-60 20 L-45 -30 L-20 0 L0 -40 L20 0 L45 -30 L60 20 Z" fill="#ffd166" stroke="#b78a00" stroke-width="5" stroke-linejoin="round"/><circle cx="-45" cy="-34" r="9" fill="#ff4d6d"/><circle cx="0" cy="-44" r="9" fill="#4cc9f0"/><circle cx="45" cy="-34" r="9" fill="#06d6a0"/></g></svg>`;
if(typeof THUMBS!='undefined')THUMBS['jokerpoker']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();


