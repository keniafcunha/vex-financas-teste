(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(window._terDel27)return;window._terDel27=1;
 var dlg=null;
 function ensureDlg(){
  if(dlg)return dlg;
  dlg=document.createElement('dialog');
  dlg.className='modal';dlg.id='dlgTerDel';
  dlg.innerHTML='<div class="modal-head"><h3>Excluir lançamento</h3><button type="button" class="x" id="tdX" aria-label="Fechar">×</button></div>'
   +'<div class="modal-body" style="padding-bottom:6px"><p id="tdMsg" style="margin:0;font-size:15px;line-height:1.4"></p></div>'
   +'<div style="display:flex;gap:10px;padding:12px 18px 18px"><button type="button" id="tdCancel" class="ghost" style="flex:0 0 auto">Cancelar</button><button type="button" id="tdOk" class="primary" style="flex:1;background:#d63a58;border-color:#d63a58">Excluir</button></div>';
  document.body.appendChild(dlg);
  $('tdX').onclick=function(){dlg.close();};
  $('tdCancel').onclick=function(){dlg.close();};
  $('tdOk').onclick=doDel;
  return dlg;
 }
 function askDel(ix){
  var t=state.third[ix];if(!t)return;
  ensureDlg();
  dlg.dataset.ix=String(ix);
  var isP=t.dir==='p';
  $('tdMsg').textContent=(isP?'Excluir a despesa':'Excluir a receita')+' de '+fmtMoney(t.v)+(t.n?' — '+t.n:'')+'?';
  dlg.showModal();
 }
 function doDel(){
  var ix=+(dlg.dataset.ix||-1);
  var t=state.third[ix];
  if(!t){dlg.close();return;}
  var isP=t.dir==='p';
  state.third.splice(ix,1);
  if(typeof save==='function')save();
  dlg.close();
  location.hash='#/terceiros?vis='+(isP?'dev':'rec');
  if(typeof toast==='function')toast('Lançamento excluído');
  if(typeof render==='function')render();
 }
 function deco(){
  var ct=document.getElementById('content');if(!ct)return;
  var bk=ct.querySelector('[data-terok]');
  if(!bk){return;}
  var ix=bk.getAttribute('data-terok');
  if(!state.third[+ix])return;
  if(ct.querySelector('#terDelBtn'))return;
  var b=document.createElement('button');
  b.type='button';b.className='btn btn-ghost';b.id='terDelBtn';b.textContent='Excluir lançamento';
  b.style.cssText='width:100%;margin-top:10px;color:#d63a58;border:1px solid #d63a58;background:transparent';
  b.onclick=function(e){e.preventDefault();askDel(+ix);};
  var ed=ct.querySelector('#terEditBtn')||bk;
  ed.parentNode.insertBefore(b,ed.nextSibling);
 }
 function observe(){
  var ct=document.getElementById('content');
  if(ct&&!ct.getAttribute('data-tdobs')){
   ct.setAttribute('data-tdobs','1');
   var o=new MutationObserver(function(){try{deco();}catch(e){}});
   o.observe(ct,{childList:true,subtree:true});
  }
 }
 observe();
 window.addEventListener('hashchange',function(){setTimeout(function(){try{observe();deco();}catch(e){}},0);});
 var _r=render;
 render=function(){_r();try{observe();deco();}catch(e){}};
 try{deco();}catch(e){}
}catch(e){}
})();