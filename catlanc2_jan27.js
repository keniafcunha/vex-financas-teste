(function(){
try{
 if(typeof V==='undefined'||!V||typeof V.categorias!=='function')return;
 var _vc=V.categorias;
 var MARK='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Lançamentos</h3>';
 V.categorias=function(){
  var out=_vc.apply(this,arguments);
  var q=(typeof Q!=='undefined'&&Q)?Q:{};
  var k=out.indexOf(MARK);if(k>=0)out=out.slice(0,k);
  if(!q.cat)return out;
  var c=null;
  if(typeof vexCatFind==='function')c=vexCatFind(q.cat);
  if(!c)return out;
  var mes=(q.mes&&state.hist&&state.hist[q.mes])?q.mes:state.period;
  var name=c.n;var list=[];
  (state.tx||[]).forEach(function(t,i){if(t.c===name&&String(t.d).slice(0,7)===mes)list.push({t:t,i:i});});
  list.sort(function(a,b){return String(b.t.d).localeCompare(String(a.t.d));});
  var rows=list.map(function(o){
   var t=o.t;var isRec=t.t==='receita';var tags='';
   if(t.subs&&t.subs.length)tags+='<span class="tag">'+esc(t.subs.map(function(s){return s.s;}).join(', '))+'</span>';
   if(t.pend)tags+='<span class="tag badge-warn">pendente</span>';
   return '<div class="list-row tap" data-det="'+o.i+'"><div class="grow"><div style="font-weight:700">'+esc(t.n)+'</div><div class="muted small">'+esc(t.a||'')+' · '+fmtDate(t.d)+'</div>'+(tags?'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px">'+tags+'</div>':'')+'</div><div class="right"><div class="'+(isRec?'pos':'neg')+'" style="font-weight:800">'+(isRec?'+ ':'- ')+fmtMoney(t.v)+'</div></div></div>';
  }).join('');
  var ml=(typeof MONTHS!=='undefined'&&MONTHS[+mes.slice(5,7)-1])||'';
  var sec='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Lançamentos</h3><span>'+ml+' '+mes.slice(0,4)+' · '+list.length+'</span></div>';
  return out+sec+'<div class="card list" style="padding:0 18px">'+(rows||'<div class="muted small" style="padding:14px 0">Nenhum lançamento nesta categoria em '+(ml||'neste mês')+'.</div>')+'</div>';
 };
}catch(e){}
})();