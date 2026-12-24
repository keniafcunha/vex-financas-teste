(function(){
try{
 if(window._menu27b)return;window._menu27b=1;
 function fix(cur){
  try{
   var nv=document.getElementById('nav');if(!nv)return;
   if(nv.querySelector('a[href="#/lancamentos"]'))return;
   var a=document.createElement('a');
   a.setAttribute('href','#/lancamentos');
   if(cur==='lancamentos')a.className='active';
   a.innerHTML=(typeof svg==='function'?svg('lancamentos'):'')+'<span>Lan\u00e7amentos</span>';
   var first=nv.firstChild;
   if(first&&first.nextSibling)nv.insertBefore(a,first.nextSibling);else nv.appendChild(a);
  }catch(e){}
 }
 if(typeof renderNav==='function'){
  var _rn=renderNav;
  renderNav=function(cur){_rn(cur);fix(cur);};
 }
 var c=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
 fix(c);
}catch(e){}
})();