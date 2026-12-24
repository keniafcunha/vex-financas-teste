(function(){
try{
 if(typeof V==='undefined'||typeof state==='undefined'||!state)return;
 function findCat(n){var r=null;(state.cats||[]).forEach(function(c){if(c.n===n)r=c;});return r;}
 function delCat(n){
  var c=findCat(n);if(!c)return;
  if(!window.confirm('Excluir a categoria "'+n+'"? Os lançamentos já lançados continuam existindo com esse nome.'))return;
  state.cats=(state.cats||[]).filter(function(x){return x!==c;});
  if(state.budgets)state.budgets=state.budgets.filter(function(b){return b.n!==n;});
  save();
  if(typeof toast==='function')toast('Categoria "'+n+'" excluída');
  if(typeof Q!=='undefined'&&Q&&Q.cat){location.hash='#/categorias';}
  render();
 }
 var _vc=V.categorias;
 V.categorias=function(){
  var out=_vc();
  if(typeof Q!=='undefined'&&Q&&Q.cat){
   out+='<div style="margin-top:16px"><button type="button" class="btn btn-ghost" data-delcat="'+esc(Q.cat)+'" style="color:#f2546b;width:100%">Excluir categoria</button></div>';
  }
  return out;
 };
 document.addEventListener('click',function(e){
  if(!e.target||!e.target.closest)return;
  var b=e.target.closest('[data-delcat]');
  if(b){e.preventDefault();delCat(b.getAttribute('data-delcat'));return;}
  var x=e.target.closest('[data-delcatx]');
  if(x){e.preventDefault();delCat(x.getAttribute('data-delcatx'));return;}
 });
 function deco(){
  var h=location.hash||'';
  if(h.indexOf('#/categorias')!==0)return;
  if(h.indexOf('cat=')>=0)return;
  var ct=document.getElementById('content');if(!ct)return;
  var rows=ct.querySelectorAll('a.list-row');
  for(var i=0;i<rows.length;i++){
   var a=rows[i];
   if(a.getAttribute('data-deco'))continue;
   var m=(a.getAttribute('href')||'').match(/cat=([^&]+)/);
   if(!m)continue;
   var name=decodeURIComponent(m[1]);
   a.setAttribute('data-deco','1');
   var w=document.createElement('div');
   w.style.cssText='display:flex;align-items:center;gap:6px';
   a.parentNode.insertBefore(w,a);
   w.appendChild(a);
   a.style.flex='1';
   a.style.minWidth='0';
   var bt=document.createElement('button');
   bt.type='button';
   bt.className='btn btn-ghost';
   bt.setAttribute('data-delcatx',name);
   bt.style.cssText='color:#f2546b;padding:8px 10px;font-size:13px;flex:none';
   bt.textContent='Excluir';
   w.appendChild(bt);
  }
 }
 var _r=render;
 render=function(){_r();try{deco();}catch(e){}};
 try{deco();}catch(e){}
}catch(e){}
})();