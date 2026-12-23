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
var pp=state.period.split('-');
$('subTitle').textContent='Vex Finanças · '+MONTHS[+pp[1]-1]+' de '+pp[0];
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
var acc=$('fAcc');
state.accounts.forEach(function(a){acc.appendChild(new Option(a.n,a.n));});
state.cards.forEach(function(c){acc.appendChild(new Option(c.n,c.n));});
var dlg=$('dlg'),etype='despesa';
function openDlg(){$('fDate').value=new Date().toISOString().slice(0,10);dlg.showModal();}
$('fab').onclick=openDlg;
document.addEventListener('click',function(e){
if(e.target.closest('[data-add]'))openDlg();
var sb=e.target.closest('#segType .seg-btn');
if(sb){etype=sb.getAttribute('data-v');var bs=$('segType').querySelectorAll('.seg-btn');for(var k=0;k<bs.length;k++){bs[k].classList.toggle('on',bs[k]===sb);}}
});
$('dlgX').onclick=function(){dlg.close();};
$('dlgCancel').onclick=function(){dlg.close();};
function resetSeg(){var bs=$('segType').querySelectorAll('.seg-btn');for(var k=0;k<bs.length;k++){bs[k].classList.toggle('on',bs[k].getAttribute('data-v')==='despesa');}}
$('entryForm').addEventListener('submit',function(ev){
ev.preventDefault();
var val=parseFloat($('fVal').value);
if(!val||val<=0){$('fVal').focus();return;}
var d=$('fDate').value;
var t={d:d,n:($('fDesc').value||'Lançamento'),c:$('fCat').value,a:$('fAcc').value,t:etype,v:Math.round(val*100)/100};
state.tx.unshift(t);
var h=state.hist[d.slice(0,7)];
if(h){
 if(etype==='receita'){h.rec=Math.round((h.rec+t.v)*100)/100;}
 else{
  h.desp=Math.round((h.desp+t.v)*100)/100;
  var hit=false;
  for(var j=0;j<h.cats.length;j++){if(h.cats[j][0]===t.c){h.cats[j][1]=Math.round((h.cats[j][1]+t.v)*100)/100;hit=true;break;}}
  if(!hit)h.cats.push([t.c,t.v]);
 }
}
save();dlg.close();$('entryForm').reset();etype='despesa';resetSeg();toast('Lançamento salvo (demonstração) ✓');render();
});
var tTimer=null;
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(tTimer);tTimer=setTimeout(function(){t.classList.remove('show');},2400);}
render();
