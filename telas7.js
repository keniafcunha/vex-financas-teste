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
V.cartoes=function(){
var cards=state.cards.map(function(c){
var pc=pctOf(c.open,c.lim);
return '<div class="card"><div class="kpi-label" style="color:var(--v)">'+c.brand.toUpperCase()+'</div><h3 style="font-size:16px;margin:6px 0 14px">'+c.n+'</h3><div class="muted small">Fatura aberta</div><div style="font-size:22px;font-weight:800;margin:2px 0 12px">'+fmtMoney(c.open)+'</div><div class="progress accent"><i style="width:'+pc+'%"></i></div><div class="muted small" style="margin-top:6px">'+pc+'% do limite de '+fmtMoney(c.lim)+'</div><div style="margin-top:14px"><span class="tag badge-warn">vence '+fmtDate(c.due)+'</span></div></div>';
}).join('');
return head('Cartões','Faturas abertas e limites. O detalhamento por cartão vem na próxima etapa.')+'<div class="grid cols-3">'+cards+'</div>';
};
V.terceiros=function(){
var rows=state.third.map(function(t){
return '<div class="list-row"><div class="list-ic" style="background:#fff3e0;color:#e08a00">'+svg('terceiros')+'</div><div class="grow"><div style="font-weight:700">'+t.n+'</div><div class="muted small">'+t.note+'</div></div><div class="right"><div class="pos" style="font-weight:800">'+fmtMoney(t.v)+'</div><span class="tag badge-pos">a receber</span></div></div>';
}).join('');
return head('Terceiros','Quem deve para você. Cadastro e quitação de valores na próxima etapa.')+'<div class="card list">'+rows+'</div>';
};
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
V.contas=function(){
var total=0;state.accounts.forEach(function(a){total+=a.b;});
var rows=state.accounts.map(function(a){
return '<div class="list-row"><div class="list-ic" style="background:#f0eeff;color:var(--v)">'+svg('contas')+'</div><div class="grow"><div style="font-weight:700">'+a.n+'</div><div class="muted small">'+a.k+'</div></div><div style="font-weight:800">'+fmtMoney(a.b)+'</div></div>';
}).join('');
return head('Contas','Saldo total: '+fmtMoney(total)+'. Cadastro e conciliação na próxima etapa.')+'<div class="card list">'+rows+'</div>';
};
V.config=function(){
return head('Configurações','Perfil, preferências e backup dos dados. Em construção nas próximas etapas.')+'<div class="card" style="display:flex;align-items:center;gap:12px"><div class="avatar">K</div><div><div style="font-weight:700">Kenia Cunha</div><div class="muted small">Perfil pessoal · moeda BRL</div></div></div>';
};
