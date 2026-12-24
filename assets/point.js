/* point field: the mark you can touch. adane firde, Dec 2026 */
(function(){
var P=[[105.21, 6.5, 2.5, 0], [88.56, 11.1, 2.5, 0], [72.26, 15.29, 2.5, 0], [55.88, 19.5, 2.5, 0], [109.56, 23.1, 2.5, 0], [39.42, 24.13, 2.5, 0], [23.21, 28.5, 2.5, 0], [93.21, 27.29, 2.5, 0], [76.6, 31.54, 2.5, 0], [6.5, 32.91, 2.5, 0], [60.25, 36.11, 2.5, 0], [43.8, 40.62, 2.5, 0], [113.84, 39.03, 2.5, 0], [97.42, 43.55, 2.5, 0], [27.71, 45.0, 2.5, 0], [81.16, 48.23, 2.5, 0], [11.12, 49.41, 2.5, 0], [64.89, 52.55, 2.5, 0], [48.43, 57.0, 2.5, 0], [31.93, 61.39, 2.5, 0], [15.64, 65.67, 2.5, 0], [69.21, 69.0, 2.5, 0], [52.71, 73.5, 2.5, 0], [36.26, 77.77, 2.5, 0], [19.88, 82.5, 2.5, 0], [73.62, 85.38, 2.5, 0], [57.21, 89.88, 2.5, 0], [41.02, 94.36, 2.5, 0], [24.21, 98.83, 2.5, 0], [77.76, 102.0, 2.5, 0], [61.54, 106.5, 2.5, 0], [131.32, 105.22, 2.5, 0], [115.21, 109.61, 2.5, 0], [45.21, 110.83, 2.5, 0], [99.1, 114.08, 2.5, 0], [28.74, 115.18, 2.5, 0], [82.3, 118.41, 2.5, 0], [66.0, 122.87, 2.5, 0], [49.71, 127.28, 2.5, 0], [33.21, 131.5, 2.5, 0], [118.4, 55.64, 2.5, 1], [101.96, 60.25, 2.5, 1], [85.71, 64.72, 2.5, 1], [112.3, 66.41, 2.5, 1], [95.94, 70.68, 2.5, 1], [123.07, 72.31, 2.5, 1], [106.3, 76.59, 2.5, 1], [89.99, 81.0, 2.5, 1], [117.07, 82.69, 2.5, 1], [100.43, 87.0, 2.5, 1], [127.32, 88.78, 2.5, 1], [110.99, 93.0, 2.5, 1], [94.31, 97.55, 2.5, 1]], VW=137.82, VH=138.0;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function field(el){
  var svg=el.querySelector('svg'); if(reduce) return;
  var c=document.createElement('canvas'); c.setAttribute('aria-hidden','true'); el.appendChild(c); if(svg) svg.style.display='none';
  var x=c.getContext('2d'), dpr=Math.min(2,devicePixelRatio||1), W,H,s,ox,oy, dots=[], mx=-1e4,my=-1e4, scatter=false, t0=performance.now();
  var red=getComputedStyle(document.documentElement).getPropertyValue('--mus').trim()||'#D43D2F';
  var ink=getComputedStyle(document.documentElement).getPropertyValue('--navy').trim()||'#23252A';
  var grey=getComputedStyle(document.documentElement).getPropertyValue('--sky').trim()||'#9AA3AF';
  function size(){var r=el.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);s=Math.min(W/VW,H/VH)*(el.closest('.field')?.9:.74);ox=(W-VW*s)/2;oy=(H-VH*s)/2;}
  size(); addEventListener('resize',size);
  var g=16; // ambient grid
  for(var i=0;i<P.length;i++){var p=P[i];dots.push({hx:p[0],hy:p[1],r:p[2],red:p[3],x:Math.random()*VW,y:Math.random()*VH,vx:0,vy:0,d:Math.random()*500});}
  function home(d){ if(scatter){ return [d.sx,d.sy]; } return [ox+d.hx*s, oy+d.hy*s]; }
  function newScatter(){dots.forEach(function(d){d.sx=Math.round(Math.random()*W/g)*g;d.sy=Math.round(Math.random()*H/g)*g;});}
  newScatter(); dots.forEach(function(d){d.x=d.sx;d.y=d.sy;});
  el.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  el.addEventListener('pointerleave',function(){mx=my=-1e4;});
  el.addEventListener('pointerdown',function(){scatter=!scatter; if(scatter) newScatter(); el.setAttribute('aria-pressed',scatter);});
  el.style.cursor='pointer';
  el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();scatter=!scatter;if(scatter)newScatter();}});
  function frame(now){
    x.clearRect(0,0,W,H);
    x.fillStyle=grey; for(var gx=g/2;gx<W;gx+=g)for(var gy=g/2;gy<H;gy+=g){var dd=Math.hypot(gx-mx,gy-my);var rr=dd<90?1.1+1.6*(1-dd/90):1.1;x.beginPath();x.arc(gx,gy,rr,0,6.283);x.fill();}
    var el0=now-t0;
    dots.forEach(function(d){
      if(el0<d.d){ }else{
        var h=home(d), ax=(h[0]-d.x)*0.09, ay=(h[1]-d.y)*0.09;
        var dx=d.x-mx, dy=d.y-my, dist=Math.hypot(dx,dy);
        if(dist<70&&dist>0){var f=(70-dist)/70*3.2;ax+=dx/dist*f;ay+=dy/dist*f;}
        d.vx=(d.vx+ax)*0.74; d.vy=(d.vy+ay)*0.74; d.x+=d.vx; d.y+=d.vy;
      }
      var near=Math.hypot(d.x-mx,d.y-my), warm=d.red||near<60;
      x.fillStyle=warm?red:ink; x.beginPath(); x.arc(d.x,d.y,d.r*s*(d.red?1.1:1),0,6.283); x.fill();
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function band(el){
  if(reduce) return;
  var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');el.appendChild(c);el.classList.add('live');
  var x=c.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),W,H,g=16,mx=-1e4,my=-1e4,px=0,vx=0;
  var red=getComputedStyle(document.documentElement).getPropertyValue('--mus').trim();
  var grey=getComputedStyle(document.documentElement).getPropertyValue('--sky').trim();
  function size(){var r=el.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);}
  size();addEventListener('resize',size);
  el.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  el.addEventListener('pointerleave',function(){mx=my=-1e4;});
  function frame(){
    var r=el.getBoundingClientRect(), prog=Math.min(1,Math.max(0,1-(r.top+r.height)/(innerHeight+r.height)));
    var target=mx>-1e3?mx:W*(.15+.7*prog); vx=(vx+(target-px)*0.08)*0.78; px+=vx;
    x.clearRect(0,0,W,H);
    var cy=Math.round(H/2/g)*g-g/2;
    for(var gx=g/2;gx<W;gx+=g)for(var gy=g/2;gy<H;gy+=g){var d=Math.hypot(gx-px,gy-cy);x.fillStyle=grey;var rr=d<80?1.2+1.4*(1-d/80):1.2;x.beginPath();x.arc(gx,gy,rr,0,6.283);x.fill();}
    x.fillStyle=red;x.beginPath();x.arc(px,cy,7,0,6.283);x.fill();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function page(){
  if(reduce||document.getElementById('dots')) return;
  var c=document.createElement('canvas');c.id='dots';c.setAttribute('aria-hidden','true');document.body.insertBefore(c,document.body.firstChild);
  var x=c.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),W,H,g=16,mx=-1e4,my=-1e4,px=-1e4,py=-1e4;
  var red=getComputedStyle(document.documentElement).getPropertyValue('--mus').trim()||'#D43D2F';
  function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  size();addEventListener('resize',size);
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;if(px<-1e3){px=mx;py=my;}},{passive:true});
  document.addEventListener('pointerleave',function(){mx=my=-1e4;});
  function frame(){
    if(mx>-1e3){px+=(mx-px)*0.18;py+=(my-py)*0.18;}
    x.clearRect(0,0,W,H);
    for(var gx=g/2;gx<W;gx+=g)for(var gy=g/2;gy<H;gy+=g){
      var d=Math.hypot(gx-px,gy-py),rr=1.15;
      if(d<110)rr=1.15+2.6*Math.pow(1-d/110,2);
      x.fillStyle=d<110?'#9AA3AF':'#CFCFCB';
      x.beginPath();x.arc(gx,gy,rr,0,6.283);x.fill();
    }
    if(px>-1e3){x.fillStyle=red;x.beginPath();x.arc(px,py,6,0,6.283);x.fill();}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
if(document.body.classList.contains('v2'))page();
document.querySelectorAll('.mark').forEach(field);
document.querySelectorAll('.pattern').forEach(band);
})();
