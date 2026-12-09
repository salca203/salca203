
// Color Slide: bunte Sechseck-Stapel auf ein Brett ziehen. Gleiche Farben wandern zusammen, zehn gleiche in Folge lösen sich auf.
function csl(o){const s=bar(()=>csl(o)),W=480,H=780,S=50,key='slC'+o.c,cv=$('canvas','hk');cv.width=W;cv.height=H;app.append(cv);
const x=cv.getContext('2d'),fx=FX();let best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const COL=[['#ff3d7f','#b0124f'],['#2a9bff','#0f55a8'],['#22d03a','#0e7d1f'],['#ffd21f','#b78a00'],['#c04bff','#7b1fb3'],['#ff8a1f','#b45000']];
const CX=W/2,CY=298,D=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]],cells=[],map={},TX=[90,240,390],TY=708,TS=.82;
for(let r=-2;r<=2;r++)for(let q=-2;q<=2;q++)if(Math.abs(q+r)<=2){const c={q,r,x:CX+S*1.732*(q+r/2),y:CY+S*1.5*r,st:[],hide:0,hu:0,pop:0};cells.push(c);map[q+','+r]=c}
cells.sort((a,b)=>a.r-b.r||a.q-b.q);
const nbs=c=>D.map(d=>map[(c.q+d[0])+','+(c.r+d[1])]).filter(Boolean),run=a=>{let n=0;const c=a[a.length-1];for(let i=a.length-1;i>=0&&a[i]==c;i--)n++;return n},th=n=>Math.min(7,96/Math.max(1,n));
let tray=[null,null,null],sel=null,drag=null,busy=false,over=false,score=0,cleared=0,chain=0,fl=[],trayT=0;
const u=()=>s.innerHTML=`Punkte ${score} · 🏆 ${Math.max(best,score)}`,
gen=()=>{const nc=Math.min(6,o.c+Math.floor(score/800)),k=Math.random()<.25?1:2+(Math.random()<.35?1:0),cs=shuf([...Array(nc).keys()]).slice(0,k),st=[];cs.forEach(c=>{const n=1+R(4);for(let i=0;i<n;i++)st.push(c)});if(st.length<2)st.push(st[0]);return st},
refill=()=>{tray=[gen(),gen(),gen()];trayT=performance.now()},
finish=()=>{over=true;const nb=score>best;if(nb){best=score;try{localStorage.setItem(key,best)}catch(e){}}u();later(()=>scoreEnd({title:nb?'Neuer Bestwert!':'Brett voll!',emoji:nb?'🏆':'🧩',best:nb,sub:nb?'So viele Punkte hattest du noch nie.':'Kein Platz mehr für neue Stapel.',stats:[['Punkte',score],['Gelöschte Stapel',cleared],['Bestwert',best]]}),700)},
after=()=>{busy=false;chain=0;if(tray.every(t=>!t))refill();if(!cells.some(c=>!c.st.length))finish()},
findMove=()=>{let b=null,bs=-1;cells.forEach((a,ia)=>{if(!a.st.length)return;const ta=a.st[a.st.length-1],ra=run(a.st);for(const c of nbs(a)){if(!c.st.length||c.st[c.st.length-1]!=ta)continue;const rc=run(c.st);if(ra>rc||(ra==rc&&ia<cells.indexOf(c))){const sc=ra+rc+(c.st.length==rc?5:0);if(sc>bs){bs=sc;b=[c,a]}}}});return b},
mv=(src,dst)=>{const n=run(src.st),col=src.st[src.st.length-1],sl=src.st.length,dl=dst.st.length,now=performance.now();
 for(let j=0;j<n;j++)fl.push({c:col,x0:src.x,y0:src.y-(sl-j)*th(sl),x1:dst.x,y1:dst.y-(dl+j+1)*th(dl+n),ts:now+j*45,te:now+j*45+230});
 src.st.length=sl-n;for(let j=0;j<n;j++)dst.st.push(col);dst.hide=n;dst.hu=now+230+(n-1)*45;dst.pop=dst.hu;return n},
settle=()=>{const cl=cells.find(c=>c.st.length&&run(c.st)>=10);
 if(cl){const n=run(cl.st),col=cl.st[cl.st.length-1];cl.st.length-=n;chain++;const pts=n*10*chain;score+=pts;cleared++;
  fx.burst(cl.x,cl.y-30,COL[col][0],26,6,44,7);fx.burst(cl.x,cl.y-30,'#fff',10,4,28,4);fx.ring(cl.x,cl.y-20,COL[col][0],50);fx.text(cl.x,cl.y-60,'+'+pts,'#fff',26,60);if(chain>1)fx.text(cl.x,cl.y-92,'Kette ×'+chain,'#ffd166',22,60);
  cl.pop=performance.now();u();later(settle,380);return}
 const m=findMove();if(m){const n=mv(m[0],m[1]);later(settle,300+(n-1)*45);return}
 after()},
place=(i,c)=>{if(busy||over||!tray[i]||c.st.length)return;c.st=tray[i];tray[i]=null;sel=null;score+=c.st.length;c.pop=performance.now();busy=true;u();later(settle,220)};
// Startbrett
shuf(cells).slice(0,5).forEach(c=>c.st=gen());refill();trayT=0;u();
// Eingaben: Stapel antippen und Zielfeld antippen, oder Stapel aufs Brett ziehen
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]},
cellAt=(px,py)=>{let b=null,bd=S*.95;for(const c of cells){const d=Math.hypot(c.x-px,c.y-py);if(d<bd){bd=d;b=c}}return b};
cv.onpointerdown=e=>{if(busy||over)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}const[px,py]=pt(e);
 for(let i=0;i<3;i++)if(tray[i]&&Math.hypot(px-TX[i],py-(TY-30))<75){drag={i,x:px,y:py,sx:px,sy:py,mv:0};return}
 if(sel!=null){const c=cellAt(px,py);if(c&&!c.st.length)place(sel,c)}};
cv.onpointermove=e=>{if(!drag)return;const[px,py]=pt(e);drag.x=px;drag.y=py;if(Math.hypot(px-drag.sx,py-drag.sy)>10)drag.mv=1};
cv.onpointerup=cv.onpointercancel=e=>{if(!drag)return;const d=drag;drag=null;if(d.mv){const c=cellAt(d.x,d.y-60);if(c&&!c.st.length&&e.type=='pointerup')place(d.i,c)}else sel=sel==d.i?null:d.i};
// Zeichnen
const hexp=(px,py,r)=>{x.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i-30);x[i?'lineTo':'moveTo'](px+Math.cos(a)*r,py+Math.sin(a)*r)}x.closePath()},
tile=(px,py,r,c,t)=>{x.lineJoin='round';x.lineWidth=6;x.fillStyle=x.strokeStyle=COL[c][1];hexp(px,py,r);x.fill();x.stroke();x.fillStyle=x.strokeStyle=COL[c][0];hexp(px,py-t,r);x.fill();x.stroke()},
stack=(st,px,py,r,hide)=>{const n=st.length-hide,t=th(st.length)*r/S;for(let i=0;i<n;i++)tile(px,py-i*t,r-3,st[i],t);
 if(n>0){x.textAlign='center';x.font=`900 ${Math.round(r*.55)}px ui-rounded,system-ui,sans-serif`;x.lineWidth=4;x.strokeStyle='#00000066';x.lineJoin='round';const ty=py-n*t+r*.19;x.strokeText(run(st.slice(0,n)),px,ty);x.fillStyle='#fff';x.fillText(run(st.slice(0,n)),px,ty)}},
draw=()=>{const now=performance.now();x.save();const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0ea5e9');g.addColorStop(1,'#3b2fb8');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.font='900 46px ui-rounded,system-ui,sans-serif';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#0b1a5a88';x.lineJoin='round';x.strokeText(score,W/2,50);x.fillText(score,W/2,50);
 const tg=drag&&drag.mv?cellAt(drag.x,drag.y-60):null,hl=sel!=null?.12+.1*Math.sin(now/220):0;
 for(const c of cells){if(!c.st.length){x.fillStyle=(tg===c&&!c.st.length)?'#ffffff77':`rgba(255,255,255,${.2+hl})`;hexp(c.x,c.y,S-4);x.fill();if(tg===c){x.strokeStyle='#ffd166';x.lineWidth=4;x.stroke()}continue}
  const p=Math.max(0,1-(now-c.pop+0)/260),pp=now<c.hu?0:p;x.save();if(pp>0){const k=1+.1*Math.sin(Math.PI*(1-pp));x.translate(c.x,c.y);x.scale(k,k);x.translate(-c.x,-c.y)}stack(c.st,c.x,c.y,S,now<c.hu?c.hide:0);x.restore()}
 fl=fl.filter(f=>now<f.te);for(const f of fl){if(now<f.ts)continue;const p=(now-f.ts)/(f.te-f.ts),e=p*p*(3-2*p);tile(f.x0+(f.x1-f.x0)*e,f.y0+(f.y1-f.y0)*e-Math.sin(Math.PI*p)*34,S-3,f.c,th(8))}
 // Ablage
 x.fillStyle='#0b1a5a55';x.beginPath();x.moveTo(20,572);x.lineTo(W-20,572);x.lineTo(W-20,H-30);x.lineTo(20,H-30);x.closePath();x.fill();
 x.fillStyle='#ffffff99';x.font='700 15px ui-rounded,system-ui,sans-serif';x.textAlign='center';x.fillText(sel!=null?'Tippe jetzt auf ein freies Feld':'Ziehe einen Stapel aufs Brett oder tippe ihn an',W/2,597);
 for(let i=0;i<3;i++){hexp(TX[i],TY,S*TS-4);x.fillStyle='#ffffff22';x.fill();if(!tray[i]||(drag&&drag.i==i))continue;const k=Math.min(1,(now-trayT-i*90)/260),lift=sel==i?-14:0;if(k<=0)continue;
  x.save();x.globalAlpha=k;if(sel==i){x.strokeStyle='#ffd166';x.lineWidth=4;hexp(TX[i],TY,S*TS);x.stroke()}stack(tray[i],TX[i],TY+lift+(1-k)*40,S*TS,0);x.restore()}
 if(drag&&drag.mv)stack(tray[drag.i],drag.x,drag.y-60,S,0);
 fx.draw(x);x.restore()};
const go=now=>{fx.step(1);draw();raf=requestAnimationFrame(go)};cv.dbg={cells,get tray(){return tray},get busy(){return busy},get over(){return over},place,get score(){return score}};raf=requestAnimationFrame(go)}

registerGame({"id":"color-slide","n":"Color Slide","i":"🔶","cat":"Puzzle","c":["#0ea5e9","#4f46e5"],"fl":"nt","pl":"1","rules":"Ziehe bunte Sechseck-Stapel aufs Brett. Gleiche Farben wandern zusammen, zehn gleiche in Folge lösen sich auf.","o":[["c","Farben",[["Wenige",3],["Mittel",4],["Viele",5]],1]],f:csl});

// Vorschaubild
(function(){const hx=(cx,cy,r)=>[0,1,2,3,4,5].map(i=>{const a=Math.PI/180*(60*i-30);return(cx+Math.cos(a)*r).toFixed(1)+','+(cy+Math.sin(a)*r).toFixed(1)}).join(' '),
st=(cx,cy,cols)=>cols.map((c,i)=>`<polygon points="${hx(cx,cy-i*10,62)}" fill="${c[1]}" stroke="${c[1]}" stroke-width="8" stroke-linejoin="round"/><polygon points="${hx(cx,cy-i*10-10,62)}" fill="${c[0]}" stroke="${c[0]}" stroke-width="8" stroke-linejoin="round"/>`).join('');
const P=['#ff3d7f','#b0124f'],B=['#2a9bff','#0f55a8'],G=['#22d03a','#0e7d1f'],Y=['#ffd21f','#b78a00'],V=['#c04bff','#7b1fb3'];
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#3b2fb8"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/>`+
st(200,150,[P,P,B,G,G,G])+st(330,130,[Y,Y,V,V])+st(460,150,[B,B,B,P,Y,Y])+st(265,270,[G,G,G,G,V])+st(395,275,[P,P,P,B])+`</svg>`;
if(typeof THUMBS!='undefined')THUMBS['color-slide']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();

