(function(){
var per=document.querySelector('.period');
function fix(){
if(!per)return;
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
per.style.display=(raw==='metas')?'none':'';
}
fix();
if(window.MutationObserver&&$('content')){var mo=new MutationObserver(fix);mo.observe($('content'),{childList:true});}
window.addEventListener('hashchange',function(){setTimeout(fix,0);});
})();
