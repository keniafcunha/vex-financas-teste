(function(){
try{
 if(typeof state==='undefined'||!state||!state.cards)return;
 if(state.limFix27c)return;
 var A='Cartão Inter',LIM=4350,ALVO=4306.99;
 var c=null;(state.cards||[]).forEach(function(x){if(x&&x.n===A)c=x;});
 if(!c){state.cards.push({n:A,brand:'Cartão de crédito',lim:LIM,open:0,due:'2027-01-12'});c=state.cards[state.cards.length-1];}
 c.lim=LIM;
 function usedOf(){var s=0;(state.tx||[]).forEach(function(t){if(t&&t.a===A&&t.t==='despesa')s+=t.v;});return Math.round(s*100)/100;}
 var delta=Math.round((ALVO-usedOf())*100)/100;
 if(Math.abs(delta)>0.004){
  state.tx.push({d:'2027-02-12',n:'Ajuste das parcelas futuras',c:'Outros',a:A,t:'despesa',v:delta,obs:'Ajuste para bater com o utilizado informado pelo banco'});
  var hist={};
  for(var i=0;i<state.tx.length;i++){
   var x=state.tx[i];var m2=String(x.d).slice(0,7);
   if(m2<'2027-01')continue;
   var h=hist[m2];if(!h){h={rec:0,desp:0,pend:0,cats:[]};hist[m2]=h;}
   if(x.t==='receita'){h.rec=Math.round((h.rec+x.v)*100)/100;}
   else{
    h.desp=Math.round((h.desp+x.v)*100)/100;
    var hit=false;for(var j=0;j<h.cats.length;j++){if(h.cats[j][0]===x.c){h.cats[j][1]=Math.round((h.cats[j][1]+x.v)*100)/100;hit=true;break;}}
    if(!hit)h.cats.push([x.c,x.v]);
   }
  }
  state.hist=hist;
 }
 state.limFix27c=1;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
 if(typeof toast==='function')toast('Limite do Inter: R$ 4.350,00 · disponível R$ 43,01');
}catch(e){}
})();