(function(){
try{
 if(typeof V==='undefined'||typeof V.dashboard!=='function')return;
 if(V._donut28)return;V._donut28=1;
 var _vd=V.dashboard;
 V.dashboard=function(){
  var h=null,p='';
  try{
   p=(typeof state!=='undefined'&&state&&state.period)?String(state.period):'';
   h=(state&&state.hist&&p)?state.hist[p]:null;
   if(!h||!Array.isArray(h.cats))return _vd();
   var add=0;
   (state.third||[]).forEach(function(t){
    if(!t||t.dir!=='p'||!t.dt)return;
    var m=String(t.dt).slice(0,7);
    if(m!==p&&!(t.rec&&m<=p))return;
    add+=Number(t.v)||0;
   });
   if(!(add>0))return _vd();
   var cats=h.cats,found=-1,i;
   for(i=0;i<cats.length;i++){if(cats[i]&&cats[i][0]==='Terceiros'){found=i;break;}}
   var oldVal=null;
   if(found>=0){oldVal=cats[found][1];cats[found][1]=Math.round((Number(oldVal||0)+add)*100)/100;}
   else cats.push(['Terceiros',Math.round(add*100)/100]);
   try{return _vd();}
   finally{try{if(found>=0)cats[found][1]=oldVal;else cats.pop();}catch(x){}}
  }catch(e){return _vd();}
 };
}catch(e){}
})();