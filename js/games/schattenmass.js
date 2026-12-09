
// Schattenmaß: Schatten von Dingen in die richtige Größe ziehen
(function(){
const OB=[{"id":"eiffel","n":"Eiffelturm","m":330,"ax":"h","word":"hoch","vb":[100,264],"d":"M50 0 L51.5 30 L54 42 L58 42 L58 47 L56 60 L58 100 L61 130 L64 172 L70 172 L70 177 L67 190 L73 219 L81 219 L81 226 L87 264 L75 264 L71 246 L64 233 L50 228 L36 233 L29 246 L25 264 L13 264 L19 226 L19 219 L27 219 L33 190 L30 177 L30 172 L36 172 L39 130 L42 100 L44 60 L42 47 L42 42 L46 42 L48.5 30Z","pre":"","art":"der"},{"id":"wal","n":"Blauwal","m":30,"ax":"w","word":"lang","vb":[120,24],"d":"M120 13C112 7 96 6 80 7C60 8 40 11 14 10L2 4L4 11L0 18L14 12C40 15 60 20 82 21C100 22 114 19 120 13Z M84 20L72 24L78 19Z","pre":"","art":"der"},{"id":"mensch","n":"Mensch","m":1.75,"ax":"h","word":"groß","vb":[36,100],"d":"M9.5 9a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0ZM9 22H27L33 58L28 59L25 38V100H19.5L18 62L16.5 100H11V38L8 59L3 58Z","pre":"","art":"der","dn":"Menschen"},{"id":"giraffe","n":"Giraffe","m":5.5,"ax":"h","word":"hoch","vb":[62,100],"d":"M6 50L32 46L36 20L37 9L35 3L42 0L47 3L58 8L58 12L47 14L47 24L53 48L51 62L48 62V100H43L42 64H18L17 100H12L11 64L8 62L4 56L1 62L0 56Z","pre":"","art":"die"},{"id":"elefant","n":"Elefant","m":6,"ax":"w","word":"lang","vb":[100,60],"d":"M20 14C28 2 60 0 82 8C94 12 98 24 96 38L95 60L83 60L81 44L68 44L67 60L55 60L53 44L40 44L39 60L27 60L26 38C22 38 20 42 20 48C20 54 16 58 10 58C5 58 3 54 5 50C8 44 8 38 8 32C6 22 12 16 20 14Z","pre":"ca. ","art":"der","dn":"Elefanten"},{"id":"liberty","n":"Freiheitsstatue","m":93,"ax":"h","word":"hoch","vb":[38,100],"d":"M7 100V92H11V68H27V92H31V100Z M10 68L13 42L15 30L23 28L27 34L28 68ZM14 22a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM14 19L10 15L15 17Z M17 17L16 12L19 16Z M20 16L22 11L22 17Z M23 18L27 15L25 20Z M22 30L26 28L30 10L26 9Z M25 9H31L32 5H24Z M27 5C26 3 28 1 28 0C29 1 30 3 29 5Z M12 40L7 46L6 36L11 38Z","pre":"","art":"die"},{"id":"pyramide","n":"Cheops-Pyramide","m":139,"ax":"h","word":"hoch","vb":[100,60],"d":"M0 60L50 0L100 60Z","pre":"","art":"die"},{"id":"boeing","n":"Boeing 747","m":71,"ax":"w","word":"lang","vb":[100,28],"d":"M2 14C20 12 60 12 80 12C92 12 98 16 100 19C97 22 92 23 80 23L10 23C6 23 3 20 2 14Z M2 14L0 0L8 0L22 13Z M72 12C72 8 78 6 84 8L90 13Z M50 22L66 22L46 28L40 28Z M54 24H62V28H54Z","pre":"","art":"die"},{"id":"bus","n":"Linienbus","m":12,"ax":"w","word":"lang","vb":[100,26],"d":"M3 4H88C94 4 97 7 97 12V21H3ZM15 21a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM73 21a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z","pre":"","art":"der"},{"id":"burj","n":"Burj Khalifa","m":828,"ax":"h","word":"hoch","vb":[10,100],"d":"M5 0 L5.4 16 L6 18 L5.8 30 L6.8 32 L6.5 46 L7.6 48 L7.4 64 L8.6 66 L8.4 100 L5 100 L1.6 100 L1.4 66 L2.6 64 L2.4 48 L3.5 46 L3.2 32 L4.2 30 L4 18 L4.6 16Z","pre":"","art":"der"},{"id":"dom","n":"Kölner Dom","m":157,"ax":"h","word":"hoch","vb":[55,100],"d":"M3 100 L3 46 L5 44 L5 40 L7 38 L7 33 L9.5 31 L9.5 22 L11.5 18 L12.5 0 L13.5 18 L15.5 22 L15.5 31 L18 33 L18 38 L20 40 L20 44 L22 46 L22 100Z M52 100 L52 46 L50 44 L50 40 L48 38 L48 33 L45.5 31 L45.5 22 L43.5 18 L42.5 0 L41.5 18 L39.5 22 L39.5 31 L37 33 L37 38 L35 40 L35 44 L33 46 L33 100Z M22 100V76L27.5 70L33 76V100Z","pre":"","art":"der"},{"id":"titanic","n":"Titanic","m":269,"ax":"w","word":"lang","vb":[100,15],"d":"M1 8H90L99 7L96 14H8L2 11Z M38 0H42V9H38Z M46 0H50V9H46Z M54 0H58V9H54Z M62 0H66V9H62Z M20 5H72V9H20Z M24.6 2H25.4V9H24.6Z M79.6 2H80.4V9H79.6Z","pre":"","art":"die"},{"id":"hai","n":"Weißer Hai","m":4.8,"ax":"w","word":"lang","vb":[100,40],"d":"M0 4C6 8 10 14 12 19C30 17 44 14 52 3C56 12 60 15 66 17C82 19 94 24 100 28C88 30 76 34 62 36C52 40 44 38 40 33L34 40C34 34 30 31 24 28C20 28 15 28 12 26C10 30 6 34 0 38C3 30 4 22 4 18C3 12 2 8 0 4Z","pre":"ca. ","art":"der"},{"id":"haus","n":"Einfamilienhaus","m":11,"ax":"w","word":"breit","vb":[100,76],"d":"M6 36L50 4L66 15V8H76V22L94 36H86V76H14V36Z","pre":"","art":"das"},{"id":"tvturm","n":"Berliner Fernsehturm","m":368,"ax":"h","word":"hoch","vb":[12,100],"d":"M5.7 0H6.3L6.6 36H5.4ZM1.4 41a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0ZM5.2 44H6.8L8.8 100H3.2Z","pre":"","art":"der"},{"id":"baum","n":"Mammutbaum","m":84,"ax":"h","word":"hoch","vb":[40,100],"d":"M14 100C16 90 17 80 18 62H22C23 80 24 90 26 100ZM6 20a14 14 0 1 0 28 0a14 14 0 1 0 -28 0ZM0 40a11 11 0 1 0 22 0a11 11 0 1 0 -22 0ZM18 42a11 11 0 1 0 22 0a11 11 0 1 0 -22 0ZM10 56a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z","pre":"","art":"der"},{"id":"auto","n":"Kleinwagen","m":4,"ax":"w","word":"lang","vb":[100,36],"d":"M2 28V22C2 19 4 18 8 17L26 14L34 5C36 3 40 2 46 2H64C70 2 74 4 78 10L84 15L93 17C97 18 98 20 98 23V28ZM17 28a7 7 0 1 0 14 0a7 7 0 1 0 -14 0ZM69 28a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z","pre":"ca. ","art":"der"}];
OB.forEach(o=>{const W=o.vb[0],H=o.vb[1],u=o.m/(o.ax=='h'?H:W);o.W=W;o.H=H;o.u=u;o.wm=W*u;o.hm=H*u;o.big=Math.max(o.wm,o.hm)});
const nom=o=>o.art+' <b>'+o.n+'</b>',dat=o=>(o.art=='die'?'zur ':'zum ')+'<b>'+(o.dn||o.n)+'</b>';
const lab=o=>(o.pre||'')+String(o.m).replace('.',',')+' m '+o.word;
const fm=v=>{const r=v>=1000?Math.round(v/50)*50:v>=100?Math.round(v/5)*5:v>=10?Math.round(v):v>=1?Math.round(v*10)/10:Math.round(v*100)/100;return String(r).replace('.',',')};
const fx=f=>String(f<10?Math.round(f*10)/10:Math.round(f)).replace('.',',');
const TOL=[0,1.7,1.6,1.45],SPAN=[0,[2,4],[3,7],[5,15]];
if(!document.getElementById('sgcss')){const st=document.createElement('style');st.id='sgcss';st.textContent=`
.sg{max-width:760px;margin:0 auto}
.sg-q{font-size:20px;line-height:1.35;margin:6px 0 10px}
.sg-ch{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.sg-c{background:var(--card);border-radius:999px;padding:7px 14px;font-size:15px}
.sg-c i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.sg-sc{display:block;height:auto;margin:0 auto;border-radius:18px;width:min(100%,calc(var(--dvh,100vh)*.5*1.714))}
.sg-r{display:flex;gap:10px;align-items:center;margin:14px 0 4px}
.sg-r input[type=range]{flex:1;min-width:0;padding:0;margin:0;border:0;background:none;height:36px;accent-color:#ffd166}
.sg-r .sm{font-size:24px;line-height:1;padding:8px 16px}
.sg-ro{font-size:24px;font-weight:900;text-align:center;margin-top:12px;color:#ffd166}
.sg-rl{display:flex;justify-content:space-between;font-size:13px;opacity:.7;padding:0 66px;margin-bottom:6px}
.sg-res{background:var(--card);border-radius:18px;padding:14px 18px;margin-top:12px;animation:sgp .35s ease-out}
.sg-pct{font-size:46px;font-weight:900;line-height:1.05}
.sg-res .sub{margin:8px 0 0}
@keyframes sgp{from{transform:scale(.94);opacity:0}to{transform:none;opacity:1}}
`;document.head.append(st)}
function pairs(n){const out=[],used=new Set();let g=0;
while(out.length<n&&g++<800){const a=OB[R(OB.length)],b=OB[R(OB.length)];if(a==b)continue;if(g<400&&(used.has(a.id)||used.has(b.id)))continue;const r=a.big/b.big,q=Math.max(r,1/r);if(q<2||q>12)continue;out.push([a,b]);used.add(a.id);used.add(b.id)}
return out}
function sm(o){
const d=o.d||2,N=5,tol=TOL[d],sp=SPAN[d],pr=pairs(N),key='sm'+d;let i=0,sc=[],best=0;try{best=+localStorage.getItem(key)||0}catch(e){}
const s=bar(()=>sm(o)),wrap=$('div','sg');app.append(wrap);
const avg=()=>sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0;
const st=()=>{s.innerHTML=`Runde ${Math.min(i+1,N)}/${N}`+(sc.length?` · Ø ${avg()} %`:'')+(best?` · 🏆 ${best} %`:'')};
function finish(){const m=avg(),nb=m>best;if(nb){best=m;try{localStorage.setItem(key,m)}catch(e){}}st();
endScreen({kind:m>=60?'win':'draw',emoji:m>=85?'🏆':m>=60?'🎯':'📏',best:nb,title:m+' % Größengefühl',sub:m>=85?'Du hast ein Auge für Größen!':m>=60?'Ziemlich gut geschätzt.':m>=35?'Da ist noch Luft nach oben.':'Dinge sind oft viel größer oder kleiner als gedacht.',stats:[['Durchschnitt %',m],['Beste Runde %',Math.max(...sc)],['Bestwert %',best]]})}
function round(){
const rf=pr[i][0],tg=pr[i][1];wrap.innerHTML='';st();
const VW=480,VH=280,GY=244,gap=34;
const s0=Math.min((VW-44-gap)/(rf.wm+tg.wm),(GY-24)/Math.max(rf.hm,tg.hm)),used=(rf.wm+tg.wm)*s0+gap,xr=(VW-used)/2,xt=xr+rf.wm*s0+gap;
const M=sp[0]+Math.random()*(sp[1]-sp[0]),kk=v=>M*Math.max(0,v-25)/975,stp=Math.max(1,Math.round(30/M));
let v0;do{v0=R(1001)}while(Math.abs(kk(v0)-1)<.45);
let k=kk(v0);
const TR=(ob,x,pxm)=>`translate(${x.toFixed(2)} ${(GY-ob.H*ob.u*pxm).toFixed(2)}) scale(${(ob.u*pxm).toFixed(5)})`;
wrap.append($('div','sg-q',`Wie groß ist ${nom(tg)} im Vergleich ${dat(rf)}?`));
wrap.append($('div','sg-ch',`<span class="sg-c"><i style="background:#1b1233"></i>Vorlage: <b>${rf.n}</b>${d<3?' · '+lab(rf):''}</span><span class="sg-c"><i style="background:#ffd166"></i>Du stellst ein: <b>${tg.n}</b></span>`));
const holder=$('div',0,`<svg class="sg-sc" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Schatten im Größenvergleich"><defs><linearGradient id="sgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7b0"/><stop offset="1" stop-color="#ffb870"/></linearGradient></defs><rect width="${VW}" height="${VH}" fill="url(#sgsky)"/><circle cx="420" cy="46" r="26" fill="#fff6d6" opacity=".85"/><rect y="${GY}" width="${VW}" height="${VH-GY}" fill="#c98a4b"/><rect y="${GY}" width="${VW}" height="3" fill="#a86a32"/><g fill="#1b1233"><path transform="${TR(rf,xr,s0)}" d="${rf.d}"/><path id="sgt" transform="${TR(tg,xt,s0*k)}" d="${tg.d}"/></g></svg>`);
wrap.append(holder);const sv=holder.firstChild,gt=sv.querySelector('#sgt');
const ro=$('div','sg-ro'),rl=$('div','sg-rl',`<span>0 m</span><span>${fm(tg.m*M)} m</span>`),rg=$('div','sg-r'),mi=$('button','sm','−'),pl=$('button','sm','+'),sl=$('input'),go=$('button','start','Fertig ✓');
mi.setAttribute('aria-label','Kleiner');pl.setAttribute('aria-label','Größer');
sl.type='range';sl.min=0;sl.max=1000;sl.step=1;sl.value=v0;sl.setAttribute('aria-label','Größe des Schattens');
const ap=()=>{k=kk(+sl.value);gt.style.display=k<=0?'none':'';gt.setAttribute('transform',TR(tg,xt,s0*Math.max(k,1e-4)));ro.innerHTML='≈ '+fm(tg.m*k)+' m '+tg.word};
sl.oninput=ap;mi.onclick=()=>{sl.value=Math.max(0,+sl.value-stp);ap()};pl.onclick=()=>{sl.value=Math.min(1000,+sl.value+stp);ap()};
rl.hidden=d==3;rg.append(mi,sl,pl);wrap.append(ro,rg,rl,go);ap();
go.onclick=()=>{
const e=Math.abs(Math.log(k)),pct=Math.max(0,Math.round(100*(1-e/Math.log(tol))));sc.push(pct);st();
rg.hidden=go.hidden=ro.hidden=rl.hidden=true;
const ns='http://www.w3.org/2000/svg',og=document.createElementNS(ns,'path');og.setAttribute('d',tg.d);og.setAttribute('transform',TR(tg,xt,s0));og.setAttribute('fill','#ffd16655');og.setAttribute('stroke','#d9381e');og.setAttribute('stroke-width','2.5');og.setAttribute('stroke-dasharray','7 5');og.setAttribute('vector-effect','non-scaling-stroke');sv.append(og);
const f=Math.max(k,1/k),col=pct>=70?'#06d6a0':pct>=40?'#ffd166':'#ef476f',vd=pct>=90?'🎯 Volltreffer!':pct>=70?'👏 Stark!':pct>=45?'👍 Nicht schlecht':pct>=20?'🤔 Knapp daneben':'😅 Weit daneben';
const res=$('div','sg-res',`<div class="sg-pct" style="color:${col}">${pct} %</div><div>${vd}</div><p class="sub">Echt: <b>${tg.n}</b> ist ${lab(tg)}.<br>Du: ca. ${fm(tg.m*k)} m ${tg.word} (${k<=0?'kein Schatten':f<1.05?'fast exakt':fx(f)+'× zu '+(k>1?'groß':'klein')}).</p>`);
const nx=$('button','start',i<N-1?'Nächste Runde →':'Ergebnis ansehen');nx.onclick=()=>{i++;if(i<N)round();else finish()};
res.append(nx);wrap.append(res);try{res.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}};
}
round()}
// Vorschaubild
(function(){const E=OB.find(o=>o.id=='eiffel'),Wl=OB.find(o=>o.id=='wal');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7b0"/><stop offset="1" stop-color="#ff9a4d"/></linearGradient></defs><rect width="320" height="200" fill="url(#a)"/><circle cx="268" cy="40" r="24" fill="#fff6d6" opacity=".85"/><rect y="170" width="320" height="30" fill="#b9763a"/><g fill="#1b1233"><path transform="translate(54 20) scale(.57)" d="${E.d}"/><path transform="translate(150 141) scale(1.2)" d="${Wl.d}"/></g><path transform="translate(150 156) scale(.6)" d="${Wl.d}" fill="#ffd16655" stroke="#d9381e" stroke-width="2" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/><rect x="70" y="182" width="180" height="8" rx="4" fill="#fff" opacity=".55"/><circle cx="190" cy="186" r="9" fill="#ffd166"/></svg>`;
THUMBS['schattenmass']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();
registerGame({id:'schattenmass',n:'Schattenmaß',i:'🗼',cat:'Wörter & Quiz',c:['#f59e0b','#9a3412'],fl:'',pl:'1',
rules:'Links siehst du den Schatten eines bekannten Dings in echter Größe, rechts den Schatten eines zweiten Dings – aber in der falschen Größe. Ziehe den Regler, bis der rechte Schatten im richtigen Verhältnis zum linken steht (mit − und + stellst du fein nach). Mit „Fertig“ siehst du die echte Größe als rote gestrichelte Linie. Je genauer du liegst, desto mehr Prozent bekommst du. Ein Durchgang hat 5 Runden. Der Regler beginnt bei 0 m (ganz links, in einem kleinen Bereich am Anschlag, verschwindet der Schatten und du schätzt genau 0 m) und reicht bis zu einem Mehrfachen der echten Größe (bei „Leicht“ etwa das 2- bis 4-Fache, bei „Mittel“ das 3- bis 7-Fache, bei „Schwer“ das 5- bis 15-Fache). Bei „Leicht“ und „Mittel“ stehen die Grenzen unter dem Regler, bei „Schwer“ nicht. Dort wird außerdem die Größe der Vorlage nicht verraten und die Wertung ist am strengsten.',
o:[['d','Schwierigkeit',[['Leicht',1],['Mittel',2],['Schwer',3]],1]],f:sm});
})();
