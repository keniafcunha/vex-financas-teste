(function(){
try{
 if(typeof V==='undefined'||typeof state==='undefined'||!state)return;
 if(V._imp27)return; V._imp27=1;
 var PEND=null;
 function E(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
 function normTxt(s){s=String(s||'').toLowerCase();try{s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}catch(e){}return s.replace(/[^a-z0-9]+/g,' ').trim();}
 function pnum(tok){
  var s=String(tok==null?'':tok).trim();
  if(!s)return null;
  var neg=s.indexOf('-')>=0||/^\(.*\)$/.test(s);
  s=s.replace(/[^\d.,]/g,'');
  if(!s)return null;
  var hc=s.indexOf(',')>=0,hd=s.indexOf('.')>=0;
  if(hc&&hd){ if(s.lastIndexOf(',')>s.lastIndexOf('.')){s=s.split('.').join('').replace(',','.');} else {s=s.split(',').join('');} }
  else if(hc){ s=s.replace(',','.'); }
  else if(hd){ var p=s.split('.'); if(p.length>2||(p.length===2&&p[1].length===3&&p[0].length<=3)){ s=p.join(''); } }
  var v=parseFloat(s);
  if(isNaN(v))return null;
  return neg?-Math.abs(v):v;
 }
 function pdate(s){
  s=String(s||'').trim();
  var m=/^(\d{4})[-\/.]?(\d{2})[-\/.]?(\d{2})/.exec(s);
  if(m&&+m[2]>=1&&+m[2]<=12&&+m[3]>=1&&+m[3]<=31)return m[1]+'-'+m[2]+'-'+m[3];
  m=/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/.exec(s);
  if(m){var y=m[3];if(y.length===2)y='20'+y;var mo=+m[2],dd=+m[1];if(mo>=1&&mo<=12&&dd>=1&&dd<=31)return y+'-'+('0'+mo).slice(-2)+'-'+('0'+dd).slice(-2);}
  return null;
 }
 function parseOFX(t){
  var out=[],parts=String(t).split(/<STMTTRN>/i);
  for(var i=1;i<parts.length;i++){
   var b=parts[i].split(/<\/STMTTRN>/i)[0];
   var a=/<TRNAMT>\s*([^<\r\n]+)/i.exec(b),d=/<DTPOSTED>\s*([^<\r\n]+)/i.exec(b),n=/<(?:MEMO|NAME)>\s*([^<\r\n]+)/i.exec(b);
   if(!a||!d)continue;
   var v=pnum(a[1]),dt=pdate(d[1]);
   if(v===null||!dt)continue;
   var nm=(n?String(n[1]):'').replace(/\s+/g,' ').trim();
   out.push({d:dt,n:nm||'Lançamento importado',v:Math.abs(v),neg:v<0});
  }
  return out;
 }
 function parseCSV(t){
  var out=[],lines=String(t).split(/\r?\n/);
  for(var i=0;i<lines.length;i++){
   var line=lines[i];if(!line||!line.trim())continue;
   var cells;
   if(line.indexOf(';')>=0)cells=line.split(';');
   else if(line.indexOf('\t')>=0)cells=line.split('\t');
   else cells=line.split(',');
   var dt=null,val=null,txts=[];
   for(var j=0;j<cells.length;j++){
    var c=String(cells[j]).replace(/^"|"$/g,'').trim();
    if(!c)continue;
    if(!dt){var dd=pdate(c);if(dd){dt=dd;continue;}}
    if(val===null&&/^[-(]?\s*R?\$?\s*[\d.,]+\)?$/.test(c)){var vv=pnum(c);if(vv!==null&&vv!==0){val=vv;continue;}}
    if(!/^[\d.,\/-]+$/.test(c))txts.push(c);
   }
   if(!dt||val===null)continue;
   var nm=txts.join(' ').replace(/\s+/g,' ').trim()||'Lançamento importado';
   out.push({d:dt,n:nm,v:Math.abs(val),neg:val<0});
  }
  return out;
 }
 function isDup(it){
  var txs=state.tx||[];
  for(var i=0;i<txs.length;i++){
   var t=txs[i];if(!t)continue;
   if(Math.abs((+t.v||0)-it.v)>0.005)continue;
   if(String(t.d||'')===String(it.d))return true;
   if(String(t.d||'').slice(0,7)===String(it.d).slice(0,7)){
    var a=normTxt(t.n),b=normTxt(it.n);
    if(a&&b&&(a===b||a.indexOf(b)>=0||b.indexOf(a)>=0))return true;
   }
  }
  return false;
 }
 function destNow(){var el=document.getElementById('impDest');return el?el.value:(state.accounts&&state.accounts[0]?state.accounts[0].n:'');}
 function isCardDest(n){var cs=state.cards||[];for(var i=0;i<cs.length;i++){if(cs[i]&&cs[i].n===n)return true;}return false;}
 function buildItems(raw){
  var dest=destNow(),cd=isCardDest(dest);
  return raw.map(function(it){
   var tp=(cd||it.neg)?'despesa':'receita';
   return {d:it.d,n:it.n,v:Math.round(it.v*100)/100,a:dest,t:tp};
  });
 }
 function show(raw){
  var out=document.getElementById('impOut');
  var dest=destNow();
  if(!dest){if(out)out.innerHTML='<div class="muted small">Escolha primeiro a conta ou o cartão.</div>';return;}
  var items=buildItems(raw),news=[],dups=0;
  items.forEach(function(it){
   if(isDup(it)){dups++;return;}
   var rep=news.some(function(x){return x.d===it.d&&Math.abs(x.v-it.v)<0.005;});
   if(rep){dups++;return;}
   news.push(it);
  });
  PEND=news;
  var h='<div class="muted small">Li '+raw.length+' lançamento(s) do arquivo.</div>';
  h+='<div style="margin-top:8px"><span class="tag badge-pos">'+news.length+' novo(s)</span> <span class="tag badge-warn">'+dups+' já lançado(s), ignorado(s)</span></div>';
  if(news.length){
   h+='<div class="card list" style="padding:6px 14px;margin-top:10px;box-shadow:none;background:#fafaff">';
   news.slice(0,12).forEach(function(it){
    h+='<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;font-size:13px"><span>'+(it.d?it.d.slice(8,10)+'/'+it.d.slice(5,7):'')+' · '+E(it.n)+'</span><b>'+(it.t==='receita'?'+ ':'- ')+String(Math.abs(it.v).toFixed(2)).replace('.',',')+'</b></div>';
   });
   if(news.length>12)h+='<div class="muted small">… e mais '+(news.length-12)+'</div>';
   h+='</div>';
   h+='<button type="button" class="btn btn-primary" data-impok style="width:100%;margin-top:12px">Lançar '+news.length+' lançamento(s)</button>';
  }else{
   h+='<div class="muted small" style="margin-top:10px">Nada novo: tudo o que está no arquivo já foi lançado.</div>';
  }
  if(out)out.innerHTML=h;
 }
 function commit(){
  if(!PEND||!PEND.length){if(typeof toast==='function')toast('Nada novo para lançar');return;}
  var el=document.getElementById('impCat');
  var cat=el&&el.value?el.value:'Outros';
  var n=0;
  for(var i=0;i<PEND.length;i++){
   var it=PEND[i];
   if(isDup(it))continue;
   var t={d:it.d,n:it.n,c:cat,a:it.a,t:it.t,v:it.v};
   state.tx.unshift(t);
   try{if(typeof addToHist==='function')addToHist(t);}catch(e){}
   n++;
  }
  PEND=null;
  if(n){
   try{if(typeof save==='function')save();}catch(e){}
   if(typeof toast==='function')toast(n+' lançamento(s) importado(s) ✓');
   try{render();}catch(e){}
  }else{
   if(typeof toast==='function')toast('Nada novo para lançar');
  }
 }
 V.importacoes=function(){
  var opts='';
  (state.accounts||[]).forEach(function(a){opts+='<option value="'+E(a.n)+'">'+E(a.n)+' (conta)</option>';});
  (state.cards||[]).forEach(function(c){opts+='<option value="'+E(c.n)+'">'+E(c.n)+' (cartão)</option>';});
  var copt='',hasOutros=false;
  (state.cats||[]).forEach(function(c){if(!c||!c.n)return;if(c.n==='Outros')hasOutros=true;copt+='<option value="'+E(c.n)+'">'+E(c.n)+'</option>';});
  if(!hasOutros)copt+='<option value="Outros">Outros</option>';
  return head('Importações','Envie o extrato (OFX) ou a planilha (CSV). O que já foi lançado é ignorado, mesmo que a categoria tenha mudado.')
   +'<div class="card" style="padding:16px">'
   +'<div class="field" style="display:block"><label for="impDest">Lançar em</label><select id="impDest" style="width:100%;margin-top:6px">'+opts+'</select></div>'
   +'<div class="field" style="display:block;margin-top:12px"><label for="impCat">Categoria dos novos lançamentos</label><select id="impCat" style="width:100%;margin-top:6px">'+copt+'</select></div>'
   +'<div class="field" style="display:block;margin-top:12px"><label for="impFile">Arquivo (.ofx ou .csv)</label><input id="impFile" type="file" accept=".ofx,.qfx,.csv,.txt" style="width:100%;margin-top:6px"></div>'
   +'<div id="impOut" style="margin-top:12px"></div>'
   +'</div>';
 };
 document.addEventListener('change',function(e){
  var el=e.target;
  if(!el||el.id!=='impFile')return;
  var f=el.files&&el.files[0];
  if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
   var t=String(rd.result||'');
   var raw=/<STMTTRN>/i.test(t)?parseOFX(t):parseCSV(t);
   if(!raw.length){
    var out=document.getElementById('impOut');
    if(out)out.innerHTML='<div class="muted small">Não reconheci lançamentos nesse arquivo. Use o OFX do banco ou um CSV com data;valor;descrição.</div>';
    return;
   }
   show(raw);
  };
  rd.readAsText(f);
 });
 document.addEventListener('click',function(e){
  if(e.target&&e.target.closest&&e.target.closest('[data-impok]'))commit();
 });
}catch(e){}
})();