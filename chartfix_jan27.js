(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._ch3fix)return;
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
 var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 function legHtml(){
  return '<div class="legend-top">'
   +'<span><i style="background:#12c48b"></i>Receitas</span>'
   +'<span><i style="background:#ff5d8f"></i>Despesas</span>'
   +'<span><i style="background:#f2b01e"></i>Resto</span></div>';
 }
 function svgHtml(){
  var p=String(state.period||'2027-01');
  var ks=[p,addM(p,1),addM(p,2)];
  var data=ks.map(function(k){var o=val(k);o.k=k;o.resto=r2(o.rec-o.desp);return o;});
  var max=1;
  data.forEach(function(d){max=Math.max(max,d.rec,d.desp,Math.abs(d.resto));});
  var top=max*1.22;
  var W=380,H=252,y0=188,topY=36,padL=42,padR=8;
  var plotW=W-padL-padR,gw=plotW/ks.length,bw=24,gap=5,grp=bw*3+gap*2;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img">';
  for(var g=0;g<3;g++){
   var vv=top*(g+1)/3,gy=y0-(y0-topY)*((g+1)/3);
   s+='<line x1="'+padL+'" y1="'+gy.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+gy.toFixed(1)+'" stroke="#eef1f8"/>';
   s+='<text x="'+(padL-6)+'" y="'+(gy+3.5).toFixed(1)+'" text-anchor="end" font-size="9.5" fill="#9aa7bd">'+kb(vv)+'</text>';
  }
  s+='<text x="'+(padL-6)+'" y="'+(y0+3.5).toFixed(1)+'" text-anchor="end" font-size="9.5" fill="#9aa7bd">0</text>';
  data.forEach(function(d,i){
   var act=(d.k===p);
   var x0=padL+gw*i,cx=x0+gw/2,xs=cx-grp/2;
   if(act)s+='<rect x="'+(x0+3).toFixed(1)+'" y="'+(topY-18).toFixed(1)+'" width="'+(gw-6).toFixed(1)+'" height="'+(y0-topY+44).toFixed(1)+'" rx="14" fill="#f5f4ff"/>';
   var hh=y0-topY;
   var hR=hh*Math.max(0,d.rec)/top,hD=hh*Math.max(0,d.desp)/top;
   var xR=xs,xD=xs+bw+gap,xT=xs+2*(bw+gap);
   s+='<rect x="'+xR.toFixed(1)+'" y="'+(y0-hR).toFixed(1)+'" width="'+bw+'" height="'+Math.max(0,hR).toFixed(1)+'" rx="6" fill="'+(act?'#12c48b':'#b3ebd9')+'"/>';
   s+='<rect x="'+xD.toFixed(1)+'" y="'+(y0-hD).toFixed(1)+'" width="'+bw+'" height="'+Math.max(0,hD).toFixed(1)+'" rx="6" fill="'+(act?'#ff5d8f':'#ffc6d7')+'"/>';
   var yT,ly;
   if(d.resto>=0){
    var hT=hh*d.resto/top;
    yT=y0-hT;
    s+='<rect x="'+xT.toFixed(1)+'" y="'+yT.toFixed(1)+'" width="'+bw+'" height="'+Math.max(0,hT).toFixed(1)+'" rx="6" fill="'+(act?'#f2b01e':'#f7d894')+'"/>';
    ly=yT-5;if(ly<topY+6)ly=topY+6;
   }else{
    var hN=Math.min(26,hh*Math.abs(d.resto)/top);
    yT=y0+hN;
    s+='<rect x="'+xT.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+bw+'" height="'+hN.toFixed(1)+'" rx="6" fill="#f2b01e" opacity=".85"/>';
    ly=yT+11;
   }
   function lbl(x,c,color){
    var t='<text x="'+x.toFixed(1)+'" y="'+ly.toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'600')+'" fill="'+color+'">'+c+'</text>';
    return t;
   }
   // labels das receitas/despesas
   var lyR=y0-hR-5;if(lyR<topY+6)lyR=topY+6;
   s+='<text x="'+(xR+bw/2).toFixed(1)+'" y="'+lyR.toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#0a9a6c':'#7fb8a2')+'">'+kb(d.rec)+'</text>';
   var lyD=y0-hD-5;if(lyD<topY+6)lyD=topY+6;
   s+='<text x="'+(xD+bw/2).toFixed(1)+'" y="'+lyD.toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#d63a58':'#d9a2b3')+'">'+kb(d.desp)+'</text>';
   s+='<text x="'+(xT+bw/2).toFixed(1)+'" y="'+ly.toFixed(1)+'" text-anchor="middle" font-size="9" font-weight="'+(act?'800':'700')+'" fill="'+(act?'#a97700':'#c39a4d')+'">'+kb(d.resto)+'</text>';
   s+='<text x="'+cx.toFixed(1)+'" y="'+(y0+28).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MN[+d.k.slice(5,7)-1]+'</text>';
  });
  return s+'</svg>';
 }
 function card(){
  return '<div class="chart-card"><div class="chart-head"><div><h3>Receitas vs Despesas</h3><div class="chart-sub">próximos 3 meses</div></div>'+legHtml()+'</div>'+svgHtml()+'</div>';
 }
 var _vd=V.dashboard;
 V.dashboard=function(){
  var out=_vd();
  var i=out.indexOf('<h3>Receitas vs Despesas</h3>');
  if(i<0)return out;
  var s0=out.lastIndexOf('<div class="chart-card">',i);
  if(s0<0)return out;
  var e0=out.indexOf('<div class="chart-card">',i);
  if(e0<0)e0=out.indexOf('<div class="sec-title">',i);
  if(e0<0)return out;
  return out.slice(0,s0)+card()+out.slice(e0);
 };
 V._ch3fix=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();