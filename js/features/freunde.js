
// ---- Freunde: Gegner aus Online-Spielen werden gespeichert, Freundes-Spiele brauchen keinen Code mehr
const FR_AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',FRC=new Set();
const frRnd=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
function frLoad(){let d=null;try{d=JSON.parse(localStorage.getItem('sz_fr')||'null')}catch(e){}
if(!d||typeof d!='object')d={};if(!d.me||typeof d.me.id!='string'||!d.me.id){d.me={id:frRnd(8),name:'Spieler'+(1000+Math.floor(Math.random()*9000))};try{localStorage.setItem('sz_fr',JSON.stringify(d))}catch(e){}}
if(!Array.isArray(d.list))d.list=[];return d}
function frSave(d){try{localStorage.setItem('sz_fr',JSON.stringify(d))}catch(e){}}
// Raumcode für Freundes-Spiele: beide Geräte rechnen ihn aus dem gemeinsamen Geheimnis und der Spielnummer aus
function frCode(secret,game,n){const h=szSha(`szf|${secret}|${game}|${n}`),c=[];for(let i=0;i<5;i++)c.push(FR_AL[(h[0]>>>(5*i))&31]);
let i0=FR_AL.indexOf(c[0]);const fb=h[1]&1;
if(game=='poker')i0=(i0&~7)|1|(fb<<2);else if(game=='schiffe-versenken')i0=(i0&~3)|(fb<<1);
c[0]=FR_AL[i0];const code=c.join('');FRC.add(code);return code}
// Nach dem Start eines Online-Spiels: Freundes-Spiel zählt hoch, normales Spiel tauscht Namen aus
function frAfter(code,seat,fr,game){if(fr){const d=frLoad(),f=d.list.find(x=>x.id==fr.id);if(f){f.n=f.n||{};f.n[game]=(f.n[game]||0)+1;frSave(d)}}else frHello(code,seat)}
function frToast(t,ms){let e=document.getElementById('frt');if(!e){e=document.createElement('div');e.id='frt';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);max-width:min(92vw,420px);z-index:99;background:#1d1a3d;color:#fff;border:1px solid #a78bfa;border-radius:14px;padding:12px 16px;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px #0008;pointer-events:none';document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>{e.hidden=true},ms||7000)}
function frMeet(id,name,code){const d=frLoad();if(!/^[0-9a-f]{16}$/.test(id))return 0;
if(id===d.me.id){frToast('Dein Gegner nutzt denselben Browser wie du, deshalb kann er nicht als Freund gespeichert werden. Das geht nur zwischen zwei Geräten oder einem normalen und einem Inkognito-Fenster.',12000);return 0}
name=String(name||'').trim().slice(0,12)||'Freund';let f=d.list.find(x=>x.id==id);const neu=!f;if(f){f.secret=code;f.n={}}else d.list.push({id,name,secret:code,n:{}});frSave(d);
frToast(neu?'✓ '+name+' ist jetzt in deiner Freundesliste. Nächstes Mal findest du ihn oder sie gleich in der Lobby.':'✓ '+name+' ist weiterhin in deiner Freundesliste.',6500);return 1}
function frHello(code,seat){const d0=frLoad(),hc=frCode(code,'hello',0),tok=frRnd(8);
let ws=null,tries=0,their=null,theirSec=null,s1=0,s2=0,done=0,stop=0,same=0,nres=0;frToast('👥 Dein Gegner wird als Freund gespeichert … Bleibt beide noch kurz online.',4500);
const send=m=>{if(ws&&ws.readyState==1)ws.send(JSON.stringify({t:'mv',m}))};
const fin=()=>{frMeet(their.id,their.name,code)};
const step=()=>{if(!s1){s1=1;send(['h',d0.me.id,d0.me.name])}
 if(their&&!done){done=1;fin();setTimeout(()=>{stop=1;try{ws.close()}catch(e){}},2500)}};
const rx=m=>{if(!Array.isArray(m))return;
 if(m[0]=='h'&&m[1]===d0.me.id){if(!same){same=1;frToast('Dein Gegner nutzt denselben Browser wie du, deshalb kann er nicht als Freund gespeichert werden. Das geht nur zwischen zwei Geräten oder einem normalen und einem Inkognito-Fenster.',12000)}return}
 if(m[0]=='h'&&!their&&typeof m[1]=='string'&&/^[0-9a-f]{16}$/.test(m[1])&&m[1]!=d0.me.id)their={id:m[1],name:String(m[2]||'Freund').slice(0,12)};
 else if(m[0]=='s'&&theirSec===null)theirSec=typeof m[1]=='string'&&/^[A-Z2-9]{5}$/.test(m[1])?m[1]:'';
 step()};
const go=()=>{if(stop)return;let w;try{w=ws=new WebSocket(RELAY+'?r='+hc)}catch(e){return}
 w.onopen=()=>w.send(JSON.stringify({t:'join',tok,c:seat==0?1:0}));
 w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
  if(m.t=='err'){w.nf=1;if(m.e=='nf'&&++tries<25)setTimeout(go,1200);else if(!done)frToast('Freunde-Speicherung abgelehnt ('+(m.e||'Fehler')+'). Der Freund wird nicht gespeichert.',9000);return}
  if(m.t=='hi'){(m.moves||[]).forEach(rx);step()}else if(m.t=='mv')rx(m.m);else if(m.t=='opp'&&m.on)step()};
 w.onclose=()=>{if(!stop&&!done&&!w.nf&&++tries<25)setTimeout(go,1500)}};
const rs=setInterval(()=>{if(done||stop||same||++nres>10){clearInterval(rs);return}if(!their)send(['h',d0.me.id,d0.me.name]);else if(theirSec===null){const f=frLoad().list.find(x=>x.id==their.id);send(['s',f&&f.secret||''])}},4000);
setTimeout(()=>{if(!done&&!same)frToast('Dein Gegner konnte nicht als Freund gespeichert werden. Bleibt beide mindestens 10 Sekunden online und versucht es nach einem Spiel noch einmal.',10000);stop=1;clearInterval(rs);try{ws.close()}catch(e){}},90000);go()}
function frInviteBtn(fr,gname){const b=$('button','sm','📨 Einladung senden'),d=frLoad(),txt=`Ich warte im Spielezimmer auf dich! Öffne ${gname} → Online → Freunde → „${d.me.name}“ und tippe auf Spielen.`,url=location.href.split('#')[0];
b.onclick=()=>{if(navigator.share)navigator.share({text:txt,url}).catch(()=>{});else{try{navigator.clipboard.writeText(txt+' '+url).then(()=>{b.textContent='✓ Text kopiert'})}catch(e){b.textContent='Nicht möglich'}}};return b}
function frPanel(game,onPlay){const d=frLoad(),box=$('div','fp');box.append($('h3',0,'👥 Freunde'));
const nm=$('input'),r=$('label','fpn');nm.value=d.me.name;nm.maxLength=12;nm.setAttribute('aria-label','Dein Name');
nm.onchange=()=>{const x=frLoad(),v=nm.value.trim().slice(0,12)||x.me.name;nm.value=v;x.me.name=v;frSave(x)};r.append($('span',0,'Dein Name'),nm);box.append(r);
if(!d.list.length)box.append($('p','fph','Noch keine Freunde. Wer mit dir online spielt, wird hier automatisch gespeichert. Danach brauchst du keinen Code mehr: Ihr tippt beide auf den Namen des anderen.'));
else box.append($('p','fph','Tippe auf „Spielen“. Dein Freund muss dasselbe Spiel öffnen und bei sich auf deinen Namen tippen.'));
d.list.forEach(f=>{const row=$('div','fpr'),inp=$('input'),play=$('button','fpp','Spielen'),del=$('button','fpx','✕');inp.value=f.name;inp.maxLength=12;inp.setAttribute('aria-label','Name des Freundes');
 inp.onchange=()=>{const x=frLoad(),g=x.list.find(q=>q.id==f.id);if(g){g.name=inp.value.trim().slice(0,12)||g.name;inp.value=g.name;frSave(x)}};
 play.onclick=()=>{const x=frLoad(),g=x.list.find(q=>q.id==f.id)||f;onPlay(g)};
 let arm=0;del.setAttribute('aria-label','Freund entfernen');del.onclick=()=>{if(!arm){arm=1;del.textContent='Entfernen?';setTimeout(()=>{arm=0;del.textContent='✕'},2500);return}const x=frLoad();x.list=x.list.filter(q=>q.id!=f.id);frSave(x);row.remove()};
 row.append(inp,play,del);box.append(row)});
return box}

['Poker','Schiffe versenken','Schach','Würfelkönig','Blockade'].forEach(n=>{const h=HELP[n];if(h&&Array.isArray(h.o))h.o.push('Freunde: Wer mit dir online gespielt hat, wird automatisch gespeichert. Danach tippt ihr beide in der Online-Lobby auf den Namen des anderen, ein Code ist nicht mehr nötig.')});
