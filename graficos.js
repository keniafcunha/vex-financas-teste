function chartCard(title,sub,right,body){return '<div class="chart-card"><div class="chart-head"><div><h3>'+title+'</h3><div class="chart-sub">'+sub+'</div></div>'+right+'</div>'+body+'</div>';}
function kfmt(v){if(v>=1000){var s=(v/1000).toFixed(1).replace('.',',').replace(',0','');return s+'k';}return String(Math.round(v));}
function chartBars(keys,cur){
var max=1;keys.forEach(function(k){var h=state.hist[k];if(h)max=Math.max(max,h.rec,h.desp);});
var top=max*1.25,W=560,base=198,topY=26,padL=40,padR=8,plotW=W-padL-padR,gw=plotW/keys.length,bw=20,gap=8;
var s='<svg viewBox="0 0 560 244" role="img">';
for(var g=0;g<3;g++){var val=top*(g+1)/3,y=base-(base-topY)*((g+1)/3);
s+='<line x1="'+padL+'" y1="'+y.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+y.toFixed(1)+'" stroke="#eef1f8"/>';
s+='<text x="'+(padL-7)+'" y="'+(y+3.5).toFixed(1)+'" text-anchor="end" font-size="9.5" fill="#9aa7bd">'+kfmt(val)+'</text>';}
s+='<text x="'+(padL-7)+'" y="'+(base+3.5)+'" text-anchor="end" font-size="9.5" fill="#9aa7bd">0</text>';
keys.forEach(function(k,i){
var h=state.hist[k];if(!h)return;
var act=k===cur,x0i=padL+gw*i,cx=x0i+gw/2;
var rH=(base-topY)*h.rec/top,dH=(base-topY)*h.desp/top;
if(act)s+='<rect x="'+(x0i+4).toFixed(1)+'" y="'+(topY-16)+'" width="'+(gw-8).toFixed(1)+'" height="'+(base-topY+40)+'" rx="16" fill="#f4f3ff"/>';
s+='<rect x="'+(cx-bw-gap/2).toFixed(1)+'" y="'+(base-rH).toFixed(1)+'" width="'+bw+'" height="'+rH.toFixed(1)+'" rx="6" fill="'+(act?'#12c48b':'#b3ebd9')+'"/>';
s+='<rect x="'+(cx+gap/2).toFixed(1)+'" y="'+(base-dH).toFixed(1)+'" width="'+bw+'" height="'+dH.toFixed(1)+'" rx="6" fill="'+(act?'#ff5d8f':'#ffc6d7')+'"/>';
s+='<text x="'+(cx-gap/2-bw/2).toFixed(1)+'" y="'+(base-rH-6).toFixed(1)+'" text-anchor="middle" font-size="10" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#0a9a6c':'#86bfa9')+'">'+kfmt(h.rec)+'</text>';
s+='<text x="'+(cx+gap/2+bw/2).toFixed(1)+'" y="'+(base-dH-6).toFixed(1)+'" text-anchor="middle" font-size="10" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#d63a58':'#d9a2b3')+'">'+kfmt(h.desp)+'</text>';
s+='<text x="'+cx.toFixed(1)+'" y="'+(base+24)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MON3[+k.slice(5,7)-1]+'</text>';
});
return s+'</svg>';
}
function chartLine(keys,cur){
var W=560,x0=30,x1=524,yT=66,yB=182,n=keys.length;
var vals=keys.map(function(k){return state.balances[k];}).filter(function(v){return v!=null;});
if(!vals.length)return '<div class="empty">Sem dados.</div>';
var min=Math.min.apply(null,vals),max=Math.max.apply(null,vals);if(max===min)max=min+1;
var co=[];
keys.forEach(function(k,i){var v=state.balances[k];if(v==null)return;var x=x0+(x1-x0)*i/(n-1),y=yB-(yB-yT)*(v-min)/(max-min);co.push({x:x,y:y,v:v,k:k});});
var line=co.map(function(o,i){return (i?'L':'M')+o.x.toFixed(1)+' '+o.y.toFixed(1);}).join(' ');
var area=line+' L'+co[co.length-1].x.toFixed(1)+' '+yB+' L'+co[0].x.toFixed(1)+' '+yB+' Z';
var s='<svg viewBox="0 0 560 236" role="img"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d5efc" stop-opacity=".28"/><stop offset="1" stop-color="#6d5efc" stop-opacity="0"/></linearGradient></defs>';
s+='<path d="'+area+'" fill="url(#ga)"/>';
s+='<path d="'+line+'" fill="none" stroke="#6d5efc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
co.forEach(function(o){
var act=o.k===cur;
s+='<circle cx="'+o.x.toFixed(1)+'" cy="'+o.y.toFixed(1)+'" r="'+(act?6:3.5)+'" fill="'+(act?'#6d5efc':'#fff')+'" stroke="#6d5efc" stroke-width="2.5"/>';
if(act){var px=Math.min(Math.max(o.x-46,4),456);
s+='<rect x="'+px.toFixed(1)+'" y="'+(o.y-40).toFixed(1)+'" width="92" height="24" rx="12" fill="#141b2d"/><text x="'+(px+46).toFixed(1)+'" y="'+(o.y-24).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">'+fmtShort(o.v)+'</text>';}
else s+='<text x="'+Math.min(Math.max(o.x,26),534).toFixed(1)+'" y="'+(o.y-12).toFixed(1)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6b7a93">'+kfmt(o.v)+'</text>';
s+='<text x="'+o.x.toFixed(1)+'" y="'+(yB+26)+'" text-anchor="middle" font-size="12" font-weight="'+(act?'800':'600')+'" fill="'+(act?'#141b2d':'#6b7a93')+'">'+MON3[+o.k.slice(5,7)-1]+'</text>';
});
return s+'</svg>';
}
function donutBlock(cats){
var total=0;cats.forEach(function(c){total+=c[1];});
var C2=2*Math.PI*62,acc=0;
var s='<div class="donut-wrap"><svg viewBox="0 0 200 200" class="donut-svg">';
var labs='';
cats.forEach(function(c){
if(!c[1])return;
var col=CATC[c[0]]||'#8b97b3',len=C2*c[1]/total,frac=c[1]/total;
s+='<circle cx="100" cy="100" r="62" fill="none" stroke="'+col+'" stroke-width="26" stroke-dasharray="'+len.toFixed(2)+' '+(C2-len).toFixed(2)+'" stroke-dashoffset="'+(-acc).toFixed(2)+'" transform="rotate(-90 100 100)"/>';
if(frac>=0.07){var mid=((acc+len/2)/C2)*Math.PI*2-Math.PI/2;labs+='<text x="'+(100+Math.cos(mid)*62).toFixed(1)+'" y="'+(100+Math.sin(mid)*62+4).toFixed(1)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">'+Math.round(frac*100)+'%</text>';}
acc+=len;
});
s+=labs;
s+='<text x="100" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="#6b7a93">despesas</text>';
s+='<text x="100" y="119" text-anchor="middle" font-size="17" font-weight="800" fill="#141b2d">'+fmtShort(total)+'</text></svg>';
var lg='<div class="lg">';
cats.slice().sort(function(a,b){return b[1]-a[1];}).forEach(function(c){
if(!c[1])return;
lg+='<div class="lg-row"><span class="dot" style="background:'+(CATC[c[0]]||'#8b97b3')+'"></span>'+c[0]+'<span class="lg-val">'+fmtMoney(c[1])+' · '+Math.round(c[1]/total*100)+'%</span></div>';
});
lg+='</div>';
return s+lg+'</div>';
}
function budgetList(cats){
var map={};cats.forEach(function(c){map[c[0]]=c[1];});
return state.budgets.map(function(b){
var sp=map[b.n]||0,over=sp>b.p,pc=Math.min(100,Math.round(sp/Math.max(b.p,sp)*100)),real=Math.round(sp/b.p*100);
return '<div class="b-row"><div class="b-top"><div>'+b.n+' <span class="muted" style="font-weight:600">· '+real+'%</span></div><div class="'+(over?'neg':'muted')+'">'+fmtMoney(sp)+' / '+fmtMoney(b.p)+'</div></div><div class="b-track"><div class="b-fill" style="width:'+pc+'%;background:'+(over?'linear-gradient(90deg,#f2546b,#ff8fa3)':(CATC[b.n]||'#6d5efc'))+'"></div></div></div>';
}).join('');
}
function delta(cur,prev,inv){
if(prev==null||!prev)return '';
var d=(cur-prev)/Math.abs(prev)*100,up=d>=0,good=inv?!up:up;
var col=good?'#0a9a6c':'#d63a58';
return '<span style="color:'+col+'">'+(up?'▲':'▼')+' '+Math.abs(d).toFixed(1).replace('.',',')+'%</span> vs '+MON3[+shift(state.period,-1).slice(5,7)-1];
}
function kpi(cls,ic,label,val,sub,href){
return '<a class="kpi '+cls+'" href="'+href+'"><div class="kpi-ic">'+svg(ic)+'</div><div class="kpi-label">'+label+'</div><div class="kpi-val">'+val+'</div><div class="kpi-sub">'+sub+'</div></a>';
}
V.dashboard=function(){
var p=state.period,h=state.hist[p],pm=shift(p,-1),hp=state.hist[pm];
if(!h)return '<div class="empty" style="margin-top:20px">Sem dados demonstrativos para este período. Escolha um mês entre julho e dezembro de 2026 no seletor acima.</div>';
var m=+p.slice(5,7),y=p.slice(0,4);
var saldo=state.balances[p];if(saldo==null){saldo=state.accounts.reduce(function(a,c){return a+c.b;},0);}
var prevSaldo=state.balances[pm];
var faturas=0;state.cards.forEach(function(c){faturas+=c.open;});
var receber=0;state.third.forEach(function(t){receber+=t.v;});
var keys=[];for(var i=-5;i<=0;i++)keys.push(shift(p,i));
var q='mes='+p;
var kpis=kpi('t-violet','contas','Saldo total disponível',fmtMoney(saldo),delta(saldo,prevSaldo),'#/contas')
+kpi('t-teal','lancamentos','Receitas do mês',fmtMoney(h.rec),delta(h.rec,hp?hp.rec:null),'#/lancamentos?tipo=receita&'+q)
+kpi('t-pink','cartoes','Despesas do mês',fmtMoney(h.desp),delta(h.desp,hp?hp.desp:null,true),'#/lancamentos?tipo=despesa&'+q)
+kpi('t-sky','cartoes','Faturas abertas',fmtMoney(faturas),state.cards.length+' cartões','#/cartoes')
+kpi('t-amber','terceiros','A receber de terceiros',fmtMoney(receber),state.third.length+' pessoas','#/terceiros')
+kpi('t-slate','orcamentos','Despesas pendentes',fmtMoney(h.pend),'a confirmar','#/lancamentos?tipo=pendente&'+q);
var leg='<div class="legend-top"><span><i style="background:#12c48b"></i>Receitas</span><span><i style="background:#ff5d8f"></i>Despesas</span></div>';
var due=state.upcoming.slice().sort(function(a,b){return a.d.localeCompare(b.d);}).map(function(u){
var days=Math.round((new Date(u.d+'T12:00:00')-new Date())/86400000);
var tag=days<0?'<span class="tag badge-neg">vencido</span>':(days===0?'<span class="tag badge-warn">hoje</span>':(days<=7?'<span class="tag badge-warn">em '+days+' dias</span>':'<span class="tag">em '+days+' dias</span>'));
return '<div class="list-row"><div class="d-chip"><div><div style="font-size:16px;font-weight:800">'+u.d.slice(8,10)+'</div><div style="font-size:10px;font-weight:700;color:var(--muted);text-transform:uppercase">'+MON3[+u.d.slice(5,7)-1]+'</div></div></div><div class="grow"><div style="font-weight:700">'+u.n+'</div><div class="muted small">'+u.k+'</div></div><div class="right"><div style="font-weight:800">'+fmtMoney(u.v)+'</div>'+tag+'</div></div>';
}).join('');
var txs=state.tx.filter(function(t){return t.d.slice(0,7)===p;}).sort(function(a,b){return b.d.localeCompare(a.d);});
var txRows=txs.length?txs.slice(0,6).map(function(t){
var col=CATC[t.c]||'#8b97b3',rec=t.t==='receita';
return '<div class="list-row"><div class="list-ic" style="background:'+col+'22;color:'+col+'">'+svg('lancamentos')+'</div><div class="grow"><div style="font-weight:700">'+t.n+'</div><div class="muted small">'+t.c+' · '+t.a+'</div></div><div class="right"><div class="'+(rec?'pos':'neg')+'" style="font-weight:800">'+(rec?'+ ':'- ')+fmtMoney(t.v)+'</div><div class="muted small">'+fmtDate(t.d)+'</div></div></div>';
}).join(''):'<div class="empty">Sem lançamentos demonstrativos neste mês.</div>';
var cardRows=state.cards.map(function(c){
var pc=pctOf(c.open,c.lim);
return '<div class="list-row"><div class="list-ic" style="background:#eaf5ff;color:#2f8ce0">'+svg('cartoes')+'</div><div class="grow"><div style="font-weight:700">'+c.n+'</div><div class="progress accent" style="margin-top:6px"><i style="width:'+pc+'%"></i></div><div class="muted small" style="margin-top:5px">'+pc+'% do limite de '+fmtMoney(c.lim)+'</div></div><div class="right"><div style="font-weight:800">'+fmtMoney(c.open)+'</div><span class="tag badge-warn">vence '+fmtDate(c.due)+'</span></div></div>';
}).join('');
var goalRows=state.goals.map(function(g){
var pc=pctOf(g.s,g.t);
return '<div style="padding:11px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:10px;font-weight:700;font-size:13.5px"><div>'+g.n+'</div><div class="muted">'+pc+'%</div></div><div class="progress accent" style="margin:8px 0 6px"><i style="width:'+pc+'%"></i></div><div class="muted small">'+fmtMoney(g.s)+' de '+fmtMoney(g.t)+'</div></div>';
}).join('');
return heroBlock(h,m,y)+'<div class="sec-title">Visão geral <span>'+MONTHS[m-1]+' de '+y+'</span></div>'
+'<div class="grid cols-3">'+kpis+'</div>'
+'<div class="sec-title">Gráficos</div>'
+'<div class="grid cols-2">'
+chartCard('Receitas vs Despesas','últimos 6 meses',leg,chartBars(keys,p))
+chartCard('Evolução do saldo','saldo ao fim de cada mês','',chartLine(keys,p))
+chartCard('Despesas por categoria',MONTHS[m-1]+' de '+y,'',donutBlock(h.cats))
+chartCard('Orçamento planejado vs realizado','planejado x gasto no mês','',budgetList(h.cats))
+'</div>'
+'<div class="sec-title">Em dia</div>'
+'<div class="grid cols-2">'
+'<div class="chart-card"><div class="chart-head"><div><h3>Próximos vencimentos</h3><div class="chart-sub">faturas e contas</div></div></div><div class="list">'+due+'</div></div>'
+'<div class="chart-card"><div class="chart-head"><div><h3>Últimos lançamentos</h3><div class="chart-sub">'+MONTHS[m-1]+' de '+y+'</div></div></div><div class="list">'+txRows+'</div><a class="btn btn-soft" style="margin-top:12px" href="#/lancamentos?'+q+'">Ver todos</a></div>'
+'</div>'
+'<div class="grid cols-2" style="margin-top:16px">'
+'<div class="chart-card"><div class="chart-head"><div><h3>Cartões — faturas a vencer</h3><div class="chart-sub">limite usado e vencimento</div></div></div><div class="list">'+cardRows+'</div></div>'
+'<div class="chart-card"><div class="chart-head"><div><h3>Progresso das metas</h3><div class="chart-sub">quanto falta para cada objetivo</div></div></div>'+goalRows+'<a class="btn btn-soft" style="margin-top:10px" href="#/metas">Ver metas</a></div>'
+'</div>';
};

function heroBlock(h,m,y){
var s=h.rec-h.desp;
var txt=s>=0?('Você está no azul: sobraram '+fmtMoney(s)+' neste mês.'):('As despesas passaram das receitas em '+fmtMoney(-s)+'.');
return '<div class="card" style="background:linear-gradient(120deg,#6d5efc,#9a7bff 42%,#ff5d8f);color:#fff;border:none;box-shadow:0 14px 30px rgba(109,94,252,.28)"><div style="font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.85">'+MONTHS[m-1]+' de '+y+'</div><div style="font-size:22px;font-weight:800;margin:6px 0">Olá, Kenia 👋</div><div style="font-size:13.5px;opacity:.95;max-width:520px">'+txt+'</div></div>';
}
