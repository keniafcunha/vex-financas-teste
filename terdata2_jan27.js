(function(){
try{
 if(typeof state==='undefined'||!state)return;
 function today(){return new Date().toISOString().slice(0,10);}
 function fmtD(d){if(!d)return '';var p=String(d).split('-');if(p.length<3)return d;return p[2]+'/'+p[1]+'/'+p[0];}
 function mySave(){
  var n=$('terName').value.trim();
  var v=(typeof vexNum==='function')?vexNum($('terVal').value):parseFloat(String($('terVal').value).split('.').join('').split(',').join('.'));
  if(!n){toast('Informe o nome da pessoa');return;}
  if(!(v>0)){toast('Use a calculadora para definir o valor');return;}
  var rec=$('terCob').value==='rec';
  var parc=rec?1:Math.max(1,parseInt($('terParc').value,10)||1);
  var dtEl=$('terDate');
  var dt=(dtEl&&dtEl.value)?dtEl.value:today();
  state.third.push({n:n,v:Math.round(v*100)/100,note:$('terNote').value.trim(),dir:$('terDir').value,acc:$('terAcc').value||'',ok:$('terOk').checked,rec:rec,parc:parc,paid:$('terOk').checked?parc:0,dt:dt});
  save();
  var d=document.querySelector('dialog[open]');if(d)d.close();
  if(dtEl)dtEl.value=today();
  toast('Terceiro salvo');render();
 }
 function addField(){
  if(document.getElementById('terDate'))return;
  var ok=$('terOk');if(!ok)return;
  var lab=ok.closest('label');if(!lab||!lab.parentNode)return;
  var f=document.createElement('div');
  f.className='field';
  f.id='terDateField';
  f.innerHTML='<label for="terDate">Data de recebimento ou pagamento</label><input id="terDate" type="date">';
  lab.parentNode.insertBefore(f,lab);
  var inp=$('terDate');
  inp.value=today();
  var sv=$('terSave');if(sv)sv.onclick=mySave;
  var dlgEl=lab.closest('dialog');
  if(dlgEl&&!dlgEl.dataset.dtx){dlgEl.dataset.dtx='1';dlgEl.addEventListener('close',function(){var i2=document.getElementById('terDate');if(i2)i2.value=today();});}
 }
 function deco(){
  var ct=document.getElementById('content');if(!ct)return;
  var rows=ct.querySelectorAll('a[href^="#/terceiros?ter="]');
  for(var i=0;i<rows.length;i++){
   var a=rows[i];
   if(a.getAttribute('data-dtdeco'))continue;
   var m=(a.getAttribute('href')||'').match(/ter=([0-9]+)/);
   if(!m)continue;
   var t=state.third[+m[1]];
   if(!t)continue;
   var grow=a.querySelector('.grow');
   if(!grow)continue;
   a.setAttribute('data-dtdeco','1');
   var d=document.createElement('div');
   d.className='muted small';d.style.marginTop='2px';
   d.textContent=(t.dir==='p'?'Pagamento: ':'Recebimento: ')+(t.dt?fmtD(t.dt):'sem data');
   grow.appendChild(d);
  }
  if(typeof Q!=='undefined'&&Q&&Q.ter!==undefined&&Q.ter!==''){
   var det=state.third[+Q.ter];
   if(det&&!document.getElementById('terDateDet')){
    var card=ct.querySelector('.card');
    if(card){
     var w=document.createElement('div');
     w.className='field';w.style.display='block';w.style.marginTop='12px';
     w.innerHTML='<span class="muted small">'+(det.dir==='p'?'Data de pagamento':'Data de recebimento')+'</span>';
     var inp=document.createElement('input');
     inp.type='date';inp.id='terDateDet';inp.style.cssText='width:100%;margin-top:6px';
     if(det.dt)inp.value=det.dt;
     inp.onchange=function(){var t2=state.third[+Q.ter];if(!t2)return;t2.dt=inp.value;save();toast('Data atualizada');render();};
     w.appendChild(inp);
     card.appendChild(w);
    }
   }
  }
 }
 function observe(){
  var ct=document.getElementById('content');
  if(ct&&!ct.getAttribute('data-dtobs')){
   ct.setAttribute('data-dtobs','1');
   var o2=new MutationObserver(function(){try{deco();}catch(e){}});
   o2.observe(ct,{childList:true,subtree:true});
  }
 }
 var mo=new MutationObserver(function(){try{addField();}catch(e){}});
 mo.observe(document.body,{childList:true,subtree:true});
 addField();
 observe();
 window.addEventListener('hashchange',function(){setTimeout(function(){try{observe();deco();}catch(e){}},0);});
 var _r=render;
 render=function(){_r();try{observe();deco();}catch(e){}};
 try{deco();}catch(e){}
}catch(e){}
})();