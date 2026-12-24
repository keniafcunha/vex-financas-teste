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
s.forEach(function(x){if(x.dir==='p')has=true;});
if(false){
s.push({n:'Pedro Lima',v:200,note:'Empréstimo',dir:'p',acc:'Itaú'});
s.push({n:'Ana Beatriz',v:65.5,note:'Cinema e jantar',dir:'p',acc:'Carteira'});
save();
}
state.third.forEach(function(x){if(x.dir!=='p'&&x.v===320&&!x.acc)x.acc='Conta Nubank';});
})();
function vexThirdStatus(x){return x.ok?'<span class="tag badge-pos">recebido</span>':'<span class="tag badge-warn">pendente</span>';}
function vexThirdDirTag(x){return x.dir==='p'?'<span class="tag badge-warn">eu devo</span>':'<span class="tag badge-pos">me deve</span>';}
function vexThirdGroups(items){
var map={},list=[];
items.forEach(function(o){
if(!map[o.t.n]){map[o.t.n]={n:o.t.n,items:[]};list.push(map[o.t.n]);}
map[o.t.n].items.push(o);
});
list.sort(function(a,b){return a.n.localeCompare(b.n,'pt-BR');});
return list;
}
function vexAccOpts(cur){
return '<option value="">Selecionar conta</option>'+state.accounts.map(function(a){return '<option value="'+esc(a.n)+'"'+(cur===a.n?' selected':'')+'>'+esc(a.n)+' · '+esc(a.k)+'</option>';}).join('');
}
V.terceiros=function(){
var vis=(Q.vis==='dev')?'p':'r';
var all=state.third.map(function(x,ix){return {t:x,i:ix};});
var mine=all.filter(function(o){return (o.t.dir==='p'?'p':'r')===vis;});
if(Q.ter!==undefined&&Q.ter!==''){
var det=state.third[+Q.ter];
if(det){
var dv=(det.dir==='p')?'p':'r';
var gt=0;all.forEach(function(o){if(o.t.n===det.n&&(o.t.dir==='p'?'p':'r')===dv)gt+=o.t.v;});
var ic='<div class="list-ic" style="background:#fff3e0;color:#e08a00;width:44px;height:44px">'+svg('terceiros')+'</div>';
var body='<div class="card" style="padding:18px">'
+'<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">'+ic+'<div><div style="font-weight:800;font-size:18px">'+det.n+'</div>'+vexThirdStatus(det)+' '+vexThirdDirTag(det)+'</div></div>'
+'<div class="det-row"><span class="muted">Débito</span><b class="det-val">'+(det.note||'—')+'</b></div>'
+'<div class="det-row"><span class="muted">Valor</span><b class="det-val" style="color:'+(dv==='p'?'#f2546b':'#12c48b')+'">'+fmtMoney(det.v)+'</b></div>'
+'<div class="det-row"><span class="muted">Total com '+det.n+'</span><b class="det-val">'+fmtMoney(gt)+'</b></div>'
+'<div class="field" style="display:block;margin-top:12px;border-top:1px solid var(--line);padding-top:12px"><span class="muted small">'+(dv==='p'?'De qual conta está saindo':'Para qual conta o dinheiro vai')+'</span><select id="terAcc" data-ix="'+Q.ter+'" style="width:100%;margin-top:6px">'+vexAccOpts(det.acc)+'</select></div>'
+'</div>'
+'<button type="button" class="btn '+(det.ok?'btn-ghost':'btn-primary')+'" style="width:100%;margin-top:12px" data-terok="'+Q.ter+'">'+(det.ok?'Marcar como pendente':(dv==='p'?'Marcar como pago':'Marcar como recebido'))+'</button>';
var back='#/terceiros?vis='+(dv==='p'?'dev':'rec');
return head('Terceiros','Detalhe')+'<a href="'+back+'" style="display:inline-block;margin-bottom:10px;font-weight:700;text-decoration:none;color:#6d5efc">← Voltar</a>'+body;
}
}
var persons=[];mine.forEach(function(o){if(persons.indexOf(o.t.n)<0)persons.push(o.t.n);});
persons.sort(function(a,b){return a.localeCompare(b,'pt-BR');});
var pes=Q.pes||'';
var shown=mine.filter(function(o){return !pes||o.t.n===pes;});
if(pes&&persons.indexOf(pes)<0)pes='';
var pend=0,rec=0;shown.forEach(function(o){if(o.t.ok)rec+=o.t.v;else pend+=o.t.v;});
var chips='<div class="filter-chips" style="margin-top:12px"><a href="#/terceiros?vis=rec" class="'+(vis==='r'?'on':'')+'">Me devem</a><a href="#/terceiros?vis=dev" class="'+(vis==='p'?'on':'')+'" style="display:none">Eu devo</a></div>';
var opts='<option value="">Todas as pessoas ('+persons.length+')</option>'+persons.map(function(n){return '<option value="'+esc(n)+'"'+(n===pes?' selected':'')+'>'+esc(n)+'</option>';}).join('');
var sel='<div class="field" style="margin-top:10px;display:block"><span class="muted small">Filtrar por pessoa</span><select id="terSel" style="width:100%;margin-top:6px">'+opts+'</select></div>';
var blocks=vexThirdGroups(shown).map(function(g){
var tot=0,gp=0,gr=0;
g.items.forEach(function(x){tot+=x.t.v;if(x.t.ok)gr+=x.t.v;else gp+=x.t.v;});
var rows=g.items.map(function(x){
var al=x.t.acc?'<div class="muted small" style="margin-top:2px">'+(vis==='p'?'sai de ':'entra em ')+esc(x.t.acc)+'</div>':'<div class="muted small" style="margin-top:2px">sem conta definida</div>';
return '<a href="#/terceiros?ter='+x.i+'" style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line);text-decoration:none;color:inherit">'
+'<div class="grow"><div style="font-weight:700">'+(x.t.note||'Débito')+'</div><div>'+vexThirdStatus(x.t)+'</div>'+al+'</div>'
+'<div style="font-weight:800;color:'+(x.t.ok?'#12c48b':(vis==='p'?'#f2546b':'#141b2d'))+'">'+fmtMoney(x.t.v)+'</div></a>';
}).join('');
var tag=gp>0?(gr>0?'<span class="tag badge-warn">'+fmtMoney(gp)+' pendente</span>':'<span class="tag badge-warn">pendente</span>'):'<span class="tag badge-pos">recebido</span>';
return '<div class="card" style="padding:14px 18px;margin-top:12px">'
+'<div style="display:flex;align-items:center;gap:10px;padding-bottom:10px"><div class="list-ic" style="background:#fff3e0;color:#e08a00">'+svg('terceiros')+'</div><div class="grow"><div style="font-weight:800">'+g.n+'</div><div class="muted small">'+g.items.length+(g.items.length>1?' lançamentos':' lançamento')+'</div></div><div class="right"><div style="font-weight:800">'+fmtMoney(tot)+'</div>'+tag+'</div></div>'
+rows+'</div>';
}).join('');
if(!blocks)blocks='<div class="card" style="padding:18px;margin-top:12px"><span class="muted">Nenhum lançamento nesta visão.</span></div>';
var top='<div class="stat-row"><div class="stat"><span class="muted small">'+(vis==='p'?'A pagar (pendente)':'A receber (pendente)')+'</span><b>'+fmtMoney(pend)+'</b></div><div class="stat"><span class="muted small">'+(vis==='p'?'Pago':'Recebido')+'</span><b class="pos">'+fmtMoney(rec)+'</b></div></div>';
return head('Terceiros','Quem deve para você e a quem você deve.')+chips+sel+top+blocks;
};
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-terok]');
if(!b)return;
var ix=+b.getAttribute('data-terok'),t=state.third[ix];
if(!t)return;
t.ok=!t.ok;
save();
toast(t.ok?(t.dir==='p'?'Marcado como pago':'Marcado como recebido'):'Marcado como pendente');
render();
});
document.addEventListener('change',function(e){
var s=e.target;
if(!s)return;
if(s.id==='terSel'){
var vis=(Q.vis==='dev')?'dev':'rec';
location.hash='#/terceiros?vis='+vis+(s.value?'&pes='+encodeURIComponent(s.value):'');
return;
}
if(s.id==='terAcc'){
var ix=+s.getAttribute('data-ix'),t=state.third[ix];
if(!t)return;
t.acc=s.value;
save();
toast(s.value?'Conta: '+s.value:'Conta removida');
render();
}
});


var VEXCOLS=['#6d5efc','#ff5d8f','#38a3ff','#ffb23f','#12c48b','#9a7bff','#f2546b','#00b8a9','#8b97b3'];
function vexCatCol(n){
if(CATC[n])return CATC[n];
var h=0,i;for(i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%997;
return VEXCOLS[h%VEXCOLS.length];
}
function vexCatFind(n){var c=null;(state.cats||[]).forEach(function(x){if(x.n===n)c=x;});return c;}
function vexNum(s){
if(typeof s==='number')return s;
var x=String(s||'').replace(/[^0-9,.-]/g,'').replace('.','').replace(',','.');
var v=parseFloat(x);
return isNaN(v)?0:v;
}
var VEXW={'Moradia':{'Energia':0.09,'Internet':0.06},'Alimentação':{'Supermercado':0.6,'Restaurante':0.25},'Transporte':{'Combustível':0.55,'Uber':0.25},'Lazer':{'Streaming':0.15,'Viagens':0.35},'Saúde':{'Farmácia':0.3,'Consultas':0.5}};
function vexSplitSubs(cat,total){
var c=vexCatFind(cat);
if(!c||!c.subs.length)return [];
var w=VEXW[cat]||{},subs=c.subs,ws=subs.map(function(s){return w[s]!==undefined?w[s]:null;});
var sum=0,none=0;ws.forEach(function(x){if(x===null)none++;else sum+=x;});
var free=Math.max(0,1-sum),each=none?free/none:0;
var shares=ws.map(function(x){return x===null?each:x;});
var out=[],rest=total;
for(var i=0;i<subs.length;i++){
var val=(i===subs.length-1)?Math.round(rest*100)/100:Math.round(total*shares[i]*100)/100;
if(i!==subs.length-1)rest-=val;
if(val>0.004)out.push({s:subs[i],v:val});
}
return out;
}
(function(){
if(!state.cats||!state.cats.length){
var seed=[['Moradia',['Manutenção','Energia','Internet']],['Alimentação',['Supermercado','Restaurante','Delivery']],['Transporte',['Combustível','Uber','Estacionamento']],['Lazer',['Streaming','Viagens','Bar e restaurantes']],['Saúde',['Farmácia','Consultas','Academia']],['Assinaturas',[]],['Outros',[]]];
state.cats=seed.map(function(s){return {n:s[0],subs:(s[1]||[]).slice()};});
save();
}
var any=false;state.tx.forEach(function(t){if(t.subs&&t.subs.length)any=true;});
if(!any){
state.tx.forEach(function(t){
if(t.t!=='despesa')return;
var sp=vexSplitSubs(t.c,t.v);
if(sp.length)t.subs=sp;
});
save();
}
})();

(function(){
var changed=false;
(state.cats||[]).forEach(function(c){if(!c.t){c.t='despesa';changed=true;}});
var hasRec=false;(state.cats||[]).forEach(function(c){if(c.t==='receita')hasRec=true;});
if(!hasRec){
state.cats.push({n:'Salário',t:'receita',subs:['Salário','Bônus','13º']});
state.cats.push({n:'Outras receitas',t:'receita',subs:['Freelance','Rendimentos','Vendas']});
changed=true;
}
if(changed)save();
})();
function vexCatIcon(n){
var k=String(n||'').toLowerCase();
var T=[['morad','🏠'],['aluguel','🏠'],['alimenta','🍽️'],['mercado','🛒'],['supermerc','🛒'],['transport','🚗'],['carro','🚗'],['lazer','🎬'],['viagem','✈️'],['saúde','💊'],['saude','💊'],['farm','💊'],['educa','🎓'],['assinatur','📺'],['stream','📺'],['salár','💰'],['salar','💰'],['receita','💵'],['freela','💻'],['invest','📈'],['rendimento','📈'],['casa','🏠'],['energia','💡'],['luz','💡'],['água','💧'],['agua','💧'],['pet','🐾'],['roupa','👕'],['moda','👕'],['presente','🎁'],['impost','🧾'],['taxa','🧾'],['cart','💳'],['outros','📦']];
for(var i=0;i<T.length;i++){if(k.indexOf(T[i][0])>=0)return T[i][1];}
return '🏷️';
}
function vexRecSum(n,mes){
var s=0;state.tx.forEach(function(t){if(t.t==='receita'&&t.c===n&&String(t.d).slice(0,7)===mes)s+=t.v;});
return Math.round(s*100)/100;
}
V.categorias=function(){
var mes=state.period;
var h=state.hist[mes];
var cats={};if(h)h.cats.forEach(function(c){cats[c[0]]=c[1];});
var buds={};state.budgets.forEach(function(b){buds[b.n]=b.p;});
function valOf(c){return c.t==='receita'?vexRecSum(c.n,mes):(cats[c.n]||0);}
if(Q.cat){
var c=vexCatFind(Q.cat);
if(c){
var isRec=c.t==='receita';
var v=valOf(c);
var p=isRec?null:buds[c.n];
var col=vexCatCol(c.n);
var sub={};
state.tx.forEach(function(t){
if(t.t!==(isRec?'receita':'despesa')||t.c!==c.n)return;
if(String(t.d).slice(0,7)!==mes)return;
if(t.subs&&t.subs.length){t.subs.forEach(function(s){sub[s.s]=Math.round(((sub[s.s]||0)+s.v)*100)/100;});}
});
var soma=0;c.subs.forEach(function(s){soma+=sub[s]||0;});
var resto=Math.round((v-soma)*100)/100;
var bar=p?('<div class="progress accent" style="margin-top:10px"><i style="width:'+Math.min(100,pctOf(v,p))+'%"></i></div><div class="muted small" style="margin-top:6px">'+pctOf(v,p)+'% de '+fmtMoney(p)+' em '+(MONTHS[+mes.slice(5,7)-1]||'')+(v>p?' · acima do orçamento':'')+'</div>'):(isRec?'':'<div class="muted small" style="margin-top:8px">Sem orçamento definido.</div>');
var rows=c.subs.map(function(s){
var val=sub[s]||0;var pc=v?Math.round(val/v*100):0;
return '<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;align-items:center;gap:10px"><div class="grow"><div style="font-weight:700">'+esc(s)+'</div><div class="muted small">'+pc+'% de '+esc(c.n)+'</div></div><div style="font-weight:800">'+fmtMoney(val)+'</div></div><div class="progress accent" style="margin-top:8px"><i style="width:'+Math.min(100,pc)+'%"></i></div></div>';
}).join('');
if(!c.subs.length)rows='<div class="muted small" style="padding:12px 0;border-top:1px solid var(--line)">Nenhuma subcategoria ainda.</div>';
if(resto>0.009&&c.subs.length)rows+='<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;align-items:center;gap:10px"><div class="grow"><div style="font-weight:700;color:var(--muted)">Sem subcategoria</div><div class="muted small">'+(v?Math.round(resto/v*100):0)+'% de '+esc(c.n)+'</div></div><div style="font-weight:800;color:var(--muted)">'+fmtMoney(resto)+'</div></div></div>';
var card='<div class="card" style="padding:18px"><div style="display:flex;align-items:center;gap:12px"><span style="width:40px;height:40px;border-radius:13px;background:#f1f3fb;color:'+col+';display:flex;align-items:center;justify-content:center;flex:none">'+vexIconSvg(c.ic||vexIconGuess(c.n),22)+'</span><div class="grow" style="font-weight:800;font-size:18px">'+esc(c.n)+'</div><div style="font-weight:800;font-size:18px">'+fmtMoney(v)+'</div></div>'+bar+'</div>';
var mlabel=(MONTHS[+mes.slice(5,7)-1]||'');
var head2='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Por subcategoria</h3><span>'+mlabel+' · vem dos lançamentos</span></div>';
var form='<div style="display:flex;gap:8px;margin-top:12px;align-items:flex-end"><div class="field" style="flex:1"><label>Nova subcategoria de '+esc(c.n)+'</label><input id="newSub" placeholder="Ex.: Internet"></div><button type="button" class="btn btn-primary" data-addsub>Adicionar</button></div>';
var tag=isRec?'<span class="tag badge-pos" style="margin-left:8px">Receita</span>':'';
return head('Categorias',c.n)+'<a href="#/categorias" style="display:inline-block;margin-bottom:10px;font-weight:700;text-decoration:none;color:#6d5efc">← Todas as categorias</a>'+card+head2+'<div class="card" style="padding:0 18px">'+rows+'</div>'+form;
}
}
function rowFor(c){
var v=valOf(c),col=vexCatCol(c.n),p=(c.t==='receita')?null:buds[c.n];
var st=(p&&v)?('<div class="muted small" style="margin-top:3px">'+pctOf(v,p)+'% do orçamento · '+fmtMoney(p)+'</div>'):('<div class="muted small" style="margin-top:3px">'+(c.subs.length?c.subs.length+' subcategoria'+(c.subs.length>1?'s':''):'sem subcategorias')+'</div>');
return '<a class="list-row tap" style="display:flex;text-decoration:none;color:inherit" href="#/categorias?cat='+encodeURIComponent(c.n)+'"><div class="list-ic" style="background:#f1f3fb;color:'+col+'">'+vexIconSvg(c.ic||vexIconGuess(c.n),19)+'</div><div class="grow"><div style="font-weight:700">'+esc(c.n)+'</div>'+st+'</div><div class="right"><div style="font-weight:800">'+fmtMoney(v)+'</div></div></a>';
}
var desps=(state.cats||[]).filter(function(c){return c.t!=='receita';});
var recs=(state.cats||[]).filter(function(c){return c.t==='receita';});
var out=head('Categorias','Toque em uma categoria para ver os gastos por subcategoria.');
if(h)out+='<div class="stat-row"><div class="stat"><span class="muted small">Entradas</span><b class="pos">'+fmtMoney(h.rec)+'</b></div><div class="stat"><span class="muted small">Saídas em '+(MONTHS[+mes.slice(5,7)-1]||'')+'</span><b class="neg">'+fmtMoney(h.desp)+'</b></div></div>';
out+='<div class="sec-title" style="margin-top:14px"><h3 style="font-size:15px;font-weight:800">Receitas</h3><span>'+recs.length+' categorias</span></div>';
out+='<div class="card list" style="padding:0 18px;margin-top:8px">'+(recs.length?recs.map(rowFor).join(''):'<div class="muted small" style="padding:14px 0">Nenhuma categoria de receita.</div>')+'</div>';
out+='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Despesas</h3><span>'+desps.length+' categorias</span></div>';
out+='<div class="card list" style="padding:0 18px;margin-top:8px">'+desps.map(rowFor).join('')+'</div>';
out+='<div style="display:flex;gap:8px;margin-top:14px;align-items:flex-end"><div class="field" style="flex:1"><label>Nova categoria</label><input id="newCat" placeholder="Ex.: Educação"></div><div class="field" style="width:120px"><label>Tipo</label><select id="newCatT"><option value="receita">Receita</option><option value="despesa">Despesa</option></select></div><button type="button" class="btn btn-primary" data-addcat>Adicionar</button></div>';
out+='<div class="field" style="margin-top:12px"><label>Ícone da nova categoria</label><div id="catIcoPick" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-height:170px;overflow:auto;padding:2px;border:1px solid var(--line);border-radius:14px"></div></div>';
setTimeout(function(){if(typeof paintCatIcons==='function')paintCatIcons();},0);
return out;
};
document.addEventListener('click',function(e){
var el=e.target;
if(!el||!el.closest)return;
var t1=el.closest('[data-addcat]');
if(t1){var n=($('newCat')?$('newCat').value:'').trim();if(!n){toast('Digite o nome da categoria');return;}if(vexCatFind(n)){toast('Essa categoria já existe');return;}state.cats.push({n:n,t:($('newCatT')?$('newCatT').value:'despesa'),ic:vexPickIcon||vexIconGuess(n),subs:[]});save();vexPickTouched=false;vexPickIcon='pricetag';toast('Categoria criada');render();return;}
var t2=el.closest('[data-addsub]');
if(t2){var c=vexCatFind(Q.cat),s=($('newSub')?$('newSub').value:'').trim();if(!c)return;if(!s){toast('Digite o nome da subcategoria');return;}if(c.subs.indexOf(s)>=0){toast('Essa subcategoria já existe');return;}c.subs.push(s);save();toast('Subcategoria criada');render();return;}
});
document.addEventListener('keydown',function(e){
if(e.key!=='Enter')return;
var id=e.target&&e.target.id;
if(id==='newCat'||id==='newSub'){
var btn=document.querySelector(id==='newCat'?'[data-addcat]':'[data-addsub]');
if(btn)btn.click();
}
});

(function(){var ch=false;(state.cats||[]).forEach(function(c){if(!c.ic){c.ic=vexIconGuess(c.n);ch=true;}});if(ch)save();})();

var vexPickIcon='pricetag',vexPickTouched=false;
function paintCatIcons(){
var el=document.getElementById('catIcoPick');if(!el||typeof VEXICKEYS==='undefined')return;
var base='padding:9px 0;border-radius:12px;border:1px solid var(--line);background:#fff;color:#4a5b70;display:flex;align-items:center;justify-content:center';
var on='padding:9px 0;border-radius:12px;border:1.5px solid #6d5efc;background:#eef0ff;color:#6d5efc;display:flex;align-items:center;justify-content:center';
el.innerHTML=VEXICKEYS.map(function(k){return '<button type="button" data-pickic="'+k+'" style="'+(k===vexPickIcon?on:base)+'">'+vexIconSvg(k,22)+'</button>';}).join('');
}
document.addEventListener('input',function(e){
if(e.target&&e.target.id==='newCat'&&!vexPickTouched){vexPickIcon=vexIconGuess(e.target.value);paintCatIcons();}
});
document.addEventListener('click',function(e){
var el=e.target&&e.target.closest?e.target.closest('[data-pickic]'):null;
if(el){vexPickIcon=el.getAttribute('data-pickic');vexPickTouched=true;paintCatIcons();return;}
if(e.target&&e.target.closest&&e.target.closest('[data-addcat]')){vexPickTouched=false;vexPickIcon='pricetag';}
},true);
