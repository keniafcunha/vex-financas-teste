(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.swapMC27b)return;
 var A='Cartão Magalu',B='Itaú Click';
 function score(nm,fin){var s=0;(state.tx||[]).forEach(function(t){if(t.a===nm&&t.obs&&String(t.obs).indexOf(fin)>=0)s++;});return s;}
 if(score(A,'5663')>score(A,'4070')){
  (state.tx||[]).forEach(function(t){if(!t)return;if(t.a===A)t.a=B;else if(t.a===B)t.a=A;});
  if(Array.isArray(state.trash)){state.trash.forEach(function(t){if(!t)return;if(t.a===A)t.a=B;else if(t.a===B)t.a=A;});}
 }
 state.cards=state.cards||[];
 var hasA=false;state.cards.forEach(function(c){if(c&&c.n===A)hasA=true;});
 if(!hasA)state.cards.push({n:A,brand:'final 4070',lim:0,open:0,due:'2027-01-15'});
 state.cards.forEach(function(c){
  if(!c)return;
  if(c.n===A)c.brand='final 4070';
  else if(c.n===B)c.brand='final 5663';
  var sm=0;(state.tx||[]).forEach(function(t){if(t.a===c.n&&t.t==='despesa')sm+=t.v;});
  c.open=Math.round(sm*100)/100;
 });
 state.swapMC27b=true;state.swapMC27=true;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();