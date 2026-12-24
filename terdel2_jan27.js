(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(!state.third)state.third=[];
 var before=state.third.length;
 state.third=state.third.filter(function(x){return !x||x.dir!=='p';});
 if(state.third.length!==before){
  if(typeof save==='function')save();
  if(typeof toast==='function')toast('Despesas de terceiros removidas: ficaram só as receitas ✓');
  if(typeof render==='function')render();
 }
}catch(e){}
})();