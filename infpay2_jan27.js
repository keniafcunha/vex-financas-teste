(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 function norm(s){return String(s||'').trim().toLowerCase().replace(/ +/g,' ');}
 var CC='Empréstimo',SS='Infinity Pay';
 function isJim(s){var k=norm(s);return k.indexOf('jim.com')===0||k.indexOf('jimcom')===0;}
 function catOf(nm,tp){var cs=state.cats||[];for(var i=0;i<cs.length;i++){if(cs[i].n===nm&&(cs[i].t||'despesa')===tp)return cs[i];}return null;}
 function ensureCat(nm,tp,ic){var c=catOf(nm,tp);if(c)return c;c={n:nm,t:tp,ic:ic||(typeof vexIconGuess==='function'?vexIconGuess(nm):'pricetag'),subs:[]};state.cats.push(c);return c;}
 function ensureSub(c,s){if(c.subs.indexOf(s)<0)c.subs.push(s);}
 function histMove(t,from,to){
  var hh=state.hist&&state.hist[String(t.d).slice(0,7)];
  if(!hh||!hh.cats||from===to)return;
  for(var i=0;i<hh.cats.length;i++){if(hh.cats[i][0]===from){hh.cats[i][1]=Math.round((hh.cats[i][1]-t.v)*100)/100;if(Math.abs(hh.cats[i][1])<0.005)hh.cats.splice(i,1);break;}}
  var hit=false;
  for(var j=0;j<hh.cats.length;j++){if(hh.cats[j][0]===to){hh.cats[j][1]=Math.round((hh.cats[j][1]+t.v)*100)/100;hit=true;break;}}
  if(!hit)hh.cats.push([to,Math.round(t.v*100)/100]);
 }
 if(typeof document==='undefined')return;
 if(!state.jimFix27){
  var n=0,emp=null;
  state.tx.forEach(function(t){
   if(t.t!=='despesa')return;
   if(!isJim(t.n))return;
   if(!emp){emp=ensureCat(CC,'despesa','coins');ensureSub(emp,SS);}
   histMove(t,t.c,CC);
   t.c=CC;t.subs=[{s:SS,v:t.v}];
   n++;
  });
  state.jimFix27=1;
  if(typeof save==='function')save();
  if(n){if(typeof toast==='function')toast(n+' lançamento(s) JIM.COM em Empréstimo › Infinity Pay ✓');if(typeof render==='function')render();}
 }
 function curType(){var b=document.querySelector('#segType .seg-btn.on');return b?b.getAttribute('data-v'):'despesa';}
 function switchType(tp){var b=document.querySelector('#segType .seg-btn[data-v='+tp+']');if(b&&!b.classList.contains('on'))b.click();}
 function setCat(nm){
  var f=document.getElementById('fCat');if(!f)return;
  var has=false;for(var i=0;i<f.options.length;i++){if(f.options[i].value===nm){has=true;break;}}
  if(!has)f.appendChild(new Option(nm,nm));
  if(f.value!==nm){f.value=nm;f.dispatchEvent(new Event('change',{bubbles:true}));}
 }
 function setSub(nm){
  var fv=document.getElementById('fVal');
  var v=fv?parseFloat(String(fv.value).replace(',','.')):0;
  if(!v||v<=0)return;
  var s=document.getElementById('subSel');if(!s)return;
  var has=false;for(var i=0;i<s.options.length;i++){if(s.options[i].value===nm){has=true;break;}}
  if(!has)s.appendChild(new Option(nm,nm));
  s.value=nm;s.dispatchEvent(new Event('change',{bubbles:true}));
  var vi=document.getElementById('subVal');if(vi)vi.value=String(Math.round(v*100)/100).replace('.',',');
  var ok=document.getElementById('subValOk');if(ok)ok.click();
 }
 function apply(){
  var d=document.getElementById('fDesc');if(!d)return;
  if(!isJim(d.value))return;
  if(curType()!=='despesa')switchType('despesa');
  var c=ensureCat(CC,'despesa','coins');ensureSub(c,SS);
  if(typeof save==='function')save();
  setCat(CC);setSub(SS);
 }
 function keep(el){
  if(!el||!el.focus)return;
  if(document.activeElement===el)return;
  el.focus();
  try{if(el.setSelectionRange)el.setSelectionRange(el.value.length,el.value.length);}catch(err){}
 }
 document.addEventListener('input',function(e){
  var id=e.target&&e.target.id;
  if(id!=='fDesc'&&id!=='fVal')return;
  try{apply();}catch(err){}
  keep(e.target);
 });
 document.addEventListener('change',function(e){
  if(e.target&&e.target.id==='fVal'){try{apply();}catch(err){}}
 });
}catch(e){}
})();