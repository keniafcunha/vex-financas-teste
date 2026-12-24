(function(){
try{
 if(typeof V==='undefined'||typeof V.dashboard!=='function')return;
 if(V._dash27k)return;V._dash27k=1;
 var _vd=V.dashboard;
 function r2(v){return Math.round((+v||0)*100)/100;}
 function cardNames(){var s={};(state.cards||[]).forEach(function(c){if(c&&c.n)s[c.n]=1;});return s;}
 function isCardAcc(a,cn){if(!a)return false;if(cn[a])return true;try{if(typeof isCard==='function'&&isCard(a))return true;}catch(e){}var lc=String(a).toLowerCase();return lc.indexOf('cart')>=0||lc.indexOf('crédito')>=0||lc.indexOf('credito')>=0;}
 function setv(out,label,val){
  var re=new RegExp('(<div class="kpi-label">'+label+'<\/div><div class="kpi-val"[^>]*>)([^<]*)(<\/div>)');
  return out.replace(re,function(m0,a,b,c){return a+val+c;});
 }
 V.dashboard=function(){
  var out=_vd();
  try{
   if(typeof out!=='string'||out.indexOf('d27g')<0)return out;
   var p=String(state.period||'');
   if(!p)return out;
   var h=(state.hist&&state.hist[p])||{rec:0,desp:0};
   var cn=cardNames(),despCartao=0;
   (state.tx||[]).forEach(function(t){
    if(!t||t.t!=='despesa')return;
    if(String(t.d).slice(0,7)!==p)return;
    if(!isCardAcc(t.a,cn))return;
    despCartao+=Number(t.v)||0;
   });
   var recT=0,despT=0;
   (state.third||[]).forEach(function(t){
    if(!t||t.ok)return;
    var m=t.dt?String(t.dt).slice(0,7):'';
    if(m&&m!==p)return;
    if(t.dir==='p')despT+=Number(t.v)||0;else recT+=Number(t.v)||0;
   });
   despCartao=r2(despCartao);recT=r2(recT);despT=r2(despT);
   var recMes=r2(h.rec||0);
   var recTotal=r2(recMes+recT),despTotal=r2(despCartao+despT),resto=r2(recTotal-despTotal);
   var fm=(typeof fmtMoney==='function')?fmtMoney:function(v){return 'R$ '+v;};
   out=setv(out,'Receita total',fm(recTotal));
   out=setv(out,'A receber de terceiros',fm(recT));
   out=setv(out,'Despesas totais',fm(despTotal));
   out=setv(out,'Despesas de terceiros',fm(despT));
   out=setv(out,'Resto',fm(resto));
  }catch(e){}
  return out;
 };
}catch(e){}
})();