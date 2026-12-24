(function(){
function hideSub(){
var ps=document.querySelectorAll('.page-head p');
for(var i=0;i<ps.length;i++){
 var tx=(ps[i].textContent||'');
 if(tx.indexOf('Quem deve')>=0||tx.indexOf('a quem você deve')>=0)ps[i].style.display='none';
}
}
var mo=new MutationObserver(hideSub);
mo.observe(document.body,{childList:true,subtree:true});
hideSub();
window.addEventListener('hashchange',function(){setTimeout(hideSub,0);});
})();
