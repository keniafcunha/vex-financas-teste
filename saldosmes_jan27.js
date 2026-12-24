(function(){
try{
 if(typeof state==='undefined'||!state||!state.accounts)return;
 if(window._saldmes27)return; window._saldmes27=1;
 function norm(s){s=String(s||'').trim();try{s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}catch(e){}return s.toLowerCase().replace(/^(conta|cartao|digital)\s+/,'').trim();}
 function same(x,y){var a=norm(x),b=norm(y);if(!a||!b)return false;return a===b||a.indexOf(b)>=0||b.indexOf(a)>=0;}
 function isCardN(n){try{if(typeof isCard==='function'&&isCard(n))return true;}catch(e){}var cs=state.cards||[];for(var i=0;i<cs.length;i++){if(cs[i]&&cs[i].n===n)return true;}return false;}
 function mes(){return String(state.period||'2027-01').slice(0,7);}
 function refresh(){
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
   a.b=Math.round(net*100)/100;
  }
 }
 var _r=render;
 render=function(){try{refresh();}catch(e){}_r();};
 if(V&&V.contas){var _vc=V.contas;V.contas=function(){var out=_vc();try{var lbl='Saldo de '+MONTHS[+mes().slice(5,7)-1];out=String(out).split('Saldo atual').join(lbl);}catch(e){}return out;};}
 refresh();
 try{if(typeof save==='function')save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();