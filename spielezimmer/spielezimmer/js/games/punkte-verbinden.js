
// Punkte verbinden
function pvf(o){const s=bar(()=>pvf(o)),LV=o.n?0:(()=>{try{return Math.max(1,+localStorage.getItem('pvl')||1)}catch(e){return 1}})(),N=o.n||Math.min(10,5+((LV-1)/5|0)),K=o.n?{5:4,6:5,7:6,8:7}[N]:Math.min(9,N-2+(((LV-1)%5)>=2)+(((LV-1)%5)>=4)),T=N*N,PAL=['#ef5350','#1e6fff','#00b81a','#ffeb00','#ff8c00','#00e5ff','#a24fb0','#ff6fb5','#b6e03a'],S=84,W=N*S,cv=$('canvas','pv'),clr=$('button','sm pvb','↻ Leeren');cv.width=cv.height=W;app.append(cv,clr);const x=cv.getContext('2d');
const adj=(a,b)=>Math.abs((a/N|0)-(b/N|0))+Math.abs(a%N-b%N)==1;
let ends=[];
for(let tr=0;tr<300;tr++){let p=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)p.push(r*N+(r%2?N-1-c:c));
for(let i=0;i<T*40;i++){if(R(2))p.reverse();const pos=[];p.forEach((v,j)=>pos[v]=j);const h=p[0],r=h/N|0,c=h%N,ns=[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,d])=>a>=0&&d>=0&&a<N&&d<N).map(([a,d])=>a*N+d).filter(q=>pos[q]>1);if(!ns.length)continue;const j=pos[ns[R(ns.length)]];p=p.slice(0,j).reverse().concat(p.slice(j))}
const mn=tr<250?3:2;let cuts=[];while(cuts.length<K-1){const q=1+R(T-1);if(!cuts.includes(q))cuts.push(q)}cuts.sort((a,b)=>a-b);const b=[0,...cuts,T];let ok=1,e=[];for(let i=0;i<K;i++){const a=b[i],z=b[i+1]-1;if(z-a+1<mn||(tr<200&&adj(p[a],p[z])))ok=0;e.push([p[a],p[z]])}
ends=e;if(ok)break}
const endc=Array(T).fill(-1),own=Array(T).fill(-1),path=Array.from({length:K},()=>[]);ends.forEach(([a,b],k)=>{endc[a]=endc[b]=k});
let cur=-1,done=0,mv=0;
const cut=(k,from)=>{for(const c of path[k].slice(from))own[c]=-1;path[k].length=from};
const comp=k=>{const P=path[k];return P.length>1&&endc[P[P.length-1]]==k};
const stat=()=>{const n=path.filter((_,k)=>comp(k)).length,f=Math.round(own.filter(v=>v>=0).length*100/T);s.innerHTML=`${LV?'Level '+LV+' · ':''}Verbunden ${n}/${K} · Felder ${f}%`;return[n,f]};
function draw(){x.clearRect(0,0,W,W);for(let c=0;c<T;c++){const X=(c%N)*S,Y=(c/N|0)*S;x.fillStyle=own[c]>=0?PAL[own[c]]+'38':'#202429';x.beginPath();if(x.roundRect)x.roundRect(X+3,Y+3,S-6,S-6,10);else x.rect(X+3,Y+3,S-6,S-6);x.fill()}
x.lineCap=x.lineJoin='round';x.lineWidth=S*.34;path.forEach((P,k)=>{if(P.length>1){x.strokeStyle=PAL[k];x.beginPath();P.forEach((c,i)=>{const X=(c%N+.5)*S,Y=((c/N|0)+.5)*S;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}});
ends.forEach(([a,b],k)=>{x.fillStyle=PAL[k];for(const c of[a,b]){x.beginPath();x.arc((c%N+.5)*S,((c/N|0)+.5)*S,S*.3,0,7);x.fill()}});stat()}
function step(c){const P=path[cur],l=P[P.length-1];if(c==l)return 1;if(P.length>1&&c==P[P.length-2]){own[l]=-1;P.pop();return 1}
if(comp(cur))return 0;if(endc[c]>=0&&endc[c]!=cur)return 0;
if(own[c]==cur){cut(cur,P.indexOf(c)+1);return 1}
if(own[c]>=0){const k=own[c];cut(k,path[k].indexOf(c))}
P.push(c);own[c]=cur;return 1}
function go(c){if(cur<0)return;for(let i=0;i<12;i++){const P=path[cur],l=P[P.length-1];if(l==c)return;let n=c;if(!adj(l,c)){const dr=(c/N|0)-(l/N|0),dc=c%N-l%N;n=Math.abs(dr)>=Math.abs(dc)?l+Math.sign(dr)*N:l+Math.sign(dc)}if(!step(n))return}}
const at=e=>{const r=cv.getBoundingClientRect(),cx=Math.min(N-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*N))),cy=Math.min(N-1,Math.max(0,Math.floor((e.clientY-r.top)/r.height*N)));return cy*N+cx};
cv.onpointerdown=e=>{if(done)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const c=at(e);if(endc[c]>=0){const k=endc[c];cut(k,0);path[k]=[c];own[c]=k;cur=k;mv++}else if(own[c]>=0){const k=own[c];cut(k,path[k].indexOf(c)+1);cur=k;mv++}draw()};
cv.onpointermove=e=>{if(cur<0||done)return;for(const q of(e.getCoalescedEvents?e.getCoalescedEvents():[e]))go(at(q));draw()};cv.oncontextmenu=e=>e.preventDefault();
const up=()=>{if(cur<0)return;cur=-1;const[n,f]=stat();if(n==K&&!done){done=1;if(LV)try{localStorage.setItem('pvl',LV+1)}catch(e){}later(()=>endScreen({kind:'win',emoji:'🔴',againLabel:LV?'▶ Level '+(LV+1):'',title:LV?'Level '+LV+' geschafft!':'Alle verbunden!',sub:f==100?'Und das ganze Feld gefüllt – perfekt!':'Alle Paare sind verbunden. Schaffst du es auch mit gefülltem Feld?',stats:[['Züge',mv],['Felder',f+'%']]}),500)}};
cv.onpointerup=cv.onpointercancel=up;
clr.onclick=()=>{if(done)return;for(let k=0;k<K;k++)cut(k,0);mv=0;draw()};
draw()}
registerGame({id:'punkte-verbinden',n:'Punkte verbinden',i:'🔴',cat:'Puzzle',c:['#a24fb0','#1e6fff'],fl:'',pl:'1',rules:'Verbinde gleichfarbige Punkte mit einer Linie. Linien dürfen sich nicht kreuzen. Im Stufen-Modus wird das Feld größer und es kommen mehr Farben dazu, dein Level wird gespeichert.',o:[['n','Modus',[['Stufen (wird schwerer)',0],['Frei 5×5',5],['Frei 6×6',6],['Frei 7×7',7],['Frei 8×8',8]],0]],f:pvf});
HELP['Punkte verbinden']={z:'Verbinde alle Paare gleichfarbiger Punkte. Die Linien dürfen sich nicht kreuzen oder überlappen. Besonders elegant: am Ende ist das ganze Feld gefüllt.',s:['Setze den Finger auf einen Punkt und ziehe zum Punkt derselben Farbe.','Ziehst du über eine fremde Linie, wird diese an der Stelle durchtrennt und du musst sie neu ziehen.','Tippe mitten auf eine Linie, um sie dort zu kürzen und neu weiterzuziehen. Zurückziehen macht einen Schritt rückgängig.','Im Stufen-Modus beginnst du mit 5×5 und es wird Level für Level größer (bis 10×10) mit immer mehr Farben. Dein Level bleibt gespeichert. Im freien Modus wählst du die Größe selbst.','Sind alle Paare verbunden, hast du gewonnen. Mit „Leeren“ räumst du das Feld, mit ↻ oben gibt es ein neues Rätsel.']};
