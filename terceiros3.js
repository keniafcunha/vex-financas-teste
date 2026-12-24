(function(){
function terNum(s){
s=String(s||'').trim();
if(/[+*\/×÷()\-]/.test(s)){
 var r=(typeof calcEval==='function')?calcEval(s):null;
 if(r!=null)return Math.round(r*100)/100;
 return 0;
}
if(typeof vexNum==='function'){var v=vexNum(s);return v||0;}
return parseFloat(s.split('.').join('').split(',').join('.'))||0;
}
function hint(){
var v=terNum($('terVal').value);
var isExpr=/[+*\/×÷()\-]/.test($('terVal').value||'');
var rec=$('terCob').value==='rec';
var n=Math.max(1,parseInt($('terParc').value,10)||1);
var out='';
if(v>0&&isExpr)out='= '+fmtMoney(v);
if(rec){out+=(out?' · ':'')+'Cobrado todo mês, sem prazo final.';}
else if(v>0&&n>1){out+=(out?' · ':'')+n+'x de '+fmtMoney(v/n);}
else if(v>0){out+=(out?' · ':'')+'À vista: '+fmtMoney(v);}
$('terHint').textContent=out;
}
function autoParc(){
if($('terCob').value==='rec')return;
var s=String($('terVal').value||'').trim();
var mt=s.match(/^([0-9][0-9.,]*)\s*[\/÷]\s*(\d+)$/);
if(mt){var d=parseInt(mt[2],10);if(d>=1&&d<=60)$('terParc').value=String(d);}
}
function saveTer(){
var n=$('terName').value.trim();
var v=terNum($('terVal').value);
if(!n){toast('Informe o nome da pessoa');return;}
if(!(v>0)){toast('Informe o valor');return;}
var rec=$('terCob').value==='rec';
var parc=rec?1:Math.max(1,parseInt($('terParc').value,10)||1);
state.third.push({n:n,v:Math.round(v*100)/100,note:$('terNote').value.trim(),dir:$('terDir').value,acc:$('terAcc').value||'',ok:$('terOk').checked,rec:rec,parc:parc,paid:$('terOk').checked?parc:0});
save();
var d=document.querySelector('dialog[open]');if(d)d.close();
toast('Terceiro salvo');render();
}
function patch(){
var val=$('terVal');if(!val||val.dataset.vcalc==='1')return;
val.dataset.vcalc='1';
val.type='text';val.setAttribute('inputmode','text');val.placeholder='Ex.: 500 ou 500/5';
val.style.fontSize='17px';
val.addEventListener('input',function(){autoParc();hint();});
$('terParc').addEventListener('input',hint);
$('terCob').addEventListener('change',hint);
var sv=$('terSave');if(sv)sv.onclick=saveTer;
hint();
}
var mo=new MutationObserver(patch);
mo.observe(document.body,{childList:true,subtree:true});
patch();
})();
