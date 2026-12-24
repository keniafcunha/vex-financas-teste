(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.impJan2027)return;
 var D='2027-01-15';
 var M='Cartão Magalu';
 var I='Itaú Click';
 var L=[
  [M,'INFPAY Wiliam Nascimento','Outros',47.62,'Parcela 1 de 12 · final 5663'],
  [M,'INFPAY Wiliam Nascimento','Outros',61.84,'Parcela 2 de 10 · final 5663'],
  [M,'Mercado Livre','Outros',48.16,'Parcela 4 de 6 · final 7811'],
  [M,'JIM.COM Wiliam Nascimento','Outros',69.5,'Parcela 10 de 12 · final 5663'],
  [I,'Mercado Livre','Outros',19.19,'Parcela 1 de 2 · final 5474'],
  [I,'Mercado Livre','Outros',25.57,'Parcela 1 de 2 · final 5474'],
  [I,'Eduardo Gomes Lagoas','Outros',24.42,'final 4070'],
  [I,'Bruno Rodrigo','Outros',50.49,'final 4070'],
  [I,'Amanda Souto Alvarenga','Outros',136.83,'final 4070'],
  [I,'Samar Presentes','Outros',6.4,'final 4070'],
  [I,'Mercearia Ivo e Almeida','Alimentação',30.9,'final 4070'],
  [I,'FRI Costa Vitorino','Alimentação',49.65,'final 4070'],
  [I,'INFPAY Wiliam Nascimento','Outros',84.32,'Parcela 2 de 10 · final 4070'],
  [I,'Mercado Livre','Outros',41.65,'Parcela 3 de 6 · final 5474'],
  [I,'Mercado Livre Tatiane','Outros',99.95,'Parcela 4 de 4 · final 5474'],
  [I,'Mercado Livre 2 Produtos','Outros',92.64,'Parcela 9 de 10 · final 5474']
 ];
 function catOk(n){
  var cs=state.cats||[],i;
  for(i=0;i<cs.length;i++){if(cs[i].n===n&&cs[i].t!=='receita')return n;}
  for(i=0;i<cs.length;i++){if(cs[i].n==='Outros')return 'Outros';}
  for(i=0;i<cs.length;i++){if(cs[i].t!=='receita')return cs[i].n;}
  return n;
 }
 function histAdd(t){
  var hs=state.hist||{};
  var hh=hs['2027-01'];
  if(!hh)return;
  hh.desp=Math.round((hh.desp+t.v)*100)/100;
  var hit=false,i;
  var arr=hh.cats||[];
  for(i=0;i<arr.length;i++){if(arr[i][0]===t.c){arr[i][1]=Math.round((arr[i][1]+t.v)*100)/100;hit=true;break;}}
  if(!hit){arr.push([t.c,t.v]);hh.cats=arr;}
 }
 var R=L.slice().reverse();
 for(var k=0;k<R.length;k++){
  var r=R[k];
  var t={d:D,n:r[1],c:catOk(r[2]),a:r[0],t:'despesa',v:r[3],parc:1,obs:r[4]+' · fatura Itaú venc. 15/01/2027',imp:'jan27'};
  state.tx.unshift(t);
  histAdd(t);
 }
 state.impJan2027=true;
 if(typeof save==='function')save();
 if(typeof toast==='function')toast('16 lançamentos de janeiro/2027 importados ✓');
 if(typeof render==='function')render();
}catch(e){}
})();