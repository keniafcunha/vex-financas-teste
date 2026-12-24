(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(window._goal27)return;window._goal27=1;
 if(!state.goals)state.goals=[];
 var dlg=null,gIdx=-1;
 function num(v){var s=String(v==null?'':v).trim().split(/\s+/).join('').split('.').join('').split(',').join('.');var x=parseFloat(s);return isNaN(x)?0:x;}
 function fmt(v){var n=Number(v)||0;return 'R$ '+n.toFixed(2).replace('.',',');}
 function br(v){var n=Number(v)||0;return n?n.toFixed(2).split('.').join(','):'';}
 function el(id){return dlg?dlg.querySelector(id):null;}
 function info(){
  try{
   var t=num(el('#g27Target').value),s=num(el('#g27Dep').value);
   var box=el('#g27Info');if(!box)return;
   if(!t){box.textContent='';return;}
   var p=Math.min(100,Math.round((s/t)*100));
   box.innerHTML='<div class="progress accent"><i style="width:'+p+'%"></i></div><div style="margin-top:6px">Depositado: <strong>'+fmt(s)+'</strong> de '+fmt(t)+' · '+p+'%</div>';
  }catch(e){}
 }
 function build(){
  if(dlg)return dlg;
  dlg=document.createElement('dialog');dlg.className='modal';dlg.id='dlgGoal27';
  dlg.innerHTML='<div class="modal-head"><h3 id="g27Title">Meta</h3><button type="button" class="x" id="g27X" aria-label="Fechar">×</button></div>'
   +'<div class="modal-body">'
   +'<div class="field"><label for="g27Name">Nome da meta</label><input id="g27Name" placeholder="Ex.: Viagem, festa de aniversário, moto"></div>'
   +'<div class="field"><label for="g27Target">Valor da meta</label><input id="g27Target" inputmode="decimal" placeholder="0,00"></div>'
   +'<div class="field"><label for="g27Dep">Valor já depositado (guardado)</label><input id="g27Dep" inputmode="decimal" placeholder="0,00"></div>'
   +'<div class="field"><label for="g27Dt">Até quando</label><input id="g27Dt" type="date"></div>'
   +'<div class="field"><label for="g27Note">Observação</label><textarea id="g27Note" rows="3" placeholder="Opcional"></textarea></div>'
   +'<div id="g27Info" class="muted small"></div>'
   +'</div>'
   +'<div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" id="g27Del" class="ghost" style="color:var(--red)">Excluir</button><button type="button" id="g27Save" class="primary" style="flex:1">Salvar meta</button></div>';
  document.body.appendChild(dlg);
  el('#g27X').onclick=function(){dlg.close();};
  el('#g27Save').onclick=save;
  el('#g27Del').onclick=function(){
   if(gIdx>=0&&state.goals[gIdx]){
    if(window.confirm('Excluir a meta "'+state.goals[gIdx].n+'"? ')){
     state.goals.splice(gIdx,1);
     try{save();}catch(e){}
     dlg.close();
     try{render();}catch(e){}
     try{toast('Meta excluída');}catch(e){}
    }
   }
  };
  el('#g27Target').addEventListener('input',info);
  el('#g27Dep').addEventListener('input',info);
  return dlg;
 }
 function openGoal(i){
  build();
  gIdx=(typeof i==='number')?i:-1;
  var g=(gIdx>=0&&state.goals[gIdx])?state.goals[gIdx]:null;
  el('#g27Title').textContent=g?'Editar meta':'Nova meta';
  el('#g27Name').value=g?(g.n||''):'';
  el('#g27Target').value=g?br(g.t):'';
  el('#g27Dep').value=g?br(g.s):'';
  el('#g27Dt').value=g&&g.d?g.d:'';
  el('#g27Note').value=g&&g.note?g.note:'';
  el('#g27Del').style.display=g?'':'none';
  info();
  dlg.showModal();
 }
 function save(){
  try{
   var n=el('#g27Name').value.trim();
   var t=num(el('#g27Target').value);
   if(!n){try{toast('Dê um nome para a meta');}catch(e){}return;}
   if(!(t>0)){try{toast('Informe o valor da meta');}catch(e){}return;}
   var raw=String(el('#g27Dep').value).trim();
   var s=raw===''?0:num(raw);if(s<0)s=0;
   var dt=el('#g27Dt').value||'';
   var note=el('#g27Note').value.trim();
   if(gIdx>=0&&state.goals[gIdx]){
    var g=state.goals[gIdx];g.n=n;g.t=t;g.s=s;g.d=dt;g.note=note;
   }else{
    state.goals.push({n:n,t:t,s:s,d:dt,note:note});
   }
   try{save2();}catch(e){}
   dlg.close();
   try{render();}catch(e){}
   try{toast('Meta salva ✓');}catch(e){}
  }catch(e){}
 }
 function save2(){if(typeof save==='function')save();}
 document.addEventListener('click',function(e){
  try{
   var t=e.target;if(!t||!t.closest)return;
   if(t.closest('#dlgGoal27'))return;
   var gl=t.closest('[data-goal]');
   if(gl){e.preventDefault();e.stopPropagation();openGoal(parseInt(gl.getAttribute('data-goal'),10));return;}
   if(t.id==='goalAdd'){e.preventDefault();e.stopPropagation();openGoal(-1);return;}
   if(t.closest('#fab')&&(location.hash||'').indexOf('metas')>=0){e.preventDefault();e.stopPropagation();openGoal(-1);return;}
  }catch(err){}
 },true);
 window.vexGoal27=openGoal;
}catch(e){}
})();