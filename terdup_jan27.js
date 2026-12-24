(function(){
try{
 if(typeof state==='undefined'||!state||!state.third)return;
 if(window._terDup27)return; window._terDup27=1;
 function doDup(ix){
  var t=state.third[ix];if(!t)return;
  var nt={},k;
  for(k in t){if(!Object.prototype.hasOwnProperty.call(t,k))continue;nt[k]=t[k];}
  state.third.push(nt);
  var nix=state.third.length-1;
  try{if(typeof save==='function')save();}catch(e){}
  try{if(typeof toast==='function')toast('Terceiro duplicado ✓');}catch(e){}
  try{location.hash='#/terceiros?vis='+(t.dir==='p'?'dev':'rec')+'&ter='+nix;}catch(e){}
  try{if(typeof render==='function')render();}catch(e){}
  try{setTimeout(function(){var b=document.getElementById('terEditBtn');if(b)b.click();},260);}catch(e){}
 }
 function deco(){
  var ct=document.getElementById('content');if(!ct)return;
  var bk=ct.querySelector('[data-terok]');
  if(!bk)return;
  var ix=bk.getAttribute('data-terok');
  if(!state.third[+ix])return;
  if(ct.querySelector('#terDupBtn'))return;
  var b=document.createElement('button');
  b.type='button';b.className='btn btn-soft';b.id='terDupBtn';b.textContent='Duplicar lançamento';
  b.style.cssText='width:100%;margin-top:10px';
  b.onclick=function(e){e.preventDefault();doDup(+ix);};
  var del=ct.querySelector('#terDelBtn')||ct.querySelector('#terEditBtn')||bk;
  del.parentNode.insertBefore(b,del.nextSibling);
 }
 function observe(){
  var ct=document.getElementById('content');
  if(ct&&!ct.getAttribute('data-dpobs')){
   ct.setAttribute('data-dpobs','1');
   var o=new MutationObserver(function(){try{deco();}catch(e){}});
   o.observe(ct,{childList:true,subtree:true});
  }
 }
 observe();
 window.addEventListener('hashchange',function(){setTimeout(function(){try{observe();deco();}catch(e){}},0);});
 var _r=render;
 render=function(){_r();try{observe();deco();}catch(e){}};
 try{deco();}catch(e){}
}catch(e){}
})();