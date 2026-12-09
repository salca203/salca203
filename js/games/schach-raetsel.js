
// Schach-Rätsel: Matt in 1, 2 oder 3 Zügen. Jede Aufgabe ist mit einer Schach-Engine geprüft (Matt erzwingbar, nicht schneller möglich).
// Jeder Zug, der das Matt erzwingt, zählt. Der Gegner verteidigt sich so lange wie möglich.
(function(){
if(!document.getElementById('srcss')){const st=document.createElement('style');st.id='srcss';st.textContent=`
.srw.pop .sq.lm .cpc{animation:srpop .2s ease-out}
@keyframes srpop{from{scale:1.18}}
@keyframes srsh{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.chbd.srsh{animation:srsh .4s}
.srp .chav{background:#3a3733;font-size:24px}
.srp .chnm{white-space:normal}
.srt{display:block;font-weight:800;font-size:17px;line-height:1.25}
.srd{display:block;font-weight:600;font-size:14px;line-height:1.4;color:#c8c7c5;margin-top:3px}
.srp.ok{border-left-color:#81b64c;background:#33402a}
.srp.no{border-left-color:#ef476f;background:#47292f}
.srpk{display:flex;gap:8px;margin-top:6px;flex-wrap:wrap}
.srpk .chpbt{width:64px;height:64px}
.srn{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:min(100%,720px);margin:12px auto 0}
.srn button{width:32px;height:32px;border-radius:50%;background:#33295f;color:#fff;font-size:13px;font-weight:800}
.srn button.s1{background:#d97706}
.srn button.s2{background:#65a30d}
.srn button.s3{background:#16a34a}
.srn button.on{outline:3px solid var(--y);outline-offset:2px}
.srx{display:block;margin:12px auto 0;background:none;color:#a99bff;font-weight:700;font-size:15px;padding:8px 12px}
@media(max-aspect-ratio:5/4){.srw{--bd:min(calc(100vw - 54px),max(260px,calc(var(--dvh,100vh) - 440px)))}}
`;document.head.append(st)}

const SRE=(()=>{
const NJ=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],KJ=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],DG=[[1,1],[1,-1],[-1,1],[-1,-1]],OR=[[1,0],[-1,0],[0,1],[0,-1]];
const isW=c=>c>='A'&&c<='Z',own=(c,w)=>c!='.'&&(w?isW(c):!isW(c)),LET={k:'K',q:'D',r:'T',b:'L',n:'S'},FL='abcdefgh';
const sqn=i=>FL[i&7]+(8-(i>>3));
const att=(B,sq,byW)=>{const x=sq&7,y=sq>>3,pd=byW?1:-1,P=byW?'P':'p';
for(const dx of[-1,1]){const nx=x+dx,ny=y+pd;if(nx>=0&&nx<8&&ny>=0&&ny<8&&B[ny*8+nx]==P)return true}
const N=byW?'N':'n';for(const[a,c]of NJ){const nx=x+a,ny=y+c;if(nx>=0&&nx<8&&ny>=0&&ny<8&&B[ny*8+nx]==N)return true}
const K=byW?'K':'k';for(const[a,c]of KJ){const nx=x+a,ny=y+c;if(nx>=0&&nx<8&&ny>=0&&ny<8&&B[ny*8+nx]==K)return true}
const Q=byW?'Q':'q',Rk=byW?'R':'r',Bp=byW?'B':'b';
for(const[a,c]of OR){let nx=x+a,ny=y+c;while(nx>=0&&nx<8&&ny>=0&&ny<8){const p=B[ny*8+nx];if(p!='.'){if(p==Q||p==Rk)return true;break}nx+=a;ny+=c}}
for(const[a,c]of DG){let nx=x+a,ny=y+c;while(nx>=0&&nx<8&&ny>=0&&ny<8){const p=B[ny*8+nx];if(p!='.'){if(p==Q||p==Bp)return true;break}nx+=a;ny+=c}}
return false};
const chk=(B,w)=>{const k=B.indexOf(w?'K':'k');return k<0?false:att(B,k,!w)};
const gen=(B,w)=>{const m=[];for(let i=0;i<64;i++){const p=B[i];if(!own(p,w))continue;const x=i&7,y=i>>3,t=p.toLowerCase();
const add=(nx,ny)=>{if(nx<0||nx>7||ny<0||ny>7)return 0;const j=ny*8+nx,q=B[j];if(q!='.'){if(!own(q,w))m.push([i,j]);return 0}m.push([i,j]);return 1};
if(t=='p'){const d=w?-1:1,ny=y+d,pr=w?0:7;if(ny>=0&&ny<8){const push=(j)=>{if(ny==pr)for(const c of'qrbn')m.push([i,j,c]);else m.push([i,j])};
const j=ny*8+x;if(B[j]=='.'){push(j);if(y==(w?6:1)&&B[j+d*8]=='.')m.push([i,j+d*8])}
for(const dx of[-1,1]){const nx=x+dx;if(nx<0||nx>7)continue;const k=ny*8+nx,q=B[k];if(q!='.'&&!own(q,w))push(k)}}}
else if(t=='n')NJ.forEach(([a,c])=>add(x+a,y+c));
else if(t=='k')KJ.forEach(([a,c])=>add(x+a,y+c));
else{const D=[];if(t!='b')D.push(...OR);if(t!='r')D.push(...DG);for(const[a,c]of D){let k=1;while(add(x+a*k,y+c*k))k++}}}
return m};
const dom=(B,m)=>{const f=m[0],t=m[1],p=B[f],u=[f,p,t,B[t]];B[t]=m[2]?(isW(p)?m[2].toUpperCase():m[2]):p;B[f]='.';return u};
const und=(B,u)=>{B[u[0]]=u[1];B[u[2]]=u[3]};
const legal=(B,w)=>{const r=[];for(const m of gen(B,w)){const u=dom(B,m);if(!chk(B,w))r.push(m);und(B,u)}return r};
const hasMove=(B,w)=>{for(const m of gen(B,w)){const u=dom(B,m),ok=!chk(B,w);und(B,u);if(ok)return true}return false};
// Spieler w am Zug kann in höchstens n Zügen erzwungen mattsetzen
function wins(B,w,m,n){const u=dom(B,m);let r;try{const d=!w,ck=chk(B,d);
if(n==1){r=ck&&!hasMove(B,d)}
else{const rep=legal(B,d);if(!rep.length)r=ck;else{r=true;for(const rm of rep){const u2=dom(B,rm),ok=canMate(B,w,n-1);und(B,u2);if(!ok){r=false;break}}}}
}finally{und(B,u)}return r}
function canMate(B,w,n){for(const m of legal(B,w))if(wins(B,w,m,n))return true;return false}
const mateLen=(B,w,mx)=>{for(let n=1;n<=mx;n++)if(canMate(B,w,n))return n;return 0};
// Beste Verteidigung des Gegners d (Angreifer w): Zug mit der längsten Matt-Distanz
function defend(B,w,n,prefer){const d=!w,rep=legal(B,d);let best=null,bk=-1;for(const rm of rep){const u=dom(B,rm),k=mateLen(B,w,n-1);und(B,u);const pf=prefer&&rm[0]==prefer[0]&&rm[1]==prefer[1]&&(rm[2]||'')==(prefer[2]||'')?.5:0;if(k+pf>bk){bk=k+pf;best=rm}}return best}
function san(B,m,w){const[f,t,pr]=m,p=B[f],T=p.toLowerCase(),cap=B[t]!='.';let s;
if(T=='p')s=(cap?FL[f&7]+'x':'')+sqn(t)+(pr?'='+LET[pr]:'');
else{s=LET[T];const o=legal(B,w).filter(q=>q[0]!=f&&q[1]==t&&B[q[0]]==p);
if(o.length){const sf=o.some(q=>(q[0]&7)==(f&7)),sr=o.some(q=>(q[0]>>3)==(f>>3));s+=!sf?FL[f&7]:!sr?String(8-(f>>3)):FL[f&7]+(8-(f>>3))}
s+=(cap?'x':'')+sqn(t)}
const u=dom(B,m),d=!w;if(chk(B,d))s+=hasMove(B,d)?'+':'#';und(B,u);return s}
const parse=fen=>{const[pl,tn]=fen.split(' '),B=[];for(const c of pl){if(c=='/')continue;if(c>='1'&&c<='8')for(let i=0;i<+c;i++)B.push('.');else B.push(c)}return{B,w:tn=='w'}};
const uci=m=>sqn(m[0])+sqn(m[1])+(m[2]||'');
const fromUci=(B,w,s)=>legal(B,w).find(m=>uci(m)==s);
return{att,chk,gen,dom,und,legal,hasMove,wins,canMate,mateLen,defend,san,parse,uci,fromUci,sqn}})();


const SR_P=[["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w - - 0 1",1,"h5f7","schaefer","Schäfermatt"],["rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b - - 0 1",1,"d8h4","narren","Narrenmatt"],["6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",1,"d1d8","grundreihe","Grundreihenmatt"],["6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",1,"g5f7","ersticktes","Ersticktes Matt"],["7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",1,"g1g7","damekoenig","Dame und König"],["N7/8/2P2p2/k7/n4r2/2b5/PPP3p1/1K4n1 b - - 0 1",1,"f4f1","grundreihe",""],["7k/5ppp/1R6/8/8/K7/2P5/R5B1 w - - 0 1",1,"b6b8","grundreihe",""],["k7/n7/2p3p1/p2q4/8/1N5b/5PP1/7K b - - 0 1",1,"d5g2","matt_D",""],["1k6/ppp5/pP6/8/5Q1K/4Pp2/8/R7 w - - 0 1",1,"f4f8","grundreihe",""],["B5k1/5ppR/7p/8/3Q2P1/6K1/5P2/8 w - - 0 1",1,"d4g7","matt_D",""],["6k1/3p2bp/6Rp/8/8/1K6/3rR3/QN6 w - - 0 1",1,"a1g7","matt_D",""],["2k5/P7/8/3Q3P/8/5K1R/8/4R3 w - - 0 1",1,"e1c1","matt_T",""],["7k/8/8/8/8/8/1R6/R5K1 w - - 0 1",2,"b2b7 h8g8 a1a8","leiter","Leitermatt"],["7k/5ppp/N7/8/b7/8/2R5/K7 w - - 0 1",2,"c2c8 a4e8 c8e8","grundreihe",""],["r1QB4/8/8/5P2/8/6K1/k7/8 w - - 0 1",2,"c8c2 a2a3 d8e7","matt_L",""],["3k3b/8/2n4b/8/B7/4P3/PPP4p/KR3r2 b - - 0 1",2,"f1b1 a1b1 h2h1q","grundreihe",""],["1N4k1/8/4R3/3B4/2p5/8/2K5/4R3 w - - 0 1",2,"e6e7 g8h8 e1h1","matt_T",""],["7k/1Q3p1p/8/7R/5K2/8/n7/8 w - - 0 1",2,"b7f7 a2b4 f7h7","matt_D",""],["8/1Pb5/5P1Q/B4k2/8/2K2N2/B2n4/8 w - - 0 1",2,"h6g5 f5e4 f3d2","matt_S",""],["6k1/6pp/3P4/8/R1PN4/8/7K/1Q6 w - - 0 1",2,"a4a8 g8f7 b1f5","matt_D",""],["q7/8/1p6/3bbNk1/8/8/5PPP/2n4K b - - 0 1",2,"d5g2 h1g1 c1e2","matt_S",""],["8/8/1R1N4/2P4k/8/b4K2/1P6/8 w - - 0 1",2,"d6f7 h5h4 b6h6","matt_T",""],["6k1/1Q4pp/P6p/2P5/7B/8/6P1/R1K5 w - - 0 1",2,"a6a7 g8h8 a7a8q","grundreihe",""],["4r3/8/2p4p/3p1P1k/q7/b1P5/1n6/K7 b - - 0 1",2,"a4b3 a1b1 e8e1","matt_T",""],["1k4b1/3q4/7K/8/8/4p3/8/4r3 b - - 0 1",2,"e1g1 h6h5 d7h7","leiter",""],["1n6/8/5R2/3Q2N1/k7/8/5K1N/8 w - - 0 1",2,"f6b6 a4a3 d5a5","leiter",""],["4N2k/b2Q1ppp/8/8/6P1/K7/8/8 w - - 0 1",3,"d7f7 a7c5 a3a4 c5f8 f7f8","grundreihe",""],["8/6N1/8/3BR2r/8/7k/5K2/8 w - - 0 1",3,"e5h5 h3g4 d5f3 g4f4 g7e6","matt_S",""],["3k4/7B/5b2/8/p1n2Q2/8/PPP4r/1K6 b - - 0 1",3,"h2h1 f4c1 c4d2 b1a1 h1c1","grundreihe",""],["2k5/B4R2/6B1/8/3P4/6N1/7K/8 w - - 0 1",3,"g6f5 c8d8 a7c5 d8e8 f7f8","matt_T",""],["7k/6p1/8/3b4/8/4Q3/2B5/6KN w - - 0 1",3,"e3e8 d5g8 e8h5 g8h7 h5h7","matt_D",""],["4q3/8/8/7k/8/8/4Rn1p/K3b3 b - - 0 1",3,"e8e2 a1b1 h2h1q b1c1 e1a5","matt_L",""],["7k/4P3/4B3/b7/7K/B7/1P6/2R5 w - - 0 1",3,"e7e8q h8h7 e8g8 h7h6 a3f8","matt_L",""],["5N1k/3P1ppp/2P5/8/4R3/5K2/1r3Q2/2N5 w - - 0 1",3,"f8g6 h7g6 d7d8q h8h7 e4h4","matt_T",""],["8/p7/8/4P2k/1K6/1P1N4/8/3R1Q2 w - - 0 1",3,"f1g2 a7a5 b4a5 h5h6 d1h1","leiter",""],["3k4/8/B2N4/7Q/7K/8/8/8 w - - 0 1",3,"d6c8 d8d7 h5e5 d7d8 e5e7","matt_D",""],["8/3q4/6k1/8/2r5/3P4/PPP5/K7 b - - 0 1",3,"d7d4 a2a3 c4c2 a1a2 d4b2","matt_D",""],["1B6/3q4/k7/6b1/8/3p1r2/5PpP/6K1 b - - 0 1",3,"d3d2 g1g2 d7h3 g2h1 d2d1q","grundreihe",""]];

const MT={
schaefer:['Schäfermatt','Dame und Läufer greifen f7 an, den schwächsten Punkt am Anfang, denn dort deckt nur der König. Ein Klassiker: Achte früh auf f7 und f2.'],
narren:['Narrenmatt','Das schnellste Matt im Schach: Mit f3 und g4 hat Weiß die Diagonale zu seinem eigenen König geöffnet, und die Dame sagt Matt.'],
ersticktes:['Ersticktes Matt','Die eigenen Figuren sperren den König ein, und ein Springer gibt Schach. Einen Springer kann man nicht blockieren, deshalb gibt es keine Rettung.'],
grundreihe:['Grundreihenmatt','Der König steht auf der hintersten Reihe, seine eigenen Bauern versperren die Fluchtfelder, und ein Turm oder eine Dame gibt Schach entlang der Reihe.'],
leiter:['Leitermatt','Zwei schwere Figuren schieben den König wie auf einer Leiter an den Rand: Die eine sperrt eine Reihe, die andere gibt Schach.'],
damekoenig:['Dame mit Königsstütze','Die Dame gibt Schach direkt neben dem König und wird vom eigenen König gedeckt. Der Gegner kann sie nicht schlagen.'],
doppelschach:['Doppelschach','Zwei Figuren geben gleichzeitig Schach. Dagegen hilft nur ein Königszug, Blocken oder Schlagen reicht nie.'],
matt_T:['Mattbild mit dem Turm','Der Turm gibt Schach, und alle Fluchtfelder des Königs sind besetzt oder bedroht.'],
matt_D:['Mattbild mit der Dame','Die Dame gibt Schach und kontrolliert gleichzeitig die Fluchtfelder. Dank der Deckung durch andere Figuren kann man sie nicht schlagen.'],
matt_L:['Mattbild mit dem Läufer','Der Läufer gibt Schach auf der Diagonale, die anderen Figuren nehmen dem König alle Felder.'],
matt_S:['Mattbild mit dem Springer','Der Springer gibt Schach, und kein Feld rund um den König ist mehr frei. Springerschach lässt sich nicht blockieren.'],
matt_B:['Mattbild mit dem Bauern','Der Bauer gibt Schach, und der König hat keine Fluchtfelder mehr.']};
const TIPS=['','Suche alle Schachgebote. Bei einem davon kann der König nirgends mehr hin, und nichts kann dazwischenziehen.',
'Welcher Zug nimmt dem König Fluchtfelder oder zwingt ihn auf ein bestimmtes Feld? Danach muss ein Matt in einem Zug folgen.',
'Denke rückwärts: Wie sieht das Mattbild aus? Dann suche Schachgebote und Züge, die dem König Fluchtfelder nehmen.'];
const hk=f=>{let h=7;for(const c of f)h=(h*31+c.charCodeAt(0))>>>0;return 'p'+h.toString(36)};
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const isW=c=>c>='A'&&c<='Z',FL='abcdefgh';

const dk=(off=0)=>{const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const curStreak=()=>{const t=ld('srday',{d:'',s:0,b:0});return t.d==dk()||t.d==dk(-1)?t.s||0:0};
window.srDaily={streak:curStreak,solved:()=>ld('srday',{d:''}).d==dk(),n:()=>dailyL()[0].n};
const dailyL=()=>{const d=new Date(),dn=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),g=[1,1,2,2,2,3,3][(d.getDay()+6)%7],pool=SR_P.filter(r=>r[1]==g),r=pool[dn%pool.length];return[{f:r[0],n:r[1],pv:r[2].split(' '),k:r[3],t:r[4],key:hk(r[0])}]};
function schachRaetsel(o){
const daily=o.n==9,mode=daily?0:(o.n||0),L=daily?dailyL():SR_P.map(r=>({f:r[0],n:r[1],pv:r[2].split(' '),k:r[3],t:r[4],key:hk(r[0])})).filter(p=>!mode||p.n==mode);
const dayDone=()=>{const t=ld('srday',{d:'',s:0,b:0}),td=dk();if(t.d!=td){t.s=t.d==dk(-1)?(t.s||0)+1:1;t.d=td;t.b=Math.max(t.b||0,t.s);sv('srday',t)}};
let prog=ld('sr',{});
const s=bar(()=>schachRaetsel(o)),wrap=$('div','chwrap srw'),mvs=$('div','chmv'),pt=$('div','chpl chpt on'),pb=$('div','chpl srp chpb'),bdw=$('div','chbd'),g=$('div','ch8'),bts=$('div','chbt'),nav=$('div','srn'),
bH=$('button','chb','💡 Tipp'),bR=$('button','chb','↶ Von vorn'),bS=$('button','chb','🏳️ Lösung'),bN=$('button','chb hbtn','➜ Weiter'),rx=$('button','srx','Sterne zurücksetzen');
bdw.append(g);bts.append(bH,bR,bS,bN);wrap.append(mvs,pt,bdw,pb,bts);app.append(wrap,nav,rx);if(daily){nav.hidden=true;rx.hidden=true}
let idx=Math.max(0,L.findIndex(p=>!prog[p.key])),P,B,w,turn,left,view,hist,sel,tg,last,busy,done,seen,mist,hnt,hstep,ply,onPV,hintMv,armSol=0,armRx=0;

const say=(emo,t,d,c)=>{pb.className='chpl srp chpb '+(c||'');pb.innerHTML='';const nm=$('div','chnm');nm.append($('span','srt',t));if(d)nm.append($('span','srd',d));pb.append($('div','chav',emo),nm)};
const sayAsk=()=>say('♟️',w?'Du spielst Weiß':'Du spielst Schwarz','Tippe eine Figur an und dann das Zielfeld. Noch '+left+(left==1?' Zug':' Züge')+' bis zum Matt.');
const head=()=>{pt.innerHTML='';const nm=$('div','chnm'),b=$('b',0,(w?'Weiß':'Schwarz')+' am Zug: Matt in '+P.n),sub=$('div','chcp','Noch '+left+(left==1?' Zug':' Züge'));
const best=prog[P.key]||0;sub.append($('i','chadv',best?'Bestwert '+stars(best):'Noch nicht gelöst'));if(daily)sub.append($('i','chadv','🔥 Serie: '+curStreak()));nm.append(b,sub);pt.append($('div','chav '+(w?'w':'b'),pcSvg(w?'K':'k')),nm)};
const navDraw=()=>{nav.innerHTML='';L.forEach((p,i)=>{const b=$('button','s'+(prog[p.key]||0)+(i==idx?' on':''),String(i+1));b.setAttribute('aria-label','Rätsel '+(i+1)+(prog[p.key]?', gelöst':''));b.onclick=()=>{if(!busy)load(i)};nav.append(b)});
s.textContent=daily?'Rätsel des Tages · Matt in '+P.n:'Matt in '+P.n+' · Rätsel '+(idx+1)+'/'+L.length};
const mvl=()=>{mvs.innerHTML='';if(!hist.length){mvs.append($('em',0,'Deine Züge erscheinen hier'));return}
let no=1;hist.forEach((m,i)=>{const white=(i%2==0)?w:!w;if(white)mvs.append($('b','chmn',no+'.'));else if(i==0){mvs.append($('b','chmn',no+'.'),$('span',0,'…'))}
mvs.append($('span',i==hist.length-1?'cu':'',m));if(!white)no++});mvs.scrollLeft=mvs.scrollWidth};
let gl=null,pB=null;const draw=()=>{g.innerHTML='';const lg=SRE.legal(B,turn),hf=hintMv&&hstep>=2?hintMv:null,ck=SRE.chk(B,turn)?B.indexOf(turn?'K':'k'):-1;tg=sel!=null?lg.filter(m=>m[0]==sel):[];
for(let k=0;k<64;k++){const i=view?63-k:k,p=B[i],x=i&7,y=i>>3,t=tg.find(m=>m[1]==i);
const e=$('button','sq'+((x+y)%2?' dk':'')+(sel==i?' sl':'')+(t?(p!='.'?' tg cp':' tg'):'')+(last&&(last[0]==i||last[1]==i)?' lm':'')+(ck==i?' ck':'')+(hf&&(hf[0]==i||(hstep>=3&&hf[1]==i))?' ht':''));
e.setAttribute('aria-label',FL[x]+(8-y)+(p!='.'?' '+p:''));
if(p!='.')e.append($('b','cpc',pcSvg(p)));
if(k%8==0)e.append($('span','crk',String(8-y)));if(k>=56)e.append($('span','cfl',FL[x]));
e.onclick=()=>tap(i);g.append(e)}
if(gl&&!ZRM){const q=gl;gl=null;const sqE=i=>g.children[view?63-i:i],pcE=i=>sqE(i)?.querySelector('.cpc'),
slide=(f,t,lift)=>{const A=sqE(f),Z=sqE(t),pc=pcE(t);if(!A||!Z||!pc||!pc.animate)return;const a=A.getBoundingClientRect(),z=Z.getBoundingClientRect(),dx=a.left-z.left,dy=a.top-z.top;
Z.style.zIndex=lift?6:5;pc.animate([{transform:`translate(${dx}px,${dy}px) scale(${lift?1.1:1})`},{transform:'none'}],{duration:Math.round(Math.min(480,230+Math.hypot(dx,dy)/z.width*34)),easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>{Z.style.zIndex=''}};
const f=q[0],t=q[1],rev=q[2],o0=rev?t:f,o1=rev?f:t;
slide(f,t,1);
if(!rev&&pB&&pB[t]&&pB[t]!='.'){const Z=sqE(t),gh=$('b','cpc',pcSvg(pB[t]));gh.style.animation='none';gh.style.zIndex=1;Z.append(gh);gh.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.55)'}],{duration:260,delay:110,easing:'ease-in',fill:'both'}).onfinish=()=>gh.remove()}
if(rev&&B[f]&&B[f]!='.'){pcE(f)?.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],{duration:300,delay:120,easing:'ease-out',fill:'backwards'})}
if(/[kK]/.test(B[rev?o0:o1]||'')&&Math.abs(o0-o1)==2&&(o0>>3)==(o1>>3)){const rf=o1>o0?(o0&~7)|7:(o0&~7),rt=(o0+o1)/2;rev?slide(rt,rf):slide(rf,rt)}}
pB=Array.from(B)};
const load=i=>{idx=i;P=L[i];const q=SRE.parse(P.f);B=q.B;w=q.w;turn=w;left=P.n;view=w?0:1;hist=[];sel=null;tg=[];last=null;busy=0;done=0;seen=0;mist=0;hnt=0;hstep=0;ply=0;onPV=1;hintMv=null;armSol=0;bS.textContent='🏳️ Lösung';bN.disabled=true;
head();navDraw();draw();mvl();sayAsk()};
const resetPos=()=>{const q=SRE.parse(P.f);B=q.B;turn=w;left=P.n;hist=[];sel=null;last=null;ply=0;onPV=1;hintMv=null;hstep=0;head();draw();mvl();sayAsk()};
const pop=()=>{wrap.classList.add('pop');later(()=>wrap.classList.remove('pop'),260)};
const shake=()=>{bdw.classList.remove('srsh');void bdw.offsetWidth;bdw.classList.add('srsh')};

const askPromo=c=>{pb.className='chpl srp chpb';pb.innerHTML='';const nm=$('div','chnm'),row=$('div','srpk');nm.append($('span','srt','Wähle die neue Figur'));
c.forEach(m=>{const b=$('button','chpbt',pcSvg(w?m[2].toUpperCase():m[2]));b.setAttribute('aria-label',{q:'Dame',r:'Turm',b:'Läufer',n:'Springer'}[m[2]]);b.onclick=()=>move(m);row.append(b)});nm.append(row);pb.append($('div','chav','👑'),nm)};
const tap=i=>{if(busy||done||seen)return;if(sel==null&&B[i]=='.')return;const lg=SRE.legal(B,turn),cand=sel!=null?lg.filter(m=>m[0]==sel&&m[1]==i):[];
if(cand.length){if(cand.length>1){askPromo(cand);return}move(cand[0]);return}
if(B[i]!='.'&&(turn?isW(B[i]):!isW(B[i]))&&i!=sel)sel=i;else sel=null;sayAsk();draw()};

const move=m=>{busy=1;const sanS=SRE.san(B,m,w),ok=SRE.wins(B,w,m,left),u=SRE.dom(B,m),pl=last,d=!w,ck=SRE.chk(B,d),has=SRE.hasMove(B,d);
if(onPV&&SRE.uci(m)!=P.pv[ply])onPV=0;
last=m;sel=null;turn=d;hintMv=null;hstep=0;hist.push(sanS);pop();gl=[m[0],m[1]];draw();mvl();
if(ck&&!has){win();return}
if(ok){say('✅','Richtig!','Der Gegner verteidigt sich …','ok');later(reply,750);return}
mist++;shake();
say(!ck&&!has?'🤝':'❌',!ck&&!has?'Patt!':'Das reicht nicht',!ck&&!has?'Der Gegner kann nicht ziehen, steht aber nicht im Schach: Das ist Remis, kein Matt. Der Zug wird zurückgenommen.':'Mit diesem Zug kann der Gegner dem Matt entkommen. Der Zug wird zurückgenommen.','no');
later(()=>{SRE.und(B,u);hist.pop();last=pl;turn=w;gl=[m[1],m[0],1];draw();mvl();busy=0;sayAsk()},1700)};
const reply=()=>{const pref=onPV?SRE.fromUci(B,!w,P.pv[ply+1]||''):null,dm=SRE.defend(B,w,left,pref),sd=SRE.san(B,dm,!w);SRE.dom(B,dm);last=dm;turn=w;left--;ply+=2;hist.push(sd);head();pop();gl=[dm[0],dm[1]];draw();mvl();busy=0;
say('🤖','Gegner: '+sd,'Noch '+left+(left==1?' Zug':' Züge')+' bis zum Matt. Finde den nächsten Zug!')};
const win=()=>{done=1;busy=0;const pen=mist+hnt,st=pen==0?3:pen<=2?2:1,t=MT[P.k]||MT.matt_T;prog[P.key]=Math.max(prog[P.key]||0,st);sv('sr',prog);if(daily)dayDone();
say('♚','Schachmatt! '+stars(st),(P.t&&MT[P.k]&&P.t!=t[0]?P.t+': ':'')+t[0]+'. '+t[1]+(pen?' ('+(mist?mist+' Fehler':'')+(mist&&hnt?', ':'')+(hnt?hnt+(hnt==1?' Tipp':' Tipps'):'')+')':''),'ok');
bN.disabled=false;head();navDraw();if(daily){const sd=pb.querySelector('.srd'),c=curStreak();if(sd)sd.textContent+=' 🔥 Serie: '+c+(c==1?' Tag':' Tage')+'.'}};

bH.onclick=()=>{if(busy||done||seen)return;hstep=Math.min(3,hstep+1);
if(hstep==1){say('💡','Denkanstoß',TIPS[Math.min(3,left)]);return}
if(!hintMv){const pv=onPV?SRE.fromUci(B,w,P.pv[ply]||''):null;hintMv=pv&&SRE.wins(B,w,pv,left)?pv:SRE.legal(B,w).find(m=>SRE.wins(B,w,m,left))}
hnt++;say('💡',hstep==2?'Bewege diese Figur':'Das ist der Zug',hstep==2?'Die markierte Figur gehört zum Matt. Wohin muss sie ziehen?':'Die beiden markierten Felder zeigen den Zug.');sel=null;draw()};
bR.onclick=()=>{if(busy)return;if(done||seen)load(idx);else resetPos()};
bS.onclick=()=>{if(busy||done||seen)return;if(!armSol){armSol=1;bS.textContent='Sicher?';later(()=>{armSol=0;bS.textContent='🏳️ Lösung'},2500);return}
armSol=0;bS.textContent='🏳️ Lösung';resetPos();seen=1;busy=1;const mv=P.pv.slice();let i=0;say('🏳️','Die Lösung','Schau dir die Züge an.');
const step=()=>{if(i>=mv.length){busy=0;bN.disabled=false;const t=MT[P.k]||MT.matt_T;say('🏳️','So geht es: '+hist.join(' '),t[0]+'. '+t[1]);return}
const wt=(i%2==0)?w:!w,m=SRE.fromUci(B,wt,mv[i]);hist.push(SRE.san(B,m,wt));SRE.dom(B,m);last=m;turn=!wt;i++;gl=[m[0],m[1]];draw();mvl();later(step,950)};later(step,600)};
const finish=()=>{const tot=L.reduce((a,p)=>a+(prog[p.key]||0),0);endScreen({kind:'win',emoji:'♟️',title:daily?'Rätsel des Tages gelöst!':'Alle Rätsel gelöst!',best:tot==L.length*3,sub:daily?'Komm morgen für das nächste Rätsel wieder. Deine Serie: '+curStreak()+(curStreak()==1?' Tag':' Tage')+'.':(mode?'Matt in '+mode:'Alle Aufgaben')+' geschafft. '+(tot==L.length*3?'Und alles mit 3 Sternen!':'Mit weniger Fehlern und Tipps bekommst du mehr Sterne.'),
stats:daily?[['Serie',curStreak()],['Sterne',tot+' von 3']]:[['Sterne',tot+' von '+L.length*3],['Rätsel',L.length]],againLabel:'↻ Nochmal von vorn',again:()=>{clear();schachRaetsel(o)}})};
bN.onclick=()=>{if(busy||!(done||seen))return;const nx=L.findIndex((p,i)=>i>idx&&!prog[p.key]);if(nx>=0){load(nx);return}
if(idx<L.length-1){load(idx+1);return}
if(L.every(p=>prog[p.key])){finish();return}load(L.findIndex(p=>!prog[p.key]))};
rx.onclick=()=>{if(!armRx){armRx=1;rx.textContent='Wirklich alle Sterne löschen?';later(()=>{armRx=0;rx.textContent='Sterne zurücksetzen'},2800);return}
armRx=0;rx.textContent='Sterne zurücksetzen';L.forEach(p=>{delete prog[p.key]});sv('sr',prog);head();navDraw()};
load(idx)}

(function(){const sq=(x,y,f)=>`<rect x="${x}" y="${y}" width="80" height="80" fill="${f}"/>`;let m='';for(let i=0;i<8;i++)for(let j=0;j<5;j++)if((i+j)%2)m+=sq(i*80,j*80,'rgba(255,255,255,.1)');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect width="640" height="400" fill="url(#b)"/>${m}<text x="320" y="215" text-anchor="middle" font-size="190" fill="#fff" font-family="system-ui,sans-serif" style="filter:drop-shadow(0 8px 10px #0007)">♚</text><text x="320" y="340" text-anchor="middle" font-size="58" font-weight="900" fill="#ffd166" font-family="system-ui,sans-serif">Matt in 3</text></svg>`;
THUMBS['schach-raetsel']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();

HELP['Schach-Rätsel']={z:'Finde den besten Zug! Du bekommst eine Schachstellung und musst den gegnerischen König in 1, 2 oder 3 Zügen schachmatt setzen, egal wie sich der Gegner wehrt.',
s:['Oben steht, wer am Zug ist und in wie vielen Zügen du mattsetzen sollst. Du spielst immer die Seite, die unten steht.','Tippe eine Figur an und dann das Zielfeld. Die Punkte zeigen, wohin die Figur ziehen darf.','Ist dein Zug richtig, antwortet der Gegner automatisch mit seiner besten Verteidigung. Dann bist du wieder dran.','Ist dein Zug falsch, wird er zurückgenommen und du darfst es noch einmal versuchen. Das kostet Sterne.','Bei Schachmatt erfährst du, welches Mattbild du gefunden hast, zum Beispiel Grundreihenmatt oder Ersticktes Matt.'],
k:'Antippen: erst die Figur, dann das Zielfeld. Die Zahlen unter dem Brett sind alle Rätsel der Stufe. Tippe eine Zahl, um dorthin zu springen. Grün heißt: mit 3 Sternen gelöst.',
p:['3 Sterne: ohne Fehler und ohne Tipp gelöst. 2 Sterne: ein oder zwei Fehler oder Tipps. 1 Stern: gelöst, aber mit mehr Hilfe.','Jeder Zug, der das Matt erzwingt, zählt. Du musst nicht die Musterlösung finden, nur sicher mattsetzen.','Vorsicht vor Patt: Kann der Gegner nicht ziehen, steht aber nicht im Schach, ist die Partie remis. Das ist kein Matt.','Der Gegner verteidigt sich so lange wie möglich.','Deine Sterne werden auf diesem Gerät gespeichert.'],
o:['Aufgabentyp: Matt in 1, Matt in 2, Matt in 3, alle gemischt oder das Rätsel des Tages. Das Tagesrätsel ist jeden Tag ein anderes (am Wochenanfang leichter, am Wochenende schwerer). Löst du es an aufeinanderfolgenden Tagen, wächst deine Serie.'],
t:['Suche zuerst alle Schachgebote. Bei Matt in 1 ist immer eins davon der Treffer.','Zähle die Fluchtfelder des Königs. Welche kannst du sperren?','Bei Matt in 2 und 3 ist der erste Zug oft ruhig oder ein Opfer. Denke vom Mattbild rückwärts.','Der Tipp-Knopf hilft in drei Stufen: erst ein Denkanstoß, dann die Figur, dann das Zielfeld.']};

registerGame({id:'schach-raetsel',n:'Schach-Rätsel',i:'♚',cat:'Puzzle',c:['#0f766e','#1e3a8a'],fl:'n',pl:'1',
rules:'Du bekommst eine Schachstellung und setzt den gegnerischen König in 1, 2 oder 3 Zügen matt, egal wie sich der Gegner wehrt. Tippe die Figur an, dann das Zielfeld. Falsche Züge werden zurückgenommen. Ohne Fehler und Tipp gibt es 3 Sterne. Am Ende lernst du das Mattbild kennen. Deine Sterne werden auf diesem Gerät gespeichert.',
o:[['n','Aufgabentyp',[['Matt in 1',1],['Matt in 2',2],['Matt in 3',3],['Alle gemischt',0],['Rätsel des Tages',9]]]],f:schachRaetsel});
})();

