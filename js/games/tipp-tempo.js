
// Tipp-Tempo: Text so schnell wie möglich abtippen (Wörter/Sek) oder 10 Sekunden lang klicken (Klicks/Sek)
(function(){
if(!document.getElementById('tpocss')){const st=document.createElement('style');st.id='tpocss';st.textContent=`
.tpo{max-width:760px;margin:0 auto}
.tpo-t{background:var(--card);border-radius:16px;padding:18px;font:600 clamp(19px,4.6vw,27px)/1.65 ui-rounded,system-ui,sans-serif;word-break:break-word;margin:8px 0}
.tpo-t span{opacity:.5;border-radius:3px}
.tpo-t .ok{opacity:1;color:#06d6a0}
.tpo-t .er{opacity:1;color:#fff;background:#ef476f}
.tpo-t .cur{opacity:1;background:var(--y);color:#14213d}
.tpo-i{width:100%;margin:6px 0 0;font-size:21px}
.tpo-i.bad{border-color:#ef476f}
.tpo-k{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;min-height:min(52vh,380px);margin:10px 0;border-radius:22px;background:linear-gradient(135deg,#6842ff,#c026d3);color:#fff;font-size:20px;text-align:center;padding:16px}
.tpo-k b{font-size:clamp(70px,22vw,140px);line-height:1}
.tpo-k span{opacity:.85;font-weight:600}
`;document.head.append(st)}

const TP_TXT=[
["Der kleine Hund rennt schnell durch den Park.","Am Meer weht ein frischer Wind.","Die Katze sitzt auf dem warmen Dach und schaut zum Mond.","Wir spielen am Abend noch ein Spiel im Garten."],
["Am Strand liegt weicher Sand, die Wellen rauschen leise, und viele Kinder bauen zusammen eine hohe Burg mit einem tiefen Graben.","Wer schnell tippen will, braucht nicht nur flinke Finger, sondern auch Ruhe, Konzentration und ein wenig Training jeden Tag.","Im Wald riecht es nach Moos und Regen, irgendwo klopft ein Specht an einen alten Baum, und sonst ist es ganz still."],
["Eine Reise beginnt oft mit einem einzigen Schritt, doch bis man wirklich ankommt, vergehen Stunden, Tage oder sogar Wochen. Unterwegs trifft man nette Leute, sieht neue Orte, probiert fremdes Essen und lernt eine Menge dazu.","Lange bevor die Sonne aufgeht, brennt in der kleinen Backstube schon Licht. Der Teig ruht in runden Schalen, der Ofen wird langsam warm, und bald duftet die ganze Gasse nach frischem Brot."]
];
const tpf=(n,d)=>n.toFixed(d??2).replace('.',',');

function tippTempo(o){
if(o.m==1)return klickTempo(o);
const L=o.l??1,pool=TP_TXT[L],txt=pool[R(pool.length)],words=txt.split(' ').length,key='tipp-'+L,
s=bar(()=>tippTempo(o)),wrap=$('div','tpo'),box=$('div','tpo-t'),inp=$('input','tpo-i'),hint=$('p','sub','Die Zeit startet mit dem ersten Buchstaben. Fehler werden rot – korrigiere sie mit der Löschtaste.');
inp.type='text';inp.placeholder='Hier tippen …';
['autocomplete','autocorrect','autocapitalize','spellcheck'].forEach(a=>inp.setAttribute(a,a=='autocomplete'||a=='autocorrect'?'off':a=='autocapitalize'?'none':'false'));
inp.setAttribute('aria-label','Text abtippen');
const sp=[...txt].map(c=>{const e=$('span');e.textContent=c;box.append(e);return e});
let t0=0,done=0,err=0,prev='',best=ld(key,0);
const draw=()=>{const v=inp.value;let bad=-1;for(let i=0;i<v.length;i++)if(v[i]!==txt[i]){bad=i;break}
sp.forEach((e,i)=>{e.className=i<v.length?(bad>=0&&i>=bad?'er':'ok'):i==v.length?'cur':''});inp.classList.toggle('bad',bad>=0)};
const okLen=()=>{const v=inp.value;let i=0;while(i<v.length&&v[i]===txt[i])i++;return i};
const finish=()=>{done=1;inp.disabled=true;
const sec=(performance.now()-t0)/1000,wps=words/sec,cps=txt.length/sec,acc=Math.round(100*txt.length/(txt.length+err)),nb=wps>best;
if(nb){best=wps;sv(key,wps)}
s.innerHTML='⌨️ '+tpf(wps)+' Wörter/Sek'+(nb?' · neuer Bestwert!':'');
later(()=>endScreen({kind:'win',emoji:'⌨️',best:nb,title:tpf(wps)+' Wörter/Sek',
sub:nb?'Neuer Bestwert für „'+['Kurz','Mittel','Lang'][L]+'“!':'Dein Bestwert für „'+['Kurz','Mittel','Lang'][L]+'“: '+tpf(best)+' Wörter/Sek',
stats:[['Wörter/Sek',tpf(wps)],['Wörter/Min',Math.round(wps*60)],['Anschläge/Sek',tpf(cps,1)],['Genauigkeit',acc+' %'],['Zeit',tpf(sec,1)+' s'],['Wörter',words]]}),500)};
inp.oninput=()=>{if(done)return;let v=inp.value;if(v.length>txt.length){v=v.slice(0,txt.length);inp.value=v}
if(!t0&&v)t0=performance.now();
if(v.length>prev.length&&v[v.length-1]!==txt[v.length-1])err++;
prev=v;draw();if(v===txt)finish()};
inp.onpaste=inp.ondrop=e=>e.preventDefault();
box.onclick=()=>inp.focus();
wrap.append(box,inp,hint);app.append(wrap);draw();
const tick=()=>{if(done)return;if(t0){const sec=(performance.now()-t0)/1000,w=words*okLen()/txt.length;s.innerHTML='⌨️ '+tpf(sec,1)+' s · '+tpf(sec>0.5?w/sec:0)+' Wörter/Sek'+(best?' · Bestwert '+tpf(best):'')}
else s.innerHTML='⌨️ Tippe los!'+(best?' · Bestwert '+tpf(best)+' Wörter/Sek':'');later(tick,100)};tick();
later(()=>inp.focus(),50)}

function klickTempo(o){
const T=o.t||10,key='klick-'+T,s=bar(()=>klickTempo(o)),wrap=$('div','tpo'),big=$('button','tpo-k','<b>0</b><span>Klicke oder tippe so schnell du kannst!</span>'),
cnt=big.querySelector('b'),lab=big.querySelector('span');
let n=0,t0=0,done=0,best=ld(key,0);
const finish=()=>{done=1;big.disabled=true;const cps=n/T,nb=cps>best;if(nb&&n){best=cps;sv(key,cps)}
s.innerHTML='👆 '+n+' Klicks · '+tpf(cps,1)+' pro Sekunde'+(nb&&n?' · neuer Bestwert!':'');
later(()=>endScreen({kind:'win',emoji:'👆',best:nb&&n>0,title:tpf(cps,1)+' Klicks/Sek',sub:nb&&n?'Neuer Bestwert für '+T+' Sekunden!':'Dein Bestwert für '+T+' Sekunden: '+tpf(best,1)+' Klicks/Sek',
stats:[['Klicks',n],['Klicks/Sek',tpf(cps,1)],['Zeit',T+' s']]}),400)};
const tick=()=>{if(done)return;if(t0){const left=T-(performance.now()-t0)/1000;if(left<=0){finish();return}s.innerHTML='⏱️ '+tpf(left,1)+' s · '+n+' Klicks'}
else s.innerHTML='👆 Der erste Klick startet die Zeit ('+T+' s)'+(best?' · Bestwert '+tpf(best,1)+'/Sek':'');later(tick,50)};
const hit=()=>{if(done)return;const now=performance.now();if(!t0){t0=now;lab.textContent='Weiter, weiter, weiter!'}
if(now-t0>T*1000){finish();return}n++;cnt.textContent=n};
big.onpointerdown=e=>{e.preventDefault();hit()};
big.onkeydown=e=>{if(e.code=='Space'||e.key=='Enter'){e.preventDefault();if(!e.repeat)hit()}};
wrap.append(big);app.append(wrap);tick()}

(function(){const k=(x,y,t,f)=>`<rect x="${x}" y="${y}" width="46" height="46" rx="9" fill="${f}"/><text x="${x+23}" y="${y+23}" dy=".35em" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">${t}</text>`;
let g='';'SCHNELL'.split('').forEach((c,i)=>{g+=k(70+i*70,120,c,i==3?'#ffd166':'rgba(255,255,255,.22)')});
g=g.replace('fill="#fff"','fill="#14213d"');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs><rect width="640" height="400" fill="url(#b)"/>${g}<text x="320" y="270" text-anchor="middle" font-size="54" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">0,9 Wörter/Sek</text></svg>`;
THUMBS['tipp-tempo']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();

registerGame({id:'tipp-tempo',n:'Tipp-Tempo',i:'⌨️',cat:'Action',c:['#06b6d4','#6366f1'],fl:'n',pl:'1',
rules:'Tippen: Du bekommst einen Text und tippst ihn so schnell wie möglich ab. Die Zeit startet mit dem ersten Buchstaben und stoppt, sobald der ganze Text stimmt. Falsche Buchstaben werden rot und müssen korrigiert werden. Am Ende siehst du deine Wörter pro Sekunde, Wörter pro Minute, Anschläge pro Sekunde und die Genauigkeit. Klicken: Der erste Klick startet die Zeit, dann zählt jeder Klick oder Tipp. Am Ende siehst du die Klicks pro Sekunde. Deine Bestwerte werden auf diesem Gerät gespeichert.',
o:[['m','Modus',[['⌨️ Tippen',0],['👆 Klicken',1]]],['l','Textlänge (Tippen)',[['Kurz · ca. 8 Wörter',0],['Mittel · ca. 22 Wörter',1],['Lang · ca. 38 Wörter',2]],1],['t','Dauer (Klicken)',[['5 Sekunden',5],['10 Sekunden',10],['30 Sekunden',30]],1]],f:tippTempo});
})();
