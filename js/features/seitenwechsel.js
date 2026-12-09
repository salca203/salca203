
/* Weicher Seitenwechsel: Der alte Inhalt wandert in eine Überblendschicht und gleitet aus, der neue gleitet gleichzeitig ein.
   Läuft synchron (der Seitenaufbau ist sofort fertig), nutzt nur transform/opacity und lässt die Spiele unberührt. */
(function(){
const mainEl=document.getElementById('main'),tabEl=document.getElementById('tab'),MQ0=matchMedia('(prefers-reduced-motion:reduce)'),MQ={get matches(){return MQ0.matches||document.documentElement.classList.contains('calm')}},TOP={home:0,kat:1,fav:2,mehr:3};
if(!app.animate)return;
const st=document.createElement('style');st.textContent=`#main.navclip{overflow-x:clip}
.navold{position:fixed;inset:0;z-index:30;overflow:hidden;pointer-events:none;contain:layout paint}
.navold>div{position:absolute;will-change:transform,opacity}
.navx #app>*{animation:none}
.ztb{transition:color .3s ease}
.ztb svg{transition:fill-opacity .3s ease,filter .3s ease,transform .45s cubic-bezier(.34,1.56,.64,1)}
.ztb.on svg{transform:translateY(-1px) scale(1.1)}
.ztb:active svg{transform:scale(.9)}
body.play #tab.navkeep{display:flex}`;document.head.append(st);
const E1='cubic-bezier(.16,1,.3,1)',E2='cubic-bezier(.25,.7,.3,1)',EF='cubic-bezier(.4,0,.2,1)';
let cur=null,busy=0;
const play=()=>document.body.classList.contains('play');
const rankNow=()=>play()?7:DET?6:(VIEW in TOP?TOP[VIEW]:5);
const kindOf=(a,b)=>b==7?'in':a==7?'out':(a==b||(a<=3&&b<=3))?'lat':b>a?'fwd':'back';
/* Bewegung je Art: [von, bis, Dauer, Kurve, Ausblend-Dauer] für neu (n) und alt (o) */
const spec=(k,d)=>{const x=d||1;return({
 fwd:{n:['translateX(26%) scale(.985)','none',580,E1,300,70],o:['none','translateX(-14%) scale(.97)',380,E2,200]},
 back:{n:['translateX(-18%) scale(.975)','none',580,E1,300,70],o:['none','translateX(26%) scale(.985)',380,E2,200]},
 lat:{n:[`translateX(${x*44}px)`,'none',480,E1,260,50],o:['none',`translateX(${-x*28}px)`,300,EF,150]},
 in:{n:['translateY(22px) scale(.94)','none',620,E1,320,70],o:['none','scale(1.05)',320,EF,170]},
 out:{n:['scale(1.06)','none',580,E1,340,60],o:['none','translateY(12px) scale(.93)',320,EF,170]}})[k]};
const mv=(el,a,b,dur,ease,fade,dl)=>{const fin=dl!=null,o=fin?{fill:'backwards'}:{fill:'forwards'};
 return[el.animate([{transform:a},{transform:b}],{duration:dur,easing:ease,...o}),
  el.animate(fin?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],{duration:fade,delay:dl||0,easing:fin?'cubic-bezier(.3,0,.3,1)':'cubic-bezier(.4,0,.8,.6)',...o})]};
const wrap=(name,orig)=>function(){
  const args=arguments;
  if(busy||MQ.matches||!app.firstChild)return orig.apply(this,args);
  let target;
  if(name=='start'){if(args[0]&&args[0].external)return orig.apply(this,args);target=7}
  else if(name=='setup')target=6;
  else{const v=typeof args[0]=='string'?args[0]:VIEW;if(v==VIEW&&!DET&&!play())return orig.apply(this,args);target=v in TOP?TOP[v]:5}
  const a=rankNow(),k=kindOf(a,target),dir=Math.sign(target-a);
  if(cur)cur.abort();
  const rect=app.getBoundingClientRect(),ov=document.createElement('div'),box=document.createElement('div');
  ov.className='navold';box.style.cssText=`left:${rect.left}px;top:${rect.top}px;width:${rect.width}px`;
  if(k=='in'||k=='out')box.style.transformOrigin='50% 35%';
  while(app.firstChild)box.append(app.firstChild);
  ov.append(box);document.body.append(ov);
  const wasPlay=play();let r;busy=1;
  try{r=orig.apply(this,args)}finally{busy=0}
  if(!app.firstChild){while(box.firstChild)app.append(box.firstChild);ov.remove();return r}
  const S=spec(k,dir),an=[];
  app.style.transformOrigin=(k=='in'||k=='out')?'50% 25%':'';
  an.push(...mv(box,S.o[0],S.o[1],S.o[2],S.o[3],S.o[4]),...mv(app,S.n[0],S.n[1],S.n[2],S.n[3],S.n[4],S.n[5]));
  if(wasPlay&&!play())an.push(tabEl.animate([{transform:'translateY(110%)',opacity:0},{transform:'none',opacity:1}],{duration:560,easing:E1,fill:'backwards'}));
  if(!wasPlay&&play()){tabEl.classList.add('navkeep');an.push(tabEl.animate([{transform:'none',opacity:1},{transform:'translateY(110%)',opacity:0}],{duration:300,easing:EF,fill:'forwards'}))}
  mainEl.classList.add('navclip');document.documentElement.classList.add('navx');
  let fin=0;const me={abort:()=>done()},done=()=>{if(fin)return;fin=1;an.forEach(x=>{try{x.cancel()}catch(e){}});app.style.transformOrigin='';tabEl.classList.remove('navkeep');ov.remove();mainEl.classList.remove('navclip');if(cur===me)cur=null};
  cur=me;Promise.all(an.map(x=>x.finished)).then(done,done);
  return r};
menu=wrap('menu',menu);setup=wrap('setup',setup);start=wrap('start',start);
})();
