(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.impInter27)return;
 var D='2027-01-12';
 var A='Cartão Inter';
 var L=[
 ['Supermercado FRI Costa Vitorino','Alimentação',3,0,0],
 ['Brazilguay','Outros',20.9,0,0],
 ['Samar Presentes','Outros',10.4,0,0],
 ['INFPAY Wiliam Nascimento','Outros',38.08,12,1],
 ['O Boticário (HNA)','Outros',69.8,0,0],
 ['Mercado Livre Clipspap','Outros',35.9,0,0],
 ['Tradição Grill e Beer','Alimentação',79.46,0,0],
 ['Spotify (EBN)','Assinaturas',40.9,0,0],
 ['Império Gelado','Alimentação',94.8,0,0],
 ['José Aparecido Ramos D','Outros',52.3,0,0],
 ['Mama Mia Pizzas','Alimentação',68.65,0,0],
 ['Mercado Livre','Outros',72.99,3,1],
 ['Mercado Livre','Outros',16.46,3,1],
 ['Wellhub','Assinaturas',99.99,0,0],
 ['Panificadora Siqueira','Alimentação',44.59,0,0],
 ['Mercado Livre','Outros',94,0,0],
 ['Canva (EBN Canva0488)','Assinaturas',24.15,12,8],
 ['JIM.com Wiliam Nascimento','Outros',114.15,12,8],
 ['JIM.com Wiliam Nascimento','Outros',26.63,12,10],
 ['JIM.com Wiliam Nascimento','Outros',148.64,12,12],
 ['JIM.com Wiliam Nascimento','Outros',117.96,12,6],
 ['Leitura Contagem','Outros',54.92,4,3],
 ['Mercearia Ivo e Almeida','Alimentação',119.41,3,3],
 ['STB Suya Acessórios','Outros',61.33,3,3],
 ['Amazon Marketplace','Outros',31.57,5,5],
 ['Shein','Outros',105.45,3,1],
 ['INFPAY Wiliam Nascimento','Outros',50.59,10,2],
 ['Claudia Adri','Outros',63.3,3,3]
 ];
 function catOk(n){
  var cs=state.cats||[],i;
  for(i=0;i<cs.length;i++){if(cs[i].n===n&&cs[i].t!=='receita')return n;}
  for(i=0;i<cs.length;i++){if(cs[i].n==='Outros')return 'Outros';}
  for(i=0;i<cs.length;i++){if(cs[i].t!=='receita')return cs[i].n;}
  return 'Outros';
 }
 var tot=0,k,r,o,cn,cats={};
 for(k=0;k<L.length;k++){
  r=L[k];
  cn=catOk(r[1]);
  o={d:D,n:r[0],c:cn,a:A,t:'despesa',v:r[2],obs:(r[3]>1?('Parcela '+r[4]+' de '+r[3]+' · '):'')+'fatura Inter venc. 12/01/2027',imp:'inter27'};
  if(r[3]>1){o.parc=r[3];o.parcI=r[4];}
  state.tx.push(o);
  tot+=r[2];
  cats[cn]=Math.round(((cats[cn]||0)+r[2])*100)/100;
 }
 tot=Math.round(tot*100)/100;
 var h=state.hist&&state.hist['2027-01'];
 if(h){
  h.desp=Math.round(((h.desp||0)+tot)*100)/100;
  var arr=h.cats||[],f,i2;
  for(cn in cats){
   if(!Object.prototype.hasOwnProperty.call(cats,cn))continue;
   f=-1;
   for(i2=0;i2<arr.length;i2++){if(arr[i2][0]===cn){f=i2;break;}}
   if(f>=0){arr[f][1]=Math.round((arr[f][1]+cats[cn])*100)/100;}
   else{arr.push([cn,cats[cn]]);}
  }
  h.cats=arr;
 }
 if(!state.cards)state.cards=[];
 var has=false,i;
 for(i=0;i<state.cards.length;i++){if(state.cards[i].n===A)has=true;}
 if(!has)state.cards.push({n:A,brand:'Cartão de crédito',lim:0,open:0,due:D});
 for(i=0;i<state.cards.length;i++){
  var sm=0,j,t;
  for(j=0;j<state.tx.length;j++){t=state.tx[j];if(t.a===state.cards[i].n&&t.t==='despesa'){sm+=t.v;}}
  state.cards[i].open=Math.round(sm*100)/100;
 }
 state.impInter27=true;
 if(typeof save==='function')save();
 if(typeof toast==='function')toast('Fatura Inter de janeiro importada: 28 lançamentos ✓');
 if(typeof render==='function')render();
}catch(e){}
})();