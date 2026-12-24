(function(){
var expr='';
function ev(s){
 if(typeof calcEval==='function')return calcEval(s);
 var mm={'×':'*','÷':'/','−':'-',',':'.'};
 var t='';
 for(var i=0;i<s.length;i++){var c=s.charAt(i);var n=mm[c]||c;if('0123456789+-*/(). '.indexOf(n)>=0)t+=n;}
 if(!t.trim())return null;
 try{var r=Function('"use strict";return ('+t+')')();if(typeof r==='number'&&isFinite(r))return r;}catch(e){}
 return null;
}
function sync(){
 var e=$('terCalcExpr');if(!e)return;
 e.value=expr;
 var r=ev(expr);
 $('terCalcOut').textContent=r==null?(expr?'…':''):('= '+fmtMoney(r));
}
function apply(){
 var r=ev(expr);
 if(r==null){toast('Conta inválida');return;}
 if(r<=0){toast('O valor precisa ser maior que zero');return;}
 var t=Math.round(r*100)/100;
 var v=$('terVal');
 v.value=t.toFixed(2).split('.').join(',');
 v.dispatchEvent(new Event('input',{bubbles:true}));
 expr='';sync();
 $('terCalcBox').style.display='none';
 $('terCalcBtn').textContent='Calculadora';
 toast('Valor aplicado: '+fmtMoney(t));
}
function saveTer(){
 var n=$('terName').value.trim();
 var v=(typeof vexNum==='function')?vexNum($('terVal').value):parseFloat(String($('terVal').value).split('.').join('').split(',').join('.'));
 if(!n){toast('Informe o nome da pessoa');return;}
 if(!(v>0)){toast('Use a calculadora para definir o valor');return;}
 var rec=$('terCob').value==='rec';
 var parc=rec?1:Math.max(1,parseInt($('terParc').value,10)||1);
 state.third.push({n:n,v:Math.round(v*100)/100,note:$('terNote').value.trim(),dir:$('terDir').value,acc:$('terAcc').value||'',ok:$('terOk').checked,rec:rec,parc:parc,paid:$('terOk').checked?parc:0});
 save();
 var d=document.querySelector('dialog[open]');if(d)d.close();
 toast('Terceiro salvo');render();
}
function patch(){
 var val=$('terVal');
 if(!val||val.dataset.vc2==='1')return;
 val.dataset.vc2='1';
 val.type='text';val.readOnly=true;val.setAttribute('inputmode','none');
 val.placeholder='Use a calculadora';val.style.flex='1';val.style.minWidth='0';
 var wrap=document.createElement('div');wrap.style.display='flex';wrap.style.gap='8px';
 val.parentNode.insertBefore(wrap,val);wrap.appendChild(val);
 var btn=document.createElement('button');
 btn.type='button';btn.className='btn btn-soft';btn.id='terCalcBtn';btn.textContent='Calculadora';
 wrap.appendChild(btn);
 var box=document.createElement('div');
 box.className='calc';box.id='terCalcBox';box.style.display='none';
 box.innerHTML='<input class="calc-in" id="terCalcExpr" inputmode="none" placeholder="Ex.: 50×3" autocomplete="off" aria-label="Conta"><div class="calc-out" id="terCalcOut"></div><div class="calc-keys" id="terCalcKeys"><button type="button" data-tk="7">7</button><button type="button" data-tk="8">8</button><button type="button" data-tk="9">9</button><button type="button" data-tk="÷" class="k-op">÷</button><button type="button" data-tk="4">4</button><button type="button" data-tk="5">5</button><button type="button" data-tk="6">6</button><button type="button" data-tk="×" class="k-op">×</button><button type="button" data-tk="1">1</button><button type="button" data-tk="2">2</button><button type="button" data-tk="3">3</button><button type="button" data-tk="−" class="k-op">−</button><button type="button" data-tk="0">0</button><button type="button" data-tk=",">,</button><button type="button" data-tk="⌫">⌫</button><button type="button" data-tk="+" class="k-op">+</button><button type="button" data-tk="C" style="grid-column:span 3">Limpar</button><button type="button" class="k-eq" data-tk="=">=</button></div>';
 wrap.parentNode.insertBefore(box,wrap.nextSibling);
 btn.onclick=function(){
  var open=box.style.display==='none';
  box.style.display=open?'block':'none';
  btn.textContent=open?'Fechar calculadora':'Calculadora';
 };
 box.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-tk]');
  if(!b)return;
  var kk=b.getAttribute('data-tk');
  if(kk==='C')expr='';
  else if(kk==='⌫')expr=expr.slice(0,-1);
  else if(kk==='='){apply();return;}
  else expr+=kk;
  sync();
 });
 var sv=$('terSave');if(sv)sv.onclick=saveTer;
 var dd=val.closest('dialog');
 if(dd)dd.addEventListener('close',function(){expr='';if($('terCalcExpr'))sync();});
 sync();
}
var mo=new MutationObserver(patch);
mo.observe(document.body,{childList:true,subtree:true});
patch();
})();
