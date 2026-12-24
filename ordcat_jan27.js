(function(){
try{
 if(typeof state==='undefined'||!state)return;
 function cmp(a,b){try{return String(a).localeCompare(String(b),'pt-BR',{sensitivity:'base'});}catch(e){return a<b?-1:(a>b?1:0);}}
 function ord(){
  if(!state.cats||!state.cats.length)return;
  state.cats.forEach(function(c){if(c&&c.subs&&c.subs.length)c.subs.sort(cmp);});
  state.cats.sort(function(a,b){return cmp(a&&a.n||'',b&&b.n||'');});
 }
 ord();
 if(typeof render==='function'){
  var _r=render;
  render=function(){ord();return _r.apply(this,arguments);};
 }
 if(typeof V!=='undefined'&&V&&typeof V.categorias==='function'){
  var _vc=V.categorias;
  V.categorias=function(){ord();return _vc.apply(this,arguments);};
 }
 if(typeof save==='function'){try{save();}catch(e){}}
}catch(e){}
})();