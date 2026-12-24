(function(){
try{
 if(typeof V==='undefined'||typeof V.dashboard!=='function')return;
 if(V._dash27m)return;V._dash27m=1;
 var _vd=V.dashboard;
 V.dashboard=function(){
  var p='',saved=null,filt=null;
  try{
   p=String((typeof state!=='undefined'&&state&&state.period)||'');
   if(p&&state&&Array.isArray(state.third)){
    saved=state.third;
    filt=saved.filter(function(t){
     if(!t)return false;
     var m=t.dt?String(t.dt).slice(0,7):'';
     return !m||m===p;
    });
    state.third=filt;
   }
  }catch(e){}
  try{return _vd();}
  finally{try{if(saved)state.third=saved;}catch(e){}}
 };
}catch(e){}
})();