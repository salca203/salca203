
/* Farbschwäche-Modus: Farbfilter (Rot-Grün) über die ganze Seite, Zusatzsymbole, Einstellung unter „Mehr". */
(function(){
const H=document.documentElement;
let CB=Object.assign({on:0,t:'d',s:1},ld('cb',{}));
const apply=()=>{H.classList.toggle('cbd',!!CB.on&&CB.t=='d');H.classList.toggle('cbp',!!CB.on&&CB.t=='p');H.classList.toggle('cbs',!!CB.on&&!!CB.s)};
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute;left:-9999px" aria-hidden="true" focusable="false"><defs>'
+'<filter id="cbf-d" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0.1628 0.725 0.1122 0 0  0.5496 -0.7745 1.2249 0 0  0 0 0 1 0"/></filter>'
+'<filter id="cbf-p" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0.4789 0.4769 0.0442 0 0  0.7244 -0.8466 1.1221 0 0  0 0 0 1 0"/></filter></defs></svg>');
apply();
const label=()=>CB.on?(CB.t=='p'?'An · Rotschwäche':'An · Rot-Grün'):'Aus';
let rowSub=null;
function cbModal(){
 const f=$('div','cbm');f.append($('h2',0,'Farbschwäche-Modus'),$('p','sub','Hilft bei Rot-Grün-Schwäche: Farben werden verschoben, damit sie sich besser unterscheiden lassen. Spiele zeigen zusätzlich Symbole.'));
 f.append($('div','cbpv','<i style="background:#ef476f">Rot</i><i style="background:#2dc26b">Grün</i><i style="background:#ffd166">Gelb</i><i style="background:#38bdf8">Blau</i>'));
 const sw=(title,desc,get,set,first)=>{const r=$('div','tgr'+(first?' f':'')),b=$('button','tgb');b.setAttribute('role','switch');b.setAttribute('aria-label',title);b.setAttribute('aria-checked',get()?'true':'false');
  b.onclick=()=>{set(get()?0:1);sv('cb',CB);apply();b.setAttribute('aria-checked',get()?'true':'false');sync()};r.append($('div',0,'<b>'+title+'</b><span>'+desc+'</span>'),b);return r};
 const mst=sw('Farbschwäche-Modus','Farbfilter für die ganze Seite',()=>CB.on,v=>CB.on=v,1);
 const typ=$('div','og');typ.append($('b',0,'Art der Farbschwäche'));const op=$('div','op'),tb={};
 [['d','Rot-Grün (Grünschwäche)'],['p','Rotschwäche']].forEach(([k,t])=>{const b=$('button',CB.t==k?'on':'',t);b.onclick=()=>{CB.t=k;sv('cb',CB);apply();Object.keys(tb).forEach(x=>tb[x].classList.toggle('on',x==k));sync()};tb[k]=b;op.append(b)});typ.append(op);
 const sym=sw('Zusatzsymbole in Spielen','Häkchen, Kreuze und Formen, zum Beispiel bei Wörtle, Quiz, Vier gewinnt und Farbfolge',()=>CB.s,v=>CB.s=v);
 const sync=()=>{typ.classList.toggle('off',!CB.on);sym.classList.toggle('off',!CB.on);if(rowSub)rowSub.textContent=label()};
 f.append(mst,typ,sym,$('p','cbn','Wenn Rot und Grün noch ähnlich wirken, probiere die andere Art aus. Der Filter wirkt auf die ganze Seite und kann auf älteren Geräten Animationen etwas bremsen.'));
 const ok=$('button','start','Fertig');ok.onclick=()=>md.hidden=true;f.append(ok);sync();modal(f)}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{
 if(n.nodeType!=1||!n.classList.contains('pg'))return;const ml=n.querySelector('.ml'),ti=n.querySelector('.hd h1');
 if(!ml||!ti||ti.textContent!='Mehr')return;
 const b=$('button','mr','<i>'+li('grid',22)+'</i><div><b>Farbschwäche-Modus</b><span></span></div>'+li('chev',18));rowSub=b.querySelector('span');rowSub.textContent=label();b.onclick=cbModal;
 const ref=[...ml.children].find(x=>/Darstellung/.test(x.textContent));ml.insertBefore(b,ref?ref.nextSibling:ml.children[4]||null)}))).observe(app,{childList:true});
})();
