(function(){
try{
 if(typeof window.donutBlock!=='function')return;
 if(window._donut3_27)return;window._donut3_27=1;
 var _db=window.donutBlock;
 window.donutBlock=function(cats){
  var arr=null;
  try{
   var p=(typeof state!=='undefined'&&state&&state.period)?String(state.period):'';
   arr=(cats||[]).map(function(c){return [c[0],Number(c[1])||0];});
   var add=0;
   (state.third||[]).forEach(function(t){
    if(!t||t.dir!=='p')return;
    var m=t.dt?String(t.dt).slice(0,7):'';
    if(m&&m!==p&&!(t.rec&&m<=p))return;
    if(!m&&p)return;
    add+=Number(t.v)||0;
   });
   if(add>0){
    var f=-1,i;
    for(i=0;i<arr.length;i++){if(arr[i][0]==='Terceiros'){f=i;break;}}
    if(f>=0)arr[f][1]=Math.round((arr[f][1]+add)*100)/100;
    else arr.push(['Terceiros',Math.round(add*100)/100]);
   }
  }catch(e){arr=null;}
  return _db(arr||cats);
 };
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();