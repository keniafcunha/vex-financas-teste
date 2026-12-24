(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27b)return;
 var _vd=V.dashboard;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function isCardAcc(a){
  if(typeof isCard==='function'){try{if(isCard(a))return true;}catch(e){}}
  var f=false;(state.cards||[]).forEach(function(c){if(c&&c.n===a)f=true;});
  return f;
 }
 var CSS='.d27b{display:grid;gap:12px}'
 +'.d27b .pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}'
 +'.d27b .kpi{padding:16px 18px;border-radius:20px;gap:8px}'
 +'.d27b .kpi-ic{width:38px;height:38px;border-radius:12px}'
 +'.d27b .kpi-ic svg{width:19px;height:19px}'
 +'.d27b .kpi-label{font-size:13px}'
 +'.d27b .kpi-val{font-size:24px}'
 +'.d27b .kpi-sub{font-size:11.5px}'
 +'.d27b .big{padding:20px 22px;border-radius:24px}'
 +'.d27b .big .kpi-val{font-size:34px;letter-spacing:-.03em}'
 +'.d27b .big .kpi-ic{width:44px;height:44px;border-radius:14px}'
 +'.d27b .big .kpi-ic svg{width:22px;height:22px}'
 +'.d27b .big .kpi-label{font-size:14px}'
 +'@media(max-width:560px){.d27b{gap:10px}.d27b .pair{gap:10px}'
 +'.d27b .kpi{padding:13px;border-radius:16px;gap:6px}.d27b .kpi-val{font-size:19px}'
 +'.d27b .kpi-label{font-size:11.5px}.d27b .kpi-ic{width:32px;height:32px}'
 +'.d27b .big{padding:18px}.d27b .big .kpi-val{font-size:29px}}';
 if(!document.getElementById('dash27bcss')){var st=document.createElement('style');st.id='dash27bcss';st.textContent=CSS;document.head.appendChild(st);}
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
  var q='mes='+p,pos=resto>=0;
  var g='';
  g+='<div class="wrap">'+kpi('t-teal big','lancamentos','Receita total',fmtMoney(recTotal),'receita do mês + a receber de terceiros','#/lancamentos?tipo=receita&'+q)+'</div>';
  g+='<div class="pair">'+kpi('t-teal','lancamentos','Receita do mês',fmtMoney(recMes),'lançamentos do mês','#/lancamentos?tipo=receita&'+q)
     +kpi('t-amber','terceiros','A receber de terceiros',fmtMoney(recT),nRec+(nRec===1?' pessoa':' pessoas'),'#/terceiros')+'</div>';
  g+='<div class="wrap">'+kpi('t-pink big','cartoes','Despesas totais',fmtMoney(despTotal),'despesas do mês + terceiros','#/lancamentos?tipo=despesa&'+q)+'</div>';
  g+='<div class="pair">'+kpi('t-pink','lancamentos','Despesas do mês',fmtMoney(despMes),'lançamentos do mês','#/lancamentos?tipo=despesa&'+q)
     +kpi('t-sky','cartoes','Despesas do cartão',fmtMoney(despCartao),'cartões do mês','#/contas')+'</div>';
  g+='<div class="wrap">'+kpi(pos?'t-teal big':'t-pink big','relatorios','Resto',fmtMoney(resto),(pos?'sobra do mês':'no vermelho'),'#/relatorios','color:'+(pos?'#0a9a6c':'#d63a58')+';font-weight:800')+'</div>';
  g='<div class="d27b">'+g+'</div>';
  var i1=out.indexOf('<div class="dash27">');
  var i2=out.indexOf('<div class="sec-title">Gráficos');
  if(i1<0||i2<0||i2<i1)return out;
  return out.slice(0,i1)+g+out.slice(i2);
 };
 V._dash27b=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();