(function(){
try{
 if(typeof V==='undefined'||!V||typeof V.categorias!=='function')return;
 var _vc=V.categorias;
 var HOST='<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;align-items:center;gap:10px"><div class="grow"><div style="font-weight:700">';
 function cx(){return (typeof Q!=='undefined'&&Q&&Q.cat&&typeof vexCatFind==='function')?vexCatFind(Q.cat):null;}
 V.categorias=function(){
  var out=_vc.apply(this,arguments);
  var c=cx();
  if(!c||!c.subs||!c.subs.length)return out;
  for(var i=0;i<c.subs.length;i++){
   var s=c.subs[i];
   var oldSeg=HOST+esc(s)+'</div>';
   var pos=out.indexOf(oldSeg);
   if(pos<0)continue;
   var newSeg='<div style="padding:12px 0;border-top:1px solid var(--line)"><div style="display:flex;align-items:center;gap:10px"><div class="grow"><div style="display:flex;align-items:center;gap:6px"><div style="font-weight:700">'+esc(s)+'</div><button type="button" data-editsub="'+i+'" style="background:none;border:0;color:#6d5efc;font-weight:700;font-size:12px;padding:2px 4px">renomear</button></div>';
   out=out.slice(0,pos)+newSeg+out.slice(pos+oldSeg.length);
  }
  return out;
 };
 var dlg=null;var curIdx=-1;
 function close(){if(dlg)dlg.style.display='none';curIdx=-1;}
 function build(){
  if(dlg)return;
  dlg=document.createElement('div');
  dlg.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.45);display:none;align-items:center;justify-content:center;z-index:9999;padding:18px';
  dlg.innerHTML='<div style="background:#fff;border-radius:18px;padding:18px;width:100%;max-width:360px"><div style="font-weight:800;font-size:17px;margin-bottom:10px">Renomear subcategoria</div><div class="field"><label>Novo nome</label><input id="subEditIn"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button type="button" class="btn btn-ghost" id="subEditCancel">Cancelar</button><button type="button" class="btn btn-primary" id="subEditOk">Salvar</button></div></div>';
  document.body.appendChild(dlg);
  dlg.addEventListener('click',function(e){if(e.target===dlg)close();});
  dlg.querySelector('#subEditCancel').addEventListener('click',close);
  dlg.querySelector('#subEditOk').addEventListener('click',apply);
  dlg.querySelector('#subEditIn').addEventListener('keydown',function(e){if(e.key==='Enter')apply();});
 }
 function apply(){
  var c=cx();var el=dlg?dlg.querySelector('#subEditIn'):null;
  if(!c||!el||curIdx<0)return;
  var nn=(el.value||'').trim();
  var old=c.subs[curIdx];
  if(!nn){toast('Digite o nome');return;}
  if(nn===old){close();return;}
  if(c.subs.indexOf(nn)>=0){toast('Essa subcategoria já existe');return;}
  c.subs[curIdx]=nn;
  (state.tx||[]).forEach(function(t){if(t.c!==c.n)return;if(t.subs&&t.subs.length)t.subs.forEach(function(s){if(s.s===old)s.s=nn;});});
  save();close();toast('Subcategoria renomeada ✓');render();
 }
 document.addEventListener('click',function(e){
  if(!e.target||!e.target.closest)return;
  var b=e.target.closest('[data-editsub]');
  if(!b)return;
  var c=cx();if(!c)return;
  var ix=parseInt(b.getAttribute('data-editsub'),10);
  if(isNaN(ix)||ix<0||ix>=c.subs.length)return;
  curIdx=ix;build();
  var el=dlg.querySelector('#subEditIn');
  el.value=c.subs[ix];dlg.style.display='flex';el.focus();el.select&&el.select();
 });
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dlg&&dlg.style.display==='flex')close();});
}catch(e){}
})();