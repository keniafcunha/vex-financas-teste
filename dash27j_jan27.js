(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27j)return;
 var CSS='.d27h{max-height:var(--h27,720px) !important;overflow:hidden}';
 if(!document.getElementById('dash27jcss')){var st=document.createElement('style');st.id='dash27jcss';st.textContent=CSS;document.head.appendChild(st);}
 function setH(force){
  try{
   var el=document.querySelector('.d27h');if(!el)return;
   var r=el.getBoundingClientRect();
   var topInDoc=r.top+(window.scrollY||window.pageYOffset||0);
   var docH=document.documentElement.clientHeight||window.innerHeight;
   var avail=Math.round(docH-topInDoc-10);
   if(!(avail>0))return;
   if(avail<340)avail=340;
   var cur=document.documentElement.style.getPropertyValue('--h27');
   var curN=cur?parseFloat(cur):0;
   if(!force&&curN>0&&avail>curN)avail=curN;
   document.documentElement.style.setProperty('--h27',avail+'px');
   el.style.height=avail+'px';
  }catch(e){}
 }
 var lastW=(window.innerWidth||0);
 var _r=render;
 render=function(){
  _r();
  try{var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';var f=document.getElementById('fab');if(f)f.style.display=(raw==='dashboard')?'none':'';}catch(e){}
  try{setH(false);}catch(e){}
  try{requestAnimationFrame(function(){try{setH(false);}catch(e){}});}catch(e){}
 };
 window.addEventListener('resize',function(){
  var w=window.innerWidth||0;
  if(w===lastW)return;
  lastW=w;
  setH(true);
 });
 window.addEventListener('orientationchange',function(){setTimeout(function(){setH(true);},150);});
 window.addEventListener('hashchange',function(){setTimeout(function(){try{setH(false);}catch(e){}},30);});
 V._dash27j=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();