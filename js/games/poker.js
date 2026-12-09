
// Poker (Texas Hold'em im Duell): Du gegen den Computer oder zu zweit an einem Gerät
const PK={
RN:['2','3','4','5','6','7','8','9','10','Bube','Dame','König','Ass'],
RS:['2','3','4','5','6','7','8','9','10','J','Q','K','A'],
SU:['♠','♥','♦','♣'],
LV:[[10,20],[15,30],[25,50],[50,100],[75,150],[100,200],[150,300],[200,400],[300,600],[500,1000]],
IX:{},
cb(a,k){const o=[];(function f(s,c){if(c.length==k){o.push(c);return}for(let i=s;i<a.length;i++)f(i+1,[...c,a[i]])})(0,[]);return o},
cmp(a,b){for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return d}return 0},
// Bewertung von 5 Karten: [Kategorie, Tiebreaker …] (8 Straight Flush … 0 Hohe Karte)
ev5(a){const r=a.map(c=>c%13).sort((x,y)=>y-x),f=a.every(c=>(c/13|0)==(a[0]/13|0)),n={};r.forEach(x=>n[x]=(n[x]||0)+1);
const g=Object.keys(n).map(Number).sort((x,y)=>n[y]-n[x]||y-x),sh=g.map(x=>n[x]).join('');let st=0;
if(g.length==5){if(r[0]-r[4]==4)st=r[0]+1;else if(r[0]==12&&r[1]==3)st=4}
if(st&&f)return[8,st];if(sh=='41')return[7,...g];if(sh=='32')return[6,...g];if(f)return[5,...r];if(st)return[4,st];
if(sh=='311')return[3,...g];if(sh=='221')return[2,...g];if(sh=='2111')return[1,...g];return[0,...r]},
best(cs){const ix=PK.IX[cs.length]||(PK.IX[cs.length]=PK.cb([...cs.keys()],5));let bv=null,bc=null;
for(const k of ix){const c=k.map(i=>cs[i]),v=PK.ev5(c);if(!bv||PK.cmp(v,bv)>0){bv=v;bc=c}}return{v:bv,cards:bc}},
name(v){const c=v[0],R=PK.RN;if(c==8)return v[1]==13?'Royal Flush':'Straight Flush bis '+R[v[1]-1];if(c==7)return'Vierling ('+R[v[1]]+')';
if(c==6)return'Full House ('+R[v[1]]+' über '+R[v[2]]+')';if(c==5)return'Flush ('+R[v[1]]+' hoch)';if(c==4)return'Straße bis '+R[v[1]-1];
if(c==3)return'Drilling ('+R[v[1]]+')';if(c==2)return'Zwei Paare ('+R[v[1]]+' und '+R[v[2]]+')';if(c==1)return'Paar ('+R[v[1]]+')';return R[v[1]]+' hoch'},
// Gewinnchance gegen eine zufällige Gegnerhand (Monte-Carlo)
eq(h,b,N){const u=new Set([...h,...b]),dk=[];for(let c=0;c<52;c++)if(!u.has(c))dk.push(c);let w=0;const need=2+5-b.length;
for(let s=0;s<N;s++){for(let i=0;i<need;i++){const j=i+R(dk.length-i);[dk[i],dk[j]]=[dk[j],dk[i]]}
const bd=[...b,...dk.slice(2,need)],d=PK.cmp(PK.best([...h,...bd]).v,PK.best([dk[0],dk[1],...bd]).v);w+=d>0?1:d==0?.5:0}return w/N}
};

// ---- Online-Poker: faires Mischen per Commit-Reveal, Züge über das Relay (siehe RELAY / netOpen)
function szSha(s){const b=[...new TextEncoder().encode(s)],l=b.length*8;b.push(128);while(b.length%64!=56)b.push(0);for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
const K=[],H=[];for(let p=2;K.length<64;p++){let q=1;for(let d=2;d*d<=p;d++)if(p%d==0){q=0;break}if(!q)continue;if(H.length<8)H.push(((Math.sqrt(p)%1)*4294967296)>>>0);K.push(((Math.cbrt(p)%1)*4294967296)>>>0)}
let h=H.slice();const W=new Array(64);
for(let o=0;o<b.length;o+=64){for(let i=0;i<16;i++)W[i]=((b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3])>>>0;
for(let i=16;i<64;i++){const a=W[i-15],c=W[i-2],s0=((a>>>7)|(a<<25))^((a>>>18)|(a<<14))^(a>>>3),s1=((c>>>17)|(c<<15))^((c>>>19)|(c<<13))^(c>>>10);W[i]=(W[i-16]+s0+W[i-7]+s1)>>>0}
let[a,bb,c,d,e,f,g,hh]=h;
for(let i=0;i<64;i++){const S1=((e>>>6)|(e<<26))^((e>>>11)|(e<<21))^((e>>>25)|(e<<7)),ch=(e&f)^(~e&g),t1=(hh+S1+ch+K[i]+W[i])>>>0,S0=((a>>>2)|(a<<30))^((a>>>13)|(a<<19))^((a>>>22)|(a<<10)),mj=(a&bb)^(a&c)^(bb&c),t2=(S0+mj)>>>0;hh=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=bb;bb=a;a=(t1+t2)>>>0}
h=[h[0]+a,h[1]+bb,h[2]+c,h[3]+d,h[4]+e,h[5]+f,h[6]+g,h[7]+hh].map(x=>x>>>0)}
return h}
function szDeck(a,b,c,d){const r=()=>{a>>>=0;b>>>=0;c>>>=0;d>>>=0;const t=((a+b)|0)+d|0;d=(d+1)|0;a=b^(b>>>9);b=(c+(c<<3))|0;c=(c<<21)|(c>>>11);c=(c+t)|0;return(t>>>0)/4294967296};
for(let i=0;i<15;i++)r();const k=[...Array(52).keys()];for(let i=51;i>0;i--){const j=Math.floor(r()*(i+1));[k[i],k[j]]=[k[j],k[i]]}return k}
function pokerLobby(o){netClose();const s=bar(()=>pokerLobby(o));s.textContent='Online-Poker';
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',PL=[12,8,5],w=$('div','nl'),mkb=$('button','start','Neues Spiel erstellen'),inp=$('input'),jn=$('button','start','Beitreten'),row=$('div','row');
inp.placeholder='CODE';inp.maxLength=5;inp.autocapitalize='characters';inp.setAttribute('autocomplete','off');inp.setAttribute('autocorrect','off');inp.spellcheck=false;row.append(inp,jn);
w.append($('p',0,'Erstelle ein Spiel und gib den Code an deinen Gegner weiter – oder gib hier den Code ein, den du bekommen hast. Wie schnell die Blinds steigen, bestimmt, wer das Spiel erstellt. Die Karten werden von beiden Geräten gemeinsam gemischt.'),mkb,$('div','or','oder'),row,frPanel('poker',f=>run(frCode(f.secret,'poker',(f.n&&f.n[ 'poker'])||0),0,f)));app.append(w);
const cfgOf=c=>{const i=AL.indexOf(c[0]);return[PL[Math.min(2,i&3)],(i>>2)&1]},mkCode=(per,fs)=>{const c=Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>AL[x%32]);c[0]=AL[(AL.indexOf(c[0])&~7)|Math.max(0,per)|(fs?4:0)];return c.join('')};
const run=(code,create,fr)=>{w.innerHTML='';if(fr)w.append($('p','stt','👥 Spiel mit '+fr.name));const st=$('p','stt','Verbinde …'),big=$('div','code');let me=-1,went=0;
if(create&&!fr)big.textContent=code;if(fr)big.style.display='none';
const back=()=>{const b=$('button','sm','Zurück');b.onclick=()=>pokerLobby(o);w.append(b)};w.append(big);if(create&&!fr){const cp=$('button','sm','📋 Code kopieren');cp.onclick=()=>{try{navigator.clipboard.writeText(code).then(()=>{cp.textContent='✓ Kopiert'})}catch(e){cp.textContent='Code markieren und abtippen'}};w.append(cp)}w.append(st);if(fr&&create)w.append(frInviteBtn(fr,'Poker'));
const n=netOpen(code,create),launch=(mv,opp)=>{if(went)return;went=1;frAfter(code,me,fr,'poker');clear();const cf=cfgOf(code);poker({...o,m:3,l:cf[0],net:n,seat:me,first:cf[1],code,opp,pre:mv})};
n.h=m=>{if(m.t=='err'&&fr&&((m.e=='nf'&&!create)||((m.e=='taken'||m.e=='full')&&create&&(fr.t=(fr.t||0)+1)<4))){return run(code,create?0:1,fr)}if(m.t=='err'){st.textContent=m.e=='nf'?'Diesen Raum gibt es nicht.':m.e=='full'||m.e=='taken'?'Der Raum ist schon belegt.':'Verbindung abgelehnt.';back()}
else if(m.t=='gone'){st.textContent='Keine Verbindung zum Server.';back()}
else if(m.t=='off')st.textContent='Verbinde …';
else if(m.t=='hi'){me=m.seat;const mv=(m.moves||[]).filter(Array.isArray);if(m.opp||mv.length)launch(mv,!!m.opp);else st.textContent=fr?'Warte auf '+fr.name+' … (er/sie muss bei sich auf deinen Namen tippen)':'Warte auf Gegner … (gib ihm den Code)'}
else if(m.t=='opp'&&m.on&&me>=0)launch([],true)}};
mkb.onclick=()=>run(mkCode(PL.indexOf(o.l||8),Math.random()<.5),1);
jn.onclick=()=>{const c=inp.value.trim().toUpperCase();if(/^[A-HJ-NP-Z2-9]{5}$/.test(c))run(c,0);else inp.focus()}}

function poker(o){
if(o.m==3&&!o.net)return pokerLobby(o);
const NET=o.net,ME=NET?o.seat:0,vsC=!NET,CODE=o.code||'';
names=[];names[ME]='Du';names[1-ME]=NET?'Gegner':'Computer';
const D=o.d??1,PER=o.l||8,bs=bar(()=>NET?pokerLobby({...o,net:0}):poker(o)),box=$('div','pkw');app.append(box);
let stack=[1000,1000],btn=NET?(o.first|0):R(2),hand=0,deck=[],hole=[[],[]],board=[],bet=[0,0],tot=[0,0],acted=[0,0],street=0,cur=0,lastInc=20,over=0,reveal=0,res='',act=['',''],hl=null,rs=null,mEnd=0,busy=0,hn=['',''];
let ff=0,pendEnd=0,phase='play',aseq=0,readyMe=0,mySeed=null,oppOn=!!o.opp,connDown=0,netLost=0,dead='',pumping=0;
const lt=(f,ms)=>ff?f():later(f,ms);
const seen=new Set(),nw=k=>seen.has(k)?'':(seen.add(k),' nw');
const lv=()=>PK.LV[Math.min(PK.LV.length-1,Math.floor((hand-1)/PER))],pot=()=>tot[0]+tot[1],mx=()=>Math.max(bet[0],bet[1]),minTo=()=>mx()+lastInc;
const post=(i,a)=>{a=Math.min(a,stack[i]);stack[i]-=a;bet[i]+=a;tot[i]+=a};
const wins=i=>i==ME?'gewinnst':'gewinnt',quit=i=>i==ME?'steigst':'steigt';
const lim=i=>{const j=1-i,hi=Math.min(bet[i]+stack[i],bet[j]+stack[j]);return{hi,lo:Math.min(minTo(),hi),canR:stack[j]>0&&stack[i]>mx()-bet[i]&&hi>mx()}};
const settle=()=>{if(bet[0]!=bet[1]){const lo=bet[0]<bet[1]?0:1,hi=1-lo;if(stack[lo]==0){const x=bet[hi]-bet[lo];bet[hi]-=x;tot[hi]-=x;stack[hi]+=x}}
return bet[0]==bet[1]&&((acted[0]&&acted[1])||stack[0]==0||stack[1]==0)};

// ---- Online: Ereignisse (alle aus kleinen Zahlen): 1 Commit, 2 Reveal, 3 Aktion, 4 bereit für nächste Hand
const E_={},ev=h=>E_[h]||(E_[h]={c:[],s:[],a:[],r:[]}),mine=[];
const emit=m=>{mine.push(m);NET.send({t:'mv',m})};
const rx=(m,live)=>{if(!Array.isArray(m)||m.length<3||m.length>6||!m.every(Number.isInteger))return;const t=m[0],h=m[1],sd=m[2];if(t<1||t>4||h<1||h>5000||(sd!=0&&sd!=1))return;if(live&&sd!=1-ME)return;const E=ev(h);
 if(t==1&&m.length==5){if(!E.c[sd])E.c[sd]=[m[3]>>>0,m[4]>>>0]}
 else if(t==2&&m.length==5){if(!E.s[sd])E.s[sd]=[m[3]>>>0,m[4]>>>0]}
 else if(t==3&&m.length==6){const q=m[3],c=m[4];if(q>=0&&q<200&&c>=0&&c<=2&&m[5]>=0&&m[5]<=1e6&&!E.a[q])E.a[q]=[sd,c,m[5]]}
 else if(t==4&&m.length==3)E.r[sd]=1};
const commitOf=(h,sd,a,b)=>szSha(`szp|${CODE}|${h}|${sd}|${a}|${b}`);
const skey=()=>'szp_'+CODE+'_'+hand;
const fail=msg=>{dead=msg;over=1;busy=0;phase='dead';render()};
function pump(){if(!NET||pumping||dead)return;pumping=1;try{for(let go=1;go;){go=0;
 if(phase=='deal'){const E=ev(hand);
  if(E.c[ME]&&E.c[1-ME]&&!E.s[ME]){if(!mySeed){try{mySeed=JSON.parse(sessionStorage.getItem(skey()))}catch(e){}}
   if(!mySeed){fail('Partie nicht fortsetzbar (Karten dieser Hand verloren)');break}
   E.s[ME]=[mySeed[0],mySeed[1]];emit([2,hand,ME,mySeed[0],mySeed[1]]);go=1}
  if(E.s[0]&&E.s[1]){for(const sd of[0,1]){const c=E.c[sd];if(c){const x=commitOf(hand,sd,E.s[sd][0],E.s[sd][1]);if(x[0]!=c[0]||x[1]!=c[1]){fail('Der Gegner hat beim Mischen geschummelt. Die Partie wird abgebrochen.');return}}}
   deck=szDeck(E.s[0][0]^E.s[1][0],E.s[0][1]^E.s[1][1],0x9E3779B9,1);deal();go=1}}
 else if(phase=='play'&&!busy&&!over){const a=ev(hand).a[aseq];if(a&&a[0]==cur){aseq++;doAct(['f','c','r'][a[1]],a[2]);go=1}}
 else if(phase=='next'){const E=ev(hand);if(E.r[0]&&E.r[1]){newHand();go=1}}}}finally{pumping=0}}

function newHand(){
hand++;btn=1-btn;board=[];bet=[0,0];tot=[0,0];acted=[0,0];street=0;over=0;reveal=0;res='';hn=['',''];act=['',''];hl=null;rs=null;seen.clear();aseq=0;readyMe=0;
const[sb,bb]=lv();lastInc=bb;
if(!NET){deck=shuf([...Array(52).keys()]);return deal()}
hole=[[],[]];phase='deal';busy=1;mySeed=null;const E=ev(hand);
if(!E.c[ME]){const r=crypto.getRandomValues(new Uint32Array(2));mySeed=[r[0],r[1]];try{sessionStorage.setItem(skey(),JSON.stringify(mySeed))}catch(e){}
 const c=commitOf(hand,ME,mySeed[0],mySeed[1]);E.c[ME]=[c[0],c[1]];emit([1,hand,ME,c[0],c[1]])}
render();pump()}

function deal(){
hole=[[deck.pop(),deck.pop()],[deck.pop(),deck.pop()]];
const[sb,bb]=lv();lastInc=bb;post(btn,sb);post(1-btn,bb);cur=btn;
busy=0;phase='play';if(settle()){busy=1;render();lt(adv,900)}else turnStart()}

function adv(){
busy=0;bet=[0,0];acted=[0,0];lastInc=lv()[1];street++;act=['',''];
if(street==1)board.push(deck.pop(),deck.pop(),deck.pop());else if(street<4)board.push(deck.pop());
render();
if(street>=4){busy=1;return lt(showdown,900)}
if(stack[0]==0||stack[1]==0){busy=1;return lt(adv,1000)}
cur=1-btn;turnStart()}

function turnStart(){render();if(vsC&&cur==1)later(ai,650+R(650));else if(NET)pump()}

function doAct(a,to){
if(busy||over)return;
const i=cur,j=1-i,m=mx(),tc=m-bet[i],L=lim(i);
if(a=='r'&&!L.canR)a='c';
if(a=='f'){act[i]='Fold';return finish(j,'fold',i)}
if(a=='c'){const p=Math.min(tc,stack[i]);post(i,p);acted[i]=1;act[i]=tc==0?'Check':'Call '+p+(stack[i]==0?' · All-in':'')}
else{to=Math.max(L.lo,Math.min(to,L.hi));const inc=to-m;post(i,to-bet[i]);if(inc>=lastInc)lastInc=inc;acted[i]=1;acted[j]=0;act[i]=(m==0?'Bet ':'Raise auf ')+to+(stack[i]==0?' · All-in':'')}
rs=null;
if(settle()){busy=1;render();lt(adv,850);return}
cur=j;turnStart()}
// Eingabe des Spielers: online geht jede Aktion erst über das Ereignis-Log
function play(a,to){if(busy||over)return;if(!NET)return doAct(a,to);if(cur!=ME||phase!='play')return;
const E=ev(hand);if(E.a[aseq])return;const c=a=='f'?0:a=='c'?1:2,x=c==2?Math.max(0,Math.round(to)):0;E.a[aseq]=[ME,c,x];emit([3,hand,ME,aseq,c,x]);pump()}

function showdown(){
busy=0;reveal=1;const b=[0,1].map(i=>PK.best([...hole[i],...board])),d=PK.cmp(b[0].v,b[1].v),w=d>0?0:d<0?1:-1;
hn=b.map(x=>PK.name(x.v));hl=new Set(w<0?[...b[0].cards,...b[1].cards]:b[w].cards);finish(w,'sd')}

function finish(w,mode,f){
if(over)return;over=1;if(NET)phase='next';const P=pot(),n=i=>names[i];
if(w<0){stack[0]+=P/2;stack[1]+=P/2}else stack[w]+=P;
if(mode=='fold')res=`${n(f)} ${quit(f)} aus.<br><b>${n(w)} ${wins(w)} ${P}</b>`;
else if(w<0)res=`<b>Unentschieden</b> · der Pot (${P}) wird geteilt<br>${hn[0]}`;
else res=`<b>${n(w)} ${wins(w)} ${P}</b> mit ${hn[w]}<br>${n(1-w)}: ${hn[1-w]}`;
render();
if(stack[0]<=0||stack[1]<=0){mEnd=1;if(ff)pendEnd=1;else later(matchEnd,1700)}else if(NET)pump()}

function matchEnd(){const w=stack[0]>0?0:1;
if(!NET)return duelEnd(w,{review:true,sub:'Nach '+hand+(hand==1?' Hand':' Händen'),stats:[[names[0],stack[0]],[names[1],stack[1]]]});
endScreen({kind:w==ME?'win':'lose',emoji:w==ME?'🏆':'💸',title:w==ME?'Du hast gewonnen!':'Gegner gewinnt',sub:'Nach '+hand+(hand==1?' Hand':' Händen'),stats:[['Du',stack[ME]],['Gegner',stack[1-ME]]],review:true})}

function ai(){
const i=1,m=mx(),tc=m-bet[i],P=pot(),L=lim(i),e=PK.eq(hole[i],board,[70,150,280][D])+(Math.random()*2-1)*[.22,.07,.025][D],po=tc/(P+tc),bl=Math.random()<[.03,.07,.12][D];
const sz=f=>{let t=m+Math.round(f*(P+tc)/5)*5;if(t<L.lo)t=L.lo;if(t>(bet[i]+stack[i])*.6)t=L.hi;return Math.min(t,L.hi)};
const rt=street==0?[.7,.62,.6][D]:[.78,.7,.68][D];
if(tc==0){if(L.canR&&(e>rt||(bl&&e<.5&&street>0)))doAct('r',sz(e>.88?.9:e>rt+.08?.65:.45));else doAct('c')}
else{if(L.canR&&(e>rt+.12||(D==2&&bl&&e>.4&&e<.6&&tc<P*.5)))doAct('r',sz(e>.9?1:.7));
else if(e>=po*1.2+[-.03,.02,.04][D])doAct('c');else doAct('f')}}

function ctl(){
const c=$('div','pkct');
if(mEnd||dead)return c;
if(NET&&phase=='deal'){c.append($('div','hint','Karten werden gemeinsam gemischt …'));return c}
if(over){if(!NET){const b=$('button','start','Nächste Hand ▶');b.onclick=newHand;c.append(b);return c}
 if(readyMe){c.append($('div','hint','Warte auf den Gegner …'));return c}
 const b=$('button','start','Nächste Hand ▶');b.onclick=()=>{if(readyMe)return;readyMe=1;ev(hand).r[ME]=1;emit([4,hand,ME]);render();pump()};
 if(ev(hand).r[1-ME])c.append($('div','hint','Der Gegner ist bereit.'));c.append(b);return c}
if(busy)return c;
if(vsC&&cur==1){c.append($('div','hint','Computer überlegt …'));return c}
if(NET&&cur!=ME){c.append($('div','hint','Gegner ist dran …'));return c}
const i=cur,tc=mx()-bet[i],L=lim(i);
if(rs!=null){
const p=$('div','pkrs'),txt=()=>`${mx()==0?'Setzen':'Erhöhen'} auf <b>${rs}</b>`,lab=$('div','pkrl',txt()),sl=$('input'),q=$('div','pkq'),g=$('div','pkgo');
sl.type='range';sl.min=L.lo;sl.max=L.hi;sl.step=5;sl.value=rs;sl.setAttribute('aria-label','Betrag');
const set=v=>{rs=v>=L.hi?L.hi:Math.max(L.lo,Math.min(L.hi,Math.round(v/5)*5));sl.value=rs;lab.innerHTML=txt()};
sl.oninput=()=>{rs=+sl.value;lab.innerHTML=txt()};
[['Min',L.lo],['½ Pot',mx()+(pot()+tc)/2],['Pot',mx()+pot()+tc],['All-in',L.hi]].forEach(([t,v])=>{const b=$('button',0,t);b.onclick=()=>set(v);q.append(b)});
const no=$('button','sm','Abbrechen'),ok=$('button','r','Bestätigen');no.onclick=()=>{rs=null;render()};ok.onclick=()=>play('r',rs);g.append(no,ok);
p.append(lab,sl,q,g);c.append(p);return c}
if(tc>0){const f=$('button','f','Fold');f.onclick=()=>play('f');c.append(f)}
const k=$('button','c',tc==0?'Check':stack[i]<=tc?`All-in ${stack[i]}`:`Call ${tc}`);k.onclick=()=>play('c');c.append(k);
if(L.canR){const r=$('button','r',L.lo>=L.hi?`All-in ${L.hi}`:mx()==0?'Bet …':'Raise …');r.onclick=()=>{if(L.lo>=L.hi)play('r',L.hi);else{rs=L.lo;render()}};c.append(r)}
return c}

function render(){
if(ff)return;
const L=lv();bs.textContent=`Hand ${hand} · Blinds ${L[0]}/${L[1]}`+(NET?(netLost?' · ⚠ Verbindung verloren':connDown?' · ⚠ Verbinde …':!oppOn?' · ⚠ Gegner offline':''):'');
const bp=ME,tp=1-ME,up=p=>reveal||p==ME;
const fc=(c,k)=>{const s=c/13|0;return`<div class="pkcd${s==1||s==2?' rd':''}${hl?(hl.has(c)?' hl':' dm'):''}${nw(k)}"><b>${PK.RS[c%13]}</b><i>${PK.SU[s]}</i></div>`};
const pn=p=>`<div class="pkp${cur==p&&!over&&phase=='play'?' on':''}"><div class="pkh"><span class="pkn">${dot(p)}${names[p]}${p==btn?'<em class="pkd" title="Dealer und Small Blind">D</em>':''}</span><span class="pks">🪙 ${stack[p]}</span></div><div class="pkr"><div class="pkcs">${hole[p].map(c=>up(p)?fc(c,'u'+p+'_'+c):`<div class="pkcd bk${nw('d'+p+'_'+c)}"></div>`).join('')}</div><div class="pkx">${bet[p]?`<span class="pkbt">Einsatz ${bet[p]}</span>`:''}${act[p]?`<span class="pka">${act[p]}</span>`:''}</div></div></div>`;
const sn=['Preflop','Flop','Turn','River','Showdown'];
const tb=`<div class="pkt"><div class="pkpot">Pot <b>${over?'–':pot()}</b></div><div class="pkbd">${[0,1,2,3,4].map(k=>board[k]!=null?fc(board[k],'b'+board[k]):'<div class="pkcd em"></div>').join('')}</div><div class="pkmsg">${dead?dead:over?res:sn[Math.min(street,4)]}</div></div>`;
box.innerHTML=pn(tp)+tb+pn(bp);box.append(ctl())}

if(NET){
 NET.h=m=>{if(m.t=='hi'){oppOn=!!m.opp;connDown=0;netLost=0;const mv=(m.moves||[]).filter(Array.isArray),have=new Set(mv.map(x=>x.join(',')));mine.forEach(x=>{if(!have.has(x.join(',')))NET.send({t:'mv',m:x})});mv.forEach(x=>rx(x,0))}
 else if(m.t=='mv')rx(m.m,1);else if(m.t=='opp')oppOn=!!m.on;else if(m.t=='off')connDown=1;else if(m.t=='gone'||m.t=='err')netLost=1;
 render();pump()};
 ff=1;(o.pre||[]).forEach(x=>rx(x,0));newHand();pump();ff=0;render();if(pendEnd){pendEnd=0;later(matchEnd,600)}
}else newHand()}


HELP['Poker']={z:'Gewinne alle Chips deines Gegners. In jeder Hand bekommst du zwei Karten und baust mit den fünf Gemeinschaftskarten die beste Fünf-Karten-Hand. Wer am Ende die bessere Hand hat oder als Einziger nicht aussteigt, gewinnt den Pot.',
s:['Beide zahlen Blinds: der Dealer (Chip „D“) den Small Blind, der andere den Big Blind. Jeder bekommt zwei verdeckte Karten.','Es folgt die erste Setzrunde (Preflop). Danach liegen drei Karten offen (Flop), dann eine vierte (Turn) und eine fünfte (River), jeweils mit einer Setzrunde.','Du kannst aussteigen (Fold), schieben (Check, wenn nichts zu zahlen ist), mitgehen (Call) oder erhöhen (Bet oder Raise).','Nach der letzten Runde werden die Karten aufgedeckt (Showdown). Die bessere Hand gewinnt den Pot, bei Gleichstand wird er geteilt. Die Karten der Gewinnerhand leuchten gelb.','Wer alle Chips verliert, hat verloren. Jeder startet mit 1000 Chips.'],
k:'Tippe auf die Knöpfe unter dem Tisch. Bei „Raise“ stellst du den Betrag mit dem Regler ein. „Min“, „½ Pot“, „Pot“ und „All-in“ springen direkt dorthin.',
p:['Rangfolge von oben nach unten: Straight Flush (fünf Karten in Folge in einer Farbe), Vierling, Full House (Drilling und Paar), Flush (fünf Karten einer Farbe), Straße (fünf in Folge), Drilling, Zwei Paare, Ein Paar, Hohe Karte.','Bei gleicher Kategorie entscheiden die höheren Karten. Das Ass zählt hoch, in der Straße A-2-3-4-5 aber auch niedrig.','All-in: Wer nicht genug Chips zum Mitgehen hat, geht mit allen Chips mit. Ein Einsatz, den der Gegner nicht bezahlen kann, geht zurück.','Die Blinds steigen mit der Zeit, damit das Spiel nicht ewig dauert. Der Dealer wechselt jede Hand.'],
o:['Gegner: gegen den Computer oder Online. Online erstellt einer ein Spiel und gibt den 5-stelligen Code weiter, der andere gibt ihn bei „Beitreten“ ein. Die Blind-Geschwindigkeit stellt der Ersteller ein. Die Karten werden von beiden Geräten gemeinsam gemischt, keiner kann sie beeinflussen. Nach jeder Hand drückt jeder „Nächste Hand“.','Computer-Stärke (nur gegen den Computer): Leicht spielt unvorsichtig und macht Fehler, Mittel rechnet seine Gewinnchancen aus, Schwer spielt zusätzlich mit Bluffs und passenden Einsätzen.','Blinds steigen: Wie viele Hände bis zur nächsten Blind-Stufe vergehen (Langsam 12, Normal 8, Schnell 5).'],
t:['Starke Starthände sind Paare und hohe Karten wie Ass-König.','Wenn du nichts zahlen musst, ist Check kostenlos.','Gegen den Computer lohnt sich ab und zu ein Bluff, wenn er schnell aussteigt.']};
if(typeof THUMBS!='undefined')THUMBS['poker']='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCBzbGljZSI+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJmIiBjeD0iLjUiIGN5PSIuNDIiIHI9Ii44Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMyMmEwNmIiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwNTNhMjgiLz48L3JhZGlhbEdyYWRpZW50PjxmaWx0ZXIgaWQ9InMiIHg9Ii0yMCUiIHk9Ii0yMCUiIHdpZHRoPSIxNDAlIiBoZWlnaHQ9IjE1MCUiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSI4IiBzdGREZXZpYXRpb249IjgiIGZsb29kLW9wYWNpdHk9Ii40NSIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iNjQwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNmKSIvPjxlbGxpcHNlIGN4PSIzMjAiIGN5PSIyMTAiIHJ4PSIyOTAiIHJ5PSIxNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xNCIgc3Ryb2tlLXdpZHRoPSI2Ii8+PGcgZm9udC1mYW1pbHk9InVpLXJvdW5kZWQsc3lzdGVtLXVpLHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI5MDAiPjxnIGZpbHRlcj0idXJsKCNzKSIgdHJhbnNmb3JtPSJyb3RhdGUoLTEzIDI0MCAyMzApIj48cmVjdCB4PSIxNTAiIHk9IjgwIiB3aWR0aD0iMTcwIiBoZWlnaHQ9IjIzOCIgcng9IjE4IiBmaWxsPSIjZmZmIi8+PHRleHQgeD0iMTcyIiB5PSIxMzQiIGZvbnQtc2l6ZT0iNTIiIGZpbGw9IiMxYTFhMmUiPkE8L3RleHQ+PHRleHQgeD0iMjM2IiB5PSIyNDgiIGZvbnQtc2l6ZT0iMTA0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMWExYTJlIj7imaA8L3RleHQ+PC9nPjxnIGZpbHRlcj0idXJsKCNzKSIgdHJhbnNmb3JtPSJyb3RhdGUoMTEgMzYwIDIzMCkiPjxyZWN0IHg9IjI3MCIgeT0iODYiIHdpZHRoPSIxNzAiIGhlaWdodD0iMjM4IiByeD0iMTgiIGZpbGw9IiNmZmYiLz48dGV4dCB4PSIyOTIiIHk9IjE0MCIgZm9udC1zaXplPSI1MiIgZmlsbD0iI2Q2MjgzOSI+QTwvdGV4dD48dGV4dCB4PSIzNTYiIHk9IjI1NCIgZm9udC1zaXplPSIxMDQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNkNjI4MzkiPuKZpTwvdGV4dD48L2c+PC9nPjxnIGZpbHRlcj0idXJsKCNzKSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTIwIDMwMCkiPjxlbGxpcHNlIHJ4PSI1MiIgcnk9IjIwIiBjeT0iMjIiIGZpbGw9IiM3ZjFkMWQiLz48ZWxsaXBzZSByeD0iNTIiIHJ5PSIyMCIgY3k9IjEwIiBmaWxsPSIjYjkxYzFjIi8+PGVsbGlwc2Ugcng9IjUyIiByeT0iMjAiIGZpbGw9IiNlZjQ0NDQiLz48ZWxsaXBzZSByeD0iMzgiIHJ5PSIxMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjUiIHN0cm9rZS1kYXNoYXJyYXk9IjEwIDgiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTYwIDI1MCkiPjxlbGxpcHNlIHJ4PSI0NiIgcnk9IjE4IiBjeT0iMTAiIGZpbGw9IiMxZTNhOGEiLz48ZWxsaXBzZSByeD0iNDYiIHJ5PSIxOCIgZmlsbD0iIzNiODJmNiIvPjxlbGxpcHNlIHJ4PSIzMyIgcnk9IjExIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWRhc2hhcnJheT0iOSA3Ii8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExMCAzMjApIj48ZWxsaXBzZSByeD0iNDYiIHJ5PSIxOCIgY3k9IjEwIiBmaWxsPSIjMTQ1MzJkIi8+PGVsbGlwc2Ugcng9IjQ2IiByeT0iMTgiIGZpbGw9IiMyMmM1NWUiLz48ZWxsaXBzZSByeD0iMzMiIHJ5PSIxMSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjUiIHN0cm9rZS1kYXNoYXJyYXk9IjkgNyIvPjwvZz48L2c+PC9zdmc+';
registerGame({"id": "poker", "n": "Poker", "i": "♠️", "cat": "Online", "c": ["#065f46", "#14532d"], "fl": "", "pl": "1–2", "rules": "Texas Hold'em im Duell: Bilde mit deinen zwei Karten und den fünf Gemeinschaftskarten die beste Hand. Setze, erhöhe oder steige aus, bis einer alle Chips hat. Gegen den Computer oder online per Raumcode gegen ein anderes Gerät.", "o": [["m", "Gegner", [["Computer", 1], ["Online", 3]]], ["d", "Computer-Stärke", [["Leicht", 0], ["Mittel", 1], ["Schwer", 2]], 1], ["l", "Blinds steigen", [["Langsam", 12], ["Normal", 8], ["Schnell", 5]], 1]],f:poker});
