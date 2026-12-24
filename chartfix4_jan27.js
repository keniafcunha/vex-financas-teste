(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._ch3fix4)return;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function addM(ym,n){var y=+ym.slice(0,4),m=+ym.slice(5,7);var t0=y*12+(m-1)+n;return Math.floor(t0/12)+'-'+('0'+(t0%12+1)).slice(-2);}
 function cardNames(){var s={};(state.cards||[]).forEach(function(c){if(c&&c.n)s[c.n]=1;});return s;}
 function isCardAcc(a,cn){
  if(!a)return false;
  if(cn[a])return true;
  if(typeof isCard==='function'){try{if(isCard(a))return true;}catch(e){}}
  var lc=String(a).toLowerCase();
  if(lc.indexOf('cart')>=0||lc.indexOf('crédito')>=0||lc.indexOf('credito')>=0)return true;
  return false;
 }
 function mi(v){return Math.round(v).toLocaleString('pt-BR');}
 function nb(v){return Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
 var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 function totals(k,cn,recT,despT,isCur){
  var h=(state.hist||{})[k];
  var recMes=0,despCard=0;
  if(h)recMes=+h.rec||0;
  else (state.tx||[]).forEach(function(t){if(t&&String(t.d).slice(0,7)===k&&t.t==='receita')recMes+=t.v;});
  (state.tx||[]).forEach(function(t){
   if(!t||t.t!=='despesa')return;
   if(String(t.d).slice(0,7)!==k)return;
   if(isCardAcc(t.a,cn))despCard+=t.v;
  });
  var rec=r2(recMes+(isCur?recT:0));
  var desp=r2(despCard+(isCur?despT:0));
  return {rec:rec,desp:desp,resto:r2(rec-desp)};
 }
 function svgHtml(data,p){
  var max=1;
  data.forEach(function(d){max=Math.max(max,d.rec,d.desp,Math.abs(d.resto));});
  var top=max*1.18;
  var W=380,H=236,y0=190,topY=16,padL=52,padR=8;
  var plotW=W-padL-padR,gw=plotW/data.length,bw=24,gap=5,grp=bw*3+gap*2;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" overflow="visible">';
  for(var g=0;g<3;g++){
   var vv=top*(g+1)/3,gy=y0-(y0-topY)*((g+1)/3);
   s+='<line x1="'+padL+'" y1="'+gy.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+gy.toFixed(1)+'" stroke="#eef1f8"/>';
   s+='<text x="'+(padL-6)+'" y="'+(gy+3.5).toFixed(1)+'" text-anchor="end" font-size="8.5" fill="#9aa7bd">'+mi(vv)+'</text>';
  }
  s+='<text x="'+(padL-6)+'" y="'+(y0+3.5).toFixed(1)+'" text-anchor="end" font-size="8.5" fill="#9aa7bd">0</text>';
  data.forEach(function(d,i){
   var act=(d.k===p);
   var x0=padL+gw*i,cx=x0+gw/2,xs=cx-grp/2,hh=y0-topY;
   if(act)s+='<rect x="'+(x0+3).toFixed(1)+'" y="'+(topY-6).toFixed(1)+'" width="'+(gw-6).toFixed(1)+'" height="'+(y0-topY+38).toFixed(1)+'" rx="14" fill="#f5f4ff"/>';
   function vBar(x,hgt,fill,val,txt){
    hgt=Math.max(1,hgt);
    var y=y0-hgt,o='';
    o+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw+'" height="'+hgt.toFixed(1)+'" rx="6" fill="'+fill+'"/>';
    var t=nb(Math.abs(val)),fs=9.2,len=t.length*fs*0.56+10,px=(x+bw/2+3.1).toFixed(1);
    if(hgt>=len){
     o+='<text x="'+px+'" y="'+(y+6).toFixed(1)+'" transform="rotate(-90 '+px+' '+(y+6).toFixed(1)+')" text-anchor="end" font-size="'+fs+'" font-weight="800" fill="'+txt+'">'+t+'</text>';
    }else{
     var fits=false,ly=y-4;
     if(ly-len>=2)fits=true;
     if(!fits){fs=8;len=t.length*fs*0.56+8;if(ly-len>=2)fits=true;}
     if(!fits)ly=Math.max(len+2,y-4);
     o+='<text x="'+px+'" y="'+ly.toFixed(1)+'" transform="rotate(-90 '+px+' '+ly.toFixed(1)+')" text-anchor="start" font-size="'+fs+'" font-weight="800" fill="'+txt+'">'+t+'</text>';
    }
    return o;
   }
   var hR=hh*Math.max(0,d.rec)/top,hD=hh*Math.max(0,d.desp)/top;
   var xR=xs,xD=xs+bw+gap,xT=xs+2*(bw+gap);
   s+=vBar(xR,hR,act?'#12c48b':'#b3ebd9',d.rec,act?'#ffffff':'#0b7a5a');
   s+=vBar(xD,hD,act?'#ff5d8f':'#ffc6d7',d.desp,act?'#ffffff':'#c2354f');
   if(d.resto>=0){
    s+=vBar(xT,hh*d.resto/top,act?'#f2b01e':'#f7d894',d.resto,act?'#ffffff':'#8a6000');
   }else{
    var hN=Math.max(4,Math.min(26,hh*Math.abs(d.resto)/top));
    s+='<rect x="'+xT.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+bw+'" height="'+hN.toFixed(1)+'" rx="6" fill="#f2b01e" opacity=".85"/>';
    var t=nb(Math.abs(d.resto)),fs=8.4,len=t.length*fs*0.56+8,px=(xT+bw/2+3.1).toFixed(1);
    var ly=y0-4;
    if(y0+hN+4+len<=H-2){
     o='';
     s+='<text x="'+px+'" y="'+(y0+hN+4).toFixed(1)+'" transform="rotate(-90 '+px+' '+(y0+hN+4).toFixed(1)+')" text-anchor="end" font-size="'+fs+'" font-weight="800" fill="'+(act?'#a97700':'#c39a4d')+'">'+t+'</text>';
    }else{
     s+='<text x="'+px+'" y="'+ly.toFixed(1)+'" transform="rotate(-90 '+px+' '+ly.toFixed(1)+')" text-anchor="start" font-size="'+fs+'" font-weight="800" fill="'+(act?'#a97700':'#c39a4d')+'">'+t+'</text>';
    }
   }
   s+='<text x="'+cx.toFixed(1)+'" y="'+(y0+26).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MN[+d.k.slice(5,7)-1]+'</text>';
  });
  return s+'</svg>';
 }
 function card(){
  var p=String(state.period||'2027-01');
  var ks=[p,addM(p,1),addM(p,2)];
  var cn=cardNames(),recT=0,despT=0;
  (state.third||[]).forEach(function(t){
   if(!t||t.ok)return;
   if(t.dir==='p')despT+=t.v;else recT+=t.v;
  });
  recT=r2(recT);despT=r2(despT);
  var data=ks.map(function(k){var o=totals(k,cn,recT,despT,k===p);o.k=k;return o;});
  return '<div class="chart-card"><div class="chart-head"><div><h3>Receitas vs Despesas</h3><div class="chart-sub">próximos 3 meses · totais</div></div></div>'+svgHtml(data,p)+'</div>';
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
 V._ch3fix4=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();