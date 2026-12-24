(function(){
var ADD='<button class="btn btn-primary" data-add>+ Novo lançamento</button>';
var _vl=V.lancamentos;
V.lancamentos=function(){
var out=_vl();
out=out.split(ADD).join('');
var i=out.indexOf('page-head');
return out;
};
})();
