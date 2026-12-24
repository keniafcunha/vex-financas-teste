(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._ch3fix2)return;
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
 function mi(v){return Math.round(v).toLocaleString('pt-BR');}
 function money(v){return (typeof fmtMoney==='function')?fmtMoney(v):('R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}));}
 var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 var MNF=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
 function legHtml(){
  return '<div class="legend-top">'
   +'<span><i style="background:#12c48b"></i>Receitas</span>'
   +'<span><i style="background:#ff5d8f"></i>Despesas</span>'
   +'<span><i style="background:#f2b01e"></i>Resto</span></div>';
 }
 function svgHtml(data,p){
  var max=1;
  data.forEach(function(d){max=Math.max(max,d.rec,d.desp,Math.abs(d.resto));});
  var top=max*1.12;
  var W=380,H=228,y0=186,topY=18,padL=52,padR=8;
  var plotW=W-padL-padR,gw=plotW/data.length,bw=24,gap=5,grp=bw*3+gap*2;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img">';
  for(var g=0;g<3;g++){
   var vv=top*(g+1)/3,gy=y0-(y0-topY)*((g+1)/3);
   s+='<line x1="'+padL+'" y1="'+gy.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+gy.toFixed(1)+'" stroke="#eef1f8"/>';
   s+='<text x="'+(padL-6)+'" y="'+(gy+3.5).toFixed(1)+'" text-anchor="end" font-size="8.5" fill="#9aa7bd">'+mi(vv)+'</text>';
  }
  s+='<text x="'+(padL-6)+'" y="'+(y0+3.5).toFixed(1)+'" text-anchor="end" font-size="8.5" fill="#9aa7bd">0</text>';
  data.forEach(function(d,i){
   var act=(d.k===p);
   var x0=padL+gw*i,cx=x0+gw/2,xs=cx-grp/2;
   if(act)s+='<rect x="'+(x0+3).toFixed(1)+'" y="'+(topY-8).toFixed(1)+'" width="'+(gw-6).toFixed(1)+'" height="'+(y0-topY+40).toFixed(1)+'" rx="14" fill="#f5f4ff"/>';
   var hh=y0-topY;
   var hR=hh*Math.max(0,d.rec)/top,hD=hh*Math.max(0,d.desp)/top;
   var xR=xs,xD=xs+bw+gap,xT=xs+2*(bw+gap);
   s+='<rect x="'+xR.toFixed(1)+'" y="'+(y0-hR).toFixed(1)+'" width="'+bw+'" height="'+Math.max(1,hR).toFixed(1)+'" rx="6" fill="'+(act?'#12c48b':'#b3ebd9')+'"/>';
   s+='<rect x="'+xD.toFixed(1)+'" y="'+(y0-hD).toFixed(1)+'" width="'+bw+'" height="'+Math.max(1,hD).toFixed(1)+'" rx="6" fill="'+(act?'#ff5d8f':'#ffc6d7')+'"/>';
   if(d.resto>=0){
    var hT=hh*d.resto/top;
    s+='<rect x="'+xT.toFixed(1)+'" y="'+(y0-hT).toFixed(1)+'" width="'+bw+'" height="'+Math.max(1,hT).toFixed(1)+'" rx="6" fill="'+(act?'#f2b01e':'#f7d894')+'"/>';
   }else{
    var hN=Math.min(26,hh*Math.abs(d.resto)/top);
    s+='<rect x="'+xT.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+bw+'" height="'+Math.max(1,hN).toFixed(1)+'" rx="6" fill="#f2b01e" opacity=".85"/>';
   }
   s+='<text x="'+cx.toFixed(1)+'" y="'+(y0+26).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MN[+d.k.slice(5,7)-1]+'</text>';
  });
  return s+'</svg>';
 }
 function rowsHtml(data,p){
  var h='';
  data.forEach(function(d){
   var act=(d.k===p);
   h+='<div style="padding:9px 2px;border-top:1px solid var(--line)">'
    +'<div style="font-size:12.5px;font-weight:800;margin-bottom:3px'+(act?';color:#141b2d':';color:#6b7a93')+'">'+MNF[+d.k.slice(5,7)-1]+(act?' (atual)':'')+'</div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:2px 14px;font-size:12.5px;font-weight:700">'
    +'<span style="color:#0a9a6c">Receitas '+money(d.rec)+'</span>'
    +'<span style="color:#d63a58">Despesas '+money(d.desp)+'</span>'
    +'<span style="color:'+(d.resto>=0?'#a97700':'#d63a58')+'">Resto '+money(d.resto)+'</span>'
    +'</div></div>';
  });
  return '<div style="margin-top:2px">'+h+'</div>';
 }
 function card(){
  var p=String(state.period||'2027-01');
  var ks=[p,addM(p,1),addM(p,2)];
  var data=ks.map(function(k){var o=val(k);o.k=k;o.resto=r2(o.rec-o.desp);return o;});
  return '<div class="chart-card"><div class="chart-head"><div><h3>Receitas vs Despesas</h3><div class="chart-sub">próximos 3 meses</div></div>'+legHtml()+'</div>'+svgHtml(data,p)+rowsHtml(data,p)+'</div>';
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
 V._ch3fix2=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();