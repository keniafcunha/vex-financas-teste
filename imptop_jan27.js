(function(){
try{
 if(typeof V==='undefined'||typeof state==='undefined'||!state)return;
 if(V._imptop1)return; V._imptop1=1;
 var _vi=V.importacoes;
 V.importacoes=function(){
  var out=String(_vi());
  out=out.replace(/<button[^>]*data-add[^>]*>[^<]*<\/button>/,'');
  return out;
 };
 if((location.hash||'').indexOf('importacoes')>=0){try{render();}catch(e){}}
}catch(e){}
})();