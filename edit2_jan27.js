(function(){
try{
 if(typeof openDet!=='function'||typeof state==='undefined'||!state)return;
 var oldDlg=document.getElementById('dlgEdit');
 if(oldDlg&&oldDlg.parentNode)oldDlg.parentNode.removeChild(oldDlg);
 var dlg=document.createElement('dialog');
 dlg.className='modal';
 dlg.id='dlgEdit2';
 dlg.innerHTML=('<form id="ed2Form">'
 +'<div class="modal-head"><h3>Editar lançamento</h3><button type="button" class="x" id="ed2X" aria-label="Fechar">×</button></div>'
 +'<div class="modal-body">'
 +'<div class="field"><label for="ed2Type">Tipo</label><select id="ed2Type"><option value="despesa">Despesa</option><option value="receita">Receita</option></select></div>'
 +'<div class="field"><label for="ed2Cat">Categoria</label><select id="ed2Cat"></select></div>'
 +'<div class="field"><label for="ed2Sub">Subcategoria (opcional)</label><select id="ed2Sub"></select></div>'
 +'<div class="field"><label for="ed2Desc">Descrição</label><input id="ed2Desc" placeholder="Descrição"></div>'
 +'<div class="field"><label for="ed2Val">Valor (R$)</label><input id="ed2Val" type="number" step="0.01" min="0.01" inputmode="decimal"></div>'
 +'<div class="field"><label for="ed2Date">Data</label><input id="ed2Date" type="date"></div>'
 +'<div class="field"><label for="ed2Acc">Conta ou cartão</label><select id="ed2Acc"></select></div>'
 +'<div class="field"><label for="ed2Obs">Observação (opcional)</label><textarea id="ed2Obs" rows="2" style="width:100%;resize:vertical;border:1px solid var(--line);border-radius:14px;padding:11px 13px;font:inherit;background:#fff"></textarea></div>'
 +'</div>'
 +'<div class="modal-foot"><button type="button" class="btn btn-ghost" id="ed2Cancel">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div>'
 +'</form>');
 document.body.appendChild(dlg);
 var cur=-1;
 function catOf(n){var r=null;(state.cats||[]).forEach(function(c){if(c.n===n)r=c;});return r;}
 function catOpts(tt){
  var cs=state.cats||[],o='',i;
  for(i=0;i<cs.length;i++){
   var isr=(cs[i].t==='receita');
   if(isr===(tt==='receita')){o+='<option value="'+esc(cs[i].n)+'">'+esc(cs[i].n)+'</option>';}
  }
  return o||'<option value="Outros">Outros</option>';
 }
 function subOpts(cn,sv){
  var c=catOf(cn),o='<option value="">Sem subcategoria</option>',i;
  var L=(c&&c.subs)?c.subs:[];
  for(i=0;i<L.length;i++){o+='<option value="'+esc(L[i])+'">'+esc(L[i])+'</option>';}
  if(sv&&L.indexOf(sv)<0){o+='<option value="'+esc(sv)+'">'+esc(sv)+'</option>';}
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
 function subOf(t){return (t.subs&&t.subs.length===1)?t.subs[0].s:'';}
 function fillSub(){
  $('ed2Sub').innerHTML=subOpts($('ed2Cat').value,'');
  $('ed2Sub').value='';
 }
 function startEdit2(i){
  var t=state.tx[i];if(!t)return;
  cur=i;
  $('ed2Type').value=t.t||'despesa';
  $('ed2Cat').innerHTML=catOpts($('ed2Type').value);
  ensure($('ed2Cat'),t.c);
  $('ed2Sub').innerHTML=subOpts($('ed2Cat').value,subOf(t));
  $('ed2Sub').value=subOf(t);
  $('ed2Desc').value=t.n;
  $('ed2Val').value=t.v;
  $('ed2Date').value=t.d;
  $('ed2Acc').innerHTML=accOpts($('ed2Type').value);
  ensure($('ed2Acc'),t.a);
  $('ed2Obs').value=t.obs||'';
  var dd=$('dlgDet');if(dd&&dd.open)dd.close();
  dlg.showModal();
 }
 $('ed2Type').onchange=function(){
  $('ed2Cat').innerHTML=catOpts(this.value);
  $('ed2Acc').innerHTML=accOpts(this.value);
  fillSub();
 };
 $('ed2Cat').onchange=function(){fillSub();};
 $('ed2X').onclick=function(){dlg.close();};
 $('ed2Cancel').onclick=function(){dlg.close();};
 $('ed2Form').addEventListener('submit',function(ev){
  ev.preventDefault();
  var t=state.tx[cur];if(!t){dlg.close();return;}
  var val=parseFloat(String($('ed2Val').value).replace(',','.'));
  if(!val||val<=0){toast('Informe um valor maior que zero');return;}
  var desc=($('ed2Desc').value||'').trim()||t.n;
  var dt=$('ed2Date').value||t.d;
  var ty=$('ed2Type').value||t.t;
  var cat=$('ed2Cat').value||t.c;
  var sub=$('ed2Sub').value||'';
  var ac=$('ed2Acc').value||t.a;
  var obs=($('ed2Obs').value||'').trim();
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
  if(cat!==t.c)delete nt.subs;
  if(sub){nt.subs=[{s:sub,v:nt.v}];}
  else if(!(t.subs&&t.subs.length>1)){delete nt.subs;}
  state.tx[cur]=nt;
  if(typeof addToHist==='function')addToHist(nt);
  refreshCards();
  save();
  dlg.close();
  toast('Lançamento atualizado ✓');
  render();
 });
 var _od=openDet;
 openDet=function(i){
  _od(i);
  var t=state.tx[i];if(!t)return;
  var f=$('detFoot');if(!f)return;
  var old=$('detEdit');if(old&&old.parentNode)old.parentNode.removeChild(old);
  var b=document.createElement('button');
  b.type='button';b.className='btn btn-soft';b.id='detEdit';b.textContent='Editar';
  f.insertBefore(b,f.firstChild);
  b.onclick=function(){startEdit2(i);};
 };
}catch(e){}
})();