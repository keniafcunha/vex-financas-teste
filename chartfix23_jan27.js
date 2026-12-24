(function(){
try{
 if(typeof V==='undefined')return;
 if(V._ch23)return; V._ch23=1;
 var BW=27, GAP=8, W=380, PL=4, PR=4, Y0=172, H=196, HH=Y0-6;
 var GRP=BW*3+GAP*2, GW=(W-PL-PR)/3;
 console.log('CH22 geometry: bar='+BW+' inner='+GAP+' group='+GRP+' gapBetweenMonths='+((GW-GRP)).toFixed(1)+' ratio='+((GW-GRP)/BW).toFixed(2));
 function r2(v){return Math.round((+v||0)*100)/100;}
 function addM(ym,n){var y=+ym.slice(0,4),m=+ym.slice(5,7);var t0=y*12+(m-1)+n;return Math.floor(t0/12)+'-'+('0'+(t0%12+1)).slice(-2);}
 function cardNames(){var s={};(state.cards||[]).forEach(function(c){if(c&&c.n)s[c.n]=1;});return s;}
 function isCardAcc(a,cn){if(!a)return false;if(cn[a])return true;try{if(typeof isCard==='function'&&isCard(a))return true;}catch(e){}var lc=String(a).toLowerCase();return lc.indexOf('cart')>=0||lc.indexOf('crédito')>=0||lc.indexOf('credito')>=0;}
 function nb(v){return Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
 var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 function totals(k,cn,recT,despT,isCur){
  var h=(state.hist||{})[k], recMes=0, despCard=0;
  if(h)recMes=+h.rec||0;
  else (state.tx||[]).forEach(function(t){if(t&&String(t.d).slice(0,7)===k&&t.t==='receita')recMes+=t.v;});
  (state.tx||[]).forEach(function(t){if(t&&t.t==='despesa'&&String(t.d).slice(0,7)===k&&isCardAcc(t.a,cn))despCard+=t.v;});
  var rec=r2(recMes+recT), desp=r2(despCard+despT);
  return {rec:rec,desp:desp,resto:r2(rec-desp)};
 }
 function svgHtml(data,p){
  var max=1; data.forEach(function(d){max=Math.max(max,d.rec,d.desp,Math.abs(d.resto));});
  var top=max*1.04;
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" style="display:block;width:100%">';
  data.forEach(function(d,i){
   var act=(d.k===p), cx=PL+GW*i+GW/2, xs=cx-GRP/2;
   function vBar(x,hgt,fill,val,txt){
    hgt=Math.max(3,hgt); var y=Y0-hgt, o='';
    o+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+BW+'" height="'+hgt.toFixed(1)+'" rx="7" fill="'+fill+'"/>';
    var t=nb(Math.abs(val)), fs=9.4, len=t.length*fs*0.56+10, px=(x+BW/2+3.2).toFixed(1);
    if(hgt>=len){o+='<text x="'+px+'" y="'+(y+6).toFixed(1)+'" transform="rotate(-90 '+px+' '+(y+6).toFixed(1)+')" text-anchor="end" font-size="'+fs+'" font-weight="800" fill="'+txt+'">'+t+'</text>';}
    else{var ly=y-4; if(ly-len<2){fs=8.4;len=t.length*fs*0.56+8;} if(ly-len<2)ly=Math.max(len+2,y-4);
     o+='<text x="'+px+'" y="'+ly.toFixed(1)+'" transform="rotate(-90 '+px+' '+ly.toFixed(1)+')" text-anchor="start" font-size="'+fs+'" font-weight="800" fill="'+txt+'">'+t+'</text>';}
    return o;
   }
   var hh=HH;
   s+=vBar(xs, hh*d.rec/top, act?'#12c48b':'#9fe5cd', d.rec, act?'#fff':'#0b7a5a');
   s+=vBar(xs+BW+GAP, hh*d.desp/top, act?'#ff5d8f':'#ffc0d3', d.desp, act?'#fff':'#c2354f');
   if(d.resto>=0){s+=vBar(xs+2*(BW+GAP), hh*d.resto/top, act?'#f2b01e':'#f7d894', d.resto, act?'#fff':'#8a6000');}
   else{var hN=Math.max(5,Math.min(24,hh*Math.abs(d.resto)/top));
    s+='<rect x="'+(xs+2*(BW+GAP)).toFixed(1)+'" y="'+Y0+'" width="'+BW+'" height="'+hN.toFixed(1)+'" rx="7" fill="#f2b01e" opacity=".85"/>';
    var tt=nb(Math.abs(d.resto)),fx=8.4,ll=tt.length*fx*0.56+8,pxx=(xs+2*(BW+GAP)+BW/2+3.2).toFixed(1);
    s+='<text x="'+pxx+'" y="'+(Y0+hN+4).toFixed(1)+'" transform="rotate(-90 '+pxx+' '+(Y0+hN+4).toFixed(1)+')" text-anchor="end" font-size="'+fx+'" font-weight="800" fill="#a97700">'+tt+'</text>';
   }
   s+='<text x="'+cx.toFixed(1)+'" y="'+(Y0+19)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MN[+d.k.slice(5,7)-1]+'</text>';
  });
  return s+'</svg>';
 }
 function cardHtml(){
  var p=String(state.period||'2027-01'), ks=[p,addM(p,1),addM(p,2)], cn=cardNames();
  function thirdT(k){var r=0,d=0;(state.third||[]).forEach(function(t){if(!t||t.ok)return;var m=t.dt?String(t.dt).slice(0,7):'';if(m&&m!==k&&!(t.rec&&m<=k))return;if(t.dir==='p')d+=Number(t.v)||0;else r+=Number(t.v)||0;});return {r:r2(r),d:r2(d)};}
  var data=ks.map(function(k){var q=thirdT(k); var o=totals(k,cn,q.r,q.d,k===p); o.k=k; return o;});
  return '<div class="chart-head" style="display:block;text-align:center;margin-bottom:4px"><h3 style="margin-bottom:2px">Receitas vs Despesas</h3></div>'
   +'<div class="legend-top" style="justify-content:center;width:100%;margin:0 0 2px"><span><i style="background:#12c48b"></i>Receitas</span><span><i style="background:#ff5d8f"></i>Despesas</span><span><i style="background:#f2b01e"></i>Resto</span></div>'
   +svgHtml(data,p);
 }
 function patch(){
  try{
   var root=document.getElementById('content')||document.body;
   var hs=root.querySelectorAll('h3');
   for(var i=0;i<hs.length;i++){
    var tx=(hs[i].textContent||'').trim();
    if(tx==='Evolução do saldo'){
     var c=hs[i].closest('.chart-card'); if(c&&c.parentNode)c.parentNode.removeChild(c);
    } else if(tx==='Receitas vs Despesas'){
     var cc=hs[i].closest('.chart-card'); if(!cc||cc.dataset.ch23==='1')continue;
     cc.innerHTML=cardHtml(); cc.dataset.ch12='1'; cc.dataset.ch23='1';
    }
   }
  }catch(e){}
 }
 if(typeof V.dashboard==='function'){
  var _vd=V.dashboard;
  V.dashboard=function(){ var out=_vd();
   try{ var d=document.createElement('div'); d.innerHTML=out; var hs=d.querySelectorAll('h3'), found=false;
    for(var i=0;i<hs.length;i++){ if((hs[i].textContent||'').trim()==='Receitas vs Despesas'){var cc=hs[i].closest('.chart-card'); if(cc){cc.innerHTML=cardHtml(); found=true;}}
     else if((hs[i].textContent||'').trim()==='Evolução do saldo'){var c2=hs[i].closest('.chart-card'); if(c2)c2.parentNode.removeChild(c2);} }
    if(found)out=d.innerHTML;
   }catch(e){}
   return out; };
 }
 var _r=render;
 render=function(){ _r(); patch(); try{setTimeout(patch,60);setTimeout(patch,300);}catch(e){} };
 try{ new MutationObserver(function(){ patch(); }).observe(document.getElementById('content')||document.body,{childList:true,subtree:false}); }catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();