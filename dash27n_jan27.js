(function(){
try{
 if(typeof V==='undefined'||typeof V.dashboard!=='function')return;
 if(V._dash27n)return;V._dash27n=1;
 var _vd=V.dashboard;
 V.dashboard=function(){
  var p='',saved=null;
  try{
   p=String((typeof state!=='undefined'&&state&&state.period)||'');
   if(p&&state&&Array.isArray(state.third)){
    saved=state.third;
    state.third=saved.filter(function(t){
     if(!t)return false;
     var m=t.dt?String(t.dt).slice(0,7):'';
     if(!m)return true;
     if(m===p)return true;
     if(t.rec&&m<=p)return true;
     return false;
    });
   }
  }catch(e){}
  try{return _vd();}
  finally{try{if(saved)state.third=saved;}catch(e){}}
 };
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();