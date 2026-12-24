(function(){
try{
 if(typeof V==='undefined'||typeof state==='undefined'||!state)return;
 if(window._cfgexp27)return; window._cfgexp27=1;
 function E(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
 try{var st=document.createElement('style');st.textContent='#fab{display:none!important}';document.head.appendChild(st);}catch(e){}
 try{if(typeof $==='function'&&$('fab'))$('fab').style.display='none';}catch(e){}
 try{
  if(typeof renderNav==='function'){
   var _rn=renderNav;
   renderNav=function(cur){
    _rn(cur);
    try{
     var nv=document.getElementById('nav');
     if(nv){var as=nv.querySelectorAll('a');for(var i=as.length-1;i>=0;i--){var hr=as[i].getAttribute('href')||'';if(hr==='#/lancamentos')as[i].parentNode.removeChild(as[i]);}}
    }catch(e2){}
   };
  }
 }catch(e){}
 function fmtD(d){try{if(typeof fmtDate==='function')return fmtDate(d);}catch(e){}return String(d||'');}
 function M(v){try{if(typeof fmtMoney==='function')return fmtMoney(v);}catch(e){}return 'R$ '+v;}
 function rows(){
  var txs=(state.tx||[]).slice().sort(function(a,b){return String(b.d).localeCompare(String(a.d));});
  return txs.map(function(t){return {d:String(t.d||''),n:String(t.n||''),c:String(t.c||''),a:String(t.a||''),tipo:(t.t==='receita'?'Receita':'Despesa'),v:+t.v||0};});
 }
 function totals(){
  var m=String(state.period||'2027-01').slice(0,7),rec=0,desp=0;
  (state.tx||[]).forEach(function(t){if(String(t.d||'').slice(0,7)!==m)return;if(t.t==='receita')rec+=+t.v||0;else desp+=+t.v||0;});
  return {m:m,rec:Math.round(rec*100)/100,desp:Math.round(desp*100)/100};
 }
 function pdfHtml(){
  var tt=totals(),rs=rows(),h='';
  h+='<html><head><meta charset="utf-8"><title>Vex Financas - dados</title><style>';
  h+='body{font-family:-apple-system,Helvetica,Arial,sans-serif;padding:22px;color:#141b2d}h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:22px 0 8px}';
  h+='table{width:100%;border-collapse:collapse;font-size:11px}th,td{border-bottom:1px solid #e2e5ee;padding:6px 4px;text-align:left}th.r,td.r{text-align:right}';
  h+='</style></head><body>';
  h+='<h1>Vex Financas &middot; meus dados</h1><div style="font-size:11px;color:#777">Gerado em '+new Date().toLocaleString('pt-BR')+'</div>';
  h+='<h2>Resumo de '+E(tt.m)+'</h2><table><tr><th>Receitas</th><th>Despesas</th><th class="r">Saldo</th></tr><tr><td>'+M(tt.rec)+'</td><td>'+M(tt.desp)+'</td><td class="r">'+M(tt.rec-tt.desp)+'</td></tr></table>';
  h+='<h2>Contas e cartoes</h2><table><tr><th>Nome</th><th>Tipo</th><th class="r">Valor</th></tr>';
  (state.accounts||[]).forEach(function(a){h+='<tr><td>'+E(a.n)+'</td><td>'+E(a.k||'Conta')+'</td><td class="r">'+M(a.b)+'</td></tr>';});
  (state.cards||[]).forEach(function(c){h+='<tr><td>'+E(c.n)+'</td><td>Cartao</td><td class="r">'+M(c.open||0)+'</td></tr>';});
  h+='</table>';
  h+='<h2>Lancamentos ('+rs.length+')</h2><table><tr><th>Data</th><th>Descricao</th><th>Categoria</th><th>Conta/Cartao</th><th>Tipo</th><th class="r">Valor</th></tr>';
  rs.forEach(function(r){h+='<tr><td>'+E(fmtD(r.d))+'</td><td>'+E(r.n)+'</td><td>'+E(r.c)+'</td><td>'+E(r.a)+'</td><td>'+r.tipo+'</td><td class="r">'+(r.tipo==='Receita'?'+ ':'- ')+M(r.v)+'</td></tr>';});
  h+='</table>';
  if((state.third||[]).length){
   h+='<h2>Terceiros</h2><table><tr><th>Pessoa</th><th>Tipo</th><th>Nota</th><th>Situacao</th><th class="r">Valor</th></tr>';
   (state.third||[]).forEach(function(x){h+='<tr><td>'+E(x.n)+'</td><td>'+(x.dir==='p'?'Eu devo':'Me deve')+'</td><td>'+E(x.note||'')+'</td><td>'+(x.ok?'Recebido':'Pendente')+'</td><td class="r">'+M(x.v)+'</td></tr>';});
   h+='</table>';
  }
  h+='</body></html>';
  return h;
 }
 function openPdf(){
  var html=pdfHtml(),w=null;
  try{w=window.open('','_blank');}catch(e){w=null;}
  if(w&&w.document){try{w.document.open();w.document.write(html);w.document.close();w.focus();setTimeout(function(){try{w.print();}catch(e){}},500);return;}catch(e){}}
  var f=document.createElement('iframe');
  f.style.cssText='position:fixed;left:-9999px;top:0;width:600px;height:800px;border:0';
  f.srcdoc=html;
  f.onload=function(){try{f.contentWindow.focus();f.contentWindow.print();}catch(e){}};
  document.body.appendChild(f);
  setTimeout(function(){try{document.body.removeChild(f);}catch(e){}},10000);
 }
 function xlsHtml(){
  var rs=rows(),h='';
  h+='<html><head><meta charset="utf-8"></head><body>';
  h+='<table border="1"><tr><th>Data</th><th>Descricao</th><th>Categoria</th><th>Conta/Cartao</th><th>Tipo</th><th>Valor</th></tr>';
  rs.forEach(function(r){h+='<tr><td>'+E(r.d)+'</td><td>'+E(r.n)+'</td><td>'+E(r.c)+'</td><td>'+E(r.a)+'</td><td>'+r.tipo+'</td><td>'+(r.tipo==='Receita'?'':'-')+String(r.v).replace('.',',')+'</td></tr>';});
  h+='</table><br><table border="1"><tr><th>Conta/Cartao</th><th>Tipo</th><th>Valor</th></tr>';
  (state.accounts||[]).forEach(function(a){h+='<tr><td>'+E(a.n)+'</td><td>'+E(a.k||'Conta')+'</td><td>'+String(+a.b||0).replace('.',',')+'</td></tr>';});
  (state.cards||[]).forEach(function(c){h+='<tr><td>'+E(c.n)+'</td><td>Cartao</td><td>'+String(+c.open||0).replace('.',',')+'</td></tr>';});
  h+='</table></body></html>';
  return h;
 }
 function dl(name,content,mime){
  var b=new Blob(['\ufeff'+content],{type:mime});
  var url=URL.createObjectURL(b);
  var a=document.createElement('a');a.href=url;a.download=name;
  document.body.appendChild(a);a.click();
  setTimeout(function(){try{document.body.removeChild(a);URL.revokeObjectURL(url);}catch(e){}},1500);
 }
 var _cfg=V.config;
 if(_cfg){
  V.config=function(){
   var base=_cfg();
   return String(base)
    +'<div class="card" style="padding:16px;margin-top:12px">'
    +'<div style="font-weight:800">Exportar dados</div>'
    +'<div class="muted small" style="margin:4px 0 12px">Baixe todos os lancamentos, contas e terceiros em um arquivo.</div>'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn btn-primary" data-exp="pdf">Baixar PDF</button><button type="button" class="btn btn-soft" data-exp="xls">Baixar Excel</button></div>'
    +'</div>';
  };
 }
 document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-exp]'):null;
  if(!b)return;
  var k=b.getAttribute('data-exp');
  if(k==='pdf'){openPdf();if(typeof toast==='function')toast('Abrindo o PDF para salvar ou imprimir');}
  else if(k==='xls'){dl('vex-financas-dados.xls',xlsHtml(),'application/vnd.ms-excel;charset=utf-8');if(typeof toast==='function')toast('Excel gerado ✓');}
 });
}catch(e){}
})();