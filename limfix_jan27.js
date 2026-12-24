(function(){
try{
 if(typeof state==='undefined'||!state||!state.cards)return;
 if(state.limFix27)return;
 var avail={'Cartão Magalu':0.58,'Itaú Click':72.68};
 var k,n;
 for(k=0;k<state.cards.length;k++){
  var c=state.cards[k];
  if(!c)continue;
  if(Object.prototype.hasOwnProperty.call(avail,c.n)){
   c.lim=Math.round(((c.open||0)+avail[c.n])*100)/100;
  }
 }
 state.limFix27=1;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
 if(typeof toast==='function')toast('Limites ajustados: Magalu e Itaú Click ✓');
}catch(e){}
})();