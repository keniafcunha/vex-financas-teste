(function(){
var ADD='<button class="btn btn-soft" data-add>+ Lançamento</button>';
var _vo=V.orcamentos;
V.orcamentos=function(){return _vo().split(ADD).join('');};
})();
