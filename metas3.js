(function(){
var _vm=V.metas;
var ADD='<button class="btn btn-soft" data-add>+ Lançamento</button>';
V.metas=function(){return _vm().split(ADD).join('');};
var fab=$('fab');
if(fab)fab.onclick=function(){
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
if(raw==='metas'){vexOpenGoal(-1);return;}
openDlg();
};
})();
