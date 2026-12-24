(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.estInter27)return;
 var A='Cartão Inter',v=-35.46,ex=false;
 (state.tx||[]).forEach(function(t){if(t&&t.a===A&&Math.abs((t.v||0)-v)<0.005)ex=true;});
 if(!ex){
  state.tx.push({d:'2027-01-12',n:'Estorno de compra',c:'Outros',a:A,t:'despesa',v:v,obs:'Estorno na fatura Inter venc. 12/01/2027 · final 1724,86',imp:'inter27'});
  var h=state.hist&&state.hist['2027-01'];
  if(h){
   h.desp=Math.round(((h.desp||0)+v)*100)/100;
   var arr=h.cats||[],i;
   for(i=0;i<arr.length;i++){if(arr[i][0]==='Outros'){arr[i][1]=Math.round((arr[i][1]+v)*100)/100;}}
  }
 }
 (state.cards||[]).forEach(function(c){
  var sm=0;(state.tx||[]).forEach(function(t){if(t.a===c.n&&t.t==='despesa')sm+=t.v;});
  c.open=Math.round(sm*100)/100;
 });
 state.estInter27=true;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
 if(typeof toast==='function')toast('Fatura Inter ajustada: estorno de R$ 35,46 incluído');
}catch(e){}
})();