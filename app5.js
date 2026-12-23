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
var og1=document.createElement('optgroup');og1.label='Contas';
state.accounts.forEach(function(a){og1.appendChild(new Option(a.n,a.n));});
var og2=document.createElement('optgroup');og2.label='Cartões';
state.cards.forEach(function(c){og2.appendChild(new Option(c.n,c.n));});
acc.appendChild(og1);acc.appendChild(og2);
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
function setType(v){etype=v;var bs=$('segType').querySelectorAll('.seg-btn');for(var j=0;j<bs.length;j++){bs[j].classList.toggle('on',bs[j].getAttribute('data-v')===v);}}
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
$('entryForm').addEventListener('submit',function(ev){
 ev.preventDefault();
 var val=parseFloat(String($('fVal').value).replace(',','.'));
 if(!val||val<=0){$('fVal').focus();return;}
 var d=$('fDate').value,accName=acc.value,onCard=isCard(accName);
 var t={d:d,n:($('fDesc').value||'Lançamento'),c:$('fCat').value,a:accName,t:etype,v:Math.round(val*100)/100};
 if(onCard){if(parcMode==='parc'){t.parc=Math.max(2,parseInt($('fParc').value||'2'));}else{t.parc=1;}}
 if($('fRec').checked)t.rec=true;
 state.tx.unshift(t);
 var hh=state.hist[d.slice(0,7)];
 if(hh){
  if(etype==='receita'){hh.rec=Math.round((hh.rec+t.v)*100)/100;}
  else{
   hh.desp=Math.round((hh.desp+t.v)*100)/100;
   var hit=false;
   for(var j=0;j<hh.cats.length;j++){if(hh.cats[j][0]===t.c){hh.cats[j][1]=Math.round((hh.cats[j][1]+t.v)*100)/100;hit=true;break;}}
   if(!hit)hh.cats.push([t.c,t.v]);
  }
 }
 save();dlg.close();resetForm();toast('Lançamento salvo ✓');render();
});
var tTimer=null;
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(tTimer);tTimer=setTimeout(function(){t.classList.remove('show');},2400);}
render();
