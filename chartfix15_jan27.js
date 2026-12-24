
(function(){
try{
 if(typeof V==='undefined'||V._ch15)return; V._ch15=1;
 var TAB=V._dtab||'resumo';
 function cardByTitle(root,title){
  var hs=root.querySelectorAll('h3');
  for(var i=0;i<hs.length;i++){ if((hs[i].textContent||'').trim()===title) return hs[i].closest('.chart-card'); }
  return null;
 }
 function style(){
  try{
   if(document.getElementById('ch15css'))return;
   var st=document.createElement('style'); st.id='ch15css';
   st.textContent='.dash-tabs{display:flex;gap:6px;background:#eef0f7;border-radius:14px;padding:4px;margin:12px 0}'
    +'.dash-tabs button{flex:1;border:0;background:transparent;padding:9px 6px;border-radius:11px;font-weight:700;font-size:13px;color:#6b7a93;font-family:inherit;cursor:pointer}'
    +'.dash-tabs button.on{background:#fff;color:#141b2d;box-shadow:0 2px 8px rgba(20,27,45,.08)}'
    +'.dash-pane{display:none}.dash-pane.on{display:block}'
    +'.dash-pane .chart-card+.chart-card{margin-top:12px}';
   document.head.appendChild(st);
  }catch(e){}
 }
 function patch(){
  try{
   style();
   var root=document.getElementById('content')||document.body;
   var cc=cardByTitle(root,'Despesas por categoria');
   if(cc){ var sub=cc.querySelector('.chart-sub'); if(sub&&sub.parentNode)sub.parentNode.removeChild(sub); }
   if(root.querySelector('.dash-tabs'))return;
   var cRec=cardByTitle(root,'Receitas vs Despesas');
   var cCat=cardByTitle(root,'Despesas por categoria');
   var cPlan=cardByTitle(root,'Orçamento planejado vs realizado');
   if(!cRec||!cCat||!cPlan)return;
   var chartsGrid=cRec.parentElement; if(!chartsGrid||!chartsGrid.parentElement)return;
   var kpi=null, grids=root.querySelectorAll('.grid.cols-3'); if(grids.length)kpi=grids[0];
   if(!kpi)return;
   var wrap=document.createElement('div');
   wrap.innerHTML='<div class="dash-tabs"><button type="button" data-dt="resumo">Resumo</button><button type="button" data-dt="categorias">Categorias</button><button type="button" data-dt="planejado">Planejado</button></div>'
    +'<div class="dash-pane" data-dp="resumo"></div><div class="dash-pane" data-dp="categorias"></div><div class="dash-pane" data-dp="planejado"></div>';
   var pRes=wrap.querySelector('[data-dp="resumo"]'), pCat=wrap.querySelector('[data-dp="categorias"]'), pPla=wrap.querySelector('[data-dp="planejado"]');
   pRes.appendChild(kpi); pRes.appendChild(cRec);
   pCat.appendChild(cCat); pPla.appendChild(cPlan);
   var pnode=chartsGrid.parentNode;
   // remove titulo "Gráficos"
   var titles=root.querySelectorAll('.sec-title');
   for(var i=0;i<titles.length;i++){ if((titles[i].textContent||'').indexOf('Gráficos')===0 && titles[i].parentNode)titles[i].parentNode.removeChild(titles[i]); }
   pnode.replaceChild(wrap,chartsGrid);
   function show(k){
    TAB=k; V._dtab=k;
    var bs=wrap.querySelectorAll('.dash-tabs button');
    for(var b=0;b<bs.length;b++){ if(bs[b].getAttribute('data-dt')===k)bs[b].classList.add('on'); else bs[b].classList.remove('on'); }
    var ps=wrap.querySelectorAll('.dash-pane');
    for(var q=0;q<ps.length;q++){ if(ps[q].getAttribute('data-dp')===k)ps[q].classList.add('on'); else ps[q].classList.remove('on'); }
   }
   wrap.querySelector('.dash-tabs').onclick=function(e){
    var b=e.target&&e.target.closest?e.target.closest('button[data-dt]'):null;
    if(!b)return; show(b.getAttribute('data-dt'));
   };
   show(TAB);
  }catch(e){}
 }
 var _r=render;
 render=function(){ _r(); patch(); try{setTimeout(patch,60);setTimeout(patch,300);}catch(e){} };
 try{ new MutationObserver(function(){ patch(); }).observe(document.getElementById('content')||document.body,{childList:true,subtree:false}); }catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
 console.log('CH15 tabs carregado');
}catch(e){}
})();