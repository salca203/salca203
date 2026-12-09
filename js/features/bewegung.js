
/* Bewegungs-Feinschliff: Kartendrehung, Reversi-Steine, Modals, Tipp-Gefühl */
window.ZRM=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function(){const st=document.createElement('style');st.id='zmotion';st.textContent=`
html{-webkit-tap-highlight-color:transparent}
button,a,summary,[role=button]{touch-action:manipulation}
.card{background:none;box-shadow:none;perspective:640px}
.card.up,.card.ok{background:none;box-shadow:none;animation:none}
.cf{position:absolute;inset:0;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .56s cubic-bezier(.34,1.22,.5,1)}
.card.up .cf{transform:rotateY(180deg)}
@media(hover:hover){.card:not(.up):hover .cf{transform:rotateY(-16deg) translateY(-2px)}}
.cb,.cfr{position:absolute;inset:0;display:grid;place-items:center;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.cb{background:radial-gradient(circle at 28% 22%,#ffffff40,#ffffff00 52%),linear-gradient(135deg,#6842ff,#c026d3);box-shadow:0 4px 0 #0005,inset 0 1px 0 #ffffff50}
.cb::after{content:'?';font-size:.55em;font-weight:900;color:#ffffffb0;text-shadow:0 2px 0 #0003}
.cfr{background:#f4f1ff;box-shadow:0 4px 0 #0005;transform:rotateY(180deg)}
.card.ok .cfr{background:#bff0d2;animation:cmatch .55s cubic-bezier(.3,1.5,.5,1)}
@keyframes cmatch{45%{transform:rotateY(180deg) scale(1.16)}}
.rc i{animation:none}
.rv{perspective:900px}
.mw{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;max-width:640px;margin:0 auto}
.mw .mu{position:relative;z-index:2;overflow:visible;width:min(100%,calc(var(--dvh,100vh) - 262px));min-width:250px;margin:0 auto;filter:drop-shadow(0 16px 20px #0009)}
.mps{transform-box:fill-box;transform-origin:center}
.mpn{--c:#888;display:flex;align-items:center;gap:10px;width:min(100%,calc(var(--dvh,100vh) - 262px));min-width:250px;padding:8px 12px;border-radius:16px;background:linear-gradient(180deg,#ffffff14,#ffffff08);border:1px solid #ffffff14;opacity:.6;transition:opacity .3s,box-shadow .3s,border-color .3s}
.mpn.act,.mpn.win{opacity:1;border-color:var(--c);box-shadow:0 0 0 1px var(--c),0 8px 26px -8px var(--c)}
.mpa{flex:none;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fffa 0,#fff0 38%),radial-gradient(circle at 50% 50%,var(--c) 55%,#0007 100%);box-shadow:0 3px 6px #0007,inset 0 0 0 2px #ffffff30}
.mpt{display:flex;flex-direction:column;min-width:0;flex:1}
.mpt b{font-size:15px;line-height:1.15}
.mpt small{font-size:12px;font-weight:600;color:#b9b4dd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpn.act .mpt small{color:#fff}
.mrs{display:flex;gap:3px;flex:none}
.mrz{display:block;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 32% 26%,#fffa 0,#fff0 42%),var(--c);box-shadow:0 1px 2px #0009}
.mrz.e{background:#0005;box-shadow:inset 0 1px 2px #000b}
.mpc{display:flex;flex-direction:column;align-items:center;flex:none;min-width:44px}
.mpc b{font-size:18px;line-height:1}.mpc small{font-size:10.5px;color:#a7a3c6;font-weight:600}
.msel{fill:none;stroke:#ffd166;stroke-width:.07;stroke-dasharray:.16 .12;transform-box:fill-box;transform-origin:center;animation:mspin 7s linear infinite}
.mrm{fill:#ff3d6a26;stroke:#ff5d73;stroke-width:.07;transform-box:fill-box;transform-origin:center;animation:mrmp 1s ease-in-out infinite}
.mlm{fill:none;stroke:#fff;stroke-opacity:.6;stroke-width:.04}
.mgl{opacity:.5;animation:mglp 1.6s ease-in-out infinite}
.mhint{transform-box:fill-box;transform-origin:center;animation:mhp 1.1s ease-in-out infinite}
@keyframes mspin{to{transform:rotate(360deg)}}
@keyframes mrmp{50%{transform:scale(1.12);opacity:.7}}
@keyframes mglp{50%{opacity:.85}}
@keyframes mhp{50%{transform:scale(1.55);opacity:.45}}
#modal:not([hidden]){animation:mdfade .24s ease both}
#modal:not([hidden])>*{animation:mdpop .38s cubic-bezier(.2,1.15,.4,1) both}
@keyframes mdfade{from{opacity:0}}
@keyframes mdpop{from{opacity:0;transform:translateY(16px) scale(.96)}}
@media(prefers-reduced-motion:reduce){.msel,.mrm,.mgl,.mhint{animation:none}.cf{transition:none}.card.ok .cfr{animation:none}#modal:not([hidden]),#modal:not([hidden])>*{animation:none}}`;document.head.append(st)})();
