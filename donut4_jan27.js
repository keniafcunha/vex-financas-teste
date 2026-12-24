(function(){
try{
 if(typeof window.donutBlock!=='function')return;
 if(window._donut4_27)return;window._donut4_27=1;
 function money(s){
  if(!s)return 0;
  s=String(s).replace(/[^0-9,.-]/g,'').replace(/\./g,'').replace(',','.');
  var v=parseFloat(s);
  return isNaN(v)?0:v;
 }
 function despTerceiros(){
  try{
   var ks=document.querySelectorAll('.kpi');
   for(var i=0;i<ks.length;i++){
    var lab=ks[i].querySelector('.kpi-label'), val=ks[i].querySelector('.kpi-val');
    if(!lab||!val)continue;
    var L=(lab.textContent||'').trim();
    if(/terceiros/i.test(L)&&/despesa/i.test(L))return money(val.textContent);
   }
  }catch(e){}
  return 0;
 }
 function patch(){
  try{
   var hs=document.querySelectorAll('#content h3');
   for(var i=0;i<hs.length;i++){
    if((hs[i].textContent||'').trim()!=='Despesas por categoria')continue;
    var card=hs[i].closest('.chart-card');
    if(!card||card.getAttribute('data-don4'))continue;
    var wrap=card.querySelector('.donut-wrap');
    if(!wrap)continue;
    card.setAttribute('data-don4','1');
    var add=despTerceiros();
    if(!(add>0))continue;
    var rows=wrap.querySelectorAll('.lg-row'), list=[], found=false, j;
    for(j=0;j<rows.length;j++){
     var r=rows[j], vv=r.querySelector('.lg-val');
     if(!vv)continue;
     var vtxt=String(vv.textContent||'');
     var nm=String(r.textContent||'').replace(vtxt,'').trim();
     var val=money(vtxt.split('·')[0]);
     if(!nm)continue;
     if(nm==='Terceiros'){val=Math.round((val+add)*100)/100;found=true;}
     list.push([nm,val]);
    }
    if(!list.length)continue;
    if(!found)list.push(['Terceiros',Math.round(add*100)/100]);
    var html=window.donutBlock(list);
    if(html)wrap.outerHTML=html;
   }
  }catch(e){}
 }
 var _r=render;
 render=function(){_r();try{patch();}catch(e){}try{setTimeout(patch,80);setTimeout(patch,350);}catch(e){}};
 try{new MutationObserver(function(){patch();}).observe(document.getElementById('content')||document.body,{childList:true,subtree:true});}catch(e){}
 try{patch();}catch(e){}
}catch(e){}
})();