
(function(){const c=34,ox=75,oy=15,P=['#a24fb0','#00e5ff','#ffeb00','#00b81a'],
paths=[[[0,0],[1,0],[2,0],[3,0],[3,1]],[[0,1],[1,1],[2,1]],[[0,2],[0,3],[0,4],[1,4],[2,4]],[[1,2],[1,3],[2,3],[3,3],[3,2]]],
dots=[['#ff8c00',[4,1],[4,4]],['#1e6fff',[2,2],[4,2]]],X=q=>ox+(q[1]+.5)*c,Y=q=>oy+(q[0]+.5)*c;
let m='<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c2a85"/><stop offset="1" stop-color="#1d3f9e"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><rect x="'+(ox-7)+'" y="'+(oy-7)+'" width="184" height="184" rx="16" fill="#14102e" opacity=".55"/>';
for(let r=0;r<5;r++)for(let k=0;k<5;k++)m+='<rect x="'+(ox+k*c+1.5)+'" y="'+(oy+r*c+1.5)+'" width="'+(c-3)+'" height="'+(c-3)+'" rx="6" fill="#262a38"/>';
paths.forEach((p,i)=>{p.forEach(q=>m+='<rect x="'+(ox+q[1]*c+1.5)+'" y="'+(oy+q[0]*c+1.5)+'" width="'+(c-3)+'" height="'+(c-3)+'" rx="6" fill="'+P[i]+'" opacity=".25"/>');m+='<polyline points="'+p.map(q=>X(q)+','+Y(q)).join(' ')+'" fill="none" stroke="'+P[i]+'" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>';[p[0],p[p.length-1]].forEach(q=>m+='<circle cx="'+X(q)+'" cy="'+Y(q)+'" r="11.5" fill="'+P[i]+'"/><circle cx="'+(X(q)-3.5)+'" cy="'+(Y(q)-3.5)+'" r="3.2" fill="#fff" opacity=".45"/>')});
dots.forEach(d=>[d[1],d[2]].forEach(q=>m+='<circle cx="'+X(q)+'" cy="'+Y(q)+'" r="11.5" fill="'+d[0]+'"/><circle cx="'+(X(q)-3.5)+'" cy="'+(Y(q)-3.5)+'" r="3.2" fill="#fff" opacity=".45"/>'));
THUMBS['punkte-verbinden']='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">'+m+'</svg>')})();
