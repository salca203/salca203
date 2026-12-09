
// Sudoku
const sdPC=m=>{let n=0;while(m){m&=m-1;n++}return n};
// Löser: zählt Lösungen bis lim (MRV-Backtracking). rnd=1 mischt die Ziffernreihenfolge (für zufällige Vollgitter).
function sdSolve(g,lim,rnd){
const a=g.slice(),rw=new Uint16Array(9),cl=new Uint16Array(9),bx=new Uint16Array(9);
for(let i=0;i<81;i++)if(a[i]){const b=1<<(a[i]-1),r=(i/9)|0,c=i%9;rw[r]|=b;cl[c]|=b;bx[((r/3)|0)*3+((c/3)|0)]|=b}
let count=0,sol=null;
const rec=()=>{
let best=-1,bm=0,bc=10;
for(let i=0;i<81;i++){if(a[i])continue;const r=(i/9)|0,c=i%9,m=~(rw[r]|cl[c]|bx[((r/3)|0)*3+((c/3)|0)])&511,n=sdPC(m);if(n<bc){bc=n;best=i;bm=m;if(n<=1)break}}
if(best<0){count++;if(!sol)sol=a.slice();return count>=lim}
if(bc==0)return false;
const r=(best/9)|0,c=best%9,b=((r/3)|0)*3+((c/3)|0),ord=rnd?shuf([0,1,2,3,4,5,6,7,8]):[0,1,2,3,4,5,6,7,8];
for(const d of ord){if(!(bm>>d&1))continue;const bit=1<<d;rw[r]|=bit;cl[c]|=bit;bx[b]|=bit;a[best]=d+1;
if(rec())return true;
rw[r]&=~bit;cl[c]&=~bit;bx[b]&=~bit;a[best]=0}
return false};
rec();return{count,sol}}
// Rätsel mit eindeutiger Lösung: Felder in Zufallsreihenfolge entfernen, solange die Lösung eindeutig bleibt.
function sdGen(clues){
const sol=sdSolve(new Array(81).fill(0),1,1).sol,p=sol.slice();let n=81;
const idx=shuf([...Array(81).keys()]);
for(const i of idx){if(n<=clues)break;const v=p[i];p[i]=0;if(sdSolve(p,2).count!=1)p[i]=v;else n--}
return{p,sol}}

(function(){
if(!document.getElementById('sdcss')){const st=document.createElement('style');st.id='sdcss';st.textContent=`
.sd{max-width:520px;margin:0 auto}
.sd-bw{container-type:inline-size;width:min(100%,calc(var(--dvh,100vh)*.5));margin:6px auto 10px}
.sd-b{display:grid;grid-template-columns:repeat(9,1fr);gap:1px;background:var(--line);border:3px solid #a99bff;border-radius:10px;overflow:hidden}
.sd-b.solved{animation:sdw .9s}
@keyframes sdw{40%{transform:scale(1.025);box-shadow:0 0 30px #06d6a0aa}}
.sd-c{aspect-ratio:1;background:var(--card);padding:0;position:relative;display:grid;place-items:center;font-size:6.2cqw;font-weight:700;line-height:1;color:#a99bff;border-radius:0}
.sd-c.r3{border-right:2px solid #a99bff}
.sd-c.b3{border-bottom:2px solid #a99bff}
.sd-c.g{color:#fff;font-weight:900}
.sd-c.hn{color:var(--y)}
.sd-c.rel{background:#2b2358}
.sd-c.sm{background:#3d3182}
.sd-c.sel{background:var(--br);color:#fff}
.sd-c.er{color:#ff6b8b}
.sd-c.wr{background:#6b1d3a;color:#fff}
.sd-n{position:absolute;inset:1px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);font-size:2.5cqw;font-weight:700;color:#c9c0f5;place-items:center}
.sd-n i{font-style:normal}
.sd-p{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;margin:0 0 6px}
.sd-k{background:var(--br);color:#fff;border-radius:10px;padding:9px 0 5px;font-size:clamp(18px,5.6vw,27px);font-weight:900;display:flex;flex-direction:column;align-items:center;line-height:1.05}
.sd-k small{font-size:10px;font-weight:600;opacity:.7;margin-top:2px}
.sd-k:disabled{opacity:.2}
.sd-p.nt .sd-k{background:#0e7490}
@media(min-aspect-ratio:13/10){.sd{max-width:980px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,420px);gap:22px;align-items:center}.sd-bw{width:min(100%,calc(var(--dvh,100vh)*.72))}}
`;document.head.append(st)}

function sudoku(o){
const d=o.d??1,clues=[40,32,27][d],key='sudoku-'+d,skey=(o.daily?'sudoku-day-'+dailyKey()+'-':'sudoku-save-')+d,sd0=ld(skey,null),
fresh=!(sd0&&sd0.p&&sd0.sol&&sd0.val&&sd0.val.length==81&&sd0.notes&&sd0.hint),{p,sol}=fresh?sdGen(clues):sd0;
const s=bar(()=>{sv(skey,null);sudoku(o)}),wrap=$('div','sd'),left=$('div','sd-bw'),b=$('div','sd-b'),right=$('div'),
pad=$('div','sd-p'),cnt=$('div','gxk'),row=$('div','gxbt'),
nb=$('button','sm','✏️ Notizen'),er=$('button','sm','⌫ Löschen'),und=$('button','sm','↶ Zurück'),tip=$('button','sm','💡 Tipp'),chk=$('button','sm','✓ Prüfen');
const val=fresh?p.slice():sd0.val.slice(),giv=p.map(v=>v?1:0),notes=fresh?new Array(81).fill(0):sd0.notes.slice(),hint=fresh?new Array(81).fill(0):sd0.hint.slice(),wrong=new Array(81).fill(0),hist=[],cells=[],keys=[],
P=Array.from({length:81},(_,i)=>{const r=(i/9)|0,c=i%9,br=r-r%3,bc=c-c%3,l=[];for(let j=0;j<81;j++){if(j==i)continue;const jr=(j/9)|0,jc=j%9;if(jr==r||jc==c||(jr>=br&&jr<br+3&&jc>=bc&&jc<bc+3))l.push(j)}return l});
let sel=-1,nm=0,done=0,hints=fresh?0:(sd0.hints||0),bad=0,best=ld(key,0),acc=fresh?0:(sd0.el||0),lt=Date.now();
// Zeit läuft nur, solange die Seite sichtbar ist; Spielstand wird laufend gespeichert und beim nächsten Start fortgesetzt.
const el=()=>Math.round((acc+(document.hidden?0:Date.now()-lt))/1000);
const vis=()=>{if(!wrap.isConnected){document.removeEventListener('visibilitychange',vis);return}if(document.hidden){acc+=Date.now()-lt}else lt=Date.now()};document.addEventListener('visibilitychange',vis);
const save=()=>{if(!done)sv(skey,{p,sol,val,notes,hint,hints,el:acc+(document.hidden?0:Date.now()-lt)})};
const fm=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
const remaining=()=>val.filter((v,i)=>v!=sol[i]).length;
const upd=()=>{cnt.className='gxk';cnt.textContent=done?'🔢 Sudoku gelöst!':'Noch '+val.filter(v=>!v).length+' Felder frei'};
const refresh=()=>{
const sv0=sel>=0?val[sel]:0;
for(let i=0;i<81;i++){const e=cells[i],v=val[i],r=(i/9)|0,c=i%9;
let cl='sd-c'+(c%3==2&&c<8?' r3':'')+(r%3==2&&r<8?' b3':'');
if(giv[i])cl+=' g';else if(hint[i])cl+=' hn';
if(sel>=0){if(i==sel)cl+=' sel';else if(P[sel].includes(i))cl+=' rel';if(sv0&&v==sv0&&i!=sel)cl+=' sm'}
if(v&&!giv[i]&&P[i].some(j=>val[j]==v))cl+=' er';
if(wrong[i])cl+=' wr';
e.className=cl;e.setAttribute('aria-label','Feld '+(r+1)+'/'+(c+1)+(v?', '+v:', leer'));
if(v)e.textContent=v;else if(notes[i]){let h='<span class="sd-n">';for(let n=1;n<=9;n++)h+='<i>'+((notes[i]>>(n-1))&1?n:'')+'</i>';e.innerHTML=h+'</span>'}else e.textContent=''}
for(let n=1;n<=9;n++){const c=val.filter(v=>v==n).length,k=keys[n-1];k.disabled=done||c>=9;k.lastChild.textContent=c>=9?'✓':String(9-c)}
und.disabled=done||!hist.length;upd();save()};
const unwrong=()=>{if(bad){bad=0;wrong.fill(0)}};
const push=()=>{hist.push([val.slice(),notes.slice(),hint.slice()]);if(hist.length>300)hist.shift()};
const win=()=>{done=1;sv(skey,null);const t=el();let nbst=0,m='🔢 Geschafft in '+fm(t);
if(!hints&&(!best||t<best)){best=t;nbst=1;sv(key,t);m+=' · neue Bestzeit!'}
s.innerHTML=m;sel=-1;b.classList.add('solved');[nb,er,und,tip,chk].forEach(x=>x.disabled=true);refresh();
later(()=>endScreen({kind:'win',emoji:'🔢',best:nbst,title:'Sudoku gelöst!',sub:nbst?'Neue Bestzeit für „'+['Leicht','Mittel','Schwer'][d]+'“!':hints?'Mit '+hints+(hints==1?' Tipp':' Tipps')+' gelöst. Für eine Bestzeit geht es ohne.':'Jede Zeile, Spalte und jeder Block stimmt.',stats:[['Zeit',fm(t)],['Bestzeit',best?fm(best):'–']].concat(hints?[['Tipps',hints]]:[]),review:1}),900)};
const finish=()=>{if(!done&&val.every((v,i)=>v==sol[i]))win()};
const put=n=>{if(done||sel<0)return;unwrong();
if(n==0){if(giv[sel]||hint[sel]||(!val[sel]&&!notes[sel]))return;push();val[sel]=0;notes[sel]=0;refresh();return}
if(giv[sel]||hint[sel])return;
if(nm){if(val[sel])return;push();notes[sel]^=1<<(n-1)}
else{push();if(val[sel]==n)val[sel]=0;else{val[sel]=n;notes[sel]=0;for(const j of P[sel])notes[j]&=~(1<<(n-1))}}
refresh();finish()};
for(let i=0;i<81;i++){const e=$('button','sd-c');e.onclick=()=>{if(done)return;unwrong();sel=sel==i?-1:i;refresh()};cells.push(e);b.append(e)}
for(let n=1;n<=9;n++){const k=$('button','sd-k',n+'<small></small>');k.onclick=()=>put(n);keys.push(k);pad.append(k)}
nb.onclick=()=>{nm=!nm;nb.classList.toggle('on',!!nm);pad.classList.toggle('nt',!!nm)};
er.onclick=()=>put(0);
und.onclick=()=>{if(done||!hist.length)return;unwrong();const h=hist.pop();val.splice(0,81,...h[0]);notes.splice(0,81,...h[1]);hint.splice(0,81,...h[2]);refresh()};
tip.onclick=()=>{if(done)return;unwrong();let i=sel>=0&&!giv[sel]&&val[sel]!=sol[sel]?sel:-1;
if(i<0){const l=[];for(let k=0;k<81;k++)if(val[k]!=sol[k])l.push(k);if(!l.length)return;i=l[R(l.length)]}
push();val[i]=sol[i];notes[i]=0;hint[i]=1;for(const j of P[i])notes[j]&=~(1<<(sol[i]-1));sel=i;hints++;refresh();finish()};
chk.onclick=()=>{if(done)return;unwrong();let c=0;for(let i=0;i<81;i++)if(val[i]&&val[i]!=sol[i]){wrong[i]=1;c++}
refresh();cnt.className='gxk'+(c?' err':'');cnt.textContent=c?(c==1?'1 falsche Zahl (rot markiert)':c+' falsche Zahlen (rot markiert)'):'👍 Bisher ist alles richtig';
if(c){bad=1;later(()=>{if(bad&&!done){unwrong();refresh()}},2600)}};
onkeydown=e=>{if(done||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
if(/^[1-9]$/.test(k)){put(+k);e.preventDefault();return}
if(k=='0'||k=='Backspace'||k=='Delete'){put(0);e.preventDefault();return}
if(k=='n'||k=='N'){nb.click();return}
const mv={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[k];
if(mv){e.preventDefault();if(sel<0){sel=40}else{const r=(sel/9)|0,c=sel%9;if(k=='ArrowLeft'&&c>0||k=='ArrowRight'&&c<8||k=='ArrowUp'&&r>0||k=='ArrowDown'&&r<8)sel+=mv}refresh()}};
row.append(nb,er,und,tip,chk);left.append(b);right.append(pad,row,cnt);wrap.append(left,right);app.append(wrap);
refresh();
const tick=()=>{if(!done){s.innerHTML='🧩 '+fm(el())+(best?' · Bestzeit '+fm(best):'');later(tick,1000)}};tick()}

(function(){const bg=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const ex=['53..7....','6..195...','.98....6.','8...6...3','4..8.3..1','7...2...6','.6....28.','...419..5','....8..79'];
const S=34,X0=320-S*4.5,Y0=200-S*4.5;let g='';
g+=`<rect x="${X0-8}" y="${Y0-8}" width="${S*9+16}" height="${S*9+16}" rx="16" fill="#0b1535" opacity=".55"/>`;
for(let r=0;r<9;r++)for(let c=0;c<9;c++){const hi=(r<3&&c<3)||(r>=3&&r<6&&c>=3&&c<6)||(r>=6&&c>=6);
g+=`<rect x="${X0+c*S+1}" y="${Y0+r*S+1}" width="${S-2}" height="${S-2}" rx="4" fill="${hi?'#2a4fb5':'#1e3a8a'}"/>`;
const ch=ex[r][c];if(ch!='.')g+=`<text x="${X0+c*S+S/2}" y="${Y0+r*S+S/2}" dy=".35em" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">${ch}</text>`}
for(let i=0;i<=3;i++){g+=`<rect x="${X0+i*3*S-1.5}" y="${Y0}" width="3" height="${S*9}" fill="#7dd3fc"/><rect x="${X0}" y="${Y0+i*3*S-1.5}" width="${S*9}" height="3" fill="#7dd3fc"/>`}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect width="640" height="400" fill="url(#b)"/>${g}</svg>`;
THUMBS['sudoku']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();

registerGame({id:'sudoku',n:'Sudoku',i:'🔢',cat:'Puzzle',c:['#0ea5e9','#1e3a8a'],fl:'',pl:'1',
rules:'Fülle das 9×9-Gitter so, dass in jeder Zeile, jeder Spalte und jedem 3×3-Block die Ziffern 1 bis 9 genau einmal vorkommen. Tippe ein Feld an und dann unten eine Ziffer. Mit „Notizen“ merkst du dir mögliche Ziffern als kleine Zahlen. „Prüfen“ markiert falsche Zahlen, „Tipp“ setzt eine richtige Ziffer (dann zählt keine Bestzeit). Jedes Rätsel hat genau eine Lösung und lässt sich mit Logik lösen. Am Computer gehen auch Zifferntasten, Pfeiltasten und N für Notizen.',
o:[['d','Schwierigkeit',[['Leicht · 40 Zahlen vorgegeben',0],['Mittel · 32 Zahlen',1],['Schwer · 27 Zahlen',2]],1]],f:sudoku});
})();
