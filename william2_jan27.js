(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(state.wil2Jan27)return;
 if(!Array.isArray(state.third))state.third=[];
 var NAME='Wiliam Nascimento';
 for(var i=0;i<state.third.length;i++){var t0=state.third[i];if(t0&&t0.n&&/w+i?liam/i.test(t0.n)){NAME=t0.n;break;}}
 var ACC='Conta Inter';
 var L=[
  ['Empréstimo - (Conta Casa) 7/12',121.03,'2027-02-20'],
  ['AIRBNB - Viagem Família 6/6',252.95,'2027-02-20'],
  ['Empréstimo - (Conta Casa) 8/12',121.03,'2027-03-20'],
  ['Empréstimo - (Conta Casa) 9/12',121.03,'2027-04-20'],
  ['Empréstimo - (Conta Casa) 10/12',121.03,'2027-05-20'],
  ['Empréstimo - (Conta Casa) 11/12',121.03,'2027-06-20'],
  ['Empréstimo - (Conta Casa) 12/12',121.03,'2027-07-20']
 ];
 var added=0;
 L.forEach(function(it){
  var note=it[0],v=it[1],dt=it[2];
  for(var j=0;j<state.third.length;j++){
   var x=state.third[j];
   if(x&&x.n===NAME&&x.dir==='p'&&x.dt===dt&&String(x.note||'').indexOf(note.replace('Empréstimo - ',''))>=0)return;
  }
  state.third.push({n:NAME,v:v,note:note,dir:'p',acc:ACC,ok:false,rec:false,parc:1,paid:0,dt:dt});
  added++;
 });
 state.wil2Jan27=1;
 try{save();}catch(e){}
 if(added){
  try{if(typeof render==='function')render();}catch(e){}
  try{if(typeof toast==='function')toast('Parcelas de fev em diante lançadas: '+added+' ✓');}catch(e){}
 }
}catch(e){}
})();