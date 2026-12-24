(function(){
var ADD='<button class="btn btn-soft" data-add>+ Lançamento</button>';
var _vl=V.lancamentos;
if(_vl)V.lancamentos=function(){return _vl().split(ADD).join('');};
})();
