(function(){
try{
 if(typeof state==='undefined'||!state||!state.cards)return;
 if(state.limFix27b)return;
 if(typeof V==='undefined'||!V.contas)return;
 var AV={'Cartão Magalu':0.58,'Itaú Click':72.68};
 function usedOf(c){var s=0;(state.tx||[]).forEach(function(t){if(t&&t.a===c.n&&t.t==='despesa')s+=t.v;});return Math.round(s*100)/100;}
 function openOf(c){var m=String(state.period||'2027-01'),s=0;(state.tx||[]).forEach(function(t){if(t&&t.a===c.n&&t.t==='despesa'&&String(t.d).slice(0,7)===m)s+=t.v;});return Math.round(s*100)/100;}
 (state.cards||[]).forEach(function(c){
  if(!c)return;
  c.open=openOf(c);
  if(Object.prototype.hasOwnProperty.call(AV,c.n))c.lim=Math.round((usedOf(c)+AV[c.n])*100)/100;
 });
 function cardOf(nm){var c=null;(state.cards||[]).forEach(function(x){if(x&&x.n===nm)c=x;});return c;}
 function pct(a,b){if(!b||b<=0)return 0;var r=Math.round(a/b*100);return isFinite(r)?r:0;}
 var _vc=V.contas;
 V.contas=function(){
  var out=_vc();
  if(Q&&Q.cartao){
   var c=cardOf(Q.cartao);
   if(c){
    var used=usedOf(c),lim=c.lim||0,disp=Math.max(0,Math.round((lim-used)*100)/100),pc=lim>0?Math.min(100,pct(used,lim)):0;
    out=out.replace(/(Limite disponível<\/span><b class="pos">)[^<]*(<\/b>)/,function(m,a,b){return a+fmtMoney(disp)+b;});
    if(lim>0){
     out=out.replace(/(<div class="progress accent" style="margin-top:14px"><i style="width:)[0-9.]+(%"><\/i><\/div><div class="muted small" style="margin-top:6px">)[0-9.]+% do limite de [^<]*? · vence /,function(m,a,b){return a+pc+b+pc+'% do limite de '+fmtMoney(lim)+' (comprometido '+fmtMoney(used)+') · vence ';});
    }
   }
   return out;
  }
  var idx=out.indexOf('<div class="grid cols-3">');
  if(idx<0)return out;
  var cards=(state.cards||[]).map(function(c){
   var used=usedOf(c),lim=c.lim||0,av=Math.max(0,Math.round((lim-used)*100)/100),pc=lim>0?Math.min(100,pct(used,lim)):0;
   var h='<a class="card tap" href="#/contas?cartao='+encodeURIComponent(c.n)+'" style="display:block;text-decoration:none;color:inherit">'
    +'<div class="kpi-label" style="color:var(--v)">'+esc(String(c.brand||'').toUpperCase())+'</div>'
    +'<h3 style="font-size:16px;margin:6px 0 14px">'+esc(c.n)+'</h3>'
    +'<div class="muted small">Fatura aberta</div>'
    +'<div style="font-size:22px;font-weight:800;margin:2px 0 12px">'+fmtMoney(c.open)+'</div>';
   if(lim>0){
    h+='<div class="progress accent"><i style="width:'+pc+'%"></i></div>'
     +'<div class="muted small" style="margin-top:6px">'+pc+'% do limite de '+fmtMoney(lim)+'</div>'
     +'<div class="muted small" style="margin-top:4px">Comprometido '+fmtMoney(used)+' · disponível '+fmtMoney(av)+'</div>';
   }else{
    h+='<div class="progress accent"><i style="width:0%"></i></div>'
     +'<div class="muted small" style="margin-top:6px">limite não informado</div>';
   }
   h+='<div style="margin-top:14px"><span class="tag badge-warn">vence '+fmtDate(c.due)+'</span></div></a>';
   return h;
  }).join('');
  return out.slice(0,idx)+'<div class="grid cols-3">'+cards+'</div>';
 };
 state.limFix27b=1;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();