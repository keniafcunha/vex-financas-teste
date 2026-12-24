(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27g)return;
 var _vd=V.dashboard;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function cardNames(){
  var s={};(state.cards||[]).forEach(function(c){if(c&&c.n)s[c.n]=1;});return s;
 }
 function isCardAcc(a,cn){
  if(!a)return false;
  if(cn[a])return true;
  if(typeof isCard==='function'){try{if(isCard(a))return true;}catch(e){}}
  var lc=String(a).toLowerCase();
  if(lc.indexOf('cart')>=0||lc.indexOf('crédito')>=0||lc.indexOf('credito')>=0)return true;
  return false;
 }
 var CSS='.d27g{display:grid;gap:8px}'
 +'.d27g .pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
 +'.d27g .kpi{flex-direction:row;align-items:center;gap:11px;padding:12px 14px;border-radius:18px}'
 +'.d27g .kpi-ic{width:36px;height:36px;border-radius:12px;flex:0 0 auto}'
 +'.d27g .kpi-ic svg{width:18px;height:18px}'
 +'.d27g .kpi-tx{min-width:0;flex:1}'
 +'.d27g .kpi-label{font-size:12.5px;line-height:1.15}'
 +'.d27g .kpi-val{font-size:22px;line-height:1.15;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
 +'.d27g .kpi-sub{font-size:10.5px;line-height:1.2}'
 +'.d27g .big .kpi-ic{width:42px;height:42px;border-radius:14px}'
 +'.d27g .big .kpi-ic svg{width:21px;height:21px}'
 +'.d27g .big .kpi-val{font-size:29px}'
 +'.d27g .pair .kpi{padding:11px 12px;gap:9px}'
 +'.d27g .pair .kpi-ic{width:30px;height:30px;border-radius:10px}'
 +'.d27g .pair .kpi-ic svg{width:15px;height:15px}'
 +'.d27g .pair .kpi-label{font-size:11px}'
 +'.d27g .pair .kpi-val{font-size:17px}'
 +'.d27g .pair .kpi-sub{font-size:9.5px}'
 +'.d27g .blk{margin:4px 2px -2px;font-size:13px;font-weight:800;letter-spacing:.02em}'
 +'@media(max-height:700px){.d27g .big .kpi-val{font-size:25px}.d27g .pair .kpi-sub{display:none}}';
 if(!document.getElementById('dash27gcss')){var st=document.createElement('style');st.id='dash27gcss';st.textContent=CSS;document.head.appendChild(st);}
 function kpi(cls,ic,label,val,sub,href,vs){
  return '<a class="kpi '+cls+'" href="'+href+'"><div class="kpi-ic">'+svg(ic)+'</div>'
   +'<div class="kpi-tx"><div class="kpi-label">'+label+'</div>'
   +'<div class="kpi-val"'+(vs?' style="'+vs+'"':'')+'>'+val+'</div>'
   +'<div class="kpi-sub">'+sub+'</div></div></a>';
 }
 V.dashboard=function(){
  var out=_vd();
  var p=String(state.period||'');
  var h=(state.hist&&state.hist[p])||{rec:0,desp:0};
  var cn=cardNames(),used={};
  var cartoes=(state.cards||[]).length;
  var despCartao=0;
  (state.tx||[]).forEach(function(t){
   if(!t||t.t!=='despesa')return;
   if(String(t.d).slice(0,7)!==p)return;
   if(!isCardAcc(t.a,cn))return;
   despCartao+=t.v;used[t.a]=1;
  });
  Object.keys(used).forEach(function(k){if(!cn[k])cartoes++;});
  var recT=0,despT=0,nRec=0,nDesp=0;
  (state.third||[]).forEach(function(t){
   if(!t)return;
   if(t.dir==='p'){if(!t.ok){despT+=t.v;nDesp++;}}
   else{if(!t.ok){recT+=t.v;nRec++;}}
  });
  despCartao=r2(despCartao);recT=r2(recT);despT=r2(despT);
  var recMes=r2(h.rec);
  var recTotal=r2(recMes+recT);
  var despTotal=r2(despCartao+despT);
  var resto=r2(recTotal-despTotal);
  var pos=resto>=0,q='mes='+p;
  var g='';
  g+='<div class="blk">Receitas</div>';
  g+=kpi('t-teal big','lancamentos','Receita total',fmtMoney(recTotal),'receita do mês + a receber de terceiros','#/lancamentos?tipo=receita&'+q);
  g+='<div class="pair">'+kpi('t-teal','lancamentos','Receita do mês',fmtMoney(recMes),'lançamentos do mês','#/lancamentos?tipo=receita&'+q)
     +kpi('t-amber','terceiros','A receber de terceiros',fmtMoney(recT),nRec+(nRec===1?' pessoa':' pessoas'),'#/terceiros')+'</div>';
  g+='<div class="blk">Despesas</div>';
  g+=kpi('t-pink big','cartoes','Despesas totais',fmtMoney(despTotal),'cartão + terceiros','#/lancamentos?tipo=despesa&'+q);
  g+='<div class="pair">'+kpi('t-pink','cartoes','Despesas do cartão',fmtMoney(despCartao),cartoes+(cartoes===1?' cartão':' cartões'),'#/contas')
     +kpi('t-sky','terceiros','Despesas de terceiros',fmtMoney(despT),nDesp+(nDesp===1?' pessoa':' pessoas'),'#/terceiros')+'</div>';
  g+=kpi(pos?'t-teal big':'t-pink big','relatorios','Resto',fmtMoney(resto),(pos?'sobra do mês':'no vermelho'),'#/relatorios','color:'+(pos?'#0a9a6c':'#d63a58')+';font-weight:800');
  var block='<div class="d27g">'+g+'</div>';
  var i1=out.indexOf('<div class="d27f">');
  var i2=out.indexOf('<div class="sec-title">Gráficos');
  if(i1<0||i2<0||i2<i1)return out;
  return out.slice(0,i1)+block+out.slice(i2);
 };
 V._dash27g=1;
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();