
// Geteilte Daten: Länderliste und Flaggen-Emoji (Flaggen-Quiz und Paare finden)
// Jeder Eintrag: [Ländercode, Name, Stufe]  (Stufe 0 = bekannt, 1 = mittel, 2 = schwer)
const FL=(()=>{const L="DE Deutschland,FR Frankreich,IT Italien,ES Spanien,PT Portugal,NL Niederlande,BE Belgien,CH Schweiz,AT Österreich,PL Polen,CZ Tschechien,DK Dänemark,SE Schweden,NO Norwegen,FI Finnland,IE Irland,GB Vereinigtes Königreich,GR Griechenland,TR Türkei,UA Ukraine,HU Ungarn,HR Kroatien,RO Rumänien,RU Russland,US USA,CA Kanada,MX Mexiko,BR Brasilien,AR Argentinien,CL Chile,JP Japan,CN China,KR Südkorea,IN Indien,AU Australien,NZ Neuseeland,ZA Südafrika,EG Ägypten,MA Marokko,KE Kenia,NG Nigeria,TH Thailand,IS Island,LT Litauen,"
+"SK Slowakei,SI Slowenien,BG Bulgarien,RS Serbien,EE Estland,LV Lettland,LU Luxemburg,MT Malta,CY Zypern,AL Albanien,BA Bosnien und Herzegowina,MK Nordmazedonien,ME Montenegro,MD Moldau,BY Belarus,GE Georgien,AM Armenien,AZ Aserbaidschan,KZ Kasachstan,IL Israel,SA Saudi-Arabien,AE Vereinigte Arabische Emirate,QA Katar,IR Iran,IQ Irak,JO Jordanien,LB Libanon,PK Pakistan,BD Bangladesch,LK Sri Lanka,NP Nepal,ID Indonesien,MY Malaysia,SG Singapur,PH Philippinen,VN Vietnam,KH Kambodscha,MN Mongolei,TW Taiwan,CO Kolumbien,PE Peru,VE Venezuela,EC Ecuador,BO Bolivien,UY Uruguay,PY Paraguay,CU Kuba,JM Jamaika,DO Dominikanische Republik,CR Costa Rica,PA Panama,ET Äthiopien,GH Ghana,SN Senegal,TN Tunesien,DZ Algerien,TZ Tansania,UG Uganda,ZW Simbabwe,MG Madagaskar,FJ Fidschi";
const T0=new Set('DE FR IT ES PT NL BE CH AT PL DK SE NO FI IE GB GR TR US CA MX BR AR JP CN KR IN AU NZ EG ZA RU'.split(' ')),
T2=new Set('EE LV LU MT CY AL BA MK ME MD BY GE AM AZ KZ IQ JO LB PK BD LK NP KH MN TW EC BO UY PY DO CR PA ET GH SN TN DZ TZ UG ZW MG FJ MY'.split(' '));
return L.split(',').map(x=>[x.slice(0,2),x.slice(3),T0.has(x.slice(0,2))?0:T2.has(x.slice(0,2))?2:1])})();
const fl=c=>String.fromCodePoint(...[...c].map(h=>127397+h.charCodeAt(0)));

