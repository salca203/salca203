
// Tauziehen (Nebeneinander: links Spieler 1, rechts Spieler 2)
function tug(o){const s=bar(()=>tug(o));s.textContent='So schnell wie möglich auf deine Seite tippen!';let p=50,ov=0;const w=$('div','duel'+(o.sit?' v':''));app.append(w);
const z=[0,1].map(i=>{const d=$('button','zone',`<small style="opacity:.8;font-size:.55em">${names[i]}</small><span class="big">👆</span><span>Tippen!</span>`);d.style.background=`var(--p${i})`;if(o.sit&&!i)d.style.transform='rotate(180deg)';d.onpointerdown=()=>push(i);w.append(d);return d});
z[0].style.flex=z[1].style.flex=50;
const push=i=>{if(ov)return;p+=i?-3:3;z[0].style.flex=p;z[1].style.flex=100-p;if(p>=92||p<=8){ov=1;const t=p>=92?0:1;z[t].innerHTML='<span class="big">🏆</span>Gewonnen!';z[1-t].innerHTML='Verloren';later(()=>duelEnd(t,{sub:'Die Grenze wurde ganz verschoben.'}),900)}};
onkeydown=e=>{if(e.key=='a')push(0);else if(e.key=='l'||e.key==' ')push(1)}}

registerGame({"id": "tauziehen", "n": "Tauziehen", "i": "💪", "cat": "Action", "c": ["#ef4444", "#2563eb"], "fl": "", "pl": "1–2", "rules": "Tippe so schnell du kannst auf deine Seite. Wer die Grenze auf die andere Seite schiebt, gewinnt.", "o": [["sit", "Sitzposition", [["Nebeneinander (links/rechts)", 0], ["Gegenüber (oben/unten)", 1]]]],f:tug});

