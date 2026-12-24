successfully downloaded text file (SHA: af7c9fd2a86e2733963015a1af584efd59f8d0cd)successfully downloaded text file (SHA: 1c93d3e230e4b8ca59dba23728c8f96d27f90c1c)successfully downloaded text file (SHA: 5b07ad5f3b9ce5bddb64269a1cc260031de2ac20)(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._ch3fix10)return;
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
  var top=max*1.04;
  var W=380,H=196,y0=172,padL=4,padR=4,plotW=W-padL-padR,gw=plotW/data.length;
  var hh=y0-6;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" style="display:block">';
  data.forEach(function(d,i){
   var act=(d.k===p),cx=padL+gw*i+gw/2;
   var bw=23,gap=5,grp=bw*3+gap*2,xs=cx-grp/2;
   function vBar(x,hgt,fill,val,txt){
    hgt=Math.max(3,hgt);
    var y=y0-hgt,o='';
    o+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw+'" height="'+hgt.toFixed(1)+'" rx="8" fill="'+fill+'"/>';
    var t=nb(Math.abs(val)),fs=9.6,len=t.length*fs*0.56+10,px=(x+bw/2+3.2).toFixed(1);
    if(hgt>=len){
     o+='<text x="'+px+'" y="'+(y+6).toFixed(1)+'" transform="rotate(-90 '+px+' '+(y+6).toFixed(1)+')" text-anchor="end" font-size="'+fs+'" font-weight="800" fill="'+txt+'">'+t+'</text>';
    }else{
     var ly=y-4;
     if(ly-len<2){fs=8.4;len=t.length*fs*0.56+8;}
     if(ly-len<2)ly=Math.max(len+2,y-4);
     o+='<text x="'+px+'" y="'+ly.toFixed(1)+'" transform="rotate(-90 '+px+' '+ly.toFixed(1)+')" text-anchor="start" font-size="'+fs+'" font-weight="800" fill="'+txt+'">'+t+'</text>';
    }
    return o;
   }
   var hR=hh*Math.max(0,d.rec)/top,hD=hh*Math.max(0,d.desp)/top;
   var xR=xs,xD=xs+bw+gap,xT=xs+2*(bw+gap);
   s+=vBar(xR,hR,act?'#12c48b':'#9fe5cd',d.rec,act?'#ffffff':'#0b7a5a');
   s+=vBar(xD,hD,act?'#ff5d8f':'#ffc0d3',d.desp,act?'#ffffff':'#c2354f');
   if(d.resto>=0){
    s+=vBar(xT,hh*d.resto/top,act?'#f2b01e':'#f7d894',d.resto,act?'#ffffff':'#8a6000');
   }else{
    var hN=Math.max(5,Math.min(24,hh*Math.abs(d.resto)/top));
    s+='<rect x="'+xT.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+bw+'" height="'+hN.toFixed(1)+'" rx="8" fill="#f2b01e" opacity=".85"/>';
    var t=nb(Math.abs(d.resto)),fs=8.4,len=t.length*fs*0.56+8,px=(xT+bw/2+3.2).toFixed(1);
    s+='<text x="'+px+'" y="'+(y0+hN+4).toFixed(1)+'" transform="rotate(-90 '+px+' '+(y0+hN+4).toFixed(1)+')" text-anchor="end" font-size="'+fs+'" font-weight="800" fill="#a97700">'+t+'</text>';
   }
   s+='<text x="'+cx.toFixed(1)+'" y="'+(y0+19).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MN[+d.k.slice(5,7)-1]+'</text>';
  });
  return s+'</svg>';
 }
 function legHtml(){
  return '<div class="legend-top" style="justify-content:center;width:100%;margin:0 0 2px">'
   +'<span><i style="background:#12c48b"></i>Receitas</span>'
   +'<span><i style="background:#ff5d8f"></i>Despesas</span>'
   +'<span><i style="background:#f2b01e"></i>Resto</span></div>';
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
  return '<div class="chart-card" style="padding-bottom:8px"><div class="chart-head" style="display:block;text-align:center;margin-bottom:4px"><h3 style="margin-bottom:2px">Receitas vs Despesas</h3></div>'+legHtml()+svgHtml(data,p)+'</div>';
 }
 var _vd=V.dashboard;
 V.dashboard=function(){
  var out=_vd();
  // remove card Evolucao do saldo
  try{
   var ti=out.indexOf('<h3>Evolução do saldo</h3>');
   if(ti>=0){
    var a=out.lastIndexOf('<div class="chart-card"',ti);
    if(a>=0){
     var b=out.indexOf('<div class="chart-card"',ti);
     if(b<0)b=out.indexOf('<div class="sec-title"',ti);
     if(b>a)out=out.slice(0,a)+out.slice(b);
    }
   }
  }catch(e){}
  if(false){}var i=out.indexOf('>Receitas vs Despesas<');
  if(i<0)return out;
  var s0=out.lastIndexOf('<div class="chart-card',i);
  if(s0<0)return out;
  var e0=out.indexOf('<div class="chart-card',i);
  if(e0<0)e0=out.indexOf('<div class="sec-title"',i);
  if(e0<0)return out;
  return out.slice(0,s0)+card()+out.slice(e0);
 };
 function hideFab(){
  try{
   var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
   var f=document.getElementById('fab');if(!f)return;
   if(raw==='dashboard')f.style.setProperty('display','none','important');
   else f.style.removeProperty('display');
  }catch(e){}
 }
 var _r=render;
 render=function(){_r();try{hideFab();}catch(e){}};
 window.addEventListener('hashchange',function(){setTimeout(hideFab,20);});
 try{setInterval(hideFab,600);}catch(e){}
 V._ch3fix7=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();