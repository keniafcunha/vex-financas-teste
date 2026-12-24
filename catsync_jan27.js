(function(){
try{
 if(typeof state==='undefined'||!state)return;
 state.cats=state.cats||[];
 var changed=0;
 function find(n){for(var i=0;i<state.cats.length;i++){if(state.cats[i]&&state.cats[i].n===n)return state.cats[i];}return null;}
 (state.tx||[]).forEach(function(t){
  if(!t||!t.c)return;
  var c=find(t.c);
  if(!c){
   c={n:t.c,t:(t.t==='receita'?'receita':'despesa'),ic:(typeof vexIconGuess==='function'?vexIconGuess(t.c):'pricetag'),subs:[]};
   state.cats.push(c);changed++;
  }
  if(t.subs&&t.subs.length){
   t.subs.forEach(function(s){
    var nm=s&&s.s?s.s:'';
    if(!nm)return;
    if(c.subs.indexOf(nm)<0){c.subs.push(nm);changed++;}
   });
  }
 });
 if(changed){try{save();}catch(e){}if(typeof render==='function'){try{render();}catch(e){}}}
}catch(e){}
})();