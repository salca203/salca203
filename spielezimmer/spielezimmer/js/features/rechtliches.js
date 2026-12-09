
(function(){const L=document.getElementById('legal');function r(){const h=location.hash.slice(1),t=document.getElementById('t-'+h);
if(t&&(h=='impressum'||h=='datenschutz')){L.innerHTML=t.innerHTML;L.hidden=false;document.body.style.overflow='hidden';L.scrollTop=0}else{L.hidden=true;document.body.style.overflow=''}}
addEventListener('hashchange',r);r()})();
