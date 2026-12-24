var VEXICPAL=['#e3ecd6','#eae4f7','#e2ecf6','#fbe5ea','#f7ecd8','#e9e9ee'];
var VEXICBG={};(function(){for(var i=0;i<VEXICKEYS.length;i++){VEXICBG[VEXICKEYS[i]]=VEXICPAL[i%VEXICPAL.length];}})();
function vexIconSvg(k,s){
var key=VEXIC[k]?k:'pricetag';var d=VEXIC[key];var n=s||20;var bg=VEXICBG[key]||'#eae4f7';
return '<svg viewBox="0 0 24 24" width="'+n+'" height="'+n+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:block"><rect x="0" y="0" width="24" height="24" rx="6" fill="'+bg+'"/><g transform="translate(2.6 2.6) scale(0.785)"><path d="'+d+'"/></g></svg>';
}