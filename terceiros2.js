(function(){
var td=null;
function openTer(){
if(!td){
td=document.createElement('dialog');td.className='modal';
td.innerHTML='<div class="modal-head"><h3>Novo terceiro</h3><button type="button" class="x" id="terX" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="terName">Pessoa</label><input id="terName" placeholder="Ex.: Marina, Pedro, Carla"></div><div class="field"><label for="terDir">Tipo</label><select id="terDir"><option value="r">Me deve (vou receber)</option><option value="p">Eu devo (vou pagar)</option></select></div><div class="field"><label for="terVal">Valor</label><input id="terVal" inputmode="decimal" placeholder="0,00"></div><div class="field"><label for="terNote">Débito</label><input id="terNote" placeholder="Ex.: jantar dividido, compra no cartão"></div><div class="field"><label for="terAcc">Conta</label><select id="terAcc"></select></div><div class="field"><label for="terCob">Cobrança</label><select id="terCob"><option value="unica">Não recorrente</option><option value="rec">Recorrente (todo mês)</option></select></div><div class="field" id="terParcField"><label for="terParc">Em quantas parcelas</label><input id="terParc" type="number" min="1" max="60" inputmode="numeric" value="1"></div><div class="muted small" id="terHint" style="margin:-4px 0 6px"></div><label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px"><input type="checkbox" id="terOk" style="width:18px;height:18px"> Já resolvido (recebido ou pago)</label></div><div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" id="terCancel" class="ghost">Cancelar</button><button type="button" id="terSave" class="primary" style="flex:1">Salvar terceiro</button></div>';
document.body.appendChild(td);
$('terX').onclick=function(){td.close();};
$('terCancel').onclick=function(){td.close();};
$('terSave').onclick=saveTer;
$('terCob').onchange=syncTer;
$('terVal').oninput=syncTer;
$('terParc').oninput=syncTer;
}
$('terAcc').innerHTML=vexAccOpts('');
$('terName').value='';$('terVal').value='';$('terNote').value='';$('terDir').value='r';$('terOk').checked=false;
$('terCob').value='rec';$('terParc').value='1';
syncTer();
td.showModal();
}
function syncTer(){
var rec=$('terCob').value==='rec';
$('terParcField').style.display=rec?'none':'block';
var hint='';
if(rec){hint='Cobrado todo mês, sem prazo final.';}
else{
var raw=String($('terVal').value).trim().split('.').join('').split(',').join('.');
var v=parseFloat(raw)||0;var n=Math.max(1,parseInt($('terParc').value,10)||1);
if(v>0&&n>1)hint=n+'x de '+fmtMoney(v/n);
else if(v>0)hint='À vista: '+fmtMoney(v);
}
$('terHint').textContent=hint;
}
function saveTer(){
var n=$('terName').value.trim();
var raw=String($('terVal').value).trim().split('.').join('').split(',').join('.');
var v=parseFloat(raw);
if(!n){toast('Informe o nome da pessoa');return;}
if(!(v>0)){toast('Informe o valor');return;}
var rec=$('terCob').value==='rec';
var parc=rec?1:Math.max(1,parseInt($('terParc').value,10)||1);
state.third.push({n:n,v:v,note:$('terNote').value.trim(),dir:$('terDir').value,acc:$('terAcc').value||'',ok:$('terOk').checked,rec:rec,parc:parc,paid:$('terOk').checked?parc:0});
save();td.close();toast('Terceiro salvo');render();
}
var _vts=vexThirdStatus;
vexThirdStatus=function(x){
if(x.rec)return x.ok?'<span class="tag badge-pos">recorrente · resolvido</span>':'<span class="tag badge-warn">recorrente · pendente</span>';
if(x.parc&&x.parc>1){
var paid=x.ok?x.parc:(x.paid||0);
if(paid>=x.parc)return '<span class="tag badge-pos">pago · '+x.parc+' de '+x.parc+'</span>';
return '<span class="tag badge-warn">'+paid+' de '+x.parc+'</span>';
}
return _vts(x);
};
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-terok]');
if(!b)return;
var t=state.third[+b.getAttribute('data-terok')];if(!t)return;
if(t.rec||!t.parc||t.parc<2)return;
e.preventDefault();e.stopPropagation();
if(t.ok){t.ok=false;t.paid=0;toast('Parcelas reabertas');}
else{t.paid=(t.paid||0)+1;if(t.paid>=t.parc){t.paid=t.parc;t.ok=true;toast('Parcela final registrada');}else toast('Parcela '+t.paid+' de '+t.parc+' registrada');}
save();render();
},true);
function patchDetail(){
var b=document.querySelector('[data-terok]');if(!b)return;
var t=state.third[+b.getAttribute('data-terok')];if(!t)return;
if(t.rec||!t.parc||t.parc<2)return;
var paid=t.paid||0;
b.textContent=t.ok?'Reabrir parcelas':('Registrar parcela '+(paid+1)+' de '+t.parc);
}
if(window.MutationObserver&&$('content')){var mo=new MutationObserver(patchDetail);mo.observe($('content'),{childList:true});}
window.addEventListener('hashchange',function(){setTimeout(patchDetail,0);});
var fab=$('fab');
if(fab)fab.onclick=function(){
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
if(raw==='metas'){vexOpenGoal(-1);return;}
if(raw==='terceiros'){if(location.hash.indexOf('ter=')>=0){location.hash='#/terceiros';}openTer();return;}
openDlg();
};
})();
