(function(){
try{
 if(typeof V==='undefined'||typeof state==='undefined'||!state||!state.accounts)return;
 if(V._ct27)return; V._ct27=1;
 function norm(s){s=String(s||'').trim();try{s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}catch(e){}return s.toLowerCase().replace(/^(conta|cartao|digital)\s+/,'').trim();}
 function same(x,y){var a=norm(x),b=norm(y);if(!a||!b)return false;return a===b||a.indexOf(b)>=0||b.indexOf(a)>=0;}
 function isCardN(n){try{if(typeof isCard==='function'&&isCard(n))return true;}catch(e){}var cs=state.cards||[];for(var i=0;i<cs.length;i++){if(cs[i]&&cs[i].n===n)return true;}return false;}
 function mes(){return String(state.period||'2027-01').slice(0,7);}
 function thirdIn(a){
  var thr=state.third||[],m=mes(),sum=0;
  for(var i=0;i<thr.length;i++){
   var x=thr[i];if(!x)continue;
   if((x.dir||'r')!=='r')continue;
   if(!x.acc||isCardN(x.acc))continue;
   if(!same(a.n,x.acc))continue;
   var dt=String(x.dt||'').slice(0,7);
   if(dt&&dt!==m)continue;
   var v=+x.v||0;
   if(x.parc&&x.parc>1){var p=x.ok?x.parc:(x.paid||0);v=v/x.parc*p;}
   sum+=v;
  }
  return Math.round(sum*100)/100;
 }
 function fixAcc(){
  var accs=state.accounts||[],txs=state.tx||[],m=mes();
  for(var i=0;i<accs.length;i++){
   var a=accs[i];if(!a||!a.n)continue;
   var net=0;
   for(var j=0;j<txs.length;j++){
    var t=txs[j];if(!t)continue;
    if(isCardN(t.a))continue;
    if(!same(a.n,t.a))continue;
    if(String(t.d||'').slice(0,7)!==m)continue;
    net+=(t.t==='receita'?(+t.v||0):-(+t.v||0));
   }
   net+=thirdIn(a);
   a.b=Math.round(net*100)/100;
  }
 }
 var _vc=V.contas;
 V.contas=function(){
  try{fixAcc();}catch(e){}
  var out=_vc();
  try{
   if(typeof Q!=='undefined'&&Q&&Q.conta){
    var a=null,accs=state.accounts||[];
    for(var i=0;i<accs.length;i++){if(accs[i]&&accs[i].n===Q.conta)a=accs[i];}
    if(a){
     var tr=thirdIn(a);
     if(tr>0){
      var money=(typeof fmtMoney==='function')?fmtMoney(tr):String(tr);
      out=String(out).replace(/(Entradas em [^<]*<\/span><b class="pos">)[^<]*/,function(m0,p1){return p1+money;});
     }
    }
   }
  }catch(e){}
  return out;
 };
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();