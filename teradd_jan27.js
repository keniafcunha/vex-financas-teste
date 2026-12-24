(function(){
try{
 if(typeof V==='undefined')return;
 if(window._teradd27)return; window._teradd27=1;
 var st=document.createElement('style');
 st.textContent='body.ter-page #fab{display:grid!important}';
 document.head.appendChild(st);
 function up(){
  try{
   var h=location.hash||'';
   if(h.indexOf('terceiros')>=0)document.body.classList.add('ter-page');
   else document.body.classList.remove('ter-page');
  }catch(e){}
 }
 window.addEventListener('hashchange',up);
 var _r=render;
 render=function(){_r();try{up();}catch(e){}};
 up();
}catch(e){}
})();