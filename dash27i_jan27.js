(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27i)return;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function addM(ym,n){var y=+ym.slice(0,4),m=+ym.slice(5,7);var t0=y*12+(m-1)+n;return Math.floor(t0/12)+'-'+('0'+(t0%12+1)).slice(-2);}
 function val(k){
  var h=(state.hist||{})[k];
  if(h)return {rec:r2(h.rec||0),desp:r2(h.desp||0)};
  var rec=0,desp=0;
  (state.tx||[]).forEach(function(t){
   if(!t||String(t.d).slice(0,7)!==k)return;
   if(t.t==='receita')rec+=t.v;else desp+=t.v;
  });
  return {rec:r2(rec),desp:r2(desp)};
 }
 function kb(v){
  var a=Math.abs(v);
  if(a>=1000)return (v/1000).toFixed(1).replace('.',',').replace(',0','')+'k';
  return String(Math.round(v));
 }
 window.chartBars=function(keys,cur){
  var p=String(state.period||(keys&&keys[keys.length-1])||'2027-01');
  var ks=[p,addM(p,1),addM(p,2)];
  var data=ks.map(function(k){var o=val(k);o.k=k;o.resto=r2(o.rec-o.desp);return o;});
  var max=1;data.forEach(function(d){max=Math.max(max,d.rec,d.desp,Math.abs(d.resto));});
  var top=max*1.25,W=400,H=248,y0=192,topY=30,padL=46,padR=6;
  var plotW=W-padL-padR,gw=plotW/ks.length,bw=26,gap=6;
  var s='<svg viewBox="0 0 400 248" role="img">';
  for(var g=0;g<3;g++){var vv=top*(g+1)/3,y=y0-(y0-topY)*((g+1)/3);
   s+='<line x1="'+padL+'" y1="'+y.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+y.toFixed(1)+'" stroke="#eef1f8"/>';
   s+='<text x="'+(padL-6)+'" y="'+(y+3.5).toFixed(1)+'" text-anchor="end" font-size="9.5" fill="#9aa7bd">'+kb(vv)+'</text>';
  }
  s+='<text x="'+(padL-6)+'" y="'+(y0+3.5)+'" text-anchor="end" font-size="9.5" fill="#9aa7bd">0</text>';
  data.forEach(function(d,i){
   var act=d.k===cur,x0=padL+gw*i,cx=x0+gw/2;
   if(act)s+='<rect x="'+(x0+3).toFixed(1)+'" y="'+(topY-16)+'" width="'+(gw-6).toFixed(1)+'" height="'+(y0-topY+34)+'" rx="16" fill="#f4f3ff"/>';
   var xs=cx-(bw*1.5+gap);
   var hR=(y0-topY)*d.rec/top,hD=(y0-topY)*d.desp/top;
   s+='<rect x="'+xs.toFixed(1)+'" y="'+(y0-hR).toFixed(1)+'" width="'+bw+'" height="'+Math.max(0,hR).toFixed(1)+'" rx="7" fill="'+(act?'#12c48b':'#b3ebd9')+'"/>';
   s+='<rect x="'+(xs+bw+gap).toFixed(1)+'" y="'+(y0-hD).toFixed(1)+'" width="'+bw+'" height="'+Math.max(0,hD).toFixed(1)+'" rx="7" fill="'+(act?'#ff5d8f':'#ffc6d7')+'"/>';
   var xr=xs+2*(bw+gap);
   if(d.resto>=0){var hT=(y0-topY)*d.resto/top;
    s+='<rect x="'+xr.toFixed(1)+'" y="'+(y0-hT).toFixed(1)+'" width="'+bw+'" height="'+Math.max(0,hT).toFixed(1)+'" rx="7" fill="'+(act?'#f2b01e':'#fbe2a6')+'"/>';
    s+='<text x="'+(xr+bw/2).toFixed(1)+'" y="'+(y0-hT-5).toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#b57f00':'#c9a25a')+'">'+kb(d.resto)+'</text>';
   }else{var hN=Math.min(24,(y0-topY)*Math.abs(d.resto)/top);
    s+='<rect x="'+xr.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+bw+'" height="'+hN.toFixed(1)+'" rx="7" fill="#f2b01e" opacity=".75"/>';
    s+='<text x="'+(xr+bw/2).toFixed(1)+'" y="'+(y0+hN+9).toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#b57f00">'+kb(d.resto)+'</text>';
   }
   s+='<text x="'+(xs+bw/2).toFixed(1)+'" y="'+(y0-hR-5).toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#0a9a6c':'#7fb8a2')+'">'+kb(d.rec)+'</text>';
   s+='<text x="'+(xs+bw+gap+bw/2).toFixed(1)+'" y="'+(y0-hD-5).toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#d63a58':'#d9a2b3')+'">'+kb(d.desp)+'</text>';
   s+='<text x="'+cx.toFixed(1)+'" y="'+(y0+24)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')">'+MON3[+d.k.slice(5,7)-1]+'</text>';
  });
  return s+'</svg>';
 };
 var _vd=V.dashboard;
 V.dashboard=function(){
  var out=_vd();
  out=out.split('últimos 3 meses').join('próximos 3 meses');
  out=out.replace('<span><i style="background:#ff5d8f"></i>Despesas</span>','<span><i style="background:#ff5d8f"></i>Despesas</span><span><i style="background:#f2b01e"></i>Resto</span>');
  var ti=out.indexOf('<h3>Evolução do saldo</h3>');
  if(ti>=0){
   var s0=out.lastIndexOf('<div class="chart-card">',ti);
   if(s0>=0){
    var e0=out.indexOf('<div class="chart-card">',s0+10);
    if(e0<0){e0=out.indexOf('</div>',ti);var dep=0;}
    if(e0>s0)out=out.slice(0,s0)+out.slice(e0);
   }
  }
  return out;
 };
 var CSS='.d27h{max-height:var(--h27,736px)}';
 if(!document.getElementById('dash27icss')){var st=document.createElement('style');st.id='dash27icss';st.textContent=CSS;document.head.appendChild(st);}
 var lastW=-1;
 function topHeight(){
  try{
   var el=document.querySelector('.d27h');if(!el)return;
   var r=el.getBoundingClientRect();
   if(r.top<0&&window.scrollY>4)return;
   var avail=Math.round(window.innerHeight-r.top-10);
   if(!(avail>0))return;
   if(avail<360)avail=360;
   document.documentElement.style.setProperty('--h27',avail+'px');
  }catch(e){}
 }
 function fabFix(){
  try{
   var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
   var f=document.getElementById('fab');if(!f)return;
   f.style.display=(raw==='dashboard')?'none':'';
  }catch(e){}
 }
 var _r=render;
 render=function(){
  _r();
  try{fabFix();}catch(e){}
  try{lastW=window.innerWidth;topHeight();}catch(e){}
  try{requestAnimationFrame(function(){try{topHeight();}catch(e){}});}catch(e){}
 };
 window.addEventListener('resize',function(){
  if(window.innerWidth===lastW)return;
  lastW=window.innerWidth;
  try{topHeight();}catch(e){}
 });
 window.addEventListener('hashchange',function(){setTimeout(function(){try{fabFix();topHeight();}catch(e){}},30);});
 V._dash27i=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();