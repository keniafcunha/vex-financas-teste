(function(){
var _vc=V.categorias;
var ADD='<button class="btn btn-soft" data-add>+ Lançamento</button>';
V.categorias=function(){return _vc().split(ADD).join('');};
function fixFab(){
var fab=$('fab');if(!fab)return;
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
fab.style.display=(raw==='categorias')?'none':'';
}
fixFab();
if(window.MutationObserver){
var mo=new MutationObserver(function(){fixFab();});
var c=$('content');if(c)mo.observe(c,{childList:true,subtree:false});
}
window.addEventListener('hashchange',function(){setTimeout(fixFab,0);});
})();
