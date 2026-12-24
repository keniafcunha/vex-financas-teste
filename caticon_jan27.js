(function(){
try{
 if(typeof V==='undefined'||typeof state==='undefined'||!state)return;
 var pick='pricetag',touched=false;
 var _vc=V.categorias;
 function btn(k,cur,attr){
  var on=(k===cur);
  return '<button type="button" '+attr+'="'+k+'" style="padding:9px 0;border-radius:12px;border:1.5px solid '+(on?'#6d5efc':'var(--line)')+';background:'+(on?'#eef0ff':'#fff')+';color:'+(on?'#6d5efc':'#4a5b70')+';display:flex;align-items:center;justify-content:center">'+vexIconSvg(k,22)+'</button>';
 }
 function cx(){return (typeof Q!=='undefined'&&Q&&Q.cat&&typeof vexCatFind==='function')?vexCatFind(Q.cat):null;}
 function paint(){
  if(typeof VEXICKEYS==='undefined'||typeof vexIconSvg!=='function')return;
  var g1=document.getElementById('catIcoPick2');
  if(g1)g1.innerHTML=VEXICKEYS.map(function(k){return btn(k,pick,'data-pickic2');}).join('');
  var g2=document.getElementById('catIcoEdit');
  if(g2){var c=cx();g2.innerHTML=VEXICKEYS.map(function(k){return btn(k,c?c.ic:'','data-edic');}).join('');}
 }
 V.categorias=function(){
  var out=_vc();
  out=out.replace('<div id="catIcoPick"','<div id="catIcoPick2"').replace('data-addcat>','data-addcat2>');
  if(cx()){
   out+='<div class="field" style="margin-top:16px"><label>Ícone da categoria (toque para trocar)</label><div id="catIcoEdit" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;max-height:220px;overflow:auto;padding:2px;border:1px solid var(--line);border-radius:14px"></div></div>';
  }
  setTimeout(paint,0);
  return out;
 };
 document.addEventListener('click',function(e){
  if(!e.target||!e.target.closest)return;
  var b=e.target.closest('[data-pickic2]');
  if(b){pick=b.getAttribute('data-pickic2');touched=true;paint();return;}
  var b2=e.target.closest('[data-edic]');
  if(b2){
   var c=cx();
   if(c){c.ic=b2.getAttribute('data-edic');save();toast('Ícone atualizado');render();}
   return;
  }
  var ad=e.target.closest('[data-addcat2]');
  if(ad){
   var nEl=$('newCat');var n=nEl?nEl.value.trim():'';
   if(!n){toast('Digite o nome da categoria');return;}
   if(typeof vexCatFind==='function'&&vexCatFind(n)){toast('Essa categoria já existe');return;}
   var ty=($('newCatT')?$('newCatT').value:'despesa');
   state.cats.push({n:n,t:ty,ic:pick||(typeof vexIconGuess==='function'?vexIconGuess(n):'pricetag'),subs:[]});
   save();pick='pricetag';touched=false;
   toast('Categoria criada');render();return;
  }
 });
 document.addEventListener('input',function(e){
  if(e.target&&e.target.id==='newCat'&&!touched){pick=(typeof vexIconGuess==='function')?vexIconGuess(e.target.value):pick;paint();}
 });
 document.addEventListener('keydown',function(e){
  if(e.key!=='Enter')return;
  var id=e.target&&e.target.id;
  if(id==='newCat'){var b=document.querySelector('[data-addcat2]');if(b)b.click();}
 });
}catch(e){}
})();