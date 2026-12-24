(function(){
try{
 if(typeof V==='undefined'||!V.contas||V._limwrap)return;
 V._limwrap=1;
 function cardOf(nm){var c=null;(state.cards||[]).forEach(function(x){if(x.n===nm)c=x;});return c;}
 function openLim(nm){
  var c=cardOf(nm);if(!c)return;
  var d=document.createElement('div');
  d.id='limModal';
  d.style.cssText='position:fixed;inset:0;background:rgba(20,15,40,.45);display:flex;align-items:center;justify-content:center;padding:18px;z-index:9999';
  d.innerHTML='<div style="background:#fff;border-radius:18px;padding:18px;width:100%;max-width:360px"><div style="font-weight:800;font-size:16px">Limite do '+esc(nm)+'</div><div class="muted small" style="margin:4px 0 12px">Digite o limite total do cartão.</div><input id="limInp" type="text" inputmode="decimal" value="'+(c.lim>0?String(c.lim).replace('.',','):'')+'" placeholder="0,00" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:12px;font-size:16px"><div style="display:flex;gap:8px;margin-top:14px"><button id="limCancel" class="btn btn-soft" style="flex:1">Cancelar</button><button id="limOk" class="btn btn-primary" style="flex:1">Salvar</button></div></div>';
  document.body.appendChild(d);
  var inp=d.querySelector('#limInp');
  try{inp.focus();}catch(e){}
  d.querySelector('#limCancel').onclick=function(){d.remove();};
  d.querySelector('#limOk').onclick=function(){
   var s=String(inp.value||'').trim();
   if(s.indexOf(',')>=0)s=s.replace(/\./g,'').replace(',','.');
   s=s.replace(/[^0-9.]/g,'');
   var v=parseFloat(s);
   if(!isFinite(v)||v<0){toast('Digite um valor válido');return;}
   c.lim=Math.round(v*100)/100;
   try{save();}catch(e){}
   d.remove();
   if(typeof render==='function'){try{render();}catch(e){}}
   toast('Limite do '+nm+' atualizado');
  };
 }
 var _vc=V.contas;
 V.contas=function(){
  var out=_vc();
  if(!Q||!Q.cartao)return out;
  var nm=Q.cartao,c=cardOf(nm);if(!c)return out;
  var lbl=(c.lim>0?'Alterar limite ('+fmtMoney(c.lim)+')':'Definir limite');
  var btn='<div style="margin-top:12px"><button class="btn btn-soft" data-limedit="'+esc(nm)+'">'+lbl+'</button></div>';
  var re=/vence [^<]*<\/div>/;
  var m=re.exec(out);
  if(!m)return out+btn;
  var at=m.index+m[0].length;
  return out.slice(0,at)+btn+out.slice(at);
 };
 document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-limedit]'):null;
  if(!b)return;
  e.preventDefault();e.stopPropagation();
  openLim(b.getAttribute('data-limedit'));
 },true);
}catch(e){}
})();