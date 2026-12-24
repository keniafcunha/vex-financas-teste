(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.swapMC27)return;
 var A='Cartão Magalu',B='Itaú Click',n=0;
 state.tx.forEach(function(t){
  if(!t)return;
  if(t.a===A){t.a=B;n++;}
  else if(t.a===B){t.a=A;n++;}
 });
 if(Array.isArray(state.trash)){state.trash.forEach(function(t){if(!t)return;if(t.a===A)t.a=B;else if(t.a===B)t.a=A;});}
 state.cards=state.cards||[];
 var hasA=false;state.cards.forEach(function(c){if(c&&c.n===A)hasA=true;});
 if(!hasA)state.cards.push({n:A,brand:'Cartão de crédito',lim:0,open:0,due:'2027-01-15'});
 if(typeof recalcCards==='function'){try{recalcCards();}catch(e){}}
 state.swapMC27=true;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();