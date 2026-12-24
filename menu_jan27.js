(function(){
try{
 if(window._menu27)return;window._menu27=1;
 function fixPages(){
  try{
   if(typeof PAGES==='undefined'||!PAGES)return;
   var ids={},i;
   for(i=0;i<PAGES.length;i++){if(PAGES[i]&&PAGES[i].id)ids[PAGES[i].id]=1;}
   if(!ids['dashboard'])PAGES.unshift({id:'dashboard',t:'Dashboard',ic:'dashboard'});
   if(!ids['lancamentos']){
    PAGES.splice(1,0,{id:'lancamentos',t:'Lançamentos',ic:'lancamentos'});
   }
  }catch(e){}
 }
 function fixNav(){
  try{
   var nv=document.getElementById('nav');if(!nv)return;
   var a=nv.querySelector('a[href="#/lancamentos"]');
   if(a){
    if(a.style.display==='none')a.style.display='';
    var sp=a.querySelector('span');if(sp&&!sp.textContent)sp.textContent='Lançamentos';
    return;
   }
   var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
   if(typeof renderNav==='function')renderNav(raw);
  }catch(e){}
 }
 fixPages();
 var _r=render;
 render=function(){_r();try{fixNav();}catch(e){}try{setTimeout(fixNav,80);setTimeout(fixNav,300);}catch(e){}};
 try{new MutationObserver(function(){fixNav();}).observe(document.getElementById('nav')||document.body,{childList:true,subtree:true});}catch(e){}
 fixNav();
}catch(e){}
})();