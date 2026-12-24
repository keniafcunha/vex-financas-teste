(function(){
try{
 if(typeof openDet!=='function'||typeof state==='undefined'||!state)return;
 if(window._dup27)return; window._dup27=1;
 var _od=openDet;
 openDet=function(i){
  _od(i);
  try{
   var t=state.tx[i];if(!t)return;
   var f=document.getElementById('detFoot');if(!f)return;
   var old=document.getElementById('detDup');if(old&&old.parentNode)old.parentNode.removeChild(old);
   var b=document.createElement('button');
   b.type='button';b.className='btn btn-soft';b.id='detDup';b.textContent='Duplicar';
   var ok=document.getElementById('detOk');
   if(ok)f.insertBefore(b,ok);else f.appendChild(b);
   b.onclick=function(){duplicate(i);};
  }catch(e){}
 };
 function duplicate(i){
  var t=state.tx[i];if(!t)return;
  var nt={};
  for(var k in t){if(!Object.prototype.hasOwnProperty.call(t,k))continue;nt[k]=t[k];}
  delete nt.parc;delete nt.parcI;delete nt.grp;delete nt.gen;delete nt.rec;delete nt.pend;
  if(t.subs&&t.subs.length)nt.subs=t.subs.map(function(x){return {s:x.s,v:x.v};});
  state.tx.unshift(nt);
  try{if(typeof addToHist==='function')addToHist(nt);}catch(e){}
  try{if(typeof save==='function')save();}catch(e){}
  try{var det=document.getElementById('dlgDet');if(det&&det.open)det.close();}catch(e){}
  try{if(typeof toast==='function')toast('Lançamento duplicado ✓');}catch(e){}
  try{render();}catch(e){}
  try{
   setTimeout(function(){
    try{
     openDet(0);
     var e=document.getElementById('detEdit');
     if(e)setTimeout(function(){try{e.click();}catch(x){}},80);
    }catch(e2){}
   },60);
  }catch(e){}
 }
}catch(e){}
})();