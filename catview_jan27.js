(function(){
try{
 if(typeof V==='undefined'||!V)return;
 if(typeof V.categorias==='function'){
  var _vc=V.categorias;
  var MARK='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Lançamentos</h3>';
  V.categorias=function(){
   var out=_vc.apply(this,arguments);
   var k=out.indexOf(MARK);if(k>=0)out=out.slice(0,k);
   out=out.split('href="#/categorias?cat=').join('href="#/lancamentos?cat=');
   return out;
  };
 }
 if(typeof V.lancamentos==='function'){
  var _vl=V.lancamentos;
  V.lancamentos=function(){
   var q=(typeof Q!=='undefined'&&Q)?Q:{};
   if(!q.cat)return _vl.apply(this,arguments);
   var cname=q.cat;
   var mes=(q.mes&&state.hist&&state.hist[q.mes])?q.mes:state.period;
   var list=[];var total=0;var isRec=false;
   (state.tx||[]).forEach(function(t,i){if(t.c===cname&&String(t.d).slice(0,7)===mes){list.push({t:t,i:i});total+=t.v;if(t.t==='receita')isRec=true;}});
   list.sort(function(a,b){return String(b.t.d).localeCompare(String(a.t.d));});
   var rows=list.map(function(o){
    var t=o.t;var r=(t.t==='receita');var tags='';
    if(t.subs&&t.subs.length)tags+='<span class="tag">'+esc(t.subs.map(function(s){return s.s;}).join(', '))+'</span>';
    if(t.pend)tags+='<span class="tag badge-warn">pendente</span>';
    return '<div class="list-row tap" data-det="'+o.i+'"><div class="grow"><div style="font-weight:700">'+esc(t.n)+'</div><div class="muted small">'+esc(t.a||'')+' · '+fmtDate(t.d)+'</div>'+(tags?'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px">'+tags+'</div>':'')+'</div><div class="right"><div class="'+(r?'pos':'neg')+'" style="font-weight:800">'+(r?'+ ':'- ')+fmtMoney(t.v)+'</div></div></div>';
   }).join('');
   var ml=(typeof MONTHS!=='undefined'&&MONTHS[+mes.slice(5,7)-1])||'';
   return '<a href="#/categorias" style="display:inline-block;margin-bottom:10px;font-weight:700;text-decoration:none;color:#6d5efc">← Categorias</a>'
    +'<div class="sec-title" style="margin-top:4px"><h3 style="font-size:18px;font-weight:800">'+esc(cname)+'</h3><span>'+ml+' '+mes.slice(0,4)+'</span></div>'
    +'<div class="stat-row"><div class="stat"><span class="muted small">'+(isRec?'Entradas':'Saídas')+' em '+ml+'</span><b class="'+(isRec?'pos':'neg')+'">'+fmtMoney(total)+'</b></div><div class="stat"><span class="muted small">Lançamentos</span><b>'+list.length+'</b></div></div>'
    +'<div class="card list" style="padding:0 18px;margin-top:10px">'+(rows||'<div class="muted small" style="padding:14px 0">Nenhum lançamento nesta categoria em '+(ml||'neste mês')+'.</div>')+'</div>'
    +'<div style="margin-top:14px"><a class="btn btn-soft" href="#/categorias?cat='+encodeURIComponent(cname)+'" style="text-decoration:none;display:inline-block">Subcategorias e orçamento</a></div>';
  };
 }
}catch(e){}
})();