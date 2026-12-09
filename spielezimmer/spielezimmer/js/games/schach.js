
// Schach: Rochade, En passant, Umwandlung, Zugliste, Tipp-Pfeil, Zug zurück (Chess.com-Look)
const PCS={
p:'<path class="f" d="M22.5 8.2a5.2 5.2 0 0 1 2.9 9.5c3.5 1.6 5.6 5.3 5.6 9.6 0 2.4-.6 4.4-1.4 6.2h3.4c.9 0 1.5.7 1.5 1.5V37H11.9v-1.9c0-.8.7-1.5 1.5-1.5h3.4c-.8-1.8-1.4-3.8-1.4-6.2 0-4.3 2.1-8 5.6-9.6a5.2 5.2 0 0 1 2.9-9.5z"/><path class="d" d="M16.8 33.6h11.4M18.4 19.2h8.2"/>',
r:'<path class="f" d="M12.5 37v-2.6c0-1 .8-1.8 1.8-1.8h16.4c1 0 1.8.8 1.8 1.8V37zM14.7 32.6l1.2-5.6h13.2l1.2 5.6zM16 27l.5-9.6h12L29 27zM13.2 17.4l.3-7.9H18v2.7h2.8V9.5h3.4v2.7H27V9.5h4.5l.3 7.9z"/><path class="d" d="M16.2 22.2h12.6M13.5 17.4h18"/>',
n:'<path class="f" d="M12 37c-.3-5.8 2.2-10 7-13-2 .1-3.7.9-5 2.3-1.3 1.1-2.6.5-3-.9-.5-1.8.6-4 2-6.200 1.2-1.900 2.200-3.700 2.600-6.300l.4-2.600 2.600 1.700c1.700-1.800 4.200-2.700 6.500-2.100 6.700 1.700 9.300 9.400 8.800 20-.1 2.800 0 5 .4 7.500z"/><circle cx="18.4" cy="15.6" r="1.15" fill="var(--pd)"/><path class="d" d="M12.4 22.3l2-.9M26.2 12.2c3 3 4.2 9 3.4 16.2"/>',
b:'<path class="f" d="M12 37v-1.9c0-.9.7-1.6 1.6-1.6h17.8c.9 0 1.6.7 1.6 1.6V37zM15.6 33.5c1.6-1.7 2.2-3.5 2.1-6.2h9.6c-.1 2.7.5 4.500 2.100 6.200zM15.2 27.3h14.6v-2.800c0-.7-.5-1.200-1.200-1.200H16.400c-.7 0-1.200.5-1.200 1.200zM22.5 8c4.200 3.300 6.500 7 6.500 10.600 0 2.300-1.200 3.800-2.800 4.700h-7.400c-1.600-.9-2.800-2.400-2.800-4.700C16 15 18.300 11.300 22.500 8z"/><circle class="f" cx="22.5" cy="7" r="1.9"/><path class="d" d="M20.200 17.600h4.600M22.500 15.300v4.600"/>',
q:'<path class="f" d="M12 37v-1.9c0-.9.7-1.6 1.6-1.6h17.8c.9 0 1.6.7 1.6 1.6V37zM14.4 33.5L11.300 15.200 15.600 24 17 10.600 19.800 22.200 22.500 8.800 25.200 22.200 28 10.600 29.400 24 33.700 15.200 30.600 33.500z"/><circle class="f" cx="11.300" cy="14.200" r="2"/><circle class="f" cx="17" cy="9.600" r="2"/><circle class="f" cx="22.500" cy="7.800" r="2"/><circle class="f" cx="28" cy="9.600" r="2"/><circle class="f" cx="33.700" cy="14.200" r="2"/><path class="d" d="M15.600 29.200h13.800"/>',
k:'<path class="f" d="M12 37v-1.9c0-.9.7-1.6 1.6-1.6h17.8c.9 0 1.6.7 1.6 1.6V37zM14.200 33.500c-1.200-3.500-1.400-6.500.8-9.500 1.500-2 3.500-3.300 4.500-4.400h6c1 1.100 3 2.400 4.500 4.400 2.200 3 2 6 .8 9.500z"/><path class="f" d="M18 19.600C17 17.500 18.500 14.500 22.500 14.500S28 17.500 27 19.600z"/><path class="f" d="M21 3.600h3v3h3.300v3H24v4.200h-3V9.600h-3.300v-3H21z"/><path class="d" d="M15.500 29h14M16.500 25.800h12"/>'
};
const pcSvg=p=>`<svg viewBox="0 0 45 45" class="pcs ${p<'a'?'w':'b'}">${PCS[p.toLowerCase()]}</svg>`;
const CLK=[[0,0],[180,0],[300,0],[300,3],[600,0],[900,10],[1800,0]],CKL=['Aus','3 Minuten','5 Minuten','5 Min + 3 s','10 Minuten','15 Min + 10 s','30 Minuten'];
const chCopy=(t,b)=>{const o0=b.textContent;try{navigator.clipboard.writeText(t).then(()=>{b.textContent='✓ Kopiert';setTimeout(()=>{b.textContent=o0},2000)},()=>{b.textContent='Markieren und abtippen'})}catch(e){b.textContent='Markieren und abtippen'}};
const chInv=(code,b)=>{const url=location.href.split('#')[0]+'#einladung=schach-'+code,o0=b.textContent;if(navigator.share){navigator.share({title:'Schach online',text:'Komm in mein Schachspiel! Code: '+code,url}).catch(()=>{})}else{chCopy(url,b)}};
function chess(o){if(o.m==3&&!o.net)return chessLobby(o);const s=bar(()=>o.net?chessLobby({...o,net:0}):chess(o)),g=$('div','ch8'),V={p:1,n:3,b:3,r:5,q:9,k:0};
let shown=0,b=[...'rnbqkbnr'+'p'.repeat(8)+'.'.repeat(32)+'P'.repeat(8)+'RNBQKBNR'],cur=0,sel=null,over=0,bz=0,think=0,view=o.net?o.me:0,info='',all=[],q=[],last=null,hist=[],cr={K:1,Q:1,k:1,q:1},ept=-1,hm=0,hint=null,keys=[],san=[];g.style.position='relative';const wr=$('div','chwrap'),pt=$('div','chpl chpt'),pb=$('div','chpl chpb'),mvs=$('div','chmv'),bts=$('div','chbt'),bdw=$('div','chbd'),ov=$('div','chov');bdw.append(g,ov);wr.append(mvs,pt,bdw,pb,bts);app.append(wr);
/*ENGINE*/
const isWh=c=>c>='A'&&c<='Z',isBk=c=>c>='a'&&c<='z',own=(q,w)=>w?isWh(q):isBk(q);
const NJ=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],KJ=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],DG=[[1,1],[1,-1],[-1,1],[-1,-1]],OR=[[1,0],[-1,0],[0,1],[0,-1]];
// Wird das Feld sq von der Farbe byW angegriffen?
const att=(B,sq,byW)=>{const x=sq&7,y=sq>>3;
const pd=byW?1:-1,P=byW?'P':'p';
for(const dx of[-1,1]){const nx=x+dx,ny=y+pd;if(nx>=0&&nx<8&&ny>=0&&ny<8&&B[ny*8+nx]==P)return true}
const N=byW?'N':'n';for(const[a,c]of NJ){const nx=x+a,ny=y+c;if(nx>=0&&nx<8&&ny>=0&&ny<8&&B[ny*8+nx]==N)return true}
const K=byW?'K':'k';for(const[a,c]of KJ){const nx=x+a,ny=y+c;if(nx>=0&&nx<8&&ny>=0&&ny<8&&B[ny*8+nx]==K)return true}
const Q=byW?'Q':'q',Rk=byW?'R':'r',Bp=byW?'B':'b';
for(const[a,c]of OR){let nx=x+a,ny=y+c;while(nx>=0&&nx<8&&ny>=0&&ny<8){const p=B[ny*8+nx];if(p!='.'){if(p==Q||p==Rk)return true;break}nx+=a;ny+=c}}
for(const[a,c]of DG){let nx=x+a,ny=y+c;while(nx>=0&&nx<8&&ny>=0&&ny<8){const p=B[ny*8+nx];if(p!='.'){if(p==Q||p==Bp)return true;break}nx+=a;ny+=c}}
return false};
// Pseudo-legale Züge. crm: Rochaderechte als Bits (K=1,Q=2,k=4,q=8), ept: En-passant-Feld oder -1. caps: nur Schlagzüge.
const gen=(B,w,crm,ept,caps)=>{const m=[];for(let i=0;i<64;i++){const p=B[i];if(!own(p,w))continue;const x=i&7,y=i>>3,t=p.toLowerCase();
const add=(nx,ny)=>{if(nx<0||nx>7||ny<0||ny>7)return 0;const j=ny*8+nx,q=B[j];if(q!='.'){if(!own(q,w))m.push([i,j]);return 0}if(!caps)m.push([i,j]);return 1};
if(t=='p'){const d=w?-1:1,ny=y+d,pr=w?0:7;if(ny>=0&&ny<8){const j=ny*8+x;if(B[j]=='.'&&(!caps||ny==pr)){m.push([i,j]);if(!caps&&y==(w?6:1)&&B[j+d*8]=='.')m.push([i,j+d*8])}
for(const dx of[-1,1]){const nx=x+dx;if(nx<0||nx>7)continue;const k=ny*8+nx,q=B[k];if(q!='.'&&!own(q,w))m.push([i,k]);else if(q=='.'&&k==ept)m.push([i,k,'e'])}}}
else if(t=='n')NJ.forEach(([a,c])=>add(x+a,y+c));
else if(t=='k'){KJ.forEach(([a,c])=>add(x+a,y+c))}
else{const D=[];if(t!='b')D.push(...OR);if(t!='r')D.push(...DG);for(const[a,c]of D){let k=1;while(add(x+a*k,y+c*k))k++}}}
if(!caps){const h=w?60:4,K=w?'K':'k',Rk=w?'R':'r',ks=crm&(w?1:4),qs=crm&(w?2:8);
if((ks||qs)&&B[h]==K&&!att(B,h,!w)){if(ks&&B[h+1]=='.'&&B[h+2]=='.'&&B[h+3]==Rk&&!att(B,h+1,!w)&&!att(B,h+2,!w))m.push([h,h+2,'c']);
if(qs&&B[h-1]=='.'&&B[h-2]=='.'&&B[h-3]=='.'&&B[h-4]==Rk&&!att(B,h-1,!w)&&!att(B,h-2,!w))m.push([h,h-2,'c'])}}
return m};
// Zug in-place ausführen, liefert Rücknahme-Info
const dom=(B,m)=>{const f=m[0],t=m[1],p=B[f],u=[t,B[t],f,p,-1,'.',-1,-1];B[t]=p;B[f]='.';
if(m[2]=='e'){const c=t+(p=='P'?8:-8);u[4]=c;u[5]=B[c];B[c]='.'}
else if(m[2]=='c'){let rf,rt;if(t==62){rf=63;rt=61}else if(t==58){rf=56;rt=59}else if(t==6){rf=7;rt=5}else{rf=0;rt=3}B[rt]=B[rf];B[rf]='.';u[6]=rf;u[7]=rt}
if(p=='P'&&t<8)B[t]=(m[3]||'q').toUpperCase();else if(p=='p'&&t>55)B[t]=(m[3]||'q').toLowerCase();return u};
const und=(B,u)=>{B[u[2]]=u[3];B[u[0]]=u[1];if(u[4]>=0)B[u[4]]=u[5];if(u[6]>=0){B[u[6]]=B[u[7]];B[u[7]]='.'}};
const ap=(b,m)=>{const n=[...b];dom(n,m);return n};
const ksq=(B,w)=>B.indexOf(w?'K':'k');
const chk=(b,w)=>{const k=ksq(b,w);return k<0?false:att(b,k,!w)};
const crBits=c=>(c.K?1:0)|(c.Q?2:0)|(c.k?4:0)|(c.q?8:0);
const nextCR=(crm,B,m)=>{const f=m[0],t=m[1],p=B[f];if(p=='K')crm&=~3;if(p=='k')crm&=~12;if(f==63||t==63)crm&=~1;if(f==56||t==56)crm&=~2;if(f==7||t==7)crm&=~4;if(f==0||t==0)crm&=~8;return crm};
const nextEP=(B,m)=>{const p=B[m[0]];return(p=='P'||p=='p')&&Math.abs(m[1]-m[0])==16?(m[0]+m[1])/2:-1};
// UI-Hilfen mit {cr,ept}-Zustand
const legal=(b,w,st)=>{const crm=st?crBits(st.cr):0,ep=st?st.ept:-1,out=[];for(const m of gen(b,w,crm,ep)){const B=[...b],u=dom(B,m);if(!att(B,ksq(B,w),!w))out.push(m)}return out};
const upd=(c0,b,m)=>{const c=crBits(c0),n=nextCR(c,b,m);return{cr:{K:!!(n&1),Q:!!(n&2),k:!!(n&4),q:!!(n&8)},ept:nextEP(b,m)}};
const promo=(b,m)=>(b[m[0]]=='P'&&m[1]<8)||(b[m[0]]=='p'&&m[1]>55);
// ---- Bewertung (Material + Feldertabellen, Weiß-Sicht)
const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
const TB={p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
e:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
// Bewertung aus Sicht des Zugrechts (w = Weiß am Zug)
const evalPos=(B,w)=>{let s=0,mat=0,wb=0,bb=0;for(let i=0;i<64;i++){const p=B[i];if(p=='.')continue;const t=p.toLowerCase();if(t!='p'&&t!='k')mat+=VAL[t];if(t=='b'){if(p=='B')wb++;else bb++}}
const eg=mat<=2600;for(let i=0;i<64;i++){const p=B[i];if(p=='.')continue;const t=p.toLowerCase(),wp=p<'a',k=t=='k'?(eg?'e':'k'):t,v=VAL[t]+TB[k][wp?i:i^56];s+=wp?v:-v}
if(wb>1)s+=30;if(bb>1)s-=30;return w?s:-s};
// ---- Suche: Negamax + Alpha-Beta + Ruhesuche + Zugsortierung, mit Zeitlimit
const MATE=1e5;
function search(b,w,cr,ept,opt){
const B=[...b],t0=Date.now(),lim=opt.ms,maxD=opt.depth,seen=opt.seen||{},keyOf=opt.keyOf;let nodes=0,stop=0;const KS=[ksq(B,true),ksq(B,false)];
const ord=(B,m)=>{let s=0;const v=B[m[1]],p=B[m[0]];if(v!='.')s=1000+VAL[v.toLowerCase()]*10-VAL[p.toLowerCase()]/10;else if(m[2]=='e')s=1050;if(p=='P'&&m[1]<8||p=='p'&&m[1]>55)s+=800;return s};
const sortM=(B,ms)=>{ms.forEach(m=>m.s=ord(B,m));ms.sort((a,c)=>c.s-a.s);return ms};
const timeUp=()=>{if((++nodes&1023)==0&&Date.now()-t0>lim)stop=1;return stop};
const qs=(w,crm,al,be,pl)=>{if(timeUp())return 0;const sp=evalPos(B,w);if(sp>=be)return sp;if(sp>al)al=sp;if(pl>8)return sp;
const ms=sortM(B,gen(B,w,0,-1,true));const si=w?0:1;
for(const m of ms){const p=B[m[0]],u=dom(B,m),old=KS[si];if(p=='K'||p=='k')KS[si]=m[1];
if(att(B,KS[si],!w)){und(B,u);KS[si]=old;continue}
const v=-qs(!w,crm,-be,-al,pl+1);und(B,u);KS[si]=old;if(stop)return 0;if(v>=be)return v;if(v>al)al=v}
return al};
const ab=(d,w,crm,ep,al,be,pl,sk)=>{if(timeUp())return 0;const si=w?0:1,inC=att(B,KS[si],!w);if(inC)d++;if(d<=0)return qs(w,crm,al,be,pl);
// Nullzug: nur wenn nicht im Schach und noch genug Material
let best=-MATE,any=0;const ms=sortM(B,gen(B,w,crm,ep));if(sk&&ms.length)for(let i=0;i<ms.length;i++)if(ms[i][0]==sk[0]&&ms[i][1]==sk[1]){ms[i].s=1e6}
ms.sort((a,c)=>c.s-a.s);
for(const m of ms){const p=B[m[0]],u=dom(B,m),old=KS[si];if(p=='K'||p=='k')KS[si]=m[1];
if(att(B,KS[si],!w)){und(B,u);KS[si]=old;continue}any=1;
const nc=nextCR(crm,B,m),ne=nextEP(B,m);let v;
if(pl>0&&B[m[1]]=='.'&&p.toLowerCase()!='p'&&keyOf&&seen[keyOf(B,!w,nc,ne)]>=2)v=0;else v=-ab(d-1,!w,nc,ne,-be,-al,pl+1);
und(B,u);KS[si]=old;if(stop)return 0;if(v>best)best=v;if(v>al)al=v;if(al>=be)break}
if(!any)return inC?-MATE+pl:0;return best};
const crm0=crBits(cr);let root=sortM(B,gen(B,w,crm0,ept)).filter(m=>{const p=B[m[0]],u=dom(B,m),ok=!att(B,ksq(B,w),!w);und(B,u);return ok});
if(!root.length)return null;if(root.length==1)return{m:root[0],score:0,depth:0};
if(!opt.noise)root.sort(()=>Math.random()-.5);let bestM=root[0],bestS=0,doneD=0;
for(let d=1;d<=maxD;d++){let al=-MATE-1,bestHere=null,bs=-MATE-1;const si=w?0:1;
for(const m of root){const p=B[m[0]],u=dom(B,m),old=KS[si];if(p=='K'||p=='k')KS[si]=m[1];
const nc=nextCR(crm0,B,m),ne=nextEP(B,m);let v;const k=keyOf?seen[keyOf(B,!w,nc,ne)]||0:0;
if(k>=2)v=0;else{v=-ab(d-1,!w,nc,ne,-MATE-1,opt.noise?MATE+1:-al,1);if(k==1&&v>80)v-=25}
und(B,u);KS[si]=old;if(stop)break;
if(opt.noise)v+=Math.random()*opt.noise;
if(v>bs){bs=v;bestHere=m}if(v>al&&!opt.noise)al=v}
if(stop)break;bestM=bestHere;bestS=bs;doneD=d;root.sort((a,c)=>(c===bestHere)-(a===bestHere));if(bs>MATE-100)break;if(Date.now()-t0>lim*.5)break}
return{m:bestM,score:bestS,depth:doneD}}
/*END*/
const G='♚♛♜♝♞♟',gl=p=>G['kqrbnp'.indexOf(p.toLowerCase())]+'\uFE0E',ci=i=>view?63-i:i;
const insuf=()=>{const a=[];b.forEach((p,i)=>{if(p!='.'&&p.toLowerCase()!='k')a.push([p.toLowerCase(),i])});if(!a.length)return true;if(a.length==1&&'nb'.includes(a[0][0]))return true;const col=i=>((i&7)+(i>>3))%2;return a.every(q=>q[0]=='b')&&a.every(q=>col(q[1])==col(a[0][1]))};
const st=()=>({cr,ept}),blk=()=>(o.m==1&&cur==1)||(o.net&&cur!=o.me);
// ---- Schachuhr (optional, nur zu zweit und online). Die Uhr startet nach dem ersten Zug von Weiß.
const cks=(o.m==2||o.m==3)&&o.uo&&o.u>0?CLK[o.u]:null;let tl=cks?[cks[0]*1000,cks[0]*1000]:null,tOn=0,tT=0,rpL=o.net?(o.pre||[]).filter(m=>m[0]!=-1).length:0;
const cf=ms=>{ms=Math.max(0,ms);if(ms<10000){const t=Math.floor(ms/100);return '0:'+String(Math.floor(t/10)).padStart(2,'0')+'.'+t%10}const t=Math.ceil(ms/1000);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const left=i=>tl[i]-(tOn&&!over&&cur==i?performance.now()-tT:0);
const mm=w=>{let n=0;for(const p of b){if(p=='.'||!own(p,w))continue;const t=p.toLowerCase();if('prq'.includes(t))return true;if(t=='n'||t=='b')n++}return n>=2};
const fl=i=>mm(i==1)?(i==0?7:8):9;
const sw=(tn,rp)=>{if(!tl)return;if(tOn&&!rp){tl[cur]-=tn-tT;if(cks[1])tl[cur]+=cks[1]*1000}tOn=1;tT=tn};
const tick=()=>{if(!tl)return;if(!over&&tOn&&!bz&&left(cur)<=0){over=fl(cur);hint=null;sel=null;draw()}
for(const i of[0,1]){const e=document.querySelector('.chclk[data-i="'+i+'"]');if(e){const v=left(i);e.textContent=cf(v);e.classList.toggle('lo',!!tOn&&!over&&cur==i&&v<20000)}}later(tick,100)};
// ---- Online: Aufgeben, Remis, Revanche, Verbindungsstatus. Steuernachrichten sind Zahlenlisten [-1,Typ,Platz,0] und laufen wie Züge durch das Relay.
let drawIn=0,drawOut=0,rvIn=0,armRs=0,oppOn=o.net?true:null,netOff=0;
const sendCtl=t=>{if(!o.net)return;const m=[-1,t,o.me,0];all.push(m);o.net.send({t:'mv',m})};
const idMsgs=()=>{const me=frLoad().me,h=me.id,nb=Array.from(me.name.slice(0,12)).map(c=>c.charCodeAt(0)&255).concat(Array(12).fill(0)).slice(0,12),pk=a=>a.reduce((x,c)=>x*256+c,0);return[[7,parseInt(h.slice(0,8),16)],[8,parseInt(h.slice(8,16),16)],[9,pk(nb.slice(0,6))],[10,pk(nb.slice(6,12))]]};
const peer={};let peerDone=0;const upk=v=>{const a=[];for(let i=0;i<6;i++){a.unshift(v%256);v=Math.floor(v/256)}return a};
const meet=()=>{if(peerDone||[7,8,9,10].some(k=>peer[k]===undefined))return;peerDone=1;const hx=v=>(v>>>0).toString(16).padStart(8,'0'),nm=upk(peer[9]).concat(upk(peer[10])).filter(c=>c>31).map(c=>String.fromCharCode(c)).join('');frMeet(hx(peer[7])+hx(peer[8]),nm,o.code)};
const ctl=m=>{const t=m[1],own=m[2]===o.me;if(t>=7&&t<=10){if(!own){peer[t]=m[3];meet()}return}if(t==6){if(!own){rvIn=1;draw()}return}if(over)return;if(t==2){over=m[2]==0?10:11;sel=null;hint=null}else if(t==3){if(own)drawOut=1;else drawIn=1}else if(t==4)over=12;else if(t==5){if(own)drawIn=0;else{drawOut=0;frToast('Dein Gegner lehnt das Remis ab.',4000)}}draw()};
const rematch=()=>{if(!rvIn)sendCtl(6);const rk=(o.rk|0)+1,rc=frCode(o.code,'rematch',rk);later(()=>{clear();chessLobby({...o,net:0,rv:{code:rc,create:o.me==1,rk}})},250)};
const keyOf=(B,w,crm,ep)=>{const r=ep>=0&&(w?(B[ep+7]=='P'||B[ep+9]=='P'):(B[ep-7]=='p'||B[ep-9]=='p'));return B.join('')+(w?'w':'b')+crm+(r?ep:'')};
keys.push(keyOf(b,true,15,-1));
const FLS='abcdefgh',sqn=i=>FLS[i&7]+(8-(i>>3)),PLN={k:'K',q:'D',r:'T',b:'L',n:'S'};
const sanOf=(B,m)=>{const p=B[m[0]],t=p.toLowerCase();if(m[2]=='c')return m[1]>m[0]?'O-O':'O-O-O';const cap=B[m[1]]!='.'||m[2]=='e';let x='';
if(t=='p'){if(cap)x=FLS[m[0]&7]+'x';x+=sqn(m[1]);if(promo(B,m))x+='='+PLN[m[3]||'q']}
else{x=PLN[t];const oth=legal(B,cur==0,st()).filter(y=>y[0]!=m[0]&&y[1]==m[1]&&B[y[0]]==p);if(oth.length){const sf=oth.some(y=>(y[0]&7)==(m[0]&7)),sr=oth.some(y=>(y[0]>>3)==(m[0]>>3));if(!sf)x+=FLS[m[0]&7];else if(!sr)x+=8-(m[0]>>3);else x+=sqn(m[0])}if(cap)x+='x';x+=sqn(m[1])}return x};
const seenMap=()=>{const m={};keys.forEach(k=>m[k]=(m[k]||0)+1);return m};
const LV=[{depth:1,ms:60,noise:140},{depth:3,ms:450,noise:20},{depth:9,ms:1200,noise:0}];
const ai=()=>{think=0;const d=o.d??1,L=legal(b,false,st());if(!L.length)return;let bm=null;
if(d==0&&R(100)<30)bm=L[R(L.length)];else{let r=null;try{r=search(b,false,cr,ept,{...LV[d],seen:seenMap(),keyOf})}catch(e){}if(r&&r.m)bm=L.find(m=>m[0]==r.m[0]&&m[1]==r.m[1])}
if(!bm)bm=L[R(L.length)];mk(bm)};
const tip=()=>{if(over||bz||think||o.net||blk())return;const hb=bts.querySelector('.hbtn');if(hb)hb.textContent='Ich überlege …';later(()=>{let r=null;try{r=search(b,cur==0,cr,ept,{depth:6,ms:700,noise:0,seen:seenMap(),keyOf})}catch(e){}if(r&&r.m){hint=[r.m[0],r.m[1]];sel=null}draw()},40)};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,CAN=!!g.animate;wr.style.position='relative';
const rc=i=>{const r=g.children[ci(i)].getBoundingClientRect(),w=wr.getBoundingClientRect();return{x:r.left-w.left,y:r.top-w.top,w:r.width}};
const idxAt=(x,y)=>{const r=g.getBoundingClientRect(),c=Math.floor((x-r.left)/r.width*8),w=Math.floor((y-r.top)/r.height*8);if(c<0||c>7||w<0||w>7)return -1;const k=w*8+c;return view?63-k:k};
const put=(d,x,y)=>{d.style.transform=`translate3d(${x}px,${y}px,0)`};
const mkGhost=i=>{const e=g.children[ci(i)],pc=e.firstChild,a=rc(i),d=$('div','mvp',pc.innerHTML);d.style.cssText=`width:${a.w}px;height:${a.w}px`;put(d,a.x,a.y);wr.append(d);pc.style.visibility='hidden';return{d,pc,x:a.x,y:a.y,w:a.w}};
// Gleitet eine Figur weich von (x0,y0) nach (x1,y1); in der Mitte hebt sie sich leicht ab
const fly=(d,x0,y0,x1,y1,dur,amp,ease)=>{d.classList.add('fl');if(!CAN){put(d,x1,y1);return}const kf=[];for(let k=0;k<=8;k++){const p=k/8;kf.push({transform:`translate3d(${x0+(x1-x0)*p}px,${y0+(y1-y0)*p}px,0)`,scale:1+amp*Math.sin(Math.PI*p)})}return d.animate(kf,{duration:dur,easing:ease||'cubic-bezier(.3,.1,.2,1)',fill:'forwards'})};
const mk=(m,dr,rem)=>{if(bz)return;bz=1;think=0;const tn=performance.now(),rp=!!rem&&rpL>0&&(rpL--,true);if(o.net&&!rem){all.push(m);o.net.send({t:'mv',m})}
const f=m[0],t=m[1],mp=b[f],kn=mp.toLowerCase()=='n',cap=b[t]!='.'?t:(m[2]=='e'?t+(mp=='P'?8:-8):-1),A=dr?{x:dr.x,y:dr.y}:rc(f),Z=rc(t),dist=Math.hypot(Z.x-rc(f).x,Z.y-rc(f).y)/Z.w;
g.querySelectorAll('.tg,.sl,.ht,.hv').forEach(e=>e.classList.remove('tg','cp','sl','ht','hv'));
const gh=dr?dr.gh:mkGhost(f);gh.d.classList.remove('drag');
const dur=dr?130:Math.round(Math.min(480,Math.max(230,190+dist*38+(kn?50:0))));
fly(gh.d,A.x,A.y,Z.x,Z.y,dur,dr?.03:kn?.22:.06);
if(cap>=0&&CAN){const vp=g.children[ci(cap)].firstChild;vp.animate([{opacity:1,scale:1},{opacity:0,scale:.6}],{duration:Math.round(dur*.45)+60,delay:Math.round(dur*.55),easing:'ease-in',fill:'forwards'});
}
const gs=[gh];
if(m[2]=='c'){let rf,rt;if(t==62){rf=63;rt=61}else if(t==58){rf=56;rt=59}else if(t==6){rf=7;rt=5}else{rf=0;rt=3}const rg2=mkGhost(rf),ra=rc(rf),rz=rc(rt);fly(rg2.d,ra.x,ra.y,rz.x,rz.y,dur,.1);gs.push(rg2)}
const pm=promo(b,m);
later(()=>{bz=0;hist.push({b:[...b],cur,cr:{...cr},ept,last,hm,tl:tl&&[...tl],tOn});const mv=b[m[0]],cpt=b[m[1]]!='.'||m[2]=='e';hm=(mv.toLowerCase()=='p'||cpt)?0:hm+1;const u=upd(cr,b,m),sn=sanOf(b,m);b=ap(b,m);cr=u.cr;ept=u.ept;last=[m[0],m[1]];sel=null;hint=null;sw(tn,rp);drawIn=0;drawOut=0;if(rem&&!rp&&o.net&&navigator.vibrate)try{navigator.vibrate(40)}catch(e){}cur=1-cur;keys.push(keyOf(b,cur==0,crBits(cr),ept));const L=legal(b,cur==0,st());
if(tl&&tl[1-cur]<=0)over=fl(1-cur);else if(!L.length)over=chk(b,cur==0)?(cur==0?2:1):3;else if(insuf())over=4;else if(keys.filter(k=>k==keys[keys.length-1]).length>=3)over=5;else if(hm>=100)over=6;
san.push(sn+(over==1||over==2?'#':chk(b,cur==0)?'+':''));draw();gs.forEach(x=>x.d.remove());
if(pm&&CAN)g.children[ci(m[1])].firstChild.animate([{scale:.4,opacity:.2},{scale:1.28,offset:.6},{scale:1}],{duration:340,easing:'ease-out'});
if(!over&&o.m==1&&cur==1){think=1;draw();later(ai,200)}},dur+30)};
const finish=m=>{if(promo(b,m)&&!(o.m==1&&cur==1)){const w=$('div'),h=$('h2',0,'Umwandlung: Wähle eine Figur'),row=$('div','promo');['q','r','b','n'].forEach(k=>{const bt=$('button','chpbt',pcSvg(cur==0?k.toUpperCase():k));bt.onclick=()=>{md.hidden=true;mk([m[0],m[1],m[2],k])};row.append(bt)});w.append(h,row);modal(w)}else mk(m)};
const tap=i=>{if(over||bz||think||blk())return;const mv=legal(b,cur==0,st()).find(m=>m[0]==sel&&m[1]==i);if(sel!=null&&mv)return finish(mv);sel=own(b[i],cur==0)?i:null;draw()};
let drag=null;
g.onpointerdown=e=>{if(e.button>0||!e.isPrimary||drag||over||bz||think||blk())return;const i=idxAt(e.clientX,e.clientY);if(i<0||!own(b[i],cur==0))return;sel=i;draw();drag={i,id:e.pointerId,x:e.clientX,y:e.clientY,on:0,t:e.pointerType};try{g.setPointerCapture(e.pointerId)}catch(_){}};
g.onpointermove=e=>{if(!drag||e.pointerId!=drag.id)return;if(!drag.on){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(dx*dx+dy*dy<64)return;drag.on=1;drag.T=legal(b,cur==0,st()).filter(m=>m[0]==drag.i);drag.gh=mkGhost(drag.i);drag.gh.d.classList.add('drag');drag.off=drag.t=='touch'?-drag.gh.w*.6:0}
const D=drag,w=wr.getBoundingClientRect(),cx=e.clientX,cy=e.clientY+D.off;D.cx=cx;D.cy=cy;D.px=cx-w.left-D.gh.w/2;D.py=cy-w.top-D.gh.w/2;put(D.gh.d,D.px,D.py);
const ti=idxAt(cx,cy),h=ti>=0&&D.T.some(m=>m[1]==ti)?g.children[ci(ti)]:null;if(h!==D.hv){if(D.hv)D.hv.classList.remove('hv');if(h)h.classList.add('hv');D.hv=h}};
const endDrag=(e,ok)=>{if(!drag||e.pointerId!=drag.id)return;const D=drag;drag=null;try{g.releasePointerCapture(e.pointerId)}catch(_){}if(!D.on)return;if(D.hv)D.hv.classList.remove('hv');
const ti=ok?idxAt(D.cx,D.cy):-1,mv=ti>=0?D.T.find(m=>m[1]==ti):null;
if(mv&&promo(b,mv)){D.gh.d.remove();D.gh.pc.style.visibility='';finish(mv);return}
if(mv){mk(mv,{gh:D.gh,x:D.px,y:D.py});return}
const a=rc(D.i);D.gh.d.classList.remove('drag');const an=fly(D.gh.d,D.px,D.py,a.x,a.y,170,0);const done=()=>{D.gh.d.remove();D.gh.pc.style.visibility=''};if(an)an.onfinish=done;else done()};
g.onpointerup=e=>endDrag(e,1);g.onpointercancel=e=>endDrag(e,0);
const undo=()=>{if(bz||think||!hist.length)return;let h=hist.pop();if(o.m==1&&h.cur==1&&hist.length)h=hist.pop();else if(o.m==1&&h.cur==1){hist.push(h);return}({b,cur,cr,ept,last,hm}=h);if(tl&&h.tl){tl=[...h.tl];tOn=h.tOn;tT=performance.now()}keys.length=hist.length+1;san.length=hist.length;hint=null;over=0;shown=0;document.querySelectorAll('.endov,.endpill').forEach(e=>e.remove());sel=null;draw()};
const draw=()=>{g.innerHTML='';const L=legal(b,cur==0,st()),T=sel!=null?L.filter(m=>m[0]==sel):[],ck=chk(b,cur==0)?b.indexOf(cur==0?'K':'k'):-1;
for(let k=0;k<64;k++){const i=view?63-k:k,p=b[i],x=i%8,y=i>>3,tg=T.find(m=>m[1]==i);
const e=$('button','sq'+((x+y)%2?' dk':'')+(sel==i?' sl':'')+(tg?(p!='.'||tg[2]=='e'?' tg cp':' tg'):'')+(last&&(last[0]==i||last[1]==i)?' lm':'')+(ck==i?' ck':'')+(hint&&(hint[0]==i||hint[1]==i)?' ht':''));
const pc=$('b','cpc',p=='.'?'':pcSvg(p));e.append(pc);
if(k%8==0)e.append($('span','crk',String(8-y)));if(k>=56)e.append($('span','cfl','abcdefgh'[x]));e.onclick=()=>tap(i);g.append(e)}
const cnt={P:8,N:2,B:2,R:2,Q:1,p:8,n:2,b:2,r:2,q:1},pr={P:0,p:0};b.forEach(p=>{if(cnt[p]!=null)cnt[p]--});['N','B','R','Q','n','b','r','q'].forEach(k=>{if(cnt[k]<0){pr[k==k.toUpperCase()?'P':'p']-=cnt[k];cnt[k]=0}});cnt.P=Math.max(0,cnt.P-pr.P);cnt.p=Math.max(0,cnt.p-pr.p);
const lost=w=>{let h='';for(const k of 'pnbrq'){const K=w?k.toUpperCase():k,c=cnt[K]||0;for(let j=0;j<c;j++)h+='<span class="chci'+(j?'':' g')+'">'+pcSvg(K)+'</span>'}return h};
const val=w=>'QRBNP'.split('').reduce((a,k)=>a+(cnt[w?k:k.toLowerCase()]||0)*V[k.toLowerCase()],0),ld=val(false)-val(true);
const card=(el,i,cl)=>{el.className='chpl '+cl+(!over&&cur==i?' on':'');el.innerHTML=`<div class="chav ${i?'b':'w'}">${pcSvg(i?'k':'K')}</div><div class="chnm"><b>${names[i]}</b><div class="chcp">${lost(!!i)}${(i?ld<0:ld>0)?'<i class="chadv">+'+Math.abs(ld)+'</i>':''}</div></div>${tl?'<div class="chclk'+(!over&&tOn&&cur==i&&left(i)<20000?' lo':'')+'" data-i="'+i+'">'+cf(left(i))+'</div>':''}`};
card(pt,view?0:1,'chpt');card(pb,view?1:0,'chpb');
bts.innerHTML='';bts.hidden=false;
if(!o.net){const ub=$('button','chb','↶ Zug zurück');ub.disabled=!hist.length||bz||think;ub.onclick=undo;const hb=$('button','chb hbtn','💡 Tipp');hb.disabled=!!(over||bz||think||blk());hb.onclick=tip;bts.append(ub,hb)}
if(o.net){const sl=netOff==2?'🔴 Verbindung verloren. Mit ↻ gehst du zurück zur Raumwahl.':netOff==1?'🟠 Verbindung unterbrochen – verbinde neu …':oppOn===false?(rvIn?'🟡 Dein Gegner wartet im Revanche-Raum':'🔴 Gegner nicht verbunden – das Spiel wartet auf ihn oder sie'):oppOn?'🟢 Gegner verbunden':'';if(sl)bts.append($('p','chin',sl));
if(o.code){const cd=$('p','chin','Spielcode: '+o.code);cd.style.cssText='user-select:text;font-variant-numeric:tabular-nums;letter-spacing:.12em;font-weight:800';bts.append(cd)}
if(drawIn&&!over){bts.append($('p','chin','Dein Gegner bietet Remis an.'));const ya=$('button','chb hbtn','✓ Annehmen'),no=$('button','chb','✗ Ablehnen');ya.onclick=()=>{sendCtl(4);over=12;draw()};no.onclick=()=>{drawIn=0;sendCtl(5);draw()};bts.append(ya,no)}
else if(!over){const rs=$('button','chb',armRs?'Wirklich aufgeben?':'🏳️ Aufgeben'),dr=$('button','chb',drawOut?'Remis angeboten …':'½ Remis anbieten');dr.disabled=!!(drawOut||san.length<2||bz);
rs.onclick=()=>{if(!armRs){armRs=1;later(()=>{armRs=0;draw()},3000);draw();return}armRs=0;sendCtl(2);over=o.me==0?10:11;sel=null;hint=null;draw()};dr.onclick=()=>{drawOut=1;sendCtl(3);draw()};bts.append(rs,dr)}
if(over){if(rvIn)bts.append($('p','chin','Dein Gegner möchte eine Revanche!'));const rv=$('button','chb hbtn',rvIn?'↻ Revanche annehmen':'↻ Revanche');rv.onclick=rematch;bts.append(rv)}
if(o.code&&!over&&(oppOn===false||!san.length)){const cp=$('button','chb','📋 Code kopieren'),lk=$('button','chb','🔗 Einladungslink');cp.onclick=()=>chCopy(o.code,cp);lk.onclick=()=>chInv(o.code,lk);bts.append(cp,lk)}}
if(info)bts.append($('p','chin',info));
mvs.innerHTML='';for(let k=0;k<san.length;k+=2){mvs.append($('b','chmn',(k/2+1)+'.'),$('span',k==san.length-1?'cu':'',san[k]));if(san[k+1])mvs.append($('span',k+1==san.length-1?'cu':'',san[k+1]))}
if(!san.length)mvs.append($('em','','Noch kein Zug'));mvs.scrollTop=mvs.scrollHeight;mvs.scrollLeft=mvs.scrollWidth;
if(hint){const hc=i=>{const q=view?63-i:i;return[q%8+.5,(q>>3)+.5]},h0=hc(hint[0]),h1=hc(hint[1]),dx=h1[0]-h0[0],dy=h1[1]-h0[1],hl=Math.hypot(dx,dy)||1,ux=dx/hl,uy=dy/hl,px=-uy,py=ux,s0=[h0[0]+ux*.32,h0[1]+uy*.32],hb2=[h1[0]-ux*.5,h1[1]-uy*.5],tp=[h1[0]-ux*.08,h1[1]-uy*.08],PT=[[s0[0]+px*.09,s0[1]+py*.09],[hb2[0]+px*.09,hb2[1]+py*.09],[hb2[0]+px*.27,hb2[1]+py*.27],tp,[hb2[0]-px*.27,hb2[1]-py*.27],[hb2[0]-px*.09,hb2[1]-py*.09],[s0[0]-px*.09,s0[1]-py*.09]];ov.innerHTML='<svg viewBox="0 0 8 8"><polygon points="'+PT.map(q=>q[0].toFixed(3)+','+q[1].toFixed(3)).join(' ')+'" fill="#ffaa00" fill-opacity=".85"/></svg>'}else ov.innerHTML='';
const mate=over==1||over==2;if(over&&!shown){shown=1;const w=over==2?1:0;const ex={review:true,delay:700,stats:[['Züge',hist.length+1]],...(o.net?{again:rematch,againLabel:'↻ Revanche'}:{})};if(over==3)duelEnd(-1,{...ex,sub:'Patt – kein Zug mehr möglich, aber kein Schach.'});else if(over==4)duelEnd(-1,{...ex,sub:'Remis – zu wenig Material für ein Matt.'});else if(over==5)duelEnd(-1,{...ex,sub:'Remis – dieselbe Stellung zum dritten Mal.'});else if(over==6)duelEnd(-1,{...ex,sub:'Remis – 50 Züge ohne Schlagzug oder Bauernzug.'});else if(over==10||over==11)duelEnd(over==10?1:0,{...ex,sub:(over==10?'Weiß':'Schwarz')+' hat aufgegeben.'});else if(over==12)duelEnd(-1,{...ex,sub:'Remis – beide Spieler haben sich geeinigt.'});else if(over==7||over==8)duelEnd(over==7?1:0,{...ex,sub:'Zeit abgelaufen!'});else if(over==9)duelEnd(-1,{...ex,sub:'Remis – Zeit abgelaufen, aber zu wenig Material für ein Matt.'});else duelEnd(w,{...ex,sub:'Schachmatt!'})}if(!over)shown=0;s.innerHTML=over?(over==3?'Patt – Unentschieden':over==4?'Remis – zu wenig Material':over==5?'Remis – Stellung dreimal wiederholt':over==6?'Remis – 50-Züge-Regel':over==7?dot(1)+names[1]+' gewinnt auf Zeit':over==8?dot(0)+names[0]+' gewinnt auf Zeit':over==9?'Remis – Zeit abgelaufen, zu wenig Material':over==10?dot(1)+names[1]+' gewinnt – Weiß hat aufgegeben':over==11?dot(0)+names[0]+' gewinnt – Schwarz hat aufgegeben':over==12?'Remis – vereinbart':dot(+(over==2))+names[+(over==2)]+' gewinnt durch Schachmatt'):think?`${dot(1)}${names[1]} überlegt<span class="thk"><i></i><i></i><i></i></span>`:`${dot(cur)}${names[cur]} ist dran${ck>=0?' · Schach!':''}`;if(mate)s.classList.add('win')};draw();if(tl)tick();if(o.net){const N=o.net,pump=()=>{if(!q.length)return;if(bz){later(pump,90);return}const m=q.shift(),L=legal(b,cur==0,st()).find(x=>x[0]==m[0]&&x[1]==m[1]);if(L)mk([L[0],L[1],L[2],m[3]],0,1);if(q.length)later(pump,90)},rx=(m,n)=>{if(!Array.isArray(m)||n<=rn)return;rn=n;if(m[0]==-1){ctl(m);return}q.push(m);pump()},
rplay=l=>{l.forEach((m,i)=>{if(!Array.isArray(m))return;const n=i+1;if(op<all.length&&JSON.stringify(m)==JSON.stringify(all[op])){op++;if(n>rn)rn=n;return}rx(m,n)})};let rn=0,op=0;
const setOpp=v=>{if(oppOn!==null&&oppOn!==v)frToast(v?'✓ Dein Gegner ist wieder verbunden.':'Dein Gegner hat die Verbindung verloren. Das Spiel wartet auf ihn oder sie.',5000);oppOn=v};
if(!o.isfr&&o.code)idMsgs().forEach(([t,v])=>{const m=[-1,t,o.me,v];all.push(m);N.send({t:'mv',m})});
N.h=m=>{if(m.t=='hi'){netOff=0;setOpp(!!m.opp);rplay(m.moves||[]);for(let i=op;i<all.length;i++)N.send({t:'mv',m:all[i]})}else if(m.t=='mv')rx(m.m,m.n);else if(m.t=='opp')setOpp(!!m.on);else if(m.t=='off')netOff=1;else if(m.t=='gone'||m.t=='err')netOff=2;draw()};
rplay(o.pre||[])}}

// ---- Online-Schach: Verbindung zum Relay (Cloudflare Worker, siehe relay/)
const RELAY='wss://spielezimmer-relay.claaswilkens.workers.dev/ws';
let NETX=null;
function netClose(){if(NETX){NETX.close();NETX=null}}
function netOpen(code,create){
let tok='';const k='sz_t_'+code;try{tok=(FRC.has(code)?localStorage:sessionStorage).getItem(k)||''}catch(e){}
if(!tok){tok=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');try{(FRC.has(code)?localStorage:sessionStorage).setItem(k,tok)}catch(e){}}
netClose();const n={h(){},send(m){if(n.ws&&n.ws.readyState==1)n.ws.send(JSON.stringify(m))},close(){n.dead=1;try{n.ws.close()}catch(e){}}};let tries=0;
const go=()=>{let w;try{w=n.ws=new WebSocket(RELAY+'?r='+code)}catch(e){n.h({t:'gone'});return}
w.onopen=()=>{tries=0;n.up=1;w.send(JSON.stringify({t:'join',tok,c:create?1:0}))};
w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.t=='err')n.dead=1;n.h(m)};
w.onclose=()=>{if(n.dead)return;n.h({t:'off'});if(tries++<(n.up?12:2))setTimeout(()=>{if(!n.dead)go()},Math.min(1000*tries,5000));else n.h({t:'gone'})}};
NETX=n;go();return n}
function chessLobby(o){netClose();const s=bar(()=>chessLobby(o));s.textContent='Online-Schach';
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',w=$('div','nl'),mkb=$('button','start','Neues Spiel erstellen'),inp=$('input'),jn=$('button','start','Beitreten'),row=$('div','row');
inp.placeholder='CODE';inp.maxLength=5;inp.autocapitalize='characters';inp.setAttribute('autocomplete','off');inp.setAttribute('autocorrect','off');inp.spellcheck=false;row.append(inp,jn);
const fpn=frPanel('schach',f=>run(frCode(f.secret,'schach',(f.n&&f.n[ 'schach'])||0),0,f)),intro=$('p',0,'Erstelle ein Spiel und gib den Code oder den Einladungslink an deinen Gegner weiter – oder gib hier den Code ein, den du bekommen hast.'),orr=$('div','or','oder');
if(frLoad().list.length)w.append(fpn,intro,mkb,orr,row);else w.append(intro,mkb,orr,row,fpn);app.append(w);
const run=(code,create,fr)=>{w.innerHTML='';if(fr)w.append($('p','stt',fr.rv?'↻ Revanche (Farben getauscht)':'👥 Spiel mit '+fr.name));const st=$('p','stt','Verbinde …'),big=$('div','code'),uu=fr?(fr.rv?(o.u|0):0):cu(code);let me=-1,went=0;const pend=[];
if(create&&!fr)big.textContent=code;if(fr)big.style.display='none';
const back=()=>{const b=$('button','sm','Zurück');b.onclick=()=>chessLobby(o);w.append(b)};w.append(big);if(create&&!fr){const cp=$('button','sm','📋 Code kopieren');cp.onclick=()=>{try{navigator.clipboard.writeText(code).then(()=>{cp.textContent='✓ Kopiert'})}catch(e){cp.textContent='Code markieren und abtippen'}};w.append(cp);const lk=$('button','sm','🔗 Einladungslink teilen');lk.onclick=()=>chInv(code,lk);w.append(lk)}w.append(st);if(uu)w.append($('p','stt','⏱ Spielzeit: '+CKL[uu]));if(fr&&!fr.rv&&create)w.append(frInviteBtn(fr,'Schach'));
if(RELAY.includes('DEIN-NAME')){st.textContent='Der Server ist noch nicht eingerichtet: Trage in der HTML-Datei bei RELAY die Adresse deines Workers ein.';back();return}
const n=netOpen(code,create),launch=m=>{if(went)return;went=1;if(fr)frAfter(code,me,fr,'schach');clear();names=me==0?['Du (Weiß)','Gegner (Schwarz)']:['Gegner (Weiß)','Du (Schwarz)'];chess({...o,m:3,net:n,me,pre:m.moves||[],u:uu,uo:uu?1:0,code,isfr:fr?1:0,rk:fr&&fr.rv?fr.rk:0,rv:null,join:null})};
n.h=m=>{if(m.t=='err'&&fr&&fr.rv&&m.e=='nf'&&!create&&(fr.t=(fr.t||0)+1)<40){st.textContent='Warte auf deinen Gegner … (er oder sie muss auch auf „Revanche“ tippen)';setTimeout(()=>{if(st.isConnected)run(code,0,fr)},1500);return}if(m.t=='err'&&fr&&((m.e=='nf'&&!create)||((m.e=='taken'||m.e=='full')&&create&&(fr.t=(fr.t||0)+1)<4))){return run(code,create?0:1,fr)}if(m.t=='err'){st.textContent=m.e=='nf'?'Diesen Raum gibt es nicht.':m.e=='full'||m.e=='taken'?'Der Raum ist schon belegt.':'Verbindung abgelehnt.';back()}
else if(m.t=='gone'){st.textContent='Keine Verbindung zum Server. Stimmt die Adresse bei RELAY, und ist der Worker veröffentlicht?';back()}
else if(m.t=='off')st.textContent='Verbinde …';
else if(m.t=='hi'){me=m.seat;if(m.opp||m.moves.length)launch(m);else st.textContent=fr?(fr.rv?'Warte auf deinen Gegner … (er oder sie muss auch auf „Revanche“ tippen)':'Warte auf '+fr.name+' … (er/sie muss bei sich auf deinen Namen tippen)'):me==0?'Warte auf Gegner … (du spielst Weiß)':'Warte auf Gegner …'}
else if(m.t=='mv'&&m.n)pend[m.n-1]=m.m;
else if(m.t=='opp'&&m.on&&me==0)launch({moves:pend})}};
const U=o.uo?Math.max(0,Math.min(CLK.length-1,o.u|0)):0,cu=c=>{const i=AL.indexOf(c[0]);return i>0&&i<CLK.length?i:0};
if(U)mkb.textContent='Neues Spiel erstellen ('+CKL[U]+')';
mkb.onclick=()=>{const c=Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>AL[x%32]);if(U)c[0]=AL[U];else{const i=AL.indexOf(c[0]);if(i>0&&i<CLK.length)c[0]=AL[CLK.length+i]}run(c.join(''),1)};
jn.onclick=()=>{const c=inp.value.trim().toUpperCase();if(/^[A-HJ-NP-Z2-9]{5}$/.test(c))run(c,0);else inp.focus()};
if(o.join&&/^[A-HJ-NP-Z2-9]{5}$/.test(o.join))run(o.join,0);
if(o.rv)run(o.rv.code,o.rv.create?1:0,{rv:1,name:'Revanche',rk:o.rv.rk})}
registerGame({"id": "schach", "n": "Schach", "i": "♟️", "cat": "Online", "c": ["#1d4ed8", "#7e22ce"], "fl": "t", "pl": "1–2", "rules": "Setze den gegnerischen König matt. Mit Rochade, En passant und Umwandlung. Tipp und Zug zurück gibt es gegen den Computer und zu zweit, online nicht. Online spielst du per Raumcode oder Einladungslink gegen ein anderes Gerät, mit Aufgeben, Remis anbieten und Revanche. Zu zweit und online gibt es optional eine Schachuhr: Wer keine Zeit mehr hat, verliert.", "o": [["m", "Gegner", [["Computer", 1], ["Zu zweit", 2], ["Online", 3]]], ["uo", "Schachuhr", [["Aus", 0], ["An", 1]], 0, "sw"], ["u", "Bedenkzeit", [["3 Minuten", 1], ["5 Minuten", 2], ["5 Min + 3 s", 3], ["10 Minuten", 4], ["15 Min + 10 s", 5], ["30 Minuten", 6]], 1], ["d", "Computer-Stärke", [["Leicht", 0], ["Mittel", 1], ["Schwer", 2]], 1]], "css": true,f:chess});

