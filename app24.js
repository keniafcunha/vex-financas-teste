function render(){
var raw=(location.hash||'').replace('#/','')||'dashboard';
var qi=raw.indexOf('?');
Q={};
if(qi>=0){
 raw.slice(qi+1).split('&').forEach(function(kv){var pr=kv.split('=');if(pr[0])Q[pr[0]]=decodeURIComponent(pr[1]||'');});
 raw=raw.slice(0,qi);
}
var id=raw||'dashboard',found=null;
PAGES.forEach(function(p){if(p.id===id)found=p;});
if(!found){id='dashboard';found=PAGES[0];}
$('pageTitle').textContent=found.t;
renderNav(id);
content.innerHTML=(V[id]||function(){return '';})();
closeSidebar();
}
function closeSidebar(){sidebar.classList.remove('open');overlay.classList.remove('show');}
$('menuBtn').innerHTML=svg('menu');
$('menuBtn').onclick=function(){sidebar.classList.add('open');overlay.classList.add('show');};
overlay.onclick=closeSidebar;
window.addEventListener('hashchange',render);
var mSel=$('selMonth'),ySel=$('selYear'),i;
for(i=0;i<12;i++){mSel.appendChild(new Option(cap(MONTHS[i]),String(i+1)));}
for(i=2024;i<=2028;i++){ySel.appendChild(new Option(String(i),String(i)));}
var p0=state.period.split('-');
mSel.value=String(+p0[1]);ySel.value=p0[0];
function setPeriod(){var mm=String(mSel.value);if(mm.length<2)mm='0'+mm;state.period=ySel.value+'-'+mm;save();render();}
mSel.onchange=setPeriod;ySel.onchange=setPeriod;
var dlg=$('dlg'),etype='despesa',parcMode='vista';
var acc=$('fAcc');
function fillAcc(){
 var cur=acc.value;
 acc.innerHTML='';
 var og1=document.createElement('optgroup');og1.label='Contas e carteira';
 state.accounts.forEach(function(a){og1.appendChild(new Option(a.n,a.n));});
 acc.appendChild(og1);
 if(etype!=='receita'){
  var og2=document.createElement('optgroup');og2.label='Cartões';
  state.cards.forEach(function(c){og2.appendChild(new Option(c.n,c.n));});
  acc.appendChild(og2);
 }
 var ok=false;
 for(var i=0;i<acc.options.length;i++){if(acc.options[i].value===cur)ok=true;}
 if(ok)acc.value=cur;else acc.selectedIndex=0;
 syncCard();
}
fillAcc();
function isCard(n){var r=false;state.cards.forEach(function(c){if(c.n===n)r=true;});return r;}
function syncCard(){
 var on=isCard(acc.value);
 $('cardOpts').style.display=on?'block':'none';
 if(!on)parcMode='vista';
 syncParc();
}
function syncParc(){
 var on=isCard(acc.value)&&parcMode==='parc';
 $('parcField').style.display=on?'block':'none';
 var val=parseFloat($('fVal').value)||0,n=Math.max(2,parseInt($('fParc').value||'2'));
 $('parcPrev').textContent=(on&&val>0)?('= '+n+'x de '+fmtMoney(val/n)):'';
 var bs=$('segParc').querySelectorAll('.seg-btn');
 for(var j=0;j<bs.length;j++){bs[j].classList.toggle('on',bs[j].getAttribute('data-v')===parcMode);}
}
acc.onchange=syncCard;
$('fVal').oninput=syncParc;
$('fParc').oninput=syncParc;
function setType(v){etype=v;var bs=$('segType').querySelectorAll('.seg-btn');for(var j=0;j<bs.length;j++){bs[j].classList.toggle('on',bs[j].getAttribute('data-v')===v);}fillAcc();}
function openDlg(){$('fDate').value=new Date().toISOString().slice(0,10);syncCard();dlg.showModal();}
var cExpr='';
function calcEval(s){
 var mm={'×':'*','÷':'/','−':'-',',':'.'};
 var t='';
 for(var jj=0;jj<s.length;jj++){var cc=s.charAt(jj);var nc=mm[cc]||cc;if('0123456789+-*/(). '.indexOf(nc)>=0)t+=nc;}
 if(!t.trim())return null;
 try{var r=Function('"use strict";return ('+t+')')();if(typeof r==='number'&&isFinite(r))return r;}catch(e){}
 return null;
}
function calcSync(){
 $('calcExpr').value=cExpr;
 var r=calcEval(cExpr);
 $('calcOut').textContent=r==null?(cExpr?'…':''):('= '+fmtMoney(r));
}
function calcApply(){
 var r=calcEval(cExpr);
 if(r==null){toast('Conta inválida');return;}
 if(r<=0){toast('O valor precisa ser maior que zero');return;}
 $('fVal').value=(Math.round(r*100)/100).toFixed(2);
 calcSync();syncParc();
 $('calcBox').style.display='none';$('calcBtn').textContent='Calculadora';
 toast('Valor aplicado: '+fmtMoney(r));
}
$('calcBtn').onclick=function(){
 var box=$('calcBox'),open=box.style.display==='none';
 box.style.display=open?'block':'none';
 $('calcBtn').textContent=open?'Fechar calculadora':'Calculadora';
 if(open)$('calcExpr').focus();
};
$('calcExpr').addEventListener('input',function(){cExpr=this.value;var r=calcEval(cExpr);$('calcOut').textContent=r==null?(cExpr?'…':''):('= '+fmtMoney(r));});
$('calcExpr').addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();calcApply();}});
document.addEventListener('click',function(e){
 if(e.target.closest('[data-add]'))openDlg();
 var sb=e.target.closest('#segType .seg-btn');
 if(sb)setType(sb.getAttribute('data-v'));
 var pb=e.target.closest('#segParc .seg-btn');
 if(pb){parcMode=pb.getAttribute('data-v');syncParc();}
 var kb=e.target.closest('#calcKeys button');
 if(kb){
  var kk=kb.getAttribute('data-k');
  if(kk==='C')cExpr='';
  else if(kk==='⌫')cExpr=cExpr.slice(0,-1);
  else if(kk==='='){calcApply();return;}
  else cExpr+=kk;
  calcSync();
 }
});
$('dlgX').onclick=function(){dlg.close();};
$('dlgCancel').onclick=function(){dlg.close();};
function resetForm(){
 $('entryForm').reset();setType('despesa');parcMode='vista';
 cExpr='';$('calcExpr').value='';$('calcOut').textContent='';
 $('calcBox').style.display='none';$('calcBtn').textContent='Calculadora';
 syncCard();
}
function addToHist(t){
 var hh=state.hist[t.d.slice(0,7)];
 if(!hh)return;
 if(t.t==='receita'){hh.rec=Math.round((hh.rec+t.v)*100)/100;}
 else{
  hh.desp=Math.round((hh.desp+t.v)*100)/100;
  var hit=false;
  for(var j=0;j<hh.cats.length;j++){if(hh.cats[j][0]===t.c){hh.cats[j][1]=Math.round((hh.cats[j][1]+t.v)*100)/100;hit=true;break;}}
  if(!hit)hh.cats.push([t.c,t.v]);
 }
}
function addMonths(ymd,n){
 var y=+ymd.slice(0,4),m=+ymd.slice(5,7),d=+ymd.slice(8,10);
 var t0=y*12+(m-1)+n;var ny=Math.floor(t0/12),nm=t0%12+1;
 var last=new Date(ny,nm,0).getDate();if(d>last)d=last;
 return ny+'-'+('0'+nm).slice(-2)+'-'+('0'+d).slice(-2);
}
$('entryForm').addEventListener('submit',function(ev){
 ev.preventDefault();
 var val=parseFloat(String($('fVal').value).replace(',','.'));
 if(!val||val<=0){$('fVal').focus();return;}
 var d=$('fDate').value,accName=acc.value,onCard=isCard(accName);
 var total=Math.round(val*100)/100;
 var nParc=(onCard&&parcMode==='parc')?Math.min(48,Math.max(2,parseInt($('fParc').value||'2'))):1;
 var rec=$('fRec').checked;
 var obs=($('fObs').value||'').trim();
 var gid='g'+Date.now()+Math.floor(Math.random()*900+100);
 var nome=$('fDesc').value||'Lançamento';
 if(nParc>1){
  var base=Math.floor(total/nParc*100)/100;
  var last=Math.round((total-base*(nParc-1))*100)/100;
  for(var ii=0;ii<nParc;ii++){
   var ti={d:addMonths(d,ii),n:nome,c:$('fCat').value,a:accName,t:etype,v:(ii===nParc-1?last:base),parc:nParc,parcI:ii+1,grp:gid};
   if(rec)ti.rec=true;if(obs)ti.obs=obs;
   state.tx.unshift(ti);addToHist(ti);
  }
  save();dlg.close();resetForm();toast(nParc+' parcelas de '+fmtMoney(base)+' lançadas ✓');render();return;
 }
 var t={d:d,n:nome,c:$('fCat').value,a:accName,t:etype,v:total};if(obs)t.obs=obs;
 if(onCard)t.parc=1;
 if(rec)t.rec=true;
 state.tx.unshift(t);addToHist(t);
 save();dlg.close();resetForm();toast('Lançamento salvo ✓');render();
});
var tTimer=null;
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(tTimer);tTimer=setTimeout(function(){t.classList.remove('show');},2400);}
var det=$('dlgDet');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function removeTx(i){
 var t=state.tx[i];if(!t)return;
 state.tx.splice(i,1);
 var hh=state.hist[t.d.slice(0,7)];
 if(hh){
  if(t.t==='receita')hh.rec=Math.round((hh.rec-t.v)*100)/100;
  else{hh.desp=Math.round((hh.desp-t.v)*100)/100;
   for(var j=0;j<hh.cats.length;j++){if(hh.cats[j][0]===t.c){hh.cats[j][1]=Math.round((hh.cats[j][1]-t.v)*100)/100;break;}}}
 }
}
function openDet(i){
 var t=state.tx[i];if(!t)return;
 $('detTitle').textContent=t.n;
 var h='<div class="det-val '+(t.t==='receita'?'pos':'neg')+'">'+(t.t==='receita'?'+ ':'- ')+fmtMoney(t.v)+'</div>';
 function kv(k,v){h+='<div class="det-row"><span class="muted">'+k+'</span><b>'+v+'</b></div>';}
 kv('Tipo',t.t==='receita'?'Receita':'Despesa');
 kv('Data',fmtDate(t.d));
 kv('Categoria',esc(t.c));
 kv(isCard(t.a)?'Cartão':'Conta',esc(t.a));
 if(t.parc&&t.parc>1){
  var soma=0,qtd=0;
  state.tx.forEach(function(x){if(x.grp&&x.grp===t.grp){soma+=x.v;qtd++;}});
  kv('Parcelamento','Parcela '+t.parcI+' de '+t.parc+' · '+t.parc+'x de '+fmtMoney(t.v)+(qtd?' · total '+fmtMoney(soma):''));
 }
 if(t.rec)kv('Recorrente','Sim — repete todo mês');
 if(t.pend)kv('Situação','Pendente');
 kv('Observação',t.obs?esc(t.obs):'—');
 $('detBody').innerHTML=h;
 $('detFoot').innerHTML='<button type="button" class="btn btn-ghost" id="detDel" style="color:#f2546b">Excluir'+(t.parc>1?' esta parcela':'')+'</button>'+((t.parc>1&&t.grp)?'<button type="button" class="btn btn-ghost" id="detDelAll" style="color:#f2546b">Excluir todas</button>':'')+'<button type="button" class="btn btn-primary" id="detOk">Fechar</button>';
 $('detDel').onclick=function(){removeTx(i);save();det.close();toast('Lançamento excluído');render();};
 if($('detDelAll'))$('detDelAll').onclick=function(){for(var k=state.tx.length-1;k>=0;k--){if(state.tx[k].grp&&state.tx[k].grp===t.grp)removeTx(k);}save();det.close();toast('Parcelas excluídas');render();};
 $('detOk').onclick=function(){det.close();};
 det.showModal();
}
$('detX').onclick=function(){det.close();};
document.addEventListener('click',function(e){
 var r=e.target.closest('[data-det]');
 if(r)openDet(+r.getAttribute('data-det'));
});
render();







$('fab').onclick=function(){openDlg();};
(function(){
var form=$('entryForm');
var catField=$('fCat').closest('.field');
var row2=catField.closest('.row2');
var dateField=$('fDate').closest('.field');
var accField=$('fAcc').closest('.field');
var grid=document.createElement('div');
grid.style.display='grid';
grid.style.gridTemplateColumns='repeat(2,minmax(0,1fr))';
grid.style.gap='12px';
row2.parentNode.insertBefore(grid,row2);
var subField=document.createElement('div');
subField.className='field';
subField.innerHTML='<label for="subSel">Subcategoria</label><select id="subSel"></select>';
grid.appendChild(dateField);
grid.appendChild(accField);
grid.appendChild(catField);
grid.appendChild(subField);
row2.parentNode.removeChild(row2);
var kids=grid.children;
for(var gi=0;gi<kids.length;gi++){
var f=kids[gi];
f.style.minWidth='0';f.style.overflow='hidden';
var inp=f.querySelector('input,select');
if(inp){inp.style.width='100%';inp.style.minWidth='0';inp.style.maxWidth='100%';inp.style.boxSizing='border-box';}
}
var di=$('fDate');
var dwrap=document.createElement('div');
dwrap.style.cssText='position:relative;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:#fff;height:46px;display:flex;align-items:center;padding:0 12px;box-sizing:border-box;width:100%;max-width:100%;flex:none';
var dtxt=document.createElement('span');
dtxt.style.cssText='font-size:15px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
dwrap.appendChild(dtxt);
dateField.appendChild(dwrap);
dwrap.appendChild(di);
di.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;border:0;padding:0;margin:0;min-width:0;max-width:100%;box-sizing:border-box;font-size:16px;-webkit-appearance:none;appearance:none';
var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function dLabel(v){if(!v)return 'Escolher data';var p=String(v).split('-');if(p.length<3)return v;return (+p[2])+' de '+MN[+p[1]-1]+'. de '+p[0];}
function syncDate(){dtxt.textContent=dLabel(di.value);}
di.addEventListener('change',syncDate);di.addEventListener('input',syncDate);
syncDate();
var wrap=document.createElement('div');
wrap.style.marginTop='4px';
grid.parentNode.insertBefore(wrap,grid.nextSibling);
wrap.innerHTML='<div id="subValBox" style="display:none;background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 14px"><div id="subValName" style="font-size:13px;font-weight:700;color:#33415c;margin-bottom:8px"></div><div style="display:flex;gap:8px"><input id="subVal" inputmode="decimal" placeholder="0,00" style="flex:1;min-width:0;padding:11px 12px;border:1px solid var(--line);border-radius:12px;font:inherit;font-weight:700;text-align:right"><button type="button" class="btn btn-primary" id="subValOk" style="padding:10px 14px;font-size:13px">Incluir</button></div></div><div id="subPicked" style="margin-top:10px"></div><div id="subTot" style="background:#eef0ff;border-radius:16px;padding:12px 14px;margin-top:6px"></div>';
var picked=[];
var dlgCat=document.createElement('dialog');
dlgCat.className='modal';
dlgCat.innerHTML='<div class="modal-head"><h3 id="dlgCatTitle">Nova categoria</h3><button type="button" class="x" id="dlgCatX" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="catType">Tipo</label><select id="catType"><option value="despesa">Despesa</option><option value="receita">Receita</option></select></div><div class="muted small" id="dlgCatCtx"></div><div class="field"><label for="catName">Nome da categoria</label><input id="catName" placeholder="Ex.: Educação"></div><div class="field"><label>Ícone</label><div id="catIconGrid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-height:160px;overflow:auto;padding:2px"></div></div><div class="field"><label for="catSubIn">Subcategorias (opcional)</label><div style="display:flex;gap:8px"><input id="catSubIn" placeholder="Ex.: Cursos" style="flex:1;min-width:0"><button type="button" class="btn btn-soft" id="catSubAdd" style="padding:10px 14px">+</button></div><div id="catSubList" style="margin-top:10px"></div></div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" id="dlgCatCancel">Cancelar</button><button type="button" class="btn btn-primary" id="dlgCatSave">Salvar categoria</button></div>';
document.body.appendChild(dlgCat);
var dlgSub=document.createElement('dialog');
dlgSub.className='modal';
dlgSub.innerHTML='<div class="modal-head"><h3>Nova subcategoria</h3><button type="button" class="x" id="dlgSubX" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="subName">Nome da subcategoria</label><input id="subName" placeholder="Ex.: Acessórios"></div><div class="muted small" id="subCtx"></div></div><div class="modal-foot"><button type="button" class="btn btn-ghost" id="dlgSubCancel">Cancelar</button><button type="button" class="btn btn-primary" id="dlgSubSave">Salvar subcategoria</button></div>';
document.body.appendChild(dlgSub);
var newCatSubs=[];
var chosenIcon='pricetag',iconTouched=false;
function paintIcons(){
var el=$('catIconGrid');if(!el)return;
var base='padding:8px 0;border-radius:12px;border:1px solid var(--line);background:#fff;color:#4a5b70;display:flex;align-items:center;justify-content:center';
var on='padding:8px 0;border-radius:12px;border:1.5px solid #6d5efc;background:#eef0ff;color:#6d5efc;display:flex;align-items:center;justify-content:center';
el.innerHTML=VEXICKEYS.map(function(k){return '<button type="button" data-ic="'+k+'" style="'+(k===chosenIcon?on:base)+'">'+vexIconSvg(k,22)+'</button>';}).join('');
}
$('catName').addEventListener('input',function(){if(!iconTouched){chosenIcon=vexIconGuess($('catName').value);paintIcons();}});
var prevCat='';
function tipo(){return (typeof etype!=='undefined'&&etype==='receita')?'receita':'despesa';}
function catOf(n){
var tp=tipo(),c=null;
(state.cats||[]).forEach(function(x){if(x.n===n&&(x.t||'despesa')===tp)c=x;});
return c;
}
function fillCats(){
var s=$('fCat'),cur=s.value,tp=tipo();
var list=(state.cats||[]).filter(function(c){return (c.t||'despesa')===tp;});
s.innerHTML=list.map(function(c){return '<option value="'+esc(c.n)+'">'+esc(c.n)+'</option>';}).join('')+'<option value="__new">＋ Cadastrar '+(tp==='receita'?'categoria de receita':'categoria')+'...</option>';
if(cur&&catOf(cur))s.value=cur;else s.value=list.length?list[0].n:'';
prevCat=s.value;
}
function fillSubs(){
var c=catOf($('fCat').value);
var list=c?c.subs:[];
picked=picked.filter(function(p){return c&&c.subs.indexOf(p.s)>=0;});
var sel=$('subSel');
sel.innerHTML='<option value="">Selecione...</option>'+list.map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>';}).join('')+'<option value="__new">＋ Cadastrar subcategoria...</option>';
sel.value='';
if($('subValBox'))$('subValBox').style.display='none';
paintPicked();
syncRest();
}
function paintPicked(){
var el=$('subPicked');
if(!picked.length){el.innerHTML='';return;}
el.innerHTML=picked.map(function(p,i){
return '<div style="display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:8px"><span class="grow" style="font-weight:600;font-size:14px">'+esc(p.s)+'</span><b style="font-size:14px">'+fmtMoney(p.v)+'</b><button type="button" data-delsub="'+i+'" style="background:none;border:0;color:#f2546b;font-size:16px;padding:0 4px">×</button></div>';
}).join('');
}
function readSubs(){
var out=[];picked.forEach(function(p){if(p.v>0)out.push({s:p.s,v:Math.round(p.v*100)/100});});
return out;
}
function syncRest(){
var el=$('subTot');if(!el)return;
var val=parseFloat(String($('fVal').value).replace(',','.'))||0;
var sm=0;picked.forEach(function(x){sm+=x.v;});
var rest=Math.round((val-sm)*100)/100;
var neg=rest<-0.005;
function ln(l,v,c){return '<div style="display:flex;justify-content:space-between;padding:3px 0"><span class="muted small">'+l+'</span><b style="font-size:14px'+(c?';color:'+c:'')+'">'+v+'</b></div>';}
el.innerHTML=ln('Total do lançamento',fmtMoney(val))+ln('Distribuído',fmtMoney(sm))+ln(neg?'Excedeu em':'Falta distribuir',fmtMoney(Math.abs(rest)),neg?'#f2546b':(rest<0.005&&sm>0?'#12c48b':''));
}
function paintCatSubs(){
var el=$('catSubList');
el.innerHTML=newCatSubs.map(function(s,i){return '<div style="display:flex;align-items:center;gap:8px;background:#f8f9ff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin-top:6px"><span class="grow" style="font-weight:600;font-size:14px">'+esc(s)+'</span><button type="button" data-delcatsub="'+i+'" style="background:none;border:0;color:#f2546b;font-size:16px;padding:0 4px">×</button></div>';}).join('');
}
function openCatDlg(){
newCatSubs=[];
chosenIcon=tipo()==='receita'?'moneylaw':'pricetag';iconTouched=false;paintIcons();
$('catName').value='';$('catSubIn').value='';paintCatSubs();
$('dlgCatTitle').textContent='Nova categoria';
$('catType').value=tipo();
$('dlgCatCtx').textContent='A categoria e as subcategorias dela ficam no tipo escolhido.';
dlgCat.showModal();
$('catName').focus();
}
function openSubDlg(){
var c=catOf($('fCat').value);if(!c)return;
$('subName').value='';
$('subCtx').textContent='Será criada em '+c.n+'.';
dlgSub.showModal();
$('subName').focus();
}
var subSel=$('subSel');
subSel.addEventListener('change',function(){
var v=subSel.value;
if(v==='__new'){subSel.value='';openSubDlg();return;}
if(!v){$('subValBox').style.display='none';return;}
$('subValName').textContent=v+' — quanto vai nessa subcategoria?';
$('subValBox').style.display='block';
$('subVal').value='';
picked.forEach(function(p){if(p.s===v)$('subVal').value=String(p.v).replace('.',',');});
$('subVal').focus();
});
wrap.addEventListener('click',function(e){
var id=e.target&&e.target.id;
if(id==='subValOk'){
 var s=subSel.value;
 if(!s)return;
 var v=vexNum($('subVal').value);
 if(v<=0){toast('Digite o valor dessa subcategoria');$('subVal').focus();return;}
 var found=false;picked.forEach(function(p){if(p.s===s){p.v=Math.round(v*100)/100;found=true;}});
 if(!found)picked.push({s:s,v:Math.round(v*100)/100});
 fillSubs();
 return;
}
var rm=e.target&&e.target.getAttribute?e.target.getAttribute('data-delsub'):null;
if(rm!==null&&rm!==undefined&&rm!==''){picked.splice(parseInt(rm),1);paintPicked();syncRest();return;}
});
wrap.addEventListener('keydown',function(e){
if(e.key==='Enter'&&e.target&&e.target.id==='subVal'){e.preventDefault();var b=$('subValOk');if(b)b.click();}
});
$('fCat').addEventListener('change',function(){
if($('fCat').value==='__new'){
 $('fCat').value=prevCat;
 openCatDlg();
 return;
}
prevCat=$('fCat').value;
fillSubs();
});
dlgCat.addEventListener('click',function(e){
var id=e.target&&e.target.id;
if(id==='dlgCatX'||id==='dlgCatCancel'){dlgCat.close();return;}
if(id==='catSubAdd'){
 var s=($('catSubIn').value||'').trim();
 if(!s)return;
 if(newCatSubs.indexOf(s)>=0){toast('Essa subcategoria já está na lista');return;}
 newCatSubs.push(s);$('catSubIn').value='';paintCatSubs();$('catSubIn').focus();return;
}
var ic=e.target&&e.target.getAttribute?e.target.getAttribute('data-ic'):null;
if(ic){chosenIcon=ic;iconTouched=true;paintIcons();return;}
var d=e.target&&e.target.getAttribute?e.target.getAttribute('data-delcatsub'):null;
if(d!==null&&d!==undefined&&d!==''){newCatSubs.splice(parseInt(d),1);paintCatSubs();return;}
if(id==='dlgCatSave'){
 var n=($('catName').value||'').trim();
 var tp=($('catType')&&$('catType').value==='receita')?'receita':'despesa';
 if(!n){toast('Digite o nome da categoria');return;}
 var dup=false;(state.cats||[]).forEach(function(c){if(c.n===n&&(c.t||'despesa')===tp)dup=true;});
 if(dup){toast('Essa categoria já existe em '+(tp==='receita'?'receita':'despesa'));return;}
 var pendSub=($('catSubIn').value||'').trim();
 if(pendSub&&newCatSubs.indexOf(pendSub)<0)newCatSubs.push(pendSub);
 state.cats.push({n:n,t:tp,ic:chosenIcon,subs:newCatSubs.slice()});save();
 if(tp!==tipo())setType(tp);
 fillCats();$('fCat').value=n;prevCat=n;fillSubs();
 dlgCat.close();toast('Categoria "'+n+'" criada');render();
}
});
dlgCat.addEventListener('keydown',function(e){
if(e.key!=='Enter')return;
e.preventDefault();
if(e.target&&e.target.id==='catSubIn'){var b=$('catSubAdd');if(b)b.click();}
else{var s2=$('dlgCatSave');if(s2)s2.click();}
});
dlgSub.addEventListener('click',function(e){
var id=e.target&&e.target.id;
if(id==='dlgSubX'||id==='dlgSubCancel'){dlgSub.close();return;}
if(id==='dlgSubSave'){
 var c=catOf($('fCat').value);if(!c)return;
 var s=($('subName').value||'').trim();
 if(!s){toast('Digite o nome da subcategoria');return;}
 if(c.subs.indexOf(s)>=0){toast('Essa subcategoria já existe');return;}
 c.subs.push(s);save();
 dlgSub.close();fillSubs();
 subSel.value=s;subSel.dispatchEvent(new Event('change',{bubbles:true}));
 toast('Subcategoria "'+s+'" criada');render();
}
});
dlgSub.addEventListener('keydown',function(e){
if(e.key==='Enter'){e.preventDefault();var b=$('dlgSubSave');if(b)b.click();}
});
$('fVal').addEventListener('input',syncRest);
fillCats();fillSubs();
var _setType=setType;
setType=function(v){_setType(v);fillCats();fillSubs();};
var _openDlg=openDlg;
openDlg=function(){fillCats();fillSubs();syncDate();_openDlg();};
var _resetForm=resetForm;
resetForm=function(){_resetForm();picked=[];fillSubs();};
var pend=null;var pendLen=-1;
document.addEventListener('submit',function(ev){
if(ev.target!==form)return;
var subs=readSubs();
var val=parseFloat(String($('fVal').value).replace(',','.'))||0;
var sm=0;subs.forEach(function(x){sm+=x.v;});
if(subs.length&&sm>val+0.005){
ev.preventDefault();ev.stopPropagation();
toast('A soma das subcategorias ('+fmtMoney(sm)+') passa do valor do lançamento ('+fmtMoney(val)+').');
return;
}
pend=subs;pendLen=state.tx.length;
},true);
form.addEventListener('submit',function(){
if(!pend||!pend.length)return;
if(state.tx.length<=pendLen)return;
var first=state.tx[0];if(!first)return;
var grp=first.grp;
var list=grp?state.tx.filter(function(x){return x.grp===grp;}):[first];
var gt=0;list.forEach(function(x){gt+=x.v;});
list.forEach(function(x){
var sc=gt?x.v/gt:1;
var made=[],sum=0;
pend.forEach(function(p2){var vv=Math.round(p2.v*sc*100)/100;made.push({s:p2.s,v:vv});sum+=vv;});
if(made.length){
var diff=Math.round((x.v-sum)*100)/100;
if(Math.abs(diff)>=0.01)made[made.length-1].v=Math.round((made[made.length-1].v+diff)*100)/100;
x.subs=made.filter(function(m){return m.v>0.004;});
}
});
save();render();
});
var _openDet=openDet;
openDet=function(i){
_openDet(i);
var t=state.tx[i];
if(!t||!t.subs||!t.subs.length)return;
var body=$('detBody');
var h='<div class="det-row" style="display:block"><span class="muted">Subcategorias</span><div style="margin-top:6px">'+t.subs.map(function(s){return '<div style="display:flex;justify-content:space-between;padding:2px 0"><span>'+esc(s.s)+'</span><b>'+fmtMoney(s.v)+'</b></div>';}).join('')+'</div></div>';
body.innerHTML=body.innerHTML+h;
};
})();
