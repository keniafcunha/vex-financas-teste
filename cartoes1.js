(function(){
var OLD='Cartões <span>toque para ver os lançamentos</span>';
var _vc=V.contas;
V.contas=function(){
var out=_vc();
var sum=0;
(state.cards||[]).forEach(function(c){sum+=c.open||0;});
var nw='Cartões <span>faturas '+fmtMoney(sum)+'</span>';
return out.split(OLD).join(nw);
};
})();
