(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27c)return;
 var _vd=V.dashboard;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function isCardAcc(a){
  if(typeof isCard==='function'){try{if(isCard(a))return true;}catch(e){}}
  var f=false;(state.cards||[]).forEach(function(c){if(c&&c.n===a)f=true;});
  return f;
 }
 var CSS='.d27c{display:grid;gap:8px}'
 +'.d27c .pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
 +'.d27c .kpi{flex-direction:row;align-items:center;gap:10px;padding:10px 12px;border-radius:16px}'
 +'.d27c .kpi-ic{width:32px;height:32px;border-radius:11px;flex:0 0 auto}'
 +'.d27c .kpi-ic svg{width:16px;height:16px}'
 +'.d27c .kpi-tx{min-width:0;flex:1}'
 +'.d27c .kpi-label{font-size:11.5px;line-height:1.15}'
 +'.d27c .kpi-val{font-size:19px;line-height:1.15;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
 +'.d27c .kpi-sub{font-size:10px;line-height:1.15}'
 +'.d27c .big{padding:12px 14px}'
 +'.d27c .big .kpi-ic{width:38px;height:38px}'
 +'.d27c .big .kpi-val{font-size:25px}'
 +'.d27c .pair .kpi{padding:9px 10px;gap:8px}'
 +'.d27c .pair .kpi-ic{width:26px;height:26px;border-radius:9px}'
 +'.d27c .pair .kpi-ic svg{width:13px;height:13px}'
 +'.d27c .pair .kpi-label{font-size:10px}'
 +'.d27c .pair .kpi-val{font-size:15px}'
 +'.d27c .pair .kpi-sub{font-size:9px}'
 +'@media(max-height:760px){.d27c{gap:6px}.d27c .big{padding:10px 12px}'
 +'.d27c .big .kpi-val{font-size:22px}.d27c .kpi-sub{display:none}}';
 if(!document.getElementById('dash27ccss')){var st=document.createElement('style');st.id='dash27ccss';st.textContent=CSS;document.head.appendChild(st);}
 function kpi(cls,ic,label,val,sub,href,vs){
  return '<a class="kpi '+cls+'"><div class="kpi-ic">'+svg(ic)+'</div>'
   +'<div class="kpi-tx"><div class="kpi-label">'+label+'</div>'
   +'<div class="kpi-val"'+(vs?' style="'+vs+'"':'')+'>'+val+'</div>'
   +'<div class="kpi-sub">'+sub+'</div></div></a>';
 }
 V.dashboard=function(){
  var out=_vd();
  var p=String(state.period||'');
  var h=(state.hist&&state.hist[p])||{rec:0,desp:0};
  var despCartao=0;
  (state.tx||[]).forEach(function(t){
   if(!t||t.t!=='despesa')return;
   if(String(t.d).slice(0,7)!==p)return;
   if(isCardAcc(t.a))despCartao+=t.v;
  });
  var recT=0,despT=0,nRec=0,nDesp=0;
  (state.third||[]).forEach(function(t){
   if(!t)return;
   if(t.dir==='p'){if(!t.ok){despT+=t.v;nDesp++;}}
   else{if(!t.ok){recT+=t.v;nRec++;}}
  });
  despCartao=r2(despCartao);recT=r2(recT);despT=r2(despT);
  var recMes=r2(h.rec);
  var recTotal=r2(recMes+recT);
  var despMes=r2(h.desp);
  var despTotal=r2(despMes+despT);
  var resto=r2(recTotal-despTotal);
  var pos=resto>=0;
  var g='';
  g+=kpi('t-teal big','lancamentos','Receita total',fmtMoney(recTotal),'receita do mês + a receber de terceiros','#');
  g+='<div class="pair">'+kpi('t-teal','lancamentos','Receita do mês',fmtMoney(recMes),'lançamentos do mês','#')
     +kpi('t-amber','terceiros','A receber de terceiros',fmtMoney(recT),nRec+(nRec===1?' pessoa':' pessoas'),'#')+'</div>';
  g+=kpi('t-pink big','cartoes','Despesas totais',fmtMoney(despTotal),'despesas do mês + terceiros','#');
  g+='<div class="pair">'+kpi('t-pink','lancamentos','Despesas do mês',fmtMoney(despMes),'lançamentos do mês','#')
     +kpi('t-sky','cartoes','Despesas do cartão',fmtMoney(despCartao),'cartões do mês','#')+'</div>';
  g+=kpi(pos?'t-teal big':'t-pink big','relatorios','Resto',fmtMoney(resto),(pos?'sobra do mês':'no vermelho'),'#','color:'+(pos?'#0a9a6c':'#d63a58')+';font-weight:800');
  var block='<div class="d27c">'+g+'</div>';
  var i1=out.indexOf('<div class="d27b">');
  var i2=out.indexOf('<div class="sec-title">Gráficos');
  if(i1<0||i2<0||i2<i1)return out;
  return out.slice(0,i1)+block+out.slice(i2);
 };
 V._dash27c=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();