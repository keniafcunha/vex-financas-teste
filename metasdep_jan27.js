(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(window._goalDep27)return; window._goalDep27=1;
 if(!state.goals)state.goals=[];
 var lastIdx=-1;
 function findDlg(){var a=document.querySelectorAll('dialog.modal');for(var i=0;i<a.length;i++){if(a[i].querySelector('#goalVal'))return a[i];}return null;}
 function num(v){var s=String(v==null?'':v).trim().split(/\s+/).join('').split('.').join('').split(',').join('.');var x=parseFloat(s);return isNaN(x)?0:x;}
 function ensureField(d){
  if(d.querySelector('#goalDep'))return;
  var body=d.querySelector('.modal-body');if(!body)return;
  var w=document.createElement('div');w.className='field';
  w.innerHTML='<label for="goalDep">Valor já depositado (guardado)</label><input id="goalDep" inputmode="decimal" placeholder="0,00">';
  var note=body.querySelector('#goalNote');var nf=note?note.closest('.field'):null;
  if(nf&&nf.parentNode)nf.parentNode.insertBefore(w,nf);else body.appendChild(w);
 }
 function isNew(d){var t=d.querySelector('#goalTitle');return !t||t.textContent.indexOf('Nova')>=0;}
 function fill(d){
  var f=d.querySelector('#goalDep');if(!f)return;
  var g=isNew(d)?null:state.goals[lastIdx];
  var s=g?(Number(g.s)||0):0;
  f.value=s?s.toFixed(2).split('.').join(','):'';
 }
 function watch(){
  var d=findDlg();if(!d)return;
  ensureField(d);
  if(!d.open)return;
  var key=isNew(d)?'new':String(lastIdx);
  if(d.getAttribute('data-gdep')!==key){d.setAttribute('data-gdep',key);fill(d);}
 }
 document.addEventListener('click',function(e){
  try{
   var t=e.target;if(!t||!t.closest)return;
   var gl=t.closest('[data-goal]');
   if(gl){lastIdx=parseInt(gl.getAttribute('data-goal'),10);return;}
   if(t.id==='goalAdd'){lastIdx=-1;return;}
   var fab=t.closest('#fab');
   if(fab&&(location.hash||'').indexOf('metas')>=0){lastIdx=-1;return;}
   if(t.closest('#goalSave')){
    e.preventDefault();e.stopPropagation();
    var d=findDlg();if(!d)return;
    var n=d.querySelector('#goalName').value.trim();
    var val=num(d.querySelector('#goalVal').value);
    if(!n){if(typeof toast==='function')toast('Dê um nome para a meta');return;}
    if(!(val>0)){if(typeof toast==='function')toast('Informe o valor da meta');return;}
    var dt=d.querySelector('#goalDt').value||'';
    var note=d.querySelector('#goalNote').value.trim();
    var depEl=d.querySelector('#goalDep');
    var dep=depEl?num(depEl.value):0;if(dep<0)dep=0;
    var g=(!isNew(d)&&state.goals[lastIdx])?state.goals[lastIdx]:null;
    if(g){g.n=n;g.t=val;g.d=dt;g.note=note;if(depEl&&String(depEl.value).trim()!=='')g.s=dep;}
    else state.goals.push({n:n,t:val,s:dep,d:dt,note:note});
    try{if(typeof save==='function')save();}catch(x){}
    try{d.removeAttribute('data-gdep');d.close();}catch(x){}
    try{if(typeof render==='function')render();}catch(x){}
    try{if(typeof toast==='function')toast(g?'Meta salva ✓':'Meta criada ✓');}catch(x){}
   }
  }catch(err){}
 },true);
 try{var o=new MutationObserver(function(){try{watch();}catch(e){}});o.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});}catch(e){}
 try{watch();}catch(e){}
}catch(e){}
})();