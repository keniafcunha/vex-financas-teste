(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.limpJan27)return;
 var cut='2027-01-01';
 state.tx=(state.tx||[]).filter(function(t){return String(t.d||'')>=cut;});
 var hist={};
 for(var i=0;i<state.tx.length;i++){
  var t=state.tx[i];
  var mo=String(t.d).slice(0,7);
  var h=hist[mo];
  if(!h){h={rec:0,desp:0,pend:0,cats:[]};hist[mo]=h;}
  if(t.t==='receita'){h.rec=Math.round((h.rec+t.v)*100)/100;}
  else{
   h.desp=Math.round((h.desp+t.v)*100)/100;
   var hit=false,j;
   for(j=0;j<h.cats.length;j++){if(h.cats[j][0]===t.c){h.cats[j][1]=Math.round((h.cats[j][1]+t.v)*100)/100;hit=true;break;}}
   if(!hit)h.cats.push([t.c,t.v]);
  }
 }
 state.hist=hist;
 state.balances={};
 state.accounts=[];
 state.cards=[];
 state.third=[];
 state.goals=[];
 state.budgets=[];
 state.upcoming=[];
 state.period='2027-01';
 state.limpJan27=1;
 try{if(typeof Q==='object'&&Q){Q.mes=null;Q.conta=null;Q.cartao=null;}}catch(e){}
 if(typeof save==='function')save();
 if(typeof render==='function')render();
 if(typeof toast==='function')toast('Dados fictícios apagados: só janeiro/2027 em diante ✓');
}catch(e){}
})();