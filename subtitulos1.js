(function(){
var TX=['Quem deve','a quem você deve','Toque em uma categoria','Toque em uma meta','Desafio dos R$ 10.000'];
function hideSub(){
var ps=document.querySelectorAll('.page-head p');
for(var i=0;i<ps.length;i++){
 var tx=(ps[i].textContent||'');
 for(var j=0;j<TX.length;j++){
  if(tx.indexOf(TX[j])>=0){ps[i].style.display='none';break;}
 }
}
}
var mo=new MutationObserver(hideSub);
mo.observe(document.body,{childList:true,subtree:true});
hideSub();
window.addEventListener('hashchange',function(){setTimeout(hideSub,0);});
})();
