
(function(){GAMES.sort((a,b)=>GAME_IDS.indexOf(a.id)-GAME_IDS.indexOf(b.id));menu('home');const inv=/^#einladung=schach-/.test(location.hash);if(!inv&&!ld('seen',0))welcome();
const join=()=>{const m=/^#einladung=schach-([A-HJ-NP-Z2-9]{5})$/.exec(location.hash);if(!m)return;const g=GAMES.find(x=>x.id=='schach');history.replaceState(null,'',location.pathname+location.search);start(g,{m:3,d:1,join:m[1]})};join();addEventListener('hashchange',join)})();
