(function(){
try{
 if(typeof state==='undefined'||!state)return;
 var dlg=null;
 function ensureDlg(){
  if(dlg)return dlg;
  dlg=document.createElement('dialog');
  dlg.className='modal';
  dlg.id='dlgTerEdit';
  dlg.innerHTML='<div class="modal-head"><h3>Editar terceiro</h3><button type="button" class="x" id="teX" aria-label="Fechar">×</button></div>'
   +'<div class="modal-body">'
   +'<div class="field"><label for="teName">Pessoa</label><input id="teName"></div>'
   +'<div class="field"><label for="teDir">Tipo</label><select id="teDir"><option value="r">Receita (vou receber)</option><option value="p">Despesa (vou pagar)</option></select></div>'
   +'<div class="field"><label for="teVal">Valor</label><input id="teVal" inputmode="decimal" placeholder="0,00"></div>'
   +'<div class="field"><label for="teNote">Débito</label><input id="teNote"></div>'
   +'<div class="field"><label for="teAcc">Conta</label><select id="teAcc"></select></div>'
   +'<div class="field"><label for="teCob">Cobrança</label><select id="teCob"><option value="unica">Não recorrente</option><option value="rec">Recorrente (todo mês)</option></select></div>'
   +'<div class="field" id="teParcField"><label for="teParc">Em quantas parcelas</label><input id="teParc" type="number" min="1" max="60" inputmode="numeric" value="1"></div>'
   +'<div class="field"><label for="teDate">Data de recebimento ou pagamento</label><input id="teDate" type="date"></div>'
   +'<label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px"><input type="checkbox" id="teOk" style="width:18px;height:18px"> Já resolvido (recebido ou pago)</label>'
   +'</div>'
   +'<div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" id="teCancel" class="ghost">Cancelar</button><button type="button" id="teSave" class="primary" style="flex:1">Salvar alterações</button></div>';
  document.body.appendChild(dlg);
  $('teX').onclick=function(){dlg.close();};
  $('teCancel').onclick=function(){dlg.close();};
  $('teSave').onclick=saveEdit;
  $('teCob').onchange=function(){$('teParcField').style.display=$('teCob').value==='rec'?'none':'block';};
  return dlg;
 }
 function openEdit(ix){
  var t=state.third[ix];if(!t)return;
  ensureDlg();
  dlg.dataset.ix=String(ix);
  $('teName').value=t.n||'';
  $('teDir').value=t.dir==='p'?'p':'r';
  $('teVal').value=(Number(t.v)||0).toFixed(2).split('.').join(',');
  $('teNote').value=t.note||'';
  $('teAcc').innerHTML=(typeof vexAccOpts==='function')?vexAccOpts(t.acc||''):'<option value="">Selecionar conta</option>';
  $('teCob').value=t.rec?'rec':'unica';
  $('teParc').value=String(t.parc||1);
  $('teDate').value=t.dt||'';
  $('teOk').checked=!!t.ok;
  $('teParcField').style.display=t.rec?'none':'block';
  dlg.showModal();
 }
 function saveEdit(){
  var ix=+(dlg.dataset.ix||-1);
  var t=state.third[ix];if(!t)return;
  var n=$('teName').value.trim();
  var raw=String($('teVal').value).trim();
  var v=(typeof vexNum==='function')?vexNum(raw):parseFloat(raw.split('.').join('').split(',').join('.'));
  if(!n){toast('Informe o nome da pessoa');return;}
  if(!(v>0)){toast('Informe o valor');return;}
  var rec=$('teCob').value==='rec';
  var parc=rec?1:Math.max(1,parseInt($('teParc').value,10)||1);
  var wasOk=!!t.ok;
  t.n=n;t.v=Math.round(v*100)/100;t.note=$('teNote').value.trim();
  t.dir=$('teDir').value==='p'?'p':'r';
  t.acc=$('teAcc').value||'';
  t.rec=rec;t.parc=parc;t.dt=$('teDate').value||'';t.ok=$('teOk').checked;
  if(t.ok){t.paid=parc;}
  else if(wasOk){t.paid=0;}
  else if(rec){t.paid=0;}
  else if((t.paid||0)>=parc){t.paid=0;}
  save();
  dlg.close();
  toast('Terceiro atualizado');
  render();
 }
 function deco(){
  var ct=document.getElementById('content');if(!ct)return;
  var bk=ct.querySelector('[data-terok]');if(!bk)return;
  if(ct.querySelector('#terEditBtn'))return;
  var ix=bk.getAttribute('data-terok');
  var b=document.createElement('button');
  b.type='button';b.className='btn btn-soft';b.id='terEditBtn';b.textContent='Editar terceiro';
  b.style.cssText='width:100%;margin-top:12px';
  b.onclick=function(){openEdit(+ix);};
  bk.parentNode.insertBefore(b,bk);
 }
 function observe(){
  var ct=document.getElementById('content');
  if(ct&&!ct.getAttribute('data-teobs')){
   ct.setAttribute('data-teobs','1');
   var o2=new MutationObserver(function(){try{deco();}catch(e){}});
   o2.observe(ct,{childList:true,subtree:true});
  }
 }
 observe();
 window.addEventListener('hashchange',function(){setTimeout(function(){try{observe();deco();}catch(e){}},0);});
 var _r=render;
 render=function(){_r();try{observe();deco();}catch(e){}};
 try{deco();}catch(e){}
}catch(e){}
})();