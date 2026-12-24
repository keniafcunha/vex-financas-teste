(function(){
try{
 if(typeof state==='undefined'||!state||!state.accounts)return;
 if(window._sald27)return; window._sald27=1;
 function norm(s){
  s=String(s||'').trim();
  try{ s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,''); }catch(e){}
  s=s.toLowerCase().replace(/^(conta|cartao|cartão|conta corrente|digital)\s+/,'').trim();
  return s;
 }
 function sameName(x,y){
  var a=norm(x), b=norm(y);
  if(!a||!b)return false;
  if(a===b)return true;
  return a.indexOf(b)>=0||b.indexOf(a)>=0;
 }
 function isCardN(n){
  try{ if(typeof isCard==='function'&&isCard(n))return true; }catch(e){}
  var cs=state.cards||[];
  for(var i=0;i<cs.length;i++){ if(cs[i]&&cs[i].n===n)return true; }
  return false;
 }
 function refresh(){
  var accs=state.accounts||[], txs=state.tx||[];
  for(var i=0;i<accs.length;i++){
   var a=accs[i]; if(!a||!a.n)continue;
   if(a.b0===undefined||a.b0===null)a.b0=(+a.b)||0;
   var net=0;
   for(var j=0;j<txs.length;j++){
    var t=txs[j]; if(!t)continue;
    if(isCardN(t.a))continue;
    if(!sameName(a.n,t.a))continue;
    if(String(t.d||'')<'2027-01-01')continue;
    net+=(t.t==='receita'?(+t.v||0):-(+t.v||0));
   }
   a.b=Math.round((a.b0+net)*100)/100;
  }
 }
 var _r=render;
 render=function(){
  try{refresh();}catch(e){}
  _r();
  try{setTimeout(function(){refresh();},50);}catch(e){}
 };
 window.addEventListener('hashchange',function(){setTimeout(function(){try{refresh();}catch(e){}},20);});
 refresh();
 try{if(typeof save==='function')save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();