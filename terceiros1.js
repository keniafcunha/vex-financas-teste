(function(){
var _vt=V.terceiros;
var ADD='<button class="btn btn-soft" data-add>+ Lançamento</button>';
V.terceiros=function(){return _vt().split(ADD).join('');};
var td=null;
function openTer(){
if(!td){
td=document.createElement('dialog');td.className='modal';
td.innerHTML='<div class="modal-head"><h3>Novo terceiro</h3><button type="button" class="x" id="terX" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="terName">Pessoa</label><input id="terName" placeholder="Ex.: Marina, Pedro, Carla"></div><div class="field"><label for="terDir">Tipo</label><select id="terDir"><option value="r">Me deve (vou receber)</option><option value="p">Eu devo (vou pagar)</option></select></div><div class="field"><label for="terVal">Valor</label><input id="terVal" inputmode="decimal" placeholder="0,00"></div><div class="field"><label for="terNote">Débito</label><input id="terNote" placeholder="Ex.: jantar dividido, empréstimo"></div><div class="field"><label for="terAcc">Conta</label><select id="terAcc"></select></div><label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px"><input type="checkbox" id="terOk" style="width:18px;height:18px"> Já resolvido (recebido ou pago)</label></div><div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" id="terCancel" class="ghost" style="flex:0 0 auto">Cancelar</button><button type="button" id="terSave" class="primary" style="flex:1">Salvar terceiro</button></div>';
document.body.appendChild(td);
$('terX').onclick=function(){td.close();};
$('terCancel').onclick=function(){td.close();};
$('terSave').onclick=terSaveGoal;
}
$('terAcc').innerHTML=vexAccOpts('');
$('terName').value='';$('terVal').value='';$('terNote').value='';$('terDir').value='r';$('terOk').checked=false;
td.showModal();
}
function terSaveGoal(){
var n=$('terName').value.trim();
var raw=String($('terVal').value).trim().split('.').join('').split(',').join('.');
var v=parseFloat(raw);
if(!n){toast('Informe o nome da pessoa');return;}
if(!(v>0)){toast('Informe o valor');return;}
state.third.push({n:n,v:v,note:$('terNote').value.trim(),dir:$('terDir').value,acc:$('terAcc').value||'',ok:$('terOk').checked});
save();td.close();toast('Terceiro salvo');render();
}
var fab=$('fab');
if(fab)fab.onclick=function(){
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
if(raw==='metas'){vexOpenGoal(-1);return;}
if(raw==='terceiros'){if(location.hash.indexOf('ter=')>=0){location.hash='#/terceiros';}openTer();return;}
openDlg();
};
})();
