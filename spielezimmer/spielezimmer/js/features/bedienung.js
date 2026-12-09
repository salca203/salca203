
/* Bedienung: Zurück-Taste und Wischgeste, Rückfrage beim Verlassen, Hinweis-Banner, Einstellungen, Suche, Fehlerhinweis. Keine Spiellogik. */
(function(){
const H=document.documentElement,B=document.body,play=()=>B.classList.contains('play'),TOPR={home:0,kat:1,fav:2,mehr:3};
/* ---- Einstellungen (Darstellung) ---- */
let FX=Object.assign({a:1,b:1},ld('fx',{}));
const applyFx=()=>{H.classList.toggle('calm',!FX.a);H.classList.toggle('nobg',!FX.b)};applyFx();
/* ---- Hinweis-Banner ---- */
let te=null,tt=0;
function toast(msg,o){o=o||{};if(!te){te=$('div');te.id='toast';te.setAttribute('role','status');te.setAttribute('aria-live','polite');B.append(te)}
 clearTimeout(tt);te.innerHTML='';const s=document.createElement('span');s.textContent=msg;te.append(s);
 if(o.label){const b=$('button',0,o.label);b.onclick=()=>{te.classList.remove('show');o.act&&o.act()};te.append(b)}
 requestAnimationFrame(()=>te.classList.add('show'));tt=setTimeout(()=>te.classList.remove('show'),o.ms||3400)}
window.toast=toast;
document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('.ib[aria-label="Favorit"]');if(!h)return;
 setTimeout(()=>{const n=(document.querySelector('.zdt .dif h1')||{}).textContent||'Spiel';toast(h.classList.contains('on')?'„'+n+'“ zu Favoriten hinzugefügt':'„'+n+'“ aus Favoriten entfernt')},0)});
/* ---- Rückfrage beim Verlassen eines laufenden Spiels ---- */
let pt=0,ic=0,cf=null,byp=0,ec=0;
new MutationObserver(()=>{if(play()&&!B._pl){B._pl=1;pt=performance.now();ic=0;ec=0}else if(!play())B._pl=0}).observe(B,{attributes:true,attributeFilter:['class']});
addEventListener('pointerdown',()=>{if(play())ic++},true);
const worth=()=>{const m=window.szLeaveMin||[20000,6];return play()&&performance.now()-pt>m[0]&&ic>=m[1]&&!document.querySelector('.endov,.endpill')};
function confirmLeave(ok,no){cf={ok,no};const f=$('div','lvs');f.append($('h2',0,'Spiel verlassen?'),$('p','sub','Dein aktueller Spielstand geht verloren.'));
 const r=$('div','lvr'),a=$('button','start','Weiter spielen'),b=$('button','sm','Verlassen');
 a.onclick=()=>{md.hidden=true};b.onclick=()=>{const c=cf;cf=null;md.hidden=true;c.ok()};r.append(a,b);f.append(r);modal(f);a.focus()}
new MutationObserver(()=>{if(md.hidden&&cf){const c=cf;cf=null;c.no&&c.no()}}).observe(md,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('click',e=>{if(byp)return;const b=e.target.closest&&e.target.closest('.bar>.sm:first-child');if(!b||!worth())return;
 e.preventDefault();e.stopPropagation();confirmLeave(()=>{byp=1;b.click();byp=0})},true);
/* ---- Verlauf: Zurück-Taste und Wischgeste des Browsers führen eine Ebene zurück ---- */
let HOK=1,HS=[],ign=0,fromPop=0,SG=null,Q=[],lh=location.hash;
const rk=()=>play()?7:DET?6:((VIEW||'home') in TOPR?TOPR[VIEW||'home']:5);
const desc=()=>play()?{t:'p'}:DET?{t:'s',g:SG&&SG.id}:{t:'m',v:VIEW||'home'},same=(a,b)=>a&&b&&a.t==b.t&&a.v==b.v&&a.g==b.g;
const settle=f=>{ign>0?Q.push(f):f()},flush=()=>{while(Q.length&&ign<=0)Q.shift()()};
const push=d=>{try{HS.push(d);history.pushState({sz:HS.length},'')}catch(e){HOK=0}};
const pop=n=>{if(n<=0)return;try{ign++;HS.length-=n;history.go(-n)}catch(e){ign=0;HOK=0}};
const title=()=>{document.title=rk()==7&&CURG?CURG+' · Spielezimmer':(DET&&SG&&!play()?SG.n+' · Spielezimmer':'Spielezimmer')};
const nav=(name,orig)=>function(){
 if(!HOK||fromPop){const r=orig.apply(this,arguments);title();return r}
 if(name=='start'&&arguments[0]&&arguments[0].external)return orig.apply(this,arguments);
 const before=desc(),a=rk();if(name=='setup')SG=arguments[0];
 const r=orig.apply(this,arguments),b=rk(),nd=desc();
 settle(()=>{if(b>a&&b>=5)push(before);else if(b<a||(b==a&&b<5)){let i=-1;for(let k=HS.length-1;k>=0;k--)if(same(HS[k],nd)){i=k;break}
  if(i>=0)pop(HS.length-i);else if(b<5&&HS.length)pop(HS.length)}});
 title();return r};
menu=nav('menu',menu);setup=nav('setup',setup);start=nav('start',start);
const restore=d=>{fromPop=1;try{if(d.t=='s'){const g=GAMES.find(x=>x.id==d.g);if(g)setup(g);else{RS=1;menu(VIEW)}}else{RS=1;menu(d.v)}}finally{fromPop=0}title()};
addEventListener('popstate',()=>{
 if(ign>0){ign--;lh=location.hash;flush();return}
 if(location.hash!==lh){lh=location.hash;return}
 if(!HS.length)return;
 const d=HS.pop(),go=()=>restore(d);
 if(worth())confirmLeave(()=>{(typeof netClose=='function')&&netClose();go()},()=>push(d));
 else{if(play()&&typeof netClose=='function')netClose();go()}});
addEventListener('hashchange',()=>{lh=location.hash});
/* ---- Tastatur: Esc geht zurück, „/" öffnet die Suche ---- */
addEventListener('keydown',e=>{if(!md.hidden||play())return;const t=e.target,tag=t&&t.tagName;
 if(e.key=='Escape'){if(t&&t.matches&&t.matches('.zsb input')&&t.value){t.value='';t.dispatchEvent(new Event('input',{bubbles:true}));return}
  const b=document.querySelector('.pg .hd .ib[aria-label="Zurück"]');if(b)b.click()}
 else if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(tag||'')){e.preventDefault();QS='';menu('such')}});
/* ---- Tab-Leiste: aktuelle Seite für Screenreader ---- */
const t1=tabs;tabs=function(){const r=t1.apply(this,arguments);document.querySelectorAll('#tab .ztb').forEach(b=>b.classList.contains('on')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));return r};
/* ---- Seiten nachrüsten: Suche mit Löschknopf, „Mehr" mit Darstellung und Installation ---- */
const XI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function fxModal(){const f=$('div');f.append($('h2',0,'Darstellung'));
 [['a','Sanfte Animationen','Seitenübergänge, Einblenden und Bewegung'],['b','Hintergrundeffekte','Treibende Lichtfelder und Kamerazoom']].forEach(([k,t,d],i)=>{
  const r=$('div','tgr'+(i?'':' f')),s=$('button','tgb');s.setAttribute('role','switch');s.setAttribute('aria-label',t);s.setAttribute('aria-checked',FX[k]?'true':'false');
  s.onclick=()=>{FX[k]=FX[k]?0:1;sv('fx',FX);applyFx();s.setAttribute('aria-checked',FX[k]?'true':'false')};
  r.append($('div',0,'<b>'+t+'</b><span>'+d+'</span>'),s);f.append(r)});
 const ok=$('button','start','Fertig');ok.onclick=()=>md.hidden=true;f.append(ok);modal(f)}
function instModal(){const f=$('div');f.append($('h2',0,'Als App installieren'),$('p','sub','So startet das Spielezimmer wie eine App im Vollbild, ohne Browserleiste:'));
 const ol=$('ol','ist','<li>Tippe in Safari auf <b>Teilen</b> (Symbol mit Pfeil nach oben).</li><li>Wähle <b>Zum Home-Bildschirm</b>.</li><li>Bestätige mit <b>Hinzufügen</b>.</li>');f.append(ol);
 const ok=$('button','start','Verstanden');ok.onclick=()=>md.hidden=true;f.append(ok);modal(f)}
const row2=(i,t,s,f)=>{const b=$('button','mr','<i>'+li(i,22)+'</i><div><b>'+t+'</b><span>'+s+'</span></div>'+li('chev',18));b.onclick=f;return b};
const standalone=()=>navigator.standalone||matchMedia('(display-mode:standalone)').matches;
function enhance(pg){
 const ti=pg.querySelector('.hd h1'),ml=pg.querySelector('.ml');
 if(ml&&ti&&ti.textContent=='Mehr'){const ref=ml.children[4]||null,a=row2('bolt','Darstellung','Animationen und Hintergrund',fxModal);ml.insertBefore(a,ref);
  if(!standalone())ml.insertBefore(row2('home','Als App installieren','Zum Home-Bildschirm hinzufügen',instModal),ref)}
 const inp=pg.querySelector('.zsb input');
 if(inp){const w=inp.parentElement,c=$('button','zclr',XI);c.type='button';c.setAttribute('aria-label','Eingabe löschen');
  const sync=()=>c.classList.toggle('on',!!inp.value);c.onclick=()=>{inp.value='';inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus()};
  inp.addEventListener('input',sync);w.append(c);sync()}}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType==1&&n.classList.contains('pg'))enhance(n)}))).observe(app,{childList:true});
/* ---- Fehler abfangen: freundlicher Hinweis statt stiller Leere ---- */
const onerr=m=>{if(/ResizeObserver|Script error/i.test(m||'')||ec>=2)return;ec++;
 toast('Hoppla, da ist etwas schiefgelaufen.',play()?{label:'Zum Menü',act:()=>{(typeof netClose=='function')&&netClose();menu()}}:{})};
addEventListener('error',e=>onerr(e.message));addEventListener('unhandledrejection',e=>onerr(String(e.reason&&e.reason.message||e.reason||'')));
})();
