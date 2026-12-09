
// Mühle
function mu(o){const s=bar(()=>mu(o),'.mw'),NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'svg'),W=$('div','mw'),pn=[$('div','mpn'),$('div','mpn')];g.setAttribute('viewBox','-1.25 -1.25 8.5 8.5');g.setAttribute('class','mu');W.append(pn[1],g,pn[0]);app.append(W);
const P=[],M=[];for(let r=0;r<3;r++){const a=r,b=3,c=6-r;P.push([a,a],[b,a],[c,a],[c,b],[c,c],[b,c],[a,c],[a,b]);for(let i=0;i<8;i+=2)M.push([r*8+i,r*8+(i+1)%8,r*8+(i+2)%8])}for(let i=1;i<8;i+=2)M.push([i,i+8,i+16]);
const nb=i=>{const r=i>>3,j=i&7,a=[r*8+(j+1)%8,r*8+(j+7)%8];if(j%2){if(r)a.push(i-8);if(r<2)a.push(i+8)}return a};let b=Array(24).fill(null),hand=[9,9],cur=0,sel=null,rem=0,over=-1;
const cnt=p=>b.filter(v=>v===p).length+hand[p],mill=(i,p)=>M.some(l=>l.includes(i)&&l.every(x=>b[x]===p)),fly=p=>!hand[p]&&cnt(p)==3,
rm=p=>{const a=[...b.keys()].filter(i=>b[i]===p),f=a.filter(i=>!mill(i,p));return f.length?f:a},
mv=p=>{const r=[];b.forEach((v,i)=>{if(v===p)(fly(p)?[...b.keys()].filter(j=>b[j]==null):nb(i).filter(j=>b[j]==null)).forEach(j=>r.push([i,j]))});return r};
const end=()=>{const n=1-cur;if(cnt(n)<3||(!hand[n]&&!mv(n).length)){over=cur;const w=over;later(()=>duelEnd(w,{review:true,sub:cnt(n)<3?'Nur noch zwei Steine übrig.':'Kein Zug mehr möglich.'}),800)}else cur=n},after=()=>{draw();if(over<0&&o.m==1&&cur==1)later(ai,650)};
const click=i=>{if(over>=0)return;
if(rem){if(!rm(1-cur).includes(i))return;gl={k:'rm',t:i,v:1-cur,p:cur};b[i]=null;rem=0;end();after();return}
if(hand[cur]){if(b[i]!=null)return;gl={k:'put',t:i,p:cur};lm={f:null,t:i};b[i]=cur;hand[cur]--;if(mill(i,cur))rem=1;else end();sel=null;after();return}
if(b[i]===cur){sel=i;draw();return}
if(sel!=null&&b[i]==null&&(fly(cur)||nb(sel).includes(i))){gl={k:'mv',f:sel,t:i,p:cur};lm={f:sel,t:i};b[i]=cur;b[sel]=null;sel=null;if(mill(i,cur))rem=1;else end();after()}};
const thr=i=>M.filter(l=>l.includes(i)&&l.filter(k=>b[k]===0).length==2&&l.filter(k=>b[k]==null).length==1).length*3+nb(i).filter(k=>b[k]==null).length*.5;
const ai=()=>{if(over>=0)return;const lv=o.d??1;if(rem){const a=rm(0);click(lv==0?a[R(a.length)]:a.sort((p,q)=>thr(q)-thr(p)+Math.random()-.5)[0]);return}const m=hand[1]?[...b.keys()].filter(i=>b[i]==null).map(i=>[null,i]):mv(1);if(!m.length)return;
const sc=([f,t])=>{const x=[...b];if(f!=null)x[f]=null;x[t]=1;const mi=M.some(l=>l.includes(t)&&l.every(k=>x[k]===1))?10:0;if(lv==0)return(R(2)?mi:0)+Math.random()*9;
let v=mi+(M.some(l=>l.includes(t)&&l.filter(k=>b[k]===0).length==2)?6:0)+Math.random()*3;
if(lv==2){v+=M.filter(l=>l.includes(t)&&l.filter(k=>x[k]===1).length==2&&l.filter(k=>x[k]==null).length==1).length*4+nb(t).filter(k=>x[k]==null).length*.6;if(f!=null&&M.some(l=>l.includes(f)&&l.filter(k=>b[k]===0).length==2&&l.filter(k=>b[k]==null).length==1))v-=3}return v};
m.sort((p,q)=>sc(q)-sc(p));const[f,t]=m[0];if(f!=null)sel=f;click(t)};
let gl=null,lm=null;const SN=[];
const sv=(par,t,at,sty)=>{const e=document.createElementNS(NS,t);for(const k in at)e.setAttribute(k,at[k]);if(sty)e.style.cssText=sty;par.append(e);return e};
const df=sv(g,'defs',{});df.innerHTML=`<linearGradient id="mwf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecbf80"/><stop offset=".55" stop-color="#d19b57"/><stop offset="1" stop-color="#b8803f"/></linearGradient>
<linearGradient id="mwe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6531"/><stop offset="1" stop-color="#583416"/></linearGradient>
<filter id="mwg" x="-50%" y="-50%" width="200%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".014 .4" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 .30  0 0 0 0 .16  0 0 0 0 .05  1.8 0 0 0 -.66"/></filter>
<clipPath id="mwc"><rect x="-1.04" y="-1.04" width="8.08" height="8.08" rx=".46"/></clipPath>
<radialGradient id="mwv" cx=".5" cy=".5" r=".78"><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a200a" stop-opacity=".42"/></radialGradient>
<radialGradient id="mws" cx=".5" cy=".5" r=".5"><stop offset=".45" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="mwd" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
<radialGradient id="mwh" cx=".34" cy=".26" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".42" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="mwk" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="#2a1607"/><stop offset="1" stop-color="#5e3a16"/></radialGradient>`;
/* Brett (statisch): Holzrahmen, Maserung, eingravierte Linien, Mulden an den Punkten */
sv(g,'rect',{x:-1.2,y:-1.2,width:8.4,height:8.4,rx:.6,fill:'url(#mwe)'});
const fc={x:-1.04,y:-1.04,width:8.08,height:8.08,rx:.46};
sv(g,'rect',{...fc,fill:'url(#mwf)'});sv(g,'rect',{...fc,filter:'url(#mwg)','clip-path':'url(#mwc)',opacity:.85});sv(g,'rect',{...fc,fill:'url(#mwv)'});
sv(g,'rect',{...fc,fill:'none',stroke:'#fff5d8','stroke-opacity':.35,'stroke-width':.035});
let D='';[0,1,2].forEach(r=>{D+=`M${r} ${r}H${6-r}V${6-r}H${r}Z`});D+='M3 0V2M3 4V6M0 3H2M4 3H6';
sv(g,'path',{d:D,fill:'none',stroke:'#ffe8bd','stroke-opacity':.5,'stroke-width':.07,'stroke-linecap':'round','stroke-linejoin':'round',transform:'translate(.03 .05)'});
sv(g,'path',{d:D,fill:'none',stroke:'#3b1f09','stroke-opacity':.88,'stroke-width':.1,'stroke-linecap':'round','stroke-linejoin':'round'});
P.forEach(([x,y])=>{sv(g,'circle',{cx:x,cy:y,r:.2,fill:'#3b1f09','fill-opacity':.55});sv(g,'circle',{cx:x,cy:y,r:.14,fill:'url(#mwk)'});sv(g,'circle',{cx:x,cy:y,r:.2,fill:'none',stroke:'#ffe8bd','stroke-opacity':.35,'stroke-width':.03,transform:'translate(.02 .035)'})});
const mfx=sv(g,'g',{}),st=sv(g,'g',{}),hit=sv(g,'g',{});
P.forEach(([x,y],i)=>{const c=sv(hit,'circle',{cx:x,cy:y,r:.5},'fill:transparent;cursor:pointer');c.onclick=()=>{if(!(o.m==1&&cur==1))click(i)}});
g.style.overflow='visible';
const stone=(par,i,v)=>{const[x,y]=P[i],og=sv(par,'g',{transform:`translate(${x} ${y})`}),ig=sv(og,'g',{class:'mps'});
sv(ig,'circle',{cx:.04,cy:.11,r:.42,fill:'url(#mws)'});sv(ig,'circle',{r:.37},`fill:var(--p${v})`);sv(ig,'circle',{r:.37,fill:'url(#mwd)'});
sv(ig,'circle',{r:.37,fill:'none',stroke:'#fff','stroke-opacity':.3,'stroke-width':.035});sv(ig,'circle',{r:.24,fill:'none',stroke:'#000','stroke-opacity':.13,'stroke-width':.05});sv(ig,'circle',{r:.37,fill:'url(#mwh)'});return{og,ig}};
const toUser=(el,i)=>{const ctm=g.getScreenCTM();if(!el||!ctm)return null;const r=el.getBoundingClientRect(),pt=g.createSVGPoint();pt.x=r.left+r.width/2;pt.y=r.top+r.height/2;const u=pt.matrixTransform(ctm.inverse());return[u.x-P[i][0],u.y-P[i][1]]};
const draw=()=>{mfx.innerHTML='';st.innerHTML='';SN.length=0;
const RM=rem?rm(1-cur):[],tg=sel!=null&&over<0?(fly(cur)?[...b.keys()].filter(j=>b[j]==null):nb(sel).filter(j=>b[j]==null)):[];
M.forEach(l=>{const v=b[l[0]];if(v!=null&&l.every(k=>b[k]===v)){const A=P[l[0]],Z=P[l[2]];sv(mfx,'line',{x1:A[0],y1:A[1],x2:Z[0],y2:Z[1],'stroke-linecap':'round','stroke-width':.22,class:'mgl'},`stroke:var(--p${v})`)}});
if(lm&&lm.f!=null&&b[lm.f]==null)sv(st,'circle',{cx:P[lm.f][0],cy:P[lm.f][1],r:.27,fill:'none',stroke:'#fff','stroke-opacity':.4,'stroke-width':.04,'stroke-dasharray':'.09 .09'});
tg.forEach(j=>sv(st,'circle',{cx:P[j][0],cy:P[j][1],r:.17,class:'mhint'},`fill:var(--p${cur})`));
b.forEach((v,i)=>{if(v==null)return;const{og,ig}=stone(st,i,v);SN[i]=ig;
if(lm&&lm.t===i&&over<0&&!RM.includes(i))sv(og,'circle',{r:.46,class:'mlm'});
if(sel===i)sv(og,'circle',{r:.5,class:'msel'});if(RM.includes(i))sv(og,'circle',{r:.5,class:'mrm'})});
pn.forEach((d,p)=>{const act=over<0&&cur===p,win=over===p,n=cnt(p),h=hand[p];d.className='mpn'+(act?' act':'')+(win?' win':'');d.style.setProperty('--c',`var(--p${p})`);
d.innerHTML=`<span class="mpa"></span><span class="mpt"><b>${names[p]}</b><small>${win?'🏆 Gewinner':act?(rem?'Stein entfernen!':h?'Stein setzen':fly(p)?'Springen erlaubt!':'Stein ziehen'):'wartet …'}</small></span>${h?`<span class="mrs">${Array.from({length:9},(_,k)=>`<i class="mrz${k<h?'':' e'}"></i>`).join('')}</span>`:''}<span class="mpc"><b>${n}</b><small>${n==1?'Stein':'Steine'}</small></span>`});
if(gl&&!ZRM){const q=gl;gl=null;const ig=SN[q.t];
if(q.k=='put'&&ig){let dx=0,dy=-1.4;const u=toUser(pn[q.p].querySelectorAll('.mrz')[hand[q.p]],q.t);if(u){dx=u[0];dy=u[1]}ig.parentNode.parentNode.append(ig.parentNode);
ig.animate([{transform:`translate(${dx}px,${dy}px) scale(.5)`},{transform:`translate(${dx*.4}px,${dy*.4-.55}px) scale(1.3)`,offset:.5},{transform:'translate(0,0) scale(1)',offset:.84},{transform:'scale(1.07,.93)',offset:.92},{transform:'none'}],{duration:620,easing:'cubic-bezier(.35,.55,.45,1)'})}
else if(q.k=='mv'&&ig){const dx=P[q.f][0]-P[q.t][0],dy=P[q.f][1]-P[q.t][1];ig.parentNode.parentNode.append(ig.parentNode);
ig.animate([{transform:`translate(${dx}px,${dy}px) scale(1.18)`},{transform:'translate(0,0) scale(1.18)',offset:.8},{transform:'none'}],{duration:360+Math.hypot(dx,dy)*55,easing:'cubic-bezier(.22,1,.36,1)'})}
else if(q.k=='rm'){const gh=stone(st,q.t,q.v);gh.og.style.pointerEvents='none';
gh.ig.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate(0,-.45px) scale(1.3) rotate(12deg)',opacity:.95,offset:.35},{transform:'translate(0,-1px) scale(.25) rotate(40deg)',opacity:0}],{duration:520,easing:'ease-in'}).onfinish=()=>gh.og.remove();
const rg=sv(st,'circle',{cx:P[q.t][0],cy:P[q.t][1],r:.3,fill:'none',stroke:'#fff','stroke-width':.07,'stroke-opacity':.8,class:'mps'},'pointer-events:none');
rg.animate([{transform:'scale(.6)',opacity:.9},{transform:'scale(2.6)',opacity:0}],{duration:480,easing:'ease-out'}).onfinish=()=>rg.remove()}}
s.innerHTML=over>=0?`${dot(over)}${names[over]} gewinnt! 🏆`:`${dot(cur)}${rem?'Stein entfernen!':names[cur]}`};draw()}

registerGame({"id": "muehle", "n": "Mühle", "i": "⭕", "cat": "Brettspiele", "c": ["#b45309", "#7c2d12"], "fl": "", "pl": "1–2", "rules": "Je 9 Steine setzen, dann ziehen. Drei in einer Reihe: gegnerischen Stein entfernen. Mit nur 3 Steinen darfst du springen.", "o": [["m", "Gegner", [["Computer", 1], ["Zu zweit", 2]]], ["d", "Computer-Stärke", [["Leicht", 0], ["Mittel", 1], ["Schwer", 2]], 1]], "css": true,f:mu});

