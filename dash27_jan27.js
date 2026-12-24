(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27)return;
 var _vd=V.dashboard;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function isCardAcc(a){
  if(typeof isCard==='function'){try{if(isCard(a))return true;}catch(e){}}
  var f=false;(state.cards||[]).forEach(function(c){if(c&&c.n===a)f=true;});
  return f;
 }
 var CSS='.dash27{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'
 +'.dash27 .kpi{padding:12px;border-radius:16px;gap:6px;min-width:0}'
 +'.dash27 .kpi-ic{width:30px;height:30px;border-radius:10px}'
 +'.dash27 .kpi-ic svg{width:15px;height:15px}'
 +'.dash27 .kpi-label{font-size:11px;line-height:1.2}'
 +'.dash27 .kpi-val{font-size:15px;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
 +'.dash27 .kpi-sub{font-size:10px;line-height:1.2}'
 +'@media(max-width:560px){.dash27{gap:8px}.dash27 .kpi{padding:10px;border-radius:14px;gap:5px}'
 +'.dash27 .kpi-ic{width:26px;height:26px}.dash27 .kpi-val{font-size:12.5px}.dash27 .kpi-label{font-size:10px}}';
 if(!document.getElementById('dash27css')){var st=document.createElement('style');st.id='dash27css';st.textContent=CSS;document.head.appendChild(st);}
 function kpi(cls,ic,label,val,sub,href,vs){
  return '<a class="kpi '+cls+'" href="'+href+'"><div class="kpi-ic">'+svg(ic)+'</div>'
   +'<div class="kpi-label">'+label+'</div>'
   +'<div class="kpi-val"'+(vs?' style="'+vs+'"':'')+'>'+val+'</div>'
   +'<div class="kpi-sub">'+sub+'</div></a>';
 }
 V.dashboard=function(){
  var out=_vd();
  var p=String(state.period||'');
  var h=(state.hist&&state.hist[p])||{rec:0,desp:0};
  var despCartao=0,despFora=0;
  (state.tx||[]).forEach(function(t){
   if(!t||t.t!=='despesa')return;
   if(String(t.d).slice(0,7)!==p)return;
   if(isCardAcc(t.a))despCartao+=t.v;else despFora+=t.v;
  });
  var recT=0,despT=0,nRec=0,nDesp=0;
  (state.third||[]).forEach(function(t){
   if(!t)return;
   if(t.dir==='p'){if(!t.ok){despT+=t.v;nDesp++;}}
   else{if(!t.ok){recT+=t.v;nRec++;}}
  });
  despCartao=r2(despCartao);despFora=r2(despFora);recT=r2(recT);despT=r2(despT);
  var recMes=r2(h.rec);
  var recTotal=r2(recMes+recT);
  var despMes=r2(despCartao+despT+despFora);
  var resto=r2(recTotal-despMes);
  var q='mes='+p;
  var pos=resto>=0;
  var g='';
  g+=kpi('t-teal','lancamentos','Receita total',fmtMoney(recTotal),'terceiros + receita do mês','#/lancamentos?tipo=receita&'+q);
  g+=kpi('t-teal','lancamentos','Receita do mês',fmtMoney(recMes),'lançamentos do mês','#/lancamentos?tipo=receita&'+q);
  g+=kpi('t-amber','terceiros','A receber de terceiros',fmtMoney(recT),nRec+(nRec===1?' pessoa':' pessoas'),'#/terceiros');
  g+=kpi('t-pink','cartoes','Despesas do mês',fmtMoney(despMes),'cartão + terceiros','#/lancamentos?tipo=despesa&'+q);
  g+=kpi('t-pink','cartoes','Despesas de cartão',fmtMoney(despCartao),'cartões do mês','#/contas');
  g+=kpi('t-slate','terceiros','Despesas de terceiros',fmtMoney(despT),nDesp+(nDesp===1?' pessoa':' pessoas'),'#/terceiros');
  g+=kpi(pos?'t-teal':'t-pink','relatorios','Resto',fmtMoney(resto),(pos?'sobra do mês':'no vermelho'),'#/relatorios','color:'+(pos?'#0a9a6c':'#d63a58')+';font-weight:800');
  var i1=out.indexOf('<div class="grid cols-3">');
  if(i1<0)return out;
  var i2=out.indexOf('<div class="sec-title">Gráficos');
  if(i2<0||i2<i1)return out;
  return out.slice(0,i1)+'<div class="dash27">'+g+'</div>'+out.slice(i2);
 };
 V._dash27=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();