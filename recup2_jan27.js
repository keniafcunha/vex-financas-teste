(function(){
try{
 if(typeof V==='undefined'||!V||!V.lancamentos)return;
 var MARK='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Excluídos recentemente</h3>';
 var _vl=V.lancamentos;
 function cur(){var q=(typeof Q!=='undefined'&&Q)?Q:{};return q.tipo||'';}
 function chip(v,l,on){return '<a class="'+(on?'on':'')+'" href="#/lancamentos'+(v?'?tipo='+v:'')+'">'+l+'</a>';}
 V.lancamentos=function(){
  var c=cur();
  var out=_vl();
  var i=out.indexOf(MARK);if(i>=0)out=out.slice(0,i);
  out=out.replace('href="#/lancamentos?tipo=pendente">Pendentes</a>','href="#/lancamentos?tipo=excluidos">Excluídos</a>');
  if(c!=='excluidos')return out;
  var tr=(state&&state.trash)?state.trash:[];
  var chips=chip('','Todos',false)+chip('receita','Receitas',false)+chip('despesa','Despesas',false)+chip('excluidos','Excluídos',true);
  var rows=tr.map(function(t,ix){
   return '<div class="list-row" style="display:flex;align-items:center;gap:10px"><div class="grow"><div style="font-weight:700">'+esc(t.n||'')+'</div><div class="muted small">'+esc(t.c||'')+' · '+esc(t.a||'')+' · '+fmtDate(t.d)+'</div><div class="muted small" style="font-weight:700;margin-top:2px">'+fmtMoney(t.v)+'</div></div><button type="button" class="btn btn-soft" data-recup="'+ix+'">Recuperar</button></div>';
  }).join('');
  var head='<div class="page-head" style="margin:4px 0 0"><div><p style="margin:0">Excluídos recentemente · '+tr.length+'</p></div><button class="btn btn-primary" data-add>+ Novo lançamento</button></div>';
  return head+'<div class="filter-chips">'+chips+'</div>'+'<div class="card" style="padding:6px 18px;margin-top:12px"><div class="list">'+(rows||'<div class="empty" style="margin:14px 0">Nenhum lançamento excluído.</div>')+'</div></div>';
 };
}catch(e){}
})();