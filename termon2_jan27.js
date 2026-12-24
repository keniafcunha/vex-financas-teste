(function(){
try{
 if(typeof V==='undefined'||!V||typeof V.terceiros!=='function')return;
 if(V._terMon28)return;V._terMon28=1;
 var _vt=V.terceiros;
 V.terceiros=function(){
  try{
   var q=(typeof Q!=='undefined'&&Q)?Q:{};
   if(q.ter!==undefined&&q.ter!=='')return _vt();
   var orig=state.third;
   if(!orig||!orig.length)return _vt();
   var mes=(typeof state.period==='string'&&state.period)?state.period:'';
   if(!mes)return _vt();
   var list=[],map=[],i,t,d;
   for(i=0;i<orig.length;i++){
    t=orig[i];
    d=(t&&t.dt)?String(t.dt).slice(0,7):'';
    if(!d||d===mes||(t.rec&&d<=mes)){list.push(t);map.push(i);}
   }
   state.third=list;
   var out;
   try{out=_vt();}finally{state.third=orig;}
   if(typeof out==='string'){
    out=out.replace(/ter=(\d+)/g,function(m,k){var j=+k;return 'ter='+(map[j]!=null?map[j]:k);});
   }
   return out;
  }catch(e){
   try{if(state)state.third=state.third;}catch(x){}
   return _vt();
  }
 };
}catch(e){}
})();