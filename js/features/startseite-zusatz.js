
(function(){const st=document.createElement('style');st.textContent=`.zxw{margin-top:18px}
.zxh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 2px 8px}
.zxh h2{margin:0;font-size:21px;letter-spacing:-.2px}
.zxh span{font-size:13px;font-weight:700;color:#b7b2dc;white-space:nowrap}
.zxbar{height:6px;border-radius:99px;background:#ffffff14;overflow:hidden;margin:0 2px 14px}
.zxbar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#a78bfa,#34d399);transition:width .5s cubic-bezier(.2,.8,.2,1)}
.zxs{display:grid;grid-auto-flow:column;grid-auto-columns:188px;gap:12px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;padding:2px 2px 16px;scrollbar-width:none}
.zxs::-webkit-scrollbar{display:none}
.zxs>.zxc{scroll-snap-align:start}
@media(max-width:560px){.zxs{grid-auto-columns:minmax(158px,44%);scroll-padding:0 16px;margin:0 -16px;padding:2px 16px 16px}}
.zxc{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;align-items:stretch;text-align:left;min-width:0;min-height:172px;padding:14px;border-radius:22px;color:#fff;border:1px solid transparent;
background:linear-gradient(165deg,#27215a 0%,#16132f 78%) padding-box,linear-gradient(150deg,var(--l),#ffffff12 38%,#ffffff08 62%,var(--l2)) border-box;
box-shadow:0 16px 32px -14px var(--s),inset 0 1px 0 #ffffff14;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}
.zxc::before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 100% 0%,var(--g) 0,transparent 62%);opacity:.28;pointer-events:none}
.zxc::after{content:attr(data-w);position:absolute;z-index:-1;right:-10px;bottom:36px;font-size:100px;line-height:1;opacity:.07;transform:rotate(-12deg);pointer-events:none;filter:grayscale(1)}
.zxc:active{transform:scale(.97)}
.zxc:focus-visible{outline:2px solid var(--a);outline-offset:3px}
@media(hover:hover){.zxc:hover{transform:translateY(-3px);box-shadow:0 22px 38px -14px var(--s),inset 0 1px 0 #ffffff1c}.zxc:hover .zxg i{transform:translateX(3px)}.zxc:hover .zxd{transform:rotate(18deg) scale(1.08)}}
.zxt{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.zxi{position:relative;display:grid;place-items:center;flex:none;width:48px;height:48px;border-radius:16px;background:linear-gradient(145deg,var(--a),var(--b));box-shadow:0 8px 18px -4px var(--s),inset 0 1.5px 0 #ffffff59,inset 0 -2px 0 #0000002e}
.zxi::after{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,#ffffff30,transparent 55%);pointer-events:none}
.zxe{font-size:26px;line-height:1;filter:drop-shadow(0 2px 2px #0004)}
.zxd{display:block;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.zxc b{margin-top:12px;font-size:16.5px;font-weight:800;line-height:1.15;letter-spacing:-.2px}
.zxc small{margin-top:5px;font-size:12.5px;font-weight:600;line-height:1.4;color:#b7b2dc;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.zxp{display:inline-flex;align-items:center;gap:4px;padding:5px 10px 5px 8px;border-radius:999px;font-size:12px;font-weight:800;line-height:1;background:#ffffff14;color:#d9d6f5;border:1px solid #ffffff10;backdrop-filter:blur(6px)}
.zxp svg{flex:none}
.zxp.fire{color:#fbbf24;background:#fbbf2420;border-color:#fbbf2438}
.zxp.neu{color:#ddd6fe;background:#a78bfa26;border-color:#a78bfa40;padding-left:10px}
.zxg{margin-top:auto;padding-top:14px;display:block}
.zxg>span{display:flex;align-items:center;justify-content:space-between;gap:8px;height:40px;padding:0 8px 0 14px;border-radius:13px;font-size:13.5px;font-weight:800;letter-spacing:.1px;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 8px 16px -6px var(--s),inset 0 1px 0 #ffffff4d;text-shadow:0 1px 0 #0003}
.zxg i{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#ffffff2e;transition:transform .2s}
.zxg.ok>span{background:#34d3991c;color:#34d399;box-shadow:inset 0 0 0 1px #34d39947;text-shadow:none}
.zxg.ok i{background:#34d3992e}
.zxc.ok{box-shadow:0 10px 24px -16px var(--s),inset 0 1px 0 #ffffff14}
.zxc.ok .zxi{filter:saturate(.7)}
.zxc.wide{margin-top:12px;width:100%;min-height:0;flex-direction:row;align-items:center;gap:14px;padding:12px 12px 12px 14px}
.zxc.wide::after{bottom:-22px;right:90px;font-size:90px}
.zxc.wide .zxm{display:flex;flex-direction:column;flex:1;min-width:0}
.zxc.wide b{margin-top:0}
.zxc.wide .zxg{margin:0;padding:0;flex:none}
.zxc.wide .zxg>span{height:38px;padding:0 8px 0 14px}
@media(max-width:360px){.zxc{padding:12px}.zxc b{font-size:16px}.zxc.wide .zxg>span{padding:0 6px 0 10px}}
@media(prefers-reduced-motion:reduce){.zxc,.zxd,.zxg i,.zxbar i{transition:none}}`;document.head.append(st);
const FL='<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M12 1.5c.9 3.6 5 5.6 5 10.6a5 5 0 0 1-10 0c0-2.2 1.1-3.6 2.2-4.7.2 1.3.8 2.1 1.7 2.5C10.6 6.9 10.7 4.2 12 1.5z"/></svg>',
CK='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.8l4.6 4.6L19 7.6" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
AR='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
DICE='<svg class="zxd" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><defs><linearGradient id="zxdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d7f3fb"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5.2" fill="url(#zxdg)" stroke="#0b6e8f" stroke-opacity=".25" stroke-width=".8"/><g fill="#0b6e8f"><circle cx="8.3" cy="8.3" r="1.7"/><circle cx="15.7" cy="8.3" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="8.3" cy="15.7" r="1.7"/><circle cx="15.7" cy="15.7" r="1.7"/></g></svg>';
const card=o=>{const b=$('button','zxc'+(o.ok?' ok':'')+(o.wide?' wide':''));b.type='button';b.dataset.w=o.w;b.style.cssText=o.vars;
const cta=`<span class="zxg${o.ok?' ok':''}"><span>${o.cta}<i>${o.ok?CK:AR}</i></span></span>`;
b.innerHTML=o.wide?`<span class="zxi">${o.icon}</span><span class="zxm"><b>${o.title}</b><small>${o.sub}</small></span>${cta}`:`<span class="zxt"><span class="zxi">${o.icon}</span>${o.pill||''}</span><b>${o.title}</b><small>${o.sub}</small>${cta}`;return b};
const vars=(a,b)=>`--a:${a};--b:${b};--g:${a};--s:${b}7a;--l:${a}99;--l2:${b}80`;
/* Spiele mit täglicher Herausforderung: Zufall und feste Einstellungen sind für alle am selben Tag gleich */
const DL=[
{id:'schach-raetsel',title:'Rätsel des Tages',w:'♟',a:'#a78bfa',b:'#6d28d9',o:{n:9},icon:()=>ico('pawn','#ffffff','#ede9fe',36),
 sub:()=>{const n=window.srDaily&&srDaily.n?srDaily.n():0;return n?'Matt in '+n+' · heute frisch':'Jeden Tag ein neues Schach-Rätsel'},info:()=>{const q=window.srDaily;return q?{done:q.solved(),s:q.streak()}:{done:0,s:0}}},
{id:'farbflut',sub:'Heute: 14×14, 6 Farben',o:{n:14,k:6}},
{id:'sudoku',sub:'Mittel · 32 Zahlen',o:{d:1}},
{id:'woertle',title:'Wort des Tages',sub:'5 Buchstaben, 6 Versuche',o:{l:5,t:6}},
{id:'nonogramm',sub:'Heute: 10×10',o:{s:10}},
{id:'kaktoku',sub:'Heute: 7×7',o:{n:7}},
{id:'lichter-aus',sub:'Heute: 5×5',o:{n:5}},
{id:'schiebepuzzle',sub:'Heute: 4×4',o:{n:4}},
{id:'mosaik',sub:'Mittel · 5 Farben',o:{n:1,d:1}},
{id:'shikaku',sub:'Heute: 7×7',o:{n:7}},
{id:'gridilox',sub:'Mittel · 6×6, 3 Sender',o:{d:1}}];
window.homeExtras=()=>{const wrap=$('div','zxw'),strip=$('div','zxs');let n=0,dn=0;
DL.forEach(d=>{const g=GAMES.find(x=>x.id==d.id);if(!g)return;n++;const inf=d.info?d.info():dailyInfo(d.id),ok=!!inf.done;if(ok)dn++;
const a=d.a||META[g.n][1],b=d.b||META[g.n][2],sub=typeof d.sub=='function'?d.sub():d.sub;
const pill=inf.s?`<span class="zxp fire">${FL}${inf.s}</span>`:(ok?'':'<span class="zxp neu">Neu</span>');
const c=card({w:d.w||g.i,vars:vars(a,b),icon:d.icon?d.icon():`<span class="zxe">${g.i}</span>`,pill,ok,title:d.title||g.n,sub:ok?'Morgen wartet ein neues auf dich':sub,cta:ok?'Geschafft':'Spielen'});
c.onclick=()=>start(g,Object.assign({},d.o,d.id=='schach-raetsel'?{}:{daily:1}));strip.append(c)});
const hd=$('div','zxh',`<h2>📅 Täglich neu</h2><span>${dn} von ${n} geschafft</span>`),bar=$('div','zxbar',`<i style="width:${n?Math.round(dn/n*100):0}%"></i>`);
const r=card({wide:1,w:'⚄',vars:vars('#38bdf8','#0d9488'),icon:DICE,title:'Überrasch mich',sub:'Lass dir ein zufälliges Spiel zeigen',cta:'Würfeln'});
r.onclick=()=>{const last=ld('rnd',''),l=GAMES.filter(g=>g.id!=last),g=l[Math.floor(Math.random()*l.length)];sv('rnd',g.id);setup(g)};
wrap.append(hd,bar,strip,r);return wrap}})();
