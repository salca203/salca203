
// 4 Bilder 1 Wort – vier Emoji-Bilder, ein gemeinsames Wort
(function(){
const ray=a=>`<line x1="50" y1="10" x2="50" y2="22" transform="rotate(${a} 50 50)"/>`;
const IC={
sun:`<g stroke="#f59e0b" stroke-width="7" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(ray).join('')}</g><circle cx="50" cy="50" r="23" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>`,
moon:`<path d="M62 10A40 40 0 1 0 90 66A32 32 0 0 1 62 10Z" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><circle cx="76" cy="26" r="3" fill="#fff"/><circle cx="84" cy="40" r="2" fill="#fff"/>`,
heart:`<path d="M50 88C18 64 10 46 10 33a21 21 0 0 1 40-9 21 21 0 0 1 40 9c0 13-8 31-40 55z" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/><path d="M24 34a10 10 0 0 1 10-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
flame:`<path d="M50 8C57 30 80 40 76 66a26 26 0 0 1-52 0c0-14 8-22 14-32 2 8 6 12 10 14C50 36 46 22 50 8Z" fill="#f97316"/><path d="M50 50c5 9 15 13 11 26a13 13 0 0 1-26 0c0-9 8-13 15-26Z" fill="#fde047"/>`,
drop:`<path d="M50 10C50 10 22 44 22 62a28 28 0 0 0 56 0C78 44 50 10 50 10Z" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/><path d="M36 62a14 14 0 0 0 10 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,
tree:`<rect x="43" y="60" width="14" height="30" fill="#92400e"/><circle cx="50" cy="36" r="26" fill="#22c55e"/><circle cx="31" cy="54" r="18" fill="#16a34a"/><circle cx="69" cy="54" r="18" fill="#16a34a"/>`,
house:`<rect x="20" y="46" width="60" height="42" fill="#fde68a" stroke="#b45309" stroke-width="3"/><polygon points="12,50 50,14 88,50" fill="#dc2626" stroke="#991b1b" stroke-width="3" stroke-linejoin="round"/><rect x="42" y="62" width="16" height="26" fill="#92400e"/><rect x="26" y="54" width="12" height="12" fill="#60a5fa"/><rect x="62" y="54" width="12" height="12" fill="#60a5fa"/>`,
fish:`<ellipse cx="44" cy="50" rx="31" ry="20" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/><polygon points="70,50 94,30 94,70" fill="#0ea5e9" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="44" r="4.5" fill="#0c4a6e"/><path d="M48 36q8 14 0 28" fill="none" stroke="#0284c7" stroke-width="3"/>`,
crown:`<polygon points="12,74 18,28 36,50 50,20 64,50 82,28 88,74" fill="#fbbf24" stroke="#d97706" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="74" width="76" height="12" rx="3" fill="#f59e0b" stroke="#d97706" stroke-width="3"/><circle cx="50" cy="62" r="5" fill="#ef4444"/><circle cx="30" cy="62" r="4" fill="#38bdf8"/><circle cx="70" cy="62" r="4" fill="#22c55e"/>`,
star:`<polygon points="50,8 61,37 92,38 68,57 77,88 50,70 23,88 32,57 8,38 39,37" fill="#fbbf24" stroke="#d97706" stroke-width="4" stroke-linejoin="round"/>`,
clock:`<circle cx="50" cy="50" r="40" fill="#fff" stroke="#1f2937" stroke-width="6"/>${[0,90,180,270].map(a=>`<line x1="50" y1="14" x2="50" y2="22" stroke="#1f2937" stroke-width="4" transform="rotate(${a} 50 50)"/>`).join('')}<line x1="50" y1="50" x2="50" y2="26" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="68" y2="58" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#1f2937"/>`,
bulb:`<g stroke="#f59e0b" stroke-width="5" stroke-linecap="round"><line x1="50" y1="6" x2="50" y2="14"/><line x1="16" y1="22" x2="22" y2="28"/><line x1="84" y1="22" x2="78" y2="28"/><line x1="8" y1="50" x2="16" y2="50"/><line x1="92" y1="50" x2="84" y2="50"/></g><path d="M50 18a24 24 0 0 0-14 44c4 4 4 8 4 12h20c0-4 0-8 4-12A24 24 0 0 0 50 18Z" fill="#fde047" stroke="#f59e0b" stroke-width="3"/><rect x="40" y="76" width="20" height="8" rx="3" fill="#9ca3af"/><rect x="43" y="85" width="14" height="7" rx="3" fill="#6b7280"/>`,
bell:`<path d="M50 14c-19 0-27 14-27 32 0 14-6 19-10 24h74c-4-5-10-10-10-24 0-18-8-32-27-32Z" fill="#fbbf24" stroke="#d97706" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="12" r="5" fill="#d97706"/><circle cx="50" cy="80" r="8" fill="#d97706"/>`,
anchor:`<g fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="20" r="8"/><line x1="50" y1="28" x2="50" y2="84"/><line x1="33" y1="42" x2="67" y2="42"/><path d="M16 60c4 18 18 26 34 26s30-8 34-26"/><path d="M8 64l8-6 6 10M92 64l-8-6-6 10"/></g>`,
mountain:`<polygon points="4,84 36,24 58,62 70,42 96,84" fill="#64748b" stroke="#334155" stroke-width="3" stroke-linejoin="round"/><polygon points="36,24 26,42 36,38 44,46" fill="#fff"/><polygon points="70,42 63,54 70,51 77,56" fill="#fff"/>`,
book:`<rect x="16" y="14" width="68" height="72" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/><rect x="26" y="14" width="58" height="62" fill="#f8fafc" stroke="#1e3a8a" stroke-width="3"/><rect x="16" y="76" width="68" height="10" rx="4" fill="#1e40af"/><g stroke="#94a3b8" stroke-width="3"><line x1="34" y1="30" x2="74" y2="30"/><line x1="34" y1="42" x2="74" y2="42"/><line x1="34" y1="54" x2="62" y2="54"/></g>`,
cup:`<g fill="none" stroke="#9ca3af" stroke-width="5" stroke-linecap="round"><path d="M74 42h6a10 10 0 0 1 0 20h-8"/><path d="M34 14q-6 8 0 14M50 10q-6 8 0 14M66 14q-6 8 0 14" stroke="#cbd5e1"/></g><path d="M22 38h54v22a27 27 0 0 1-54 0Z" fill="#fff" stroke="#9ca3af" stroke-width="4"/><rect x="24" y="38" width="50" height="10" fill="#92400e"/><ellipse cx="49" cy="88" rx="30" ry="4" fill="#cbd5e1"/>`,
flower:`<rect x="47" y="52" width="6" height="40" fill="#16a34a"/><path d="M50 78c-16 0-22-10-22-16 12 0 22 4 22 16Z" fill="#22c55e"/>${[0,60,120,180,240,300].map(a=>`<circle cx="50" cy="26" r="14" fill="#f472b6" transform="rotate(${a} 50 42)"/>`).join('')}<circle cx="50" cy="42" r="11" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>`,
bridge:`<path d="M4 54Q50 -2 96 54" fill="none" stroke="#64748b" stroke-width="5"/><g stroke="#94a3b8" stroke-width="3">${[18,30,42,54,66,78].map((x,i)=>{const y=[40,30,24,24,30,40][i];return `<line x1="${x}" y1="${y}" x2="${x}" y2="58"/>`}).join('')}</g><rect x="2" y="56" width="96" height="9" rx="2" fill="#78350f"/><path d="M0 82q12-8 25 0t25 0 25 0 25 0v18H0Z" fill="#38bdf8"/>`
};
const e=(c,f,s)=>({k:'e',c,f,s}),m=(...a)=>({k:'m',a}),t=c=>({k:'t',c}),v=n=>({k:'v',n}),sil='sil';
const P=[
// ---- Stufe 0: leicht
['SONNE',0,[v('sun'),e('🌻'),e('🏖️'),t('___schein')]],
['MOND',0,[v('moon'),e('🌕'),e('👨‍🚀'),t('Voll___')]],
['HERZ',0,[v('heart'),e('💌'),e('💔'),t('Ich ♥ dich')]],
['FEUER',0,[v('flame'),e('🚒'),e('🧯'),t('___wehr')]],
['WASSER',0,[v('drop'),e('🚰'),e('🌊'),t('___fall')]],
['BAUM',0,[v('tree'),e('🍂'),e('🐿️'),t('___haus')]],
['HAUS',0,[v('house'),e('🚪'),e('🛋️'),t('Baum___')]],
['FISCH',0,[v('fish'),e('🎣'),e('🍣'),e('🦈')]],
['KRONE',0,[v('crown'),e('🦷'),e('🌳'),e('🤴')]],
['STERN',0,[v('star'),e('🌠'),e('🔭'),e('🎄')]],
['UHR',0,[v('clock'),e('⏰'),e('🕰️'),t('Tick\nTack')]],
['LICHT',0,[v('bulb'),e('🔦'),e('🕯️'),t('Es werde ___')]],
['GLOCKE',0,[v('bell'),e('⛪'),e('🐄'),t('Kuh___')]],
['ANKER',0,[v('anchor'),e('🚢'),e('🏴‍☠️'),e('🌊')]],
['BERG',0,[v('mountain'),e('🧗'),e('⛷️'),t('___steiger')]],
['BUCH',0,[v('book'),e('📚'),e('🔖'),t('Mathe___')]],
['TASSE',0,[v('cup'),e('☕'),e('🍵'),t('Kaffee___')]],
['BLUME',0,[v('flower'),e('🌷'),e('🐝'),e('💐')]],
['KATZE',0,[e('🐈'),e('🧶'),e('🐭'),t('Miau')]],
['HUND',0,[e('🐕'),e('🦴'),e('🐾'),t('Wau!')]],
// ---- Stufe 1: mittel
['SCHNEE',1,[e('⛄'),e('🛷'),t('___flocke'),e('🎿')]],
['REGEN',1,[e('☔'),m(['☁️',50,36,70],['💧',30,80,24],['💧',52,86,24],['💧',72,78,24]),t('___bogen'),e('🌂')]],
['SCHLOSS',1,[e('🏰'),e('🔒'),e('🔑'),t('Tür___')]],
['BANK',1,[e('🏦'),e('🪑'),t('Park___'),e('💳')]],
['LEITER',1,[e('🪜'),t('Gruppen___'),t('Strom___'),e('🚒')]],
['MAUS',1,[e('🐭'),e('🖱️'),t('___falle'),e('🧀')]],
['BIRNE',1,[e('🍐'),e('💡'),t('Glüh___'),e('🥧')]],
['DRACHE',1,[e('🐉'),e('🪁'),t('___nblut'),e('🔥')]],
['SCHAF',1,[e('🐑',sil),e('🧶'),t('Beim Einschlafen\nzählt man sie'),e('☁️')]],
['PIRAT',1,[e('🏴‍☠️'),e('🦜',sil),e('🗺️'),t('Arrr!')]],
['ELEFANT',1,[e('🐘',sil),t('Rüssel und\nStoßzähne'),e('🥜'),e('🐭')]],
['ZIRKUS',1,[e('🎪'),e('🤡'),t('Manege\nfrei!'),e('🤹')]],
['BRÜCKE',1,[v('bridge'),e('🌉'),t('Zahn___'),e('🚧')]],
['KAFFEE',1,[e('☕'),e('🥐'),t('___kanne'),t('Geröstete\nBohnen')]],
['KOMPASS',1,[e('🧭'),e('🗺️'),t('N · O\nS · W'),e('⛵')]],
['SCHATTEN',1,[e('🌳',sil),e('🧍',sil),t('Peter Pan\nverliert ihn'),e('☀️')]],
['SPIEGEL',1,[e('🪞'),t('Schneewittchen:\n___ an der Wand'),e('🤳'),e('🔍')]],
['DOKTOR',1,[e('🩺'),e('💉'),t('Dr. med.'),e('🏥')]],
['ROBOTER',1,[e('🤖'),e('🦾'),t('Beep\nBoop'),e('⚙️')]],
['KAKTUS',1,[e('🌵'),e('🏜️'),t('Stachelig!'),e('🤠')]],
['VULKAN',1,[e('🌋'),t('Lava und\nAsche'),e('🏝️'),e('💥')]],
['SOMMER',1,[e('☀️'),e('🏖️'),e('🍦'),t('Juni bis\nAugust')]],
// ---- Stufe 2: schwer (4. Bild verdeckt)
['FEUERWERK',2,[e('🎆'),e('🧨'),t('Silvester-\nknaller'),e('🌃')]],
['REGENBOGEN',2,[e('🌈'),t('Am Ende:\nein Topf Gold'),t('7 Farben'),e('☔')]],
['WEIHNACHTEN',2,[e('🎄'),e('🎅'),t('24. Dezember'),e('🎁')]],
['GEBURTSTAG',2,[e('🎂'),e('🎈'),t('Alles Gute\nzum ___'),e('🎁')]],
['FERNSEHER',2,[e('📺'),e('🛋️'),t('Tagesschau\num 20 Uhr'),e('🍿')]],
['SCHOKOLADE',2,[e('🍫'),e('🐄'),t('Kakao, Zucker,\nMilch'),e('🍬')]],
['KÜHLSCHRANK',2,[e('🧊'),e('🥛'),t('Das Licht geht an,\nwenn man ihn öffnet'),e('🧀')]],
['FRÜHLING',2,[e('🌱'),e('🐣'),t('März bis Mai'),e('🌷')]],
['FUSSBALL',2,[e('⚽'),e('🥅'),t('11 Freunde\nmüsst ihr sein'),e('🟥')]],
['SCHACH',2,[e('♟️'),t('Matt!'),t('8 × 8 Felder'),e('♞')]],
['GITARRE',2,[e('🎸'),t('6 Saiten'),e('🤘'),e('🎶')]],
['KLAVIER',2,[e('🎹'),t('88 Tasten'),e('🎼'),e('👏')]],
['GEWITTER',2,[e('⛈️'),e('⚡'),t('Erst Blitz,\ndann Donner'),e('🌩️')]],
['BIBLIOTHEK',2,[e('📚'),e('🤫'),t('Leihfrist\nbeachten!'),e('🏛️')]],
['TAUCHER',2,[e('🤿'),e('🌊'),t('Sauerstoff-\nflasche'),e('🐠')]],
['ZAUBERER',2,[e('🧙'),e('🎩'),t('Abrakadabra!'),e('🐇')]],
['WINTER',2,[e('❄️'),e('⛄'),t('Dezember bis\nFebruar'),e('🧣')]],
['HERBST',2,[e('🍂'),e('🍄'),t('Bunte Blätter\nfallen'),e('🌰')]],
['LEUCHTTURM',2,[e('🌊'),t('Warnt Schiffe\nvor der Küste'),e('🚢'),e('💡')]]
];
const GR=['#fde68a,#f59e0b','#a5f3fc,#0891b2','#fbcfe8,#db2777','#bbf7d0,#16a34a'],TXG='#4338ca,#1e1b4b';
const FLT={sil:'url(#vbsil)',gray:'url(#vbgray)',blur:'url(#vbblur)'};
const emo=(c,s,x,y,r,f)=>`<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="${s}"${f?` filter="${FLT[f]}"`:''}${r?` transform="rotate(${r} ${x} ${y})"`:''}>${c}</text>`;
function tileEl(td,k){const el=$('div','vb-t');
if(td.k=='t'){el.classList.add('tx');el.style.background=`linear-gradient(145deg,${TXG})`;el.innerHTML='<span></span>';el.firstChild.textContent=td.c;return el}
el.style.background=`linear-gradient(145deg,${td.k=='v'?(/^(drop|fish|bridge|book)$/.test(td.n)?'#fef3c7,#fcd34d':'#e0f2fe,#7dd3fc'):GR[k]})`;
const inner=td.k=='v'?IC[td.n]:td.k=='m'?td.a.map(a=>emo(a[0],a[3]||40,a[1],a[2],a[4],a[5])).join(''):emo(td.c,td.s||62,50,50,0,td.f);
el.innerHTML=`<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow:hidden">${inner}</svg>`;return el}
if(!document.getElementById('vbdefs')){const d=document.createElement('div');d.id='vbdefs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML='<svg width="0" height="0"><defs><filter id="vbsil"><feColorMatrix values="0 0 0 0 .08  0 0 0 0 .07  0 0 0 0 .2  0 0 0 1 0"/></filter><filter id="vbgray"><feColorMatrix type="saturate" values="0"/></filter><filter id="vbblur"><feGaussianBlur stdDeviation="3"/></filter></defs></svg>';document.body.append(d)}
if(!document.getElementById('vbcss')){const st=document.createElement('style');st.id='vbcss';st.textContent=`
.vb{max-width:980px;margin:0 auto;display:block}
.vb-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:min(100%,440px,calc(var(--dvh,100vh)*.44));margin:6px auto 12px}
.vb-t{aspect-ratio:1;border-radius:20px;display:grid;place-items:center;position:relative;overflow:hidden;line-height:1;box-shadow:0 4px 12px #0005,inset 0 -5px 0 #0002;animation:vbp .35s ease-out both}
.vb-t:nth-child(2){animation-delay:.06s}.vb-t:nth-child(3){animation-delay:.12s}.vb-t:nth-child(4){animation-delay:.18s}
@keyframes vbp{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
.vb-t.tx{color:#fff;font-weight:800;text-align:center;line-height:1.25;font-size:clamp(15px,4.3vw,25px);padding:8px;white-space:pre-line}
.vb-t svg{display:block}
.vb-cv{position:absolute;inset:0;border-radius:20px;background:repeating-linear-gradient(45deg,#374151,#374151 12px,#4b5563 12px,#4b5563 24px);color:#fff;font-size:clamp(38px,11vw,64px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px}
.vb-cv small{font-size:clamp(11px,2.9vw,15px);font-weight:800;line-height:1.1}
.vb-c{max-width:480px;margin:0 auto}
.vb-s{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0 12px;min-height:50px}
.vb-l{width:clamp(34px,9vw,48px);height:clamp(42px,11vw,56px);border-radius:10px;background:var(--card);border:2px solid var(--line);font-size:clamp(20px,5.4vw,28px);font-weight:900;color:var(--fg);padding:0}
.vb-l.lk{background:#a16207;border-color:var(--y)}
.vb-s.bad{animation:vbs .5s}
.vb-s.bad .vb-l:not(.lk){border-color:#ef476f;background:#4b1d34}
.vb-s.ok .vb-l{background:#15803d;border-color:#4ade80;color:#fff}
@keyframes vbs{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.vb-p{display:grid;gap:7px;margin:0 auto 10px}
.vb-k{aspect-ratio:1;border-radius:12px;background:var(--br);color:#fff;font-size:clamp(20px,5.6vw,28px);font-weight:900;padding:0}
.vb-k:disabled{opacity:.18}
.vb-a{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.vb-a .start{margin:0;padding:12px 22px;font-size:19px}
.vb-a .alt{background:var(--card)}
.vb-m{text-align:center;min-height:28px;margin:2px 0 8px;font-weight:800}
@media(min-aspect-ratio:13/10){.vb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;align-items:center;min-height:calc(var(--dvh,100vh) - 120px)}.vb-g{width:min(100%,calc(var(--dvh,100vh)*.62))}}
`;document.head.append(st)}
function vb(o){
const d=o.d??1,N0=o.n??8,base=[10,12,14][d],cost=[30,35,40][d],pen=[10,12,15][d],key='vb2-'+d;
let q=shuf(P.filter(p=>p[1]==d));const N=Math.min(N0,q.length);q=q.slice(0,N);
let i=0,total=0,okc=0,hintsAll=0,best=ld(key,0);
const s=bar(()=>vb(o)),wrap=$('div','vb');app.append(wrap);
const st=()=>{s.innerHTML=`Bild ${Math.min(i+1,N)}/${N} · ⭐ ${total}`+(best?` · 🏆 ${best}`:'')};
function finish(){const nb=total>best;if(nb){best=total;ld&&sv(key,total)}st();
endScreen({kind:okc>=Math.ceil(N/2)?'win':'draw',emoji:okc==N?'🏆':'🖼️',best:nb,title:total+' Punkte',sub:okc==N?'Alle Wörter erraten!':okc+' von '+N+' Wörtern erraten.',stats:[['Erraten',okc+'/'+N],['Tipps',hintsAll],['Bestwert',best]],again:()=>{clear();vb(o)}})}
function round(){
const [w,,im]=q[i],L=w.length,maxH=d==2?2:L-1;wrap.innerHTML='';st();
const ABC=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'+(/[ÄÖÜ]/.test(w)?'ÄÖÜ':'')],ex=shuf(ABC.filter(c=>!w.includes(c))),
letters=shuf([...w,...ex.slice(0,Math.max(base,L+3)-L)]);
let pts=100,hints=0,done=0,busy=0;const slots=Array(L).fill(-1),lock=Array(L).fill(0);
const left=$('div'),right=$('div','vb-c'),g=$('div','vb-g'),sl=$('div','vb-s'),pl=$('div','vb-p'),msg=$('div','vb-m'),ac=$('div','vb-a');
let cover=null;im.forEach((td,k)=>{const el=tileEl(td,k);g.append(el);if(d==2&&k==3){cover=$('button','vb-cv','❓<small>4. Bild aufdecken (−15)</small>');el.append(cover);cover.onclick=()=>{if(!done&&pts>20)pts-=15;cover.remove();cover=null}}});left.append(g);
pl.style.gridTemplateColumns=`repeat(${Math.ceil(letters.length/2)},1fr)`;
const hb=$('button','start alt',''),gb=$('button','start alt','Aufgeben'),nx=$('button','start',i<N-1?'Weiter →':'Ergebnis');
ac.append(hb,gb);right.append(sl,msg,pl,ac);wrap.append(left,right);
const draw=()=>{sl.innerHTML='';slots.forEach((v,k)=>{const b=$('button','vb-l'+(lock[k]?' lk':''),v>=0?letters[v]:'');b.setAttribute('aria-label','Platz '+(k+1));b.onclick=()=>{if(done||busy||lock[k]||slots[k]<0)return;slots[k]=-1;draw()};sl.append(b)});
pl.innerHTML='';letters.forEach((c,j)=>{const b=$('button','vb-k',c);b.disabled=done||slots.includes(j);b.onclick=()=>add(j);pl.append(b)});
hb.disabled=done||hints>=maxH;hb.textContent=`💡 Tipp (−${cost})`};
const add=j=>{if(done||busy||slots.includes(j))return;const k=slots.indexOf(-1);if(k<0)return;slots[k]=j;draw();if(!slots.includes(-1))check()};
const win=()=>{done=1;busy=0;if(cover){cover.remove();cover=null}pts=Math.max(20,pts);total+=pts;okc++;hintsAll+=hints;sl.classList.add('ok');msg.style.color='#4ade80';msg.textContent=`✅ ${w} · +${pts} Punkte`;ac.innerHTML='';ac.append(nx);st();draw()};
function check(){const gs=slots.map(v=>letters[v]).join('');if(gs==w){win();return}
busy=1;pts=Math.max(20,pts-pen);msg.style.color='#ef476f';msg.textContent=`Leider falsch – versuch es nochmal (−${pen})`;sl.classList.add('bad');
later(()=>{sl.classList.remove('bad');busy=0;for(let k=0;k<L;k++)if(!lock[k])slots[k]=-1;draw()},650)}
hb.onclick=()=>{if(done||busy||hints>=maxH)return;let k=0;while(k<L&&lock[k])k++;if(k>=L)return;
if(slots[k]>=0)slots[k]=-1;let j=letters.findIndex((c,x)=>c==w[k]&&!slots.includes(x));
if(j<0){const m=slots.findIndex((v,x)=>v>=0&&!lock[x]&&letters[v]==w[k]);slots[m]=-1;j=letters.findIndex((c,x)=>c==w[k]&&!slots.includes(x))}
slots[k]=j;lock[k]=1;pts-=cost;hints++;msg.style.color='';msg.textContent='';draw();if(!slots.includes(-1))check()};
gb.onclick=()=>{if(done||busy)return;done=1;if(cover){cover.remove();cover=null}hintsAll+=hints;for(let k=0;k<L;k++){lock[k]=1;slots[k]=letters.findIndex((c,x)=>c==w[k]&&!slots.includes(x))}
msg.style.color='var(--y)';msg.textContent=`Das Wort war: ${w}`;ac.innerHTML='';ac.append(nx);draw()};
nx.onclick=()=>{i++;if(i<N)round();else finish()};
onkeydown=e=>{if(done||busy)return;if(e.key=='Backspace'){for(let k=L-1;k>=0;k--)if(slots[k]>=0&&!lock[k]){slots[k]=-1;draw();break}return}
const c=e.key.length==1?e.key.toUpperCase():'',j=letters.findIndex((x,y)=>x==c&&!slots.includes(y));if(j>=0)add(j)};
draw()}
round()}
(function(){const tl=(x,y,inner,bg)=>`<g transform="translate(${x} ${y})"><rect width="150" height="110" rx="20" fill="${bg}"/><svg width="150" height="110" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" x="0" y="0">${inner}</svg></g>`;
const bx=(x,c)=>`<rect x="${x}" y="332" width="48" height="56" rx="10" fill="#fff" opacity=".92"/><text x="${x+24}" y="372" font-size="32" font-weight="900" text-anchor="middle" fill="#4c1d95" font-family="system-ui,sans-serif">${c}</text>`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ec4899"/><stop offset="1" stop-color="#6d28d9"/></linearGradient></defs><rect width="640" height="400" fill="url(#b)"/>${tl(160,26,IC.sun,'#bae6fd')}${tl(330,26,emo('🌻',62,50,50),'#fbcfe8')}${tl(160,150,emo('🏖️',62,50,50),'#a5f3fc')}<g transform="translate(330 150)"><rect width="150" height="110" rx="20" fill="#312e81"/><text x="75" y="66" font-size="24" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">___schein</text></g>${[...'SONNE'].map((c,k)=>bx(167+k*58,c)).join('')}</svg>`;
THUMBS['vier-bilder']='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})();
registerGame({id:'vier-bilder',n:'4 Bilder 1 Wort',i:'🖼️',cat:'Wörter & Quiz',c:['#ec4899','#6d28d9'],fl:'',pl:'1',
rules:'Vier Hinweise haben etwas gemeinsam – errate das passende Wort! Die Hinweise sind Zeichnungen, Symbole, Silhouetten und Texträtsel (z. B. „___wehr“ ergänzt ein Wort). Tippe die Buchstaben unten an, um sie einzusetzen; tippe ein gesetztes Feld an, um den Buchstaben zurückzunehmen. Mit „Tipp“ wird ein richtiger Buchstabe verraten, Fehlversuche kosten Punkte. Für jedes Wort gibt es bis zu 100 Punkte. Im Modus „Schwer“ ist das vierte Bild verdeckt (Aufdecken kostet 15 Punkte) und es gibt nur 2 Tipps.',
o:[['d','Schwierigkeit',[['Leicht · Zeichnungen & Wortbausteine',0],['Mittel · Silhouetten & Wortspiele',1],['Schwer · Rätsel, 4. Bild verdeckt',2]],1],['n','Anzahl Bilder',[['5',5],['8',8],['12',12]],1]],f:vb});
})();
