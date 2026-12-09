
// Reaktionstest (Nebeneinander: links Spieler 1, rechts Spieler 2)
function duel(o){const N=o.r,s=bar(()=>duel(o)),key='rt'+N;let best=ld(key,0),res=[],pen=0,st=0,t0=0,rid=0;
s.textContent=`Reaktionstest · ${N} Runden`;
const z=$('button','rtz');z.setAttribute('aria-label','Reaktionsfeld');app.append(z);
const show=(cls,big,small)=>{z.className='rtz '+cls;z.innerHTML=`<span class="rtb">${big}</span><small>${small}</small>`};
const round=()=>{st=0;const id=++rid;show('wait','Warten …',`Runde ${res.length+1} von ${N}`);
 later(()=>{if(id!=rid||st!=0)return;st=1;t0=performance.now();show('go','JETZT!','Tippen!')},1500+R(3000))};
const finish=()=>{st=3;const avg=Math.round(res.reduce((x,y)=>x+y,0)/res.length),fast=Math.min(...res);let nb=0;
 if(!best||avg<best){best=avg;nb=1;sv(key,best)}
 show('end',avg+' ms','Durchschnitt');s.textContent=`Reaktionstest · Bestwert ${best} ms`;
 endScreen({kind:nb?'win':'draw',emoji:'⚡',best:nb,title:nb?'Neuer Bestwert!':'Geschafft!',sub:'Dein Durchschnitt über '+N+' Runden: '+avg+' ms.',stats:[['Schnitt',avg],['Schnellste',fast],['Zu früh',pen]],review:false})};
const tap=()=>{if(st==1){const ms=Math.round(performance.now()-t0);res.push(ms);st=2;
  show('ok',ms+' ms',res.length<N?'Nächste Runde …':'Fertig');
  later(()=>res.length<N?round():finish(),res.length<N?1100:900)}
 else if(st==0){pen++;st=2;rid++;show('early','Zu früh!','Warte auf JETZT, dann tippen');later(round,1300)}};
z.onpointerdown=e=>{if(e.button>0)return;e.preventDefault();tap()};
onkeydown=e=>{if(e.key==' '||e.key=='a'||e.key=='l'){e.preventDefault();if(!e.repeat)tap()}};
round()}

registerGame({"id": "tap-duell", "n": "Reaktionstest", "i": "⚡", "cat": "Action", "c": ["#f59e0b", "#dc2626"], "fl": "", "pl": "1", "rules": "Warte, bis JETZT erscheint, und tippe so schnell du kannst. Zu früh tippen wird nicht gewertet, die Runde wird wiederholt.", "o": [["r", "Runden", [["3", 3], ["5", 5], ["10", 10]], 1]], f: duel});

