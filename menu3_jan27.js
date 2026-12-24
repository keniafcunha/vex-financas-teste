(function(){
try{
 if(window._menu27c)return;window._menu27c=1;
 function curPage(){return (location.hash||'').replace('#/','').split('?')[0]||'dashboard';}
 function order(){
  try{
   var nv=document.getElementById('nav');if(!nv)return;
   var a=nv.querySelector('a[href="#/lancamentos"]');if(!a)return;
   var c=nv.querySelector('a[href="#/contas"]');
   if(c&&c.nextSibling!==a){if(c.nextSibling)nv.insertBefore(a,c.nextSibling);else nv.appendChild(a);}
  }catch(e){}
 }
 function fabOn(){
  try{
   var sts=document.querySelectorAll('style');
   for(var i=sts.length-1;i>=0;i--){var t=sts[i].textContent||'';if(t.indexOf('#fab{display:none!important}')>=0&&sts[i].parentNode)sts[i].parentNode.removeChild(sts[i]);}
   var f=document.getElementById('fab');
   if(f){if(curPage()==='categorias')f.style.display='none';else f.style.display='';}
  }catch(e){}
 }
 if(typeof renderNav==='function'){var _rn=renderNav;renderNav=function(cur){_rn(cur);order();};}
 order();fabOn();
 window.addEventListener('hashchange',function(){setTimeout(function(){order();fabOn();},60);});
 setTimeout(function(){order();fabOn();},300);
}catch(e){}
})();