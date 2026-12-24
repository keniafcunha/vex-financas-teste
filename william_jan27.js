(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(state.wilJan27)return;
 if(!Array.isArray(state.third))state.third=[];
 var NAME='Wiliam Nascimento';
 for(var i=0;i<state.third.length;i++){
  var t0=state.third[i];
  if(t0&&t0.n&&/w+i?liam/i.test(t0.n)){NAME=t0.n;break;}
 }
 var ACC='Conta Inter';
 var DT='2027-01-20';
 var L=[
  ['ZEMA - Máquina de Lavar 13kg - Edina 12/12',143.07],
  ['Empréstimo - (Conta Casa) 6/12',121.03],
  ['AIRBNB - Viagem Família 5/6',252.95],
  ['Loja Riachuelo - Kênia 3/3',85.33]
 ];
 var added=0;
 L.forEach(function(it){
  var note=it[0],v=it[1];
  for(var j=0;j<state.third.length;j++){
   var x=state.third[j];
   if(x&&x.n===NAME&&x.dir==='p'&&x.dt===DT&&Math.abs((Number(x.v)||0)-v)<0.005)return;
  }
  state.third.push({n:NAME,v:v,note:note,dir:'p',acc:ACC,ok:false,rec:false,parc:1,paid:0,dt:DT});
  added++;
 });
 state.wilJan27=1;
 if(added){
  try{save();}catch(e){}
  try{if(typeof render==='function')render();}catch(e){}
  try{if(typeof toast==='function')toast('William Nascimento: '+added+' despesas lançadas ✓');}catch(e){}
 }else{
  try{save();}catch(e){}
 }
}catch(e){}
})();