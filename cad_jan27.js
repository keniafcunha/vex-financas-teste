(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.cadJan27)return;
 state.cards=[{n:'Cartão Magalu',brand:'final 5663',lim:0,open:0,due:'2027-01-15'},{n:'Itaú Click',brand:'final 4070',lim:0,open:0,due:'2027-01-15'}];
 state.accounts=[{id:'a1',n:'Conta Itaú',k:'Conta corrente',b:0},{id:'a2',n:'Conta Inter',k:'Conta corrente',b:0}];
 var i,j,sum,t;
 for(i=0;i<state.cards.length;i++){
  sum=0;
  for(j=0;j<state.tx.length;j++){
   t=state.tx[j];
   if(t.a===state.cards[i].n&&t.t==='despesa'){sum+=t.v;}
  }
  state.cards[i].open=Math.round(sum*100)/100;
 }
 if(typeof pctOf==='function'){
  var _p=pctOf;
  pctOf=function(a,b){ if(!b||b<=0)return 0; var r=_p(a,b); return isFinite(r)?r:0; };
  var ZERO=fmtMoney(0);
  function fixout(s){ return s.split('0% do limite de '+ZERO).join('limite não informado'); }
  if(V&&V.contas){ var _vc=V.contas; V.contas=function(){ return fixout(_vc()); }; }
  if(V&&V.dashboard){ var _vd=V.dashboard; V.dashboard=function(){ return fixout(_vd()); }; }
 }
 state.cadJan27=true;
 if(typeof save==='function')save();
 if(typeof toast==='function')toast('Contas e cartões criados e lançamentos atrelados ✓');
 if(typeof render==='function')render();
}catch(e){}
})();