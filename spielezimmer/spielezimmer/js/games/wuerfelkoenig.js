
// Würfelkönig
function kn(o){if(o.m==4&&!o.net)return knLobby(o);const NET=o.net,ME=NET?o.me:0,s=bar(()=>NET?knLobby({...o,net:0}):kn(o)),ai=o.m==3,np=o.m==1?1:2,CT=['Einser','Zweier','Dreier','Vierer','Fünfer','Sechser','Dreierpasch','Viererpasch','Full House','Kleine Straße','Große Straße','Fünferpasch','Chance'],EX=[3,6,9,12,15,18,22,13,13,12,16,18,22];if(ai)names=['Du','Computer'];
const S=[...Array(np)].map(()=>Array(13).fill(null)),ord=NET&&ME==1?[1,0]:[...Array(np).keys()],box=$('div','kn');let d=[1,1,1,1,1],hd=[0,0,0,0,0],rl=0,cur=0,done=0,rolling=0,info='',all=[],q=[];app.append(box);
const pk=a=>a.reduce((t,v,i)=>t+(v-1)*6**i,0),up=n=>[0,1,2,3,4].map(i=>1+Math.floor(n/6**i)%6),mkm=h=>h.reduce((t,v,i)=>t|(v?1<<i:0),0),bts=n=>[0,1,2,3,4].map(i=>n>>i&1),sendEv=e=>{all.push(e);NET.send({t:'mv',m:e})};
const pts=(k,d)=>{const c=[0,0,0,0,0,0,0];d.forEach(v=>c[v]++);const sm=d.reduce((a,b)=>a+b),mx=Math.max(...c),r=(...a)=>a.every(v=>c[v]);return k<6?c[k+1]*(k+1):k==6?(mx>=3?sm:0):k==7?(mx>=4?sm:0):k==8?(c.includes(3)&&c.includes(2)?25:0):k==9?(r(1,2,3,4)||r(2,3,4,5)||r(3,4,5,6)?30:0):k==10?(r(1,2,3,4,5)||r(2,3,4,5,6)?40:0):k==11?(mx==5?50:0):sm};
const tot=p=>{const u=S[p].slice(0,6).reduce((a,b)=>a+b,0);return S[p].reduce((a,b)=>a+b,0)+(u>=63?35:0)},hum=()=>NET?cur==ME:!(ai&&cur==1);
const roll=()=>{if(rl>=3||!hum()||done||rolling)return;rolling=1;const keep=[...hd],t0=performance.now();const spin=()=>{const q2=performance.now()-t0;d=d.map((v,i)=>keep[i]?v:1+R(6));draw(1);if(q2<420)later(spin,60);else{rolling=0;rl++;if(NET)sendEv([0,pk(d),mkm(keep)]);draw()}};spin()};
const pick=(k,rem)=>{if(NET&&!rem)sendEv([1,k]);S[cur][k]=pts(k,d);rl=0;hd=[0,0,0,0,0];if(S.every(r=>r.every(v=>v!=null))){done=1;const w=np>1&&tot(1)>tot(0)?1:0;s.innerHTML=np>1?(tot(0)==tot(1)?'Unentschieden':NET?(w==ME?'Du hast gewonnen! 🏆':'Gegner gewinnt! 🏆'):dot(w)+names[w]+' gewinnt! 🏆'):`🎉 ${tot(0)} Punkte`;
 later(()=>{if(np==1)endScreen({kind:'win',emoji:'🎲',title:'Alle 13 Runden gespielt!',sub:'Dein Gesamtergebnis',stats:[['Punkte',tot(0)]]});else if(NET){const ex={stats:[['Du',tot(ME)],['Gegner',tot(1-ME)]],againLabel:'↻ Neue Partie'};endScreen(tot(0)==tot(1)?{kind:'draw',emoji:'🤝',title:'Unentschieden',...ex}:w==ME?{kind:'win',emoji:'🏆',title:'Du hast gewonnen!',...ex}:{kind:'lose',emoji:'🎲',title:'Gegner gewinnt',...ex})}else duelEnd(tot(0)==tot(1)?-1:w,{stats:[[names[0],tot(0)],[names[1],tot(1)]]})},700)}else{cur=(cur+1)%np;if(ai&&!hum())later(aiRoll,800)}draw()};
const aiRoll=()=>{d=d.map((v,i)=>hd[i]?v:1+R(6));rl++;if(rl<3){const c=[0,0,0,0,0,0,0];d.forEach(v=>c[v]++);let b=1;for(let v=2;v<7;v++)if(c[v]>=c[b])b=v;hd=d.map(v=>+(v==b));draw();later(aiRoll,900)}else{draw();later(()=>pick([...Array(13).keys()].filter(k=>S[1][k]==null).sort((a,b)=>pts(b,d)-EX[b]-pts(a,d)+EX[a])[0]),900)}};
const ap=(e,fast)=>{if(done||!Array.isArray(e))return;if(e[0]==0){if(rl>=3)return;const dd=up(e[1]);hd=bts(e[2]);if(fast){d=dd;rl++;return}rolling=1;const t0=performance.now(),spin=()=>{if(performance.now()-t0<420){d=d.map((v,i)=>hd[i]?v:1+R(6));draw(1);later(spin,60)}else{d=dd;rolling=0;rl++;draw();pump()}};spin()}else if(e[0]==1){const k=e[1];if(k>=0&&k<13&&S[cur][k]==null)pick(k,1);if(!fast)pump()}},pump=()=>{if(rolling||!q.length)return;ap(q.shift(),0)};
const HINT=['','','','','','','3 gleiche · alle Augen','4 gleiche · alle Augen','3 + 2 gleiche · 25','4 in Folge · 30','5 in Folge · 40','5 gleiche · 50','alle Augen'],PIP=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],face=v=>`<span class="pp">${[...Array(9).keys()].map(j=>`<i${PIP[v].includes(j)?' class="o"':''}></i>`).join('')}</span>`,ut=p=>S[p].slice(0,6).reduce((x,y)=>x+y,0);
const draw=(spinning)=>{box.innerHTML='';if(!done)s.innerHTML=`${dot(cur)}${NET?(cur==ME?'Du bist dran':'Gegner ist dran'):names[cur]} · Wurf ${rl}/3`;const L=$('div','kd'),D=$('div','dice'),blank=!rl&&!spinning,can=!!rl&&rl<3&&hum()&&!done&&!rolling;D.setAttribute('role','group');D.setAttribute('aria-label','Würfel');
d.forEach((v,i)=>{const h=hd[i]&&!blank,b=$('button','dc'+(h?' h':'')+(can?' i':'')+(spinning&&!hd[i]?' roll':''),face(blank?0:v));if(!blank)b.dataset.v=v;b.setAttribute('aria-pressed',h?'true':'false');b.setAttribute('aria-label',blank?`Würfel ${i+1}, noch nicht gewürfelt`:`Würfel ${i+1}: ${v}${h?', behalten':''}`);b.onclick=()=>{if(can){hd[i]^=1;draw()}};D.append(b)});
const r=$('button','start',NET&&!hum()&&!done?'Gegner ist dran':rl>=3?'Feld im Blatt wählen':'Würfeln');r.onclick=roll;r.disabled=rl>=3||!hum()||done||rolling;
const W=$('div','kw');W.innerHTML=[0,1,2].map(j=>`<i${j<rl?' class="u"':''}></i>`).join('')+`<span>${rl?`Wurf ${rl} von 3`:'Drei Würfe pro Runde'}</span>`;
L.append(D,r,W,$('small',0,NET&&!hum()&&!done?'Dein Gegner würfelt …':ai&&!hum()&&!done?'Der Computer spielt …':done?'Alle 13 Runden gespielt':rl>=3&&hum()?'Wähle jetzt ein Feld im Wertungsblatt':rl?'Würfel antippen = behalten':'Tippe auf „Würfeln“'));if(info)L.append($('small',0,info));
const T=$('table','kt'),n=ord.length,cp=p=>p==cur&&!done?'cp':'',sec=t=>T.append($('tr','ks',`<td colspan="${n+1}">${t}</td>`));
T.innerHTML=`<tr><th scope="col"></th>${ord.map(p=>`<th scope="col" class="${cp(p)}">${dot(p)}${names[p]}</th>`).join('')}</tr>`;
CT.forEach((nm,k)=>{if(k==0)sec('Oberer Teil');if(k==6){T.append($('tr','kz',`<td>Zwischensumme</td>${ord.map(p=>`<td class="${cp(p)}">${ut(p)}<span class="kq">/ 63</span></td>`).join('')}`),$('tr','kz',`<td>Bonus<small>+35 ab 63 Punkten</small></td>${ord.map(p=>`<td class="${cp(p)}">${ut(p)>=63?'+35':'–'}</td>`).join('')}`));sec('Unterer Teil')}
const tr=$('tr',0,`<td>${nm}${HINT[k]?`<small>${HINT[k]}</small>`:''}</td>`);
ord.forEach(p=>{const td=$('td',cp(p));if(S[p][k]!=null){td.textContent=S[p][k];if(!S[p][k])td.classList.add('zr')}else if(p==cur&&rl&&hum()&&!done&&!rolling){const v=pts(k,d);td.className+=' pk'+(v?'':' z');td.innerHTML=`<button aria-label="${nm}: ${v?v+' Punkte eintragen':'streichen, 0 Punkte'}">${v}</button>`;td.onclick=()=>pick(k)}tr.append(td)});T.append(tr)});
T.append($('tr','kg',`<td>Gesamt</td>${ord.map(p=>`<td class="${cp(p)}">${tot(p)}</td>`).join('')}`));box.append(L,T)};
if(NET){const N=NET,rx=(m,n)=>{if(!Array.isArray(m)||n<=all.length)return;all[n-1]=m;q.push(m);pump()};
N.h=m=>{if(m.t=='hi'){info=m.opp?'':'Gegner ist nicht verbunden.';const mv=m.moves||[];mv.forEach((x,i)=>rx(x,i+1));for(let i=mv.length;i<all.length;i++)N.send({t:'mv',m:all[i]})}else if(m.t=='mv')rx(m.m,m.n);else if(m.t=='opp')info=m.on?'':'Gegner ist nicht verbunden.';else if(m.t=='off')info='Verbindung getrennt – verbinde neu …';else if(m.t=='gone'||m.t=='err')info='Verbindung verloren. Mit ↻ gehst du zurück zur Raumwahl.';draw()};
(o.pre||[]).forEach((m,i)=>{if(Array.isArray(m)&&i>=all.length){all[i]=m;ap(m,1)}})}
draw()}

function knLobby(o){netClose();const s=bar(()=>knLobby(o));s.textContent='Online-Würfelkönig';
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',w=$('div','nl'),mkb=$('button','start','Neues Spiel erstellen'),inp=$('input'),jn=$('button','start','Beitreten'),row=$('div','row');
inp.placeholder='CODE';inp.maxLength=5;inp.autocapitalize='characters';inp.setAttribute('autocomplete','off');inp.setAttribute('autocorrect','off');inp.spellcheck=false;row.append(inp,jn);
w.append($('p',0,'Erstelle ein Spiel und gib den Code an deinen Gegner weiter – oder gib hier den Code ein, den du bekommen hast. Ihr würfelt abwechselnd, jeder auf seinem eigenen Gerät.'),mkb,$('div','or','oder'),row,frPanel('wuerfelkoenig',f=>run(frCode(f.secret,'wuerfelkoenig',(f.n&&f.n[ 'wuerfelkoenig'])||0),0,f)));app.append(w);
const run=(code,create,fr)=>{w.innerHTML='';if(fr)w.append($('p','stt','👥 Spiel mit '+fr.name));const st=$('p','stt','Verbinde …'),big=$('div','code');let me=-1,went=0;
if(create&&!fr)big.textContent=code;if(fr)big.style.display='none';
const back=()=>{const b=$('button','sm','Zurück');b.onclick=()=>knLobby(o);w.append(b)};w.append(big);if(create&&!fr){const cp=$('button','sm','📋 Code kopieren');cp.onclick=()=>{try{navigator.clipboard.writeText(code).then(()=>{cp.textContent='✓ Kopiert'})}catch(e){cp.textContent='Code markieren und abtippen'}};w.append(cp)}w.append(st);if(fr&&create)w.append(frInviteBtn(fr,'Würfelkönig'));
if(RELAY.includes('DEIN-NAME')){st.textContent='Der Server ist noch nicht eingerichtet: Trage in der HTML-Datei bei RELAY die Adresse deines Workers ein.';back();return}
const n=netOpen(code,create),launch=m=>{if(went)return;went=1;frAfter(code,me,fr,'wuerfelkoenig');clear();names=me==0?['Du','Gegner']:['Gegner','Du'];kn({...o,m:4,net:n,me,pre:m.moves||[]})};
n.h=m=>{if(m.t=='err'&&fr&&((m.e=='nf'&&!create)||((m.e=='taken'||m.e=='full')&&create&&(fr.t=(fr.t||0)+1)<4))){return run(code,create?0:1,fr)}if(m.t=='err'){st.textContent=m.e=='nf'?'Diesen Raum gibt es nicht.':m.e=='full'||m.e=='taken'?'Der Raum ist schon belegt.':'Verbindung abgelehnt.';back()}
else if(m.t=='gone'){st.textContent='Keine Verbindung zum Server. Stimmt die Adresse bei RELAY, und ist der Worker veröffentlicht?';back()}
else if(m.t=='off')st.textContent='Verbinde …';
else if(m.t=='hi'){me=m.seat;if(m.opp||m.moves.length)launch(m);else st.textContent=fr?'Warte auf '+fr.name+' … (er/sie muss bei sich auf deinen Namen tippen)':me==0?'Warte auf Gegner … (du beginnst)':'Warte auf Gegner …'}
else if(m.t=='opp'&&m.on&&me==0)launch({moves:[]})}};
mkb.onclick=()=>run(Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>AL[x%32]).join(''),1);
jn.onclick=()=>{const c=inp.value.trim().toUpperCase();if(/^[A-HJ-NP-Z2-9]{5}$/.test(c))run(c,0);else inp.focus()}}

registerGame({"id": "wuerfelkoenig", "n": "Würfelkönig", "i": "🎲", "cat": "Online", "c": ["#1f6b4f", "#0e3a2a"], "fl": "", "pl": "1–2", "rules": "Bis zu 3 Würfe pro Runde. Würfel antippen zum Behalten, dann ein Feld wählen. 13 Runden. Online würfelt ihr abwechselnd per Raumcode, jedes Gerät würfelt selbst.", "o": [["m", "Modus", [["Allein", 1], ["Zu zweit", 2], ["Gegen Computer", 3], ["Online", 4]]]], "css": true,f:kn});

// Allgemeinwissen: Quiz mit vier Kategorien. Zeilenformat: Kategorie|Frage|richtig|falsch|falsch|falsch
const AWQ=`G|Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
G|Welcher Fluss ist der längste Europas?|Wolga|Donau|Rhein|Dnepr
G|Welcher ist der größte Ozean der Erde?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean
G|Wie heißt der höchste Berg der Erde?|Mount Everest|K2|Kilimandscharo|Mont Blanc
G|Hauptstadt von Kanada?|Ottawa|Toronto|Vancouver|Montreal
G|Welches Land ist flächenmäßig das größte?|Russland|Kanada|China|USA
G|Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya
G|Welches ist die größte heiße Wüste der Erde?|Sahara|Gobi|Kalahari|Namib
G|Welches Land hat die Hauptstadt Lima?|Peru|Chile|Kolumbien|Bolivien
G|Durch welche Hauptstadt fließt die Seine?|Paris|Lyon|Brüssel|Rom
G|Welches ist die größte Insel der Welt?|Grönland|Neuguinea|Borneo|Madagaskar
G|Welches Meer liegt zwischen Südeuropa und Nordafrika?|Mittelmeer|Rotes Meer|Schwarzes Meer|Ostsee
G|Hauptstadt der Schweiz?|Bern|Zürich|Genf|Basel
G|Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Feldberg|Brocken
G|Welcher Kontinent hat die meisten Länder?|Afrika|Asien|Europa|Südamerika
G|Hauptstadt von Japan?|Tokio|Kyoto|Osaka|Seoul
G|In welchem Land liegt der größte Teil des Amazonas?|Brasilien|Argentinien|Kolumbien|Venezuela
G|Hauptstadt von Norwegen?|Oslo|Bergen|Stockholm|Helsinki
G|Welches Land hat die Form eines Stiefels?|Italien|Spanien|Griechenland|Portugal
G|Welcher See liegt an Deutschland, Österreich und der Schweiz?|Bodensee|Chiemsee|Müritz|Starnberger See
G|Hauptstadt von Ägypten?|Kairo|Alexandria|Luxor|Gizeh
G|Auf welchem Kontinent liegt Kenia?|Afrika|Asien|Südamerika|Australien
G|Welches ist das kleinste Land der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein
G|Hauptstadt von Spanien?|Madrid|Barcelona|Sevilla|Valencia
G|Welche Stadt nennt man „Big Apple“?|New York|Los Angeles|Chicago|Boston
G|Hauptstadt von Polen?|Warschau|Krakau|Danzig|Posen
G|Welches Gebirge liegt in Südamerika?|Anden|Alpen|Rocky Mountains|Himalaya
G|Hauptstadt von Griechenland?|Athen|Sparta|Thessaloniki|Korinth
G|Welches Land hat die Hauptstadt Wien?|Österreich|Ungarn|Tschechien|Slowakei
G|Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo|Salvador
H|In welchem Jahr fiel die Berliner Mauer?|1989|1961|1990|1985
H|Wer erreichte 1492 für Spanien Amerika?|Christoph Kolumbus|Vasco da Gama|Magellan|Marco Polo
H|Wer betrat als erster Mensch den Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|John Glenn
H|Wann begann der Zweite Weltkrieg?|1939|1914|1933|1945
H|Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Willy Brandt|Helmut Kohl|Ludwig Erhard
H|Welches Volk baute die Pyramiden von Gizeh?|Die Ägypter|Die Römer|Die Griechen|Die Perser
H|In welchem Jahr endete der Erste Weltkrieg?|1918|1914|1920|1917
H|Wer war der erste Mensch im Weltall?|Juri Gagarin|Neil Armstrong|Alan Shepard|Waleri Tereschkowa
H|Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet?|Pompeji|Rom|Athen|Karthago
H|In welchem Jahr wurde Deutschland wiedervereinigt?|1990|1989|1991|1988
H|Wer war der erste römische Kaiser?|Augustus|Caesar|Nero|Trajan
H|Welcher französische König ließ Versailles ausbauen?|Ludwig XIV.|Napoleon|Ludwig XVI.|Karl der Große
H|In welchem Jahr begann die Französische Revolution?|1789|1815|1776|1848
H|Wer veröffentlichte 1517 die 95 Thesen?|Martin Luther|Johannes Calvin|Thomas Müntzer|Philipp Melanchthon
H|Welches Schiff sank 1912 auf der Jungfernfahrt?|Titanic|Lusitania|Bismarck|Gorch Fock
H|Wer erfand den Buchdruck mit beweglichen Lettern in Europa?|Johannes Gutenberg|Albrecht Dürer|Leonardo da Vinci|Martin Luther
H|In welchem Jahr landeten erstmals Menschen auf dem Mond?|1969|1961|1972|1957
H|Welcher Krieg dauerte von 1618 bis 1648?|Dreißigjähriger Krieg|Siebenjähriger Krieg|Hundertjähriger Krieg|Krimkrieg
H|Wer war von 1952 bis 2022 Königin des Vereinigten Königreichs?|Elisabeth II.|Victoria|Elisabeth I.|Anne
H|Welcher Wikinger erreichte um das Jahr 1000 Nordamerika?|Leif Eriksson|Erik der Rote|Ragnar Lodbrok|Harald Blauzahn
H|Wer war der erste Präsident der USA?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
H|In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?|1949|1945|1955|1961
H|Welches Weltwunder der Antike stand bei Alexandria?|Der Leuchtturm|Die Hängenden Gärten|Der Koloss von Rhodos|Der Artemistempel
H|Wer war der Anführer der Hunnen?|Attila|Dschingis Khan|Hannibal|Alarich
H|Welche Währung löste 2002 die D-Mark als Bargeld ab?|Euro|Franken|Taler|Gulden
H|Welcher Pharao ist für sein goldenes Grab berühmt?|Tutanchamun|Ramses II.|Cheops|Echnaton
H|In welcher Seeschlacht besiegte Nelson 1805 die Franzosen und Spanier?|Trafalgar|Waterloo|Skagerrak|Lepanto
H|Wer war erster Reichskanzler des Deutschen Kaiserreichs?|Otto von Bismarck|Konrad Adenauer|Paul von Hindenburg|Wilhelm Busch
H|Welches Volk errichtete Machu Picchu?|Die Inka|Die Maya|Die Azteken|Die Olmeken
N|Wie lautet das chemische Symbol von Gold?|Au|Ag|Go|Gd
N|Wie viele Planeten hat unser Sonnensystem?|8|9|7|10
N|Welches ist das größte Landtier?|Afrikanischer Elefant|Nashorn|Giraffe|Nilpferd
N|Welches Gas brauchen Menschen zum Atmen?|Sauerstoff|Stickstoff|Kohlendioxid|Helium
N|Wie viele Knochen hat ein Erwachsener ungefähr?|206|150|300|412
N|Bei wie viel Grad kocht Wasser auf Meereshöhe?|100 °C|90 °C|120 °C|80 °C
N|Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde
N|Wie lautet die chemische Formel von Wasser?|H₂O|CO₂|O₂|NaCl
N|Wie nennt man Tiere, die nur Pflanzen fressen?|Herbivoren|Karnivoren|Omnivoren|Insektivoren
N|Welches ist das schnellste Landtier?|Gepard|Löwe|Antilope|Pferd
N|Welcher Planet hat die auffälligsten Ringe?|Saturn|Jupiter|Uranus|Mars
N|Welches Organ pumpt das Blut durch den Körper?|Herz|Leber|Lunge|Niere
N|Wie viele Beine hat eine Spinne?|8|6|10|4
N|Welches ist das härteste natürliche Material?|Diamant|Quarz|Stahl|Granit
N|Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber|Blei|Zinn|Aluminium
N|Wie nennt man die Lehre von den Tieren?|Zoologie|Botanik|Geologie|Ökologie
N|Welches Vitamin bildet der Körper mit Hilfe von Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin B12
N|Wie schnell ist Licht ungefähr?|300.000 km/s|30.000 km/s|3.000 km/s|3 Mio. km/s
N|Welcher ist der größte Planet im Sonnensystem?|Jupiter|Saturn|Neptun|Erde
N|Wie viele Chromosomen hat ein Mensch normalerweise?|46|23|48|44
N|Welches Säugetier legt Eier?|Schnabeltier|Känguru|Fledermaus|Delfin
N|Wer formulierte das Gravitationsgesetz?|Isaac Newton|Albert Einstein|Galileo Galilei|Johannes Kepler
N|Was ist der Hauptbestandteil der Luft?|Stickstoff|Sauerstoff|Kohlendioxid|Argon
N|Welcher Planet wird „Roter Planet“ genannt?|Mars|Venus|Merkur|Jupiter
N|Wie heißt die größte Schlagader des Körpers?|Aorta|Vena cava|Halsschlagader|Kapillare
N|Wie nennen Pflanzen Licht in Energie um?|Fotosynthese|Atmung|Verdauung|Gärung
N|Welches ist das größte Tier der Erde?|Blauwal|Elefant|Walhai|Giraffe
N|Wie viel der Erdoberfläche bedeckt Wasser ungefähr?|71 %|50 %|90 %|30 %
N|Was misst ein Barometer?|Luftdruck|Temperatur|Luftfeuchtigkeit|Windstärke
K|Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt
K|Wie viele Spieler stehen pro Team im Fußball auf dem Feld?|11|10|9|12
K|Wer komponierte die „Mondscheinsonate“?|Beethoven|Mozart|Bach|Chopin
K|Wer schrieb „Faust“?|Goethe|Schiller|Lessing|Heine
K|In welcher Stadt fanden die Olympischen Sommerspiele 2024 statt?|Paris|Los Angeles|Tokio|London
K|Wie heißt der junge Zauberer in den Büchern von J. K. Rowling?|Harry Potter|Percy Jackson|Frodo|Eragon
K|In welcher Stadt wird das berühmte Tennisturnier auf Rasen gespielt?|Wimbledon|Paris|Melbourne|Madrid
K|Wer wurde 2014 Fußball-Weltmeister?|Deutschland|Brasilien|Argentinien|Spanien
K|Wie viele Saiten hat eine normale Gitarre?|6|4|5|8
K|Welcher Maler soll sich ein Ohr abgeschnitten haben?|Vincent van Gogh|Pablo Picasso|Claude Monet|Salvador Dalí
K|Wer schrieb „Die Verwandlung“?|Franz Kafka|Thomas Mann|Hermann Hesse|Bertolt Brecht
K|Wie viele Ringe hat das olympische Symbol?|5|4|6|7
K|Welches Instrument hat schwarze und weiße Tasten?|Klavier|Geige|Flöte|Trompete
K|Wer sammelte „Hänsel und Gretel“ in den Kinder- und Hausmärchen?|Brüder Grimm|Hans Christian Andersen|Wilhelm Hauff|Ludwig Bechstein
K|Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?|Gelb|Grün|Rot|Blau
K|Wie heißt der Hobbit, der den Ring nach Mordor trägt?|Frodo Beutlin|Aragorn|Gandalf|Legolas
K|Welches Land hat die meisten Fußball-Weltmeistertitel?|Brasilien|Deutschland|Italien|Argentinien
K|Welche Stadt ist für ihren berühmten Karneval bekannt?|Rio de Janeiro|Buenos Aires|Lima|Havanna
K|Wer schrieb „Romeo und Julia“?|William Shakespeare|Charles Dickens|Oscar Wilde|Jane Austen
K|Wie viele Tasten hat ein Standard-Klavier?|88|76|66|100
K|In welcher Sportart gibt es den „Slam Dunk“?|Basketball|Volleyball|Handball|Rugby
K|Wie heißt das Brettspiel mit 64 Feldern und 32 Figuren?|Schach|Dame|Mühle|Go
K|Wer sang „Thriller“?|Michael Jackson|Prince|Elvis Presley|Freddie Mercury
K|Wer komponierte „Die Zauberflöte“?|Mozart|Beethoven|Haydn|Wagner
K|Wie viele Punkte bringt ein Touchdown im American Football?|6|7|3|5
K|Welche Farbe entsteht aus Blau und Gelb?|Grün|Orange|Violett|Braun
K|Wie heißt der junge Löwe in „Der König der Löwen“?|Simba|Timon|Pumbaa|Rafiki
K|Aus welchem Land stammt Sushi?|Japan|China|Korea|Thailand
K|Welche Sportart wird mit einem Puck gespielt?|Eishockey|Curling|Handball|Polo
K|Wer schuf die Marmorstatue „David“ von 1504?|Michelangelo|Donatello|Bernini|Rodin`.split('\n').map(l=>l.split('|'));
const AWC={G:'Geografie',H:'Geschichte',N:'Natur & Wissenschaft',K:'Kultur & Sport'};
(function(){const st=document.createElement('style');st.textContent='.aw{max-width:640px;margin:10px auto;display:grid;gap:12px}.aw .ap{height:8px;border-radius:4px;background:var(--line);overflow:hidden}.aw .ap i{display:block;height:100%;background:var(--y);transition:width .3s}.aw .aq{background:var(--card);border-radius:18px;padding:20px;min-height:120px;display:grid;align-content:center;gap:8px;font-size:clamp(20px,5vw,27px);line-height:1.3;font-weight:800}.aw .aq small{font-size:14px;font-weight:600;opacity:.7}.aw .ao{display:grid;gap:10px}.aw .opt{text-align:left;padding:16px 18px;font-size:clamp(17px,4.2vw,21px)}.aw .opt.ok{background:#2d6a4f}.aw .opt.no{background:#9b2c3d}.aw .opt:disabled{opacity:1}.aw .opt:disabled:not(.ok):not(.no){opacity:.55}.aw .start{margin:4px 0 0}';document.head.append(st)})();
function aw(o){const s=bar(()=>aw(o)),np=o.m==2?2:1,pool=shuf(AWQ.filter(q=>o.k=='*'||q[0]==o.k)).slice(0,o.n),N=pool.length,sc=[0,0],box=$('div','aw');let i=0,cur=0;app.append(box);
const key='aw-'+o.k+'-'+o.n,show=()=>{box.innerHTML='';const q=pool[i],ans=shuf([q[2],q[3],q[4],q[5]]);s.innerHTML=np>1?`${dot(cur)}${names[cur]} ist dran · ${sc[0]}:${sc[1]}`:`Frage ${i+1}/${N} · ${sc[0]} richtig`;
const bar2=$('div','ap','<i style="width:'+(i/N*100)+'%"></i>'),ao=$('div','ao');box.append(bar2,$('div','aq',`<small>${AWC[q[0]]} · Frage ${i+1} von ${N}</small>${q[1]}`),ao);
ans.forEach(a=>{const b=$('button','opt',a);b.onclick=()=>{[...ao.children].forEach(x=>{x.disabled=true;if(x.textContent==q[2])x.classList.add('ok')});if(a==q[2])sc[cur]++;else b.classList.add('no');s.innerHTML=np>1?`${dot(cur)}${names[cur]} · ${sc[0]}:${sc[1]}`:`Frage ${i+1}/${N} · ${sc[0]} richtig`;const nx=$('button','start',i+1<N?'Weiter':'Ergebnis');nx.onclick=()=>{i++;if(i>=N)return end();if(np>1)cur=1-cur;show()};box.append(nx);try{nx.focus({preventScroll:true})}catch(e){}};ao.append(b)})},
end=()=>{if(np>1)return duelEnd(sc[0]==sc[1]?-1:sc[0]>sc[1]?0:1,{stats:[[names[0],sc[0]],[names[1],sc[1]]],sub:'Von '+N+' Fragen.',again:()=>{clear();aw(o)}});
const best=ld(key,0),nb=sc[0]>best;if(nb)sv(key,sc[0]);endScreen({kind:sc[0]>=N*.6?'win':'draw',emoji:'🧠',title:sc[0]+' von '+N+' richtig',sub:sc[0]==N?'Alle Fragen richtig!':'Dein Bestwert in dieser Einstellung: '+Math.max(best,sc[0])+'.',stats:[['Richtig',sc[0]],['Fragen',N]],best:nb&&best>0,again:()=>{clear();aw(o)}})};
if(!N){box.append($('p',0,'Keine Fragen gefunden.'));return}show()}
HELP['Allgemeinwissen']={z:'Beantworte möglichst viele Wissensfragen richtig.',s:['Wähle Kategorie und Zahl der Fragen.','Du siehst eine Frage mit vier Antworten. Tippe die richtige an.','Grün zeigt die richtige Antwort, Rot deine falsche. Mit „Weiter“ geht es zur nächsten Frage.','Zu zweit seid ihr abwechselnd dran, am Ende gewinnt, wer mehr richtig hat.'],k:'Antippen der Antworten.',p:['Eine Frage kommt in einer Runde nur einmal vor, die Reihenfolge und die Antworten werden jedes Mal gemischt.','Dein Bestwert wird pro Kategorie und Fragenzahl gespeichert.'],o:['Kategorie: Alle, Geografie, Geschichte, Natur & Wissenschaft oder Kultur & Sport.','Fragen: 10, 20, 30 oder alle ('+AWQ.length+').'],t:['Schließe unmögliche Antworten zuerst aus.']};
registerGame({"id":"allgemeinwissen","n":"Allgemeinwissen","i":"🧠","cat":"Wörter & Quiz","c":["#5b21b6","#1e1b4b"],"fl":"n","pl":"1–2","rules":"Über "+(Math.floor(AWQ.length/10)*10)+" Wissensfragen aus Geografie, Geschichte, Natur und Kultur. Allein um den Bestwert oder zu zweit im Wechsel.","o":[["m","Spieler",[["Allein",1],["Zu zweit",2]]],["k","Kategorie",[["Alle","*"],["Geografie","G"],["Geschichte","H"],["Natur & Wissenschaft","N"],["Kultur & Sport","K"]]],["n","Fragen",[["10",10],["20",20],["30",30],["Alle",999]]]],"css":true,f:aw});

