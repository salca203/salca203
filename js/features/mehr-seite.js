
// "Mehr"-Seite aufräumen: Einträge in Gruppen mit Überschriften sortieren
(function(){
const G=[['Dein Bereich',['Profil','Zuletzt gespielt']],['Einstellungen',['Darstellung','Farbschwäche-Modus','Als App installieren']],['Hilfe & Info',['Willkommensseite','Feedback senden','Impressum','Datenschutz']]];
const tidy=n=>{if(n.nodeType!=1||!n.classList.contains('pg'))return;const ml=n.querySelector('.ml'),ti=n.querySelector('.hd h1');if(!ml||!ti||ti.textContent!='Mehr'||ml.dataset.tidy)return;ml.dataset.tidy=1;
const rows=[...ml.children].filter(x=>x.classList.contains('mr')),grp=G.map(()=>[]);
rows.forEach(r=>{const t=r.querySelector('b').textContent;let gi=G.findIndex(g=>g[1].includes(t));if(gi<0)gi=G.length-1;grp[gi].push([G[gi][1].indexOf(t)<0?99:G[gi][1].indexOf(t),r])});
grp.forEach((l,i)=>{if(!l.length)return;const h=document.createElement('div');h.className='mh';h.textContent=G[i][0];ml.append(h);l.sort((a,b)=>a[0]-b[0]).forEach(x=>ml.append(x[1]))})};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(tidy))).observe(app,{childList:true});
})();
