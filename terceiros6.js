(function(){
function fixDir(){
var s=$('terDir');if(!s||s.dataset.lbl==='1')return;
var o=s.options;if(!o||o.length<2)return;
s.dataset.lbl='1';
for(var i=0;i<o.length;i++){
 if(o[i].value==='r')o[i].textContent='Receita (vou receber)';
 else if(o[i].value==='p')o[i].textContent='Despesa (vou pagar)';
}
}
function fixChips(){
var c=$('content');if(!c)return;
var as=c.querySelectorAll('.filter-chips a');
for(var i=0;i<as.length;i++){
 var a=as[i],tx=(a.textContent||'').trim();
 if(tx==='Me devem')a.textContent='Receitas';
 else if(tx==='Eu devo')a.textContent='Despesas';
}
}
var mo=new MutationObserver(function(){fixDir();fixChips();});
mo.observe(document.body,{childList:true,subtree:true});
fixDir();fixChips();
window.addEventListener('hashchange',function(){setTimeout(fixChips,0);});
})();
