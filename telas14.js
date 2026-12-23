V.lancamentos=function(){
var mes=(Q.mes&&state.hist[Q.mes])?Q.mes:state.period;
var m=+mes.slice(5,7),y=mes.slice(0,4);
var all=state.tx.map(function(t,i){return {t:t,i:i};}).filter(function(o){return o.t.d.slice(0,7)===mes;});
var list=all;
if(Q.tipo==='receita'||Q.tipo==='despesa')list=all.filter(function(o){return o.t.t===Q.tipo;});
if(Q.tipo==='pendente')list=all.filter(function(o){return o.t.pend;});
var rec=0,desp=0;all.forEach(function(o){if(o.t.t==='receita')rec+=o.t.v;else desp+=o.t.v;});
var res=rec-desp;
var chips=[['','Todos'],['receita','Receitas'],['despesa','Despesas'],['pendente','Pendentes']].map(function(c){
var on=(Q.tipo||'')===c[0];
return '<a class="'+(on?'on':'')+'" href="#/lancamentos'+(c[0]?'?tipo='+c[0]:'')+'">'+c[1]+'</a>';
}).join('');
var rows=list.slice().sort(function(a,b){return b.t.d.localeCompare(a.t.d);}).map(function(o){
var t=o.t,col=CATC[t.c]||'#8b97b3',isRec=t.t==='receita';
var tags='';
if(t.parc&&t.parc>1)tags+='<span class="tag badge-warn">'+(t.parcI||1)+'/'+t.parc+' · '+fmtMoney(t.v)+'</span>';
if(t.rec)tags+='<span class="tag badge-pos">recorrente</span>';
if(t.pend)tags+='<span class="tag badge-warn">pendente</span>';
if(t.obs)tags+='<span class="tag">nota</span>';
return '<div class="list-row tap" data-det="'+o.i+'"><div class="list-ic" style="background:'+col+'22;color:'+col+'">'+svg('lancamentos')+'</div><div class="grow"><div style="font-weight:700">'+t.n+'</div><div class="muted small">'+t.c+' · '+t.a+'</div>'+(tags?'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px">'+tags+'</div>':'')+'</div><div class="right"><div class="'+(isRec?'pos':'neg')+'" style="font-weight:800">'+(isRec?'+ ':'- ')+fmtMoney(t.v)+'</div><div class="muted small">'+fmtDate(t.d)+'</div></div></div>';
}).join('');
return '<div class="page-head" style="margin:4px 0 0"><div><p style="margin:0">'+MONTHS[m-1]+' de '+y+' · '+list.length+' lançamento'+(list.length===1?'':'s')+'</p></div><button class="btn btn-primary" data-add>+ Novo lançamento</button></div>'
+'<div class="stat-row"><div class="stat"><span class="muted small">Entradas</span><b class="pos">'+fmtMoney(rec)+'</b></div><div class="stat"><span class="muted small">Saídas</span><b class="neg">'+fmtMoney(desp)+'</b></div><div class="stat"><span class="muted small">Resultado</span><b class="'+(res>=0?'pos':'neg')+'">'+fmtMoney(res)+'</b></div></div>'
+'<div class="filter-chips">'+chips+'</div>'
+'<div class="card" style="padding:6px 18px;margin-top:12px"><div class="list">'+(rows||'<div class="empty" style="margin:14px 0">Nenhum lançamento neste filtro.</div>')+'</div></div>';
};
function vexLinha(o){
var t=o.t,col=CATC[t.c]||'#8b97b3',isRec=t.t==='receita';
var tags='';
if(t.parc&&t.parc>1)tags+='<span class="tag badge-warn">'+(t.parcI||1)+'/'+t.parc+' · '+fmtMoney(t.v)+'</span>';
if(t.rec)tags+='<span class="tag badge-pos">recorrente</span>';
if(t.obs)tags+='<span class="tag">nota</span>';
return '<div class="list-row tap" data-det="'+o.i+'"><div class="list-ic" style="background:'+col+'22;color:'+col+'">'+svg('lancamentos')+'</div><div class="grow"><div style="font-weight:700">'+t.n+'</div><div class="muted small">'+t.c+' · '+fmtDate(t.d)+'</div>'+(tags?'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px">'+tags+'</div>':'')+'</div><div class="right"><div class="'+(isRec?'pos':'neg')+'" style="font-weight:800">'+(isRec?'+ ':'- ')+fmtMoney(t.v)+'</div></div></div>';
}
function vexMeses(all){
var list=all.slice().sort(function(x,y){return y.t.d.localeCompare(x.t.d);});
var rows='',curM='';
list.forEach(function(o){
 var mm=o.t.d.slice(0,7);
 if(mm!==curM){
  curM=mm;var tot=0;list.forEach(function(x){if(x.t.d.slice(0,7)===mm)tot+=x.t.v;});
  rows+='<div class="sec-title" style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 8px"><b>'+(+mm.slice(5,7))+' · '+mm.slice(0,4)+'</b><i class="muted small" style="font-style:normal">'+fmtMoney(tot)+'</i></div>';
 }
 rows+=vexLinha(o);
});
return rows;
}
function vexCardDetalhe(c){
var mes=state.period;
var all=state.tx.map(function(t,i){return {t:t,i:i};}).filter(function(o){return o.t.a===c.n&&o.t.t==='despesa';});
var somaMes=0;all.forEach(function(o){if(o.t.d.slice(0,7)===mes)somaMes+=o.t.v;});
var disp=Math.max(0,c.lim-c.open);
var pc=pctOf(c.open,c.lim);
return '<div style="margin-bottom:12px"><a href="#/contas" style="text-decoration:none;font-weight:700;color:var(--v);font-size:13px">‹ Contas e cartões</a></div>'
 +'<div class="card"><div class="kpi-label" style="color:var(--v)">'+c.brand.toUpperCase()+'</div><h3 style="font-size:18px;margin:6px 0 14px">'+c.n+'</h3>'
 +'<div class="stat-row" style="margin-top:0"><div class="stat"><span class="muted small">Fatura aberta</span><b>'+fmtMoney(c.open)+'</b></div><div class="stat"><span class="muted small">Gastos em '+MONTHS[+mes.slice(5,7)-1]+'</span><b class="neg">'+fmtMoney(somaMes)+'</b></div><div class="stat"><span class="muted small">Limite disponível</span><b class="pos">'+fmtMoney(disp)+'</b></div></div>'
 +'<div class="progress accent" style="margin-top:14px"><i style="width:'+pc+'%"></i></div><div class="muted small" style="margin-top:6px">'+pc+'% do limite de '+fmtMoney(c.lim)+' · vence '+fmtDate(c.due)+'</div></div>'
 +'<div class="card list" style="padding:10px 18px;margin-top:12px">'+(all.length?vexMeses(all):'<div class="empty" style="margin:14px 0">Nenhum lançamento neste cartão.</div>')+'</div>';
}
function vexContaDetalhe(a){
var mes=state.period;
var all=state.tx.map(function(t,i){return {t:t,i:i};}).filter(function(o){return o.t.a===a.n;});
var entM=0,saiM=0;
all.forEach(function(o){if(o.t.d.slice(0,7)===mes){if(o.t.t==='receita')entM+=o.t.v;else saiM+=o.t.v;}});
return '<div style="margin-bottom:12px"><a href="#/contas" style="text-decoration:none;font-weight:700;color:var(--v);font-size:13px">‹ Contas e cartões</a></div>'
 +'<div class="card"><div class="kpi-label" style="color:var(--v)">'+a.k.toUpperCase()+'</div><h3 style="font-size:18px;margin:6px 0 14px">'+a.n+'</h3>'
 +'<div class="stat-row" style="margin-top:0"><div class="stat"><span class="muted small">Saldo atual</span><b>'+fmtMoney(a.b)+'</b></div><div class="stat"><span class="muted small">Entradas em '+MONTHS[+mes.slice(5,7)-1]+'</span><b class="pos">'+fmtMoney(entM)+'</b></div><div class="stat"><span class="muted small">Saídas em '+MONTHS[+mes.slice(5,7)-1]+'</span><b class="neg">'+fmtMoney(saiM)+'</b></div></div></div>'
 +'<div class="card list" style="padding:10px 18px;margin-top:12px">'+(all.length?vexMeses(all):'<div class="empty" style="margin:14px 0">Nenhum lançamento nesta conta.</div>')+'</div>';
}
V.contas=function(){
if(Q.conta){
 var a=null;state.accounts.forEach(function(x){if(x.n===Q.conta)a=x;});
 if(a)return vexContaDetalhe(a);
}
if(Q.cartao){
 var c=null;state.cards.forEach(function(x){if(x.n===Q.cartao)c=x;});
 if(c)return vexCardDetalhe(c);
}
var total=0;state.accounts.forEach(function(a){total+=a.b;});
var accRows=state.accounts.map(function(a){
return '<a class="list-row tap" href="#/contas?conta='+encodeURIComponent(a.n)+'" style="text-decoration:none;color:inherit"><div class="list-ic" style="background:#f0eeff;color:var(--v)">'+svg('contas')+'</div><div class="grow"><div style="font-weight:700">'+a.n+'</div><div class="muted small">'+a.k+'</div></div><div class="right"><div style="font-weight:800">'+fmtMoney(a.b)+'</div><div class="muted small">ver lançamentos ›</div></div></a>';
}).join('');
var cards=state.cards.map(function(c){
var pc=pctOf(c.open,c.lim);
return '<a class="card tap" href="#/contas?cartao='+encodeURIComponent(c.n)+'" style="display:block;text-decoration:none;color:inherit"><div class="kpi-label" style="color:var(--v)">'+c.brand.toUpperCase()+'</div><h3 style="font-size:16px;margin:6px 0 14px">'+c.n+'</h3><div class="muted small">Fatura aberta</div><div style="font-size:22px;font-weight:800;margin:2px 0 12px">'+fmtMoney(c.open)+'</div><div class="progress accent"><i style="width:'+pc+'%"></i></div><div class="muted small" style="margin-top:6px">'+pc+'% do limite de '+fmtMoney(c.lim)+'</div><div style="margin-top:14px"><span class="tag badge-warn">vence '+fmtDate(c.due)+'</span></div></a>';
}).join('');
return '<div class="sec-title" style="margin-top:4px">Contas <span>saldo total '+fmtMoney(total)+'</span></div><div class="card list" style="padding:6px 18px">'+accRows+'</div>'
+'<div class="sec-title">Cartões <span>toque para ver os lançamentos</span></div><div class="grid cols-3">'+cards+'</div>';
};
V.cartoes=function(){return V.contas();};
PAGES.forEach(function(p){if(p.id==='contas')p.t='Contas e cartões';});
PAGES=PAGES.filter(function(p){return p.id!=='cartoes';});
var vexDashOld=V.dashboard;
V.dashboard=function(){return vexDashOld().split('#/cartoes').join('#/contas');};
V.metas=function(){
var rows=state.goals.map(function(g){
var pc=pctOf(g.s,g.t);
return '<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:10px;font-weight:700;font-size:14px"><div>'+g.n+'</div><div class="muted small" style="font-weight:700">'+pc+'%</div></div><div class="progress accent" style="margin:8px 0 6px"><i style="width:'+pc+'%"></i></div><div class="muted small">'+fmtMoney(g.s)+' de '+fmtMoney(g.t)+'</div></div>';
}).join('');
return head('Metas','Acompanhamento do que você está construindo. Criação e aportes na próxima etapa.')+'<div class="card">'+rows+'</div>';
};
V.orcamentos=function(){
var h=state.hist[state.period];
return head('Orçamentos','Planejado x realizado por categoria. Edição de limites na próxima etapa.')+'<div class="card">'+(h?budgetList(h.cats):'<div class="empty">Sem dados para este período.</div>')+'</div>';
};
V.relatorios=function(){
return head('Relatórios','Visualizações e exportações dos seus dados. Esta área será construída nas próximas etapas.')+'<div class="card"><div class="kpi-label" style="color:var(--v)">EM BREVE</div><div class="chips"><span class="chip">Receitas x despesas</span><span class="chip">Evolução do saldo</span><span class="chip">Despesas por categoria</span><span class="chip">Orçado x realizado</span><span class="chip">Exportar CSV</span></div></div>';
};
V.importacoes=function(){
return head('Importações','Traga extratos e faturas (OFX, CSV). O assistente de importação vem em uma próxima etapa.')+'<div class="empty"><div class="list-ic" style="margin:0 auto 10px">'+svg('importacoes')+'</div><strong style="color:var(--ink)">Arraste o arquivo aqui</strong><div class="small" style="margin-top:4px">ou toque para escolher um arquivo do aparelho</div></div>';
};
V.config=function(){
return head('Configurações','Perfil, preferências e backup dos dados. Em construção nas próximas etapas.')+'<div class="card" style="display:flex;align-items:center;gap:12px"><div class="avatar">K</div><div><div style="font-weight:700">Kenia Cunha</div><div class="muted small">Perfil pessoal · moeda BRL</div></div></div>';
};

V.categorias=function(){
var mes=(Q.mes&&state.hist[Q.mes])?Q.mes:state.period;
var h=state.hist[mes];
var cats={};if(h)h.cats.forEach(function(c){cats[c[0]]=c[1];});
var buds={};state.budgets.forEach(function(b){buds[b.n]=b.p;});
var names=[];Object.keys(CATC).forEach(function(n){if(names.indexOf(n)<0)names.push(n);});
Object.keys(cats).forEach(function(n){if(names.indexOf(n)<0)names.push(n);});
Object.keys(buds).forEach(function(n){if(names.indexOf(n)<0)names.push(n);});
var rows=names.map(function(n){
var v=cats[n]||0,p=buds[n],col=CATC[n]||'#8b97b3';
var bar=p?('<div class="progress accent" style="margin-top:8px"><i style="width:'+Math.min(100,pctOf(v,p))+'%"></i></div><div class="muted small" style="margin-top:4px">'+pctOf(v,p)+'% de '+fmtMoney(p)+(v>p?' · acima do orçamento':'')+'</div>'):'';
return '<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;align-items:center;gap:10px"><span style="width:10px;height:10px;border-radius:50%;background:'+col+';flex:none"></span><div class="grow" style="font-weight:700">'+n+'</div><div style="font-weight:800">'+fmtMoney(v)+'</div></div>'+bar+'</div>';
}).join('');
var resumo=h?('<div class="stat-row"><div class="stat"><span class="muted small">Saídas em '+MONTHS[+mes.slice(5,7)-1]+'</span><b class="neg">'+fmtMoney(h.desp)+'</b></div><div class="stat"><span class="muted small">Categorias com gasto</span><b>'+h.cats.length+'</b></div></div>'):'';
return head('Categorias','Gastos do mês por categoria e orçamentos.')+resumo+'<div class="card" style="padding:6px 18px;margin-top:12px">'+rows+'</div>';
};
(function(){
var cur={};PAGES.forEach(function(p){cur[p.id]=p;});
function pick(id){return cur[id];}
var out=[];
['dashboard','contas','lancamentos','terceiros'].forEach(function(id){if(cur[id])out.push(cur[id]);});
out.push({id:'categorias',t:'Categorias',ic:'orcamentos'});
['metas','importacoes','config'].forEach(function(id){if(cur[id])out.push(cur[id]);});
PAGES=out;
})();





(function(){
var s=state.third||(state.third=[]),has=false;
s.forEach(function(x){if(x.n==='Carla Mendes'&&x.note==='Ingressos show')has=true;});
if(!has&&s.length===3){s.push({n:'Carla Mendes',v:120,note:'Ingressos show'});save();}
})();
function vexThirdStatus(x){return x.ok?'<span class="tag badge-pos">recebido</span>':'<span class="tag badge-warn">pendente</span>';}
function vexThirdGroups(){
var map={},list=[];
state.third.forEach(function(t,i){
if(!map[t.n]){map[t.n]={n:t.n,items:[]};list.push(map[t.n]);}
map[t.n].items.push({t:t,i:i});
});
list.sort(function(a,b){return a.n.localeCompare(b.n,'pt-BR');});
return list;
}
V.terceiros=function(){
var pend=0,rec=0;
state.third.forEach(function(x){if(x.ok)rec+=x.v;else pend+=x.v;});
if(Q.ter!==undefined&&Q.ter!==''){
var det=state.third[+Q.ter];
if(det){
var groups=vexThirdGroups(),g=null;
groups.forEach(function(gg){if(gg.n===det.n)g=gg;});
var gt=0;if(g)g.items.forEach(function(x){gt+=x.t.v;});
var ic='<div class="list-ic" style="background:#fff3e0;color:#e08a00;width:44px;height:44px">'+svg('terceiros')+'</div>';
var body='<div class="card" style="padding:18px">'
+'<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">'+ic+'<div><div style="font-weight:800;font-size:18px">'+det.n+'</div>'+vexThirdStatus(det)+'</div></div>'
+'<div class="det-row"><span class="muted">Débito</span><b class="det-val">'+(det.note||'—')+'</b></div>'
+'<div class="det-row"><span class="muted">Valor</span><b class="det-val">'+fmtMoney(det.v)+'</b></div>'
+'<div class="det-row"><span class="muted">Total com '+det.n+'</span><b class="det-val">'+fmtMoney(gt)+'</b></div>'
+'</div>'
+'<button type="button" class="btn '+(det.ok?'btn-ghost':'btn-primary')+'" style="width:100%;margin-top:12px" data-terok="'+Q.ter+'">'+(det.ok?'Marcar como pendente':'Marcar como recebido')+'</button>';
return head('Terceiros','Detalhe')+'<a href="#/terceiros" style="display:inline-block;margin-bottom:10px;font-weight:700;text-decoration:none;color:#6d5efc">← Voltar</a>'+body;
}
}
var blocks=vexThirdGroups().map(function(g){
var tot=0,gp=0,gr=0;
g.items.forEach(function(x){tot+=x.t.v;if(x.t.ok)gr+=x.t.v;else gp+=x.t.v;});
var rows=g.items.map(function(x){
return '<a href="#/terceiros?ter='+x.i+'" style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line);text-decoration:none;color:inherit">'
+'<div class="grow"><div style="font-weight:700">'+(x.t.note||'Débito')+'</div>'+vexThirdStatus(x.t)+'</div>'
+'<div style="font-weight:800;color:'+(x.t.ok?'#12c48b':'#141b2d')+'">'+fmtMoney(x.t.v)+'</div></a>';
}).join('');
var tag=gp>0?(gr>0?'<span class="tag badge-warn">'+fmtMoney(gp)+' pendente</span>':'<span class="tag badge-warn">pendente</span>'):'<span class="tag badge-pos">recebido</span>';
return '<div class="card" style="padding:14px 18px;margin-top:12px">'
+'<div style="display:flex;align-items:center;gap:10px;padding-bottom:10px"><div class="list-ic" style="background:#fff3e0;color:#e08a00">'+svg('terceiros')+'</div><div class="grow"><div style="font-weight:800">'+g.n+'</div><div class="muted small">'+g.items.length+(g.items.length>1?' lançamentos':' lançamento')+'</div></div><div class="right"><div style="font-weight:800">'+fmtMoney(tot)+'</div>'+tag+'</div></div>'
+rows+'</div>';
}).join('');
var top='<div class="stat-row"><div class="stat"><span class="muted small">Pendente</span><b>'+fmtMoney(pend)+'</b></div><div class="stat"><span class="muted small">Recebido</span><b class="pos">'+fmtMoney(rec)+'</b></div></div>';
return head('Terceiros','Quem deve para você. Toque em um lançamento para ver os detalhes.')+top+blocks;
};
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-terok]');
if(!b)return;
var ix=+b.getAttribute('data-terok'),t=state.third[ix];
if(!t)return;
t.ok=!t.ok;
save();
toast(t.ok?'Marcado como recebido':'Marcado como pendente');
render();
});
