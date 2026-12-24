(function(){
try{
 if(typeof openDet!=='function'||typeof state==='undefined'||!state)return;
 var dlg2=document.createElement('dialog');
 dlg2.className='modal';
 dlg2.id='dlgEdit';
 dlg2.innerHTML='<form id="editForm">'
 +'<div class="modal-head"><h3>Editar lançamento</h3><button type="button" class="x" id="edX" aria-label="Fechar">×</button></div>'
 +'<div class="modal-body">'
 +'<div class="field"><label for="edType">Tipo</label><select id="edType"><option value="despesa">Despesa</option><option value="receita">Receita</option></select></div>'
 +'<div class="field"><label for="edDesc">Descrição</label><input id="edDesc" placeholder="Descrição"></div>'
 +'<div class="field"><label for="edVal">Valor (R$)</label><input id="edVal" type="number" step="0.01" min="0.01" inputmode="decimal"></div>'
 +'<div class="field"><label for="edDate">Data</label><input id="edDate" type="date"></div>'
 +'<div class="field"><label for="edCat">Categoria</label><select id="edCat"></select></div>'
 +'<div class="field"><label for="edAcc">Conta ou cartão</label><select id="edAcc"></select></div>'
 +'<div class="field"><label for="edObs">Observação (opcional)</label><textarea id="edObs" rows="2" style="width:100%;resize:vertical;border:1px solid var(--line);border-radius:14px;padding:11px 13px;font:inherit;background:#fff"></textarea></div>'
 +'</div>'
 +'<div class="modal-foot"><button type="button" class="btn btn-ghost" id="edCancel">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div>'
 +'</form>';
 document.body.appendChild(dlg2);
 var cur=-1;
 function catOpts(tt){
  var cs=state.cats||[],o='',i;
  for(i=0;i<cs.length;i++){
   if((cs[i].t==='receita')===(tt==='receita')){o+='<option value="'+esc(cs[i].n)+'">'+esc(cs[i].n)+'</option>';}
  }
  if(!o)o='<option value="Outros">Outros</option>';
  return o;
 }
 function accOpts(tt){
  var o='',i;
  o+='<optgroup label="Contas e carteira">';
  var accs=state.accounts||[];
  for(i=0;i<accs.length;i++){o+='<option value="'+esc(accs[i].n)+'">'+esc(accs[i].n)+'</option>';}
  o+='</optgroup>';
  if(tt!=='receita'){
   o+='<optgroup label="Cartões">';
   var cds=state.cards||[];
   for(i=0;i<cds.length;i++){o+='<option value="'+esc(cds[i].n)+'">'+esc(cds[i].n)+'</option>';}
   o+='</optgroup>';
  }
  return o;
 }
 function ensure(sel,v){
  if(!v)return;
  if(sel.value===v)return;
  var op=document.createElement('option');op.value=v;op.textContent=v;sel.appendChild(op);sel.value=v;
 }
 function histSub(t){
  var hh=state.hist[t.d.slice(0,7)];if(!hh)return;
  if(t.t==='receita'){hh.rec=Math.round((hh.rec-t.v)*100)/100;return;}
  hh.desp=Math.round((hh.desp-t.v)*100)/100;
  var cs=hh.cats||[];
  for(var j=0;j<cs.length;j++){if(cs[j][0]===t.c){cs[j][1]=Math.round((cs[j][1]-t.v)*100)/100;break;}}
 }
 function refreshCards(){
  var i,j,sm,t;
  var cds=state.cards||[];
  for(i=0;i<cds.length;i++){
   sm=0;
   for(j=0;j<state.tx.length;j++){t=state.tx[j];if(t.a===cds[i].n&&t.t==='despesa'){sm+=t.v;}}
   cds[i].open=Math.round(sm*100)/100;
  }
 }
 function startEdit(i){
  var t=state.tx[i];if(!t)return;
  cur=i;
  $('edDesc').value=t.n;
  $('edVal').value=t.v;
  $('edDate').value=t.d;
  $('edType').value=t.t||'despesa';
  $('edCat').innerHTML=catOpts($('edType').value);
  ensure($('edCat'),t.c);
  $('edAcc').innerHTML=accOpts($('edType').value);
  ensure($('edAcc'),t.a);
  $('edObs').value=t.obs||'';
  var dd=$('dlgDet');if(dd&&dd.open)dd.close();
  dlg2.showModal();
 }
 $('edType').onchange=function(){
  $('edCat').innerHTML=catOpts(this.value);
  $('edAcc').innerHTML=accOpts(this.value);
 };
 $('edX').onclick=function(){dlg2.close();};
 $('edCancel').onclick=function(){dlg2.close();};
 $('editForm').addEventListener('submit',function(ev){
  ev.preventDefault();
  var t=state.tx[cur];if(!t){dlg2.close();return;}
  var val=parseFloat(String($('edVal').value).replace(',','.'));
  if(!val||val<=0){toast('Informe um valor maior que zero');return;}
  var desc=($('edDesc').value||'').trim()||t.n;
  var dt=$('edDate').value||t.d;
  var ty=$('edType').value||t.t;
  var cat=$('edCat').value||t.c;
  var ac=$('edAcc').value||t.a;
  var obs=($('edObs').value||'').trim();
  histSub(t);
  var nt={},k;
  for(k in t){nt[k]=t[k];}
  nt.n=desc;
  nt.v=Math.round(val*100)/100;
  nt.d=dt;
  nt.t=ty;
  nt.c=cat;
  nt.a=ac;
  if(obs)nt.obs=obs;else delete nt.obs;
  state.tx[cur]=nt;
  if(typeof addToHist==='function')addToHist(nt);
  refreshCards();
  save();
  dlg2.close();
  toast('Lançamento atualizado ✓');
  render();
 });
 var _od=openDet;
 openDet=function(i){
  _od(i);
  var t=state.tx[i];if(!t)return;
  var f=$('detFoot');if(!f)return;
  if($('detEdit'))return;
  var b=document.createElement('button');
  b.type='button';b.className='btn btn-soft';b.id='detEdit';b.textContent='Editar';
  f.insertBefore(b,f.firstChild);
  b.onclick=function(){startEdit(i);};
 };
}catch(e){}
})();