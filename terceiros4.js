(function(){
var OPS='+-*/' + String.fromCharCode(215,247) + '()';
function hasOp(s){if(!s)return false;for(var i=0;i<s.length;i++){if(OPS.indexOf(s.charAt(i))>=0)return true;}return false;}
function terNum(s){
s=String(s||'').trim();
if(hasOp(s)){
 var r=(typeof calcEval==='function')?calcEval(s):null;
 if(r!=null)return Math.round(r*100)/100;
 return 0;
}
if(typeof vexNum==='function'){var v=vexNum(s);return v||0;}
return parseFloat(s.split('.').join('').split(',').join('.'))||0;
}
function hint(){
var raw=$('terVal').value||'';
var v=terNum(raw);
var isExpr=hasOp(raw);
var rec=$('terCob').value==='rec';
var n=Math.max(1,parseInt($('terParc').value,10)||1);
var out='';
if(v>0&&isExpr)out='= '+fmtMoney(v);
if(rec){out+=(out?' '+String.fromCharCode(183)+' ':'')+'Cobrado todo mês, sem prazo final.';}
else if(v>0&&n>1){out+=(out?' '+String.fromCharCode(183)+' ':'')+n+'x de '+fmtMoney(v/n);}
else if(v>0){out+=(out?' '+String.fromCharCode(183)+' ':'')+'À vista: '+fmtMoney(v);}
$('terHint').textContent=out;
}
function autoParc(){
if($('terCob').value==='rec')return;
var s=String($('terVal').value||'').trim();
var op=-1;
for(var i=0;i<s.length;i++){
 var c=s.charAt(i);
 if(c==='/'||c===String.fromCharCode(247)){if(op>=0){op=-2;break;}op=i;}
 else if('+-*'+String.fromCharCode(215)+'()'.indexOf(c)>=0){op=-2;break;}
}
if(op>0){
 var b=s.slice(op+1).trim();
 if(!b)return;
 for(var j=0;j<b.length;j++){if('0123456789'.indexOf(b.charAt(j))<0)return;}
 var d=parseInt(b,10);
 if(d>=1&&d<=60)$('terParc').value=String(d);
}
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
