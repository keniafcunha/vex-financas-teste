successfully downloaded text file (SHA: 13e3719d03c0daaedf0540c97358ef2385695e77)
(function(){
try{
 if(typeof V==='undefined'||V._ch17)return; V._ch16=1;
 function findCard(root,title){
  var hs=root.querySelectorAll('h3');
  for(var i=0;i<hs.length;i++){ if((hs[i].textContent||'').trim()===title) return hs[i].closest('.chart-card')||hs[i].parentElement.parentElement.parentElement; }
  return null;
 }
 function style(){
  try{
   if(document.getElementById('ch17css'))return;
   var st=document.createElement('style'); st.id='ch16css';
   st.textContent='.dash-tabs{display:flex;gap:6px;background:#eef0f7;border-radius:14px;padding:4px;margin:12px 0}'
    +'.dash-tabs button{flex:1;border:0;background:transparent;padding:9px 6px;border-radius:11px;font-weight:700;font-size:13px;color:#6b7a93;font-family:inherit;cursor:pointer}'
    +'.dash-tabs button.on{background:#fff;color:#141b2d;box-shadow:0 2px 8px rgba(20,27,45,.08)}'
    +'.dash-pane{display:none}.dash-pane.on{display:block}'
    +'.dash-pane > * + *{margin-top:12px}';
   document.head.appendChild(st);
  }catch(e){}
 }
 var TAB=(window.V&&V._dtab)||'resumo';
 function patch(){
  try{
   style();
   var root=document.getElementById('content')||document.body;
   var cCat=findCard(root,'Despesas por categoria');
   if(cCat){ var sub=cCat.querySelector('.chart-sub'); if(sub&&sub.parentNode)sub.parentNode.removeChild(sub); }
   if(root.querySelector('.dash-tabs'))return;
   var cRec=findCard(root,'Receitas vs Despesas');
   if(!cRec)return;
   var cPlan=findCard(root,'Orçamento planejado vs realizado');
   var chartsGrid=cRec.parentElement;
   if(!chartsGrid||!chartsGrid.parentElement)return;
   var kpi=root.querySelector('.d27h')||root.querySelector('.d27g');
   if(!kpi){ var gs=root.querySelectorAll('.grid.cols-3'); if(gs.length)kpi=gs[0]; }
   if(!kpi){ var ss=root.querySelectorAll('.sec-title'); for(var i=0;i<ss.length;i++){ if((ss[i].textContent||'').indexOf('Visão geral')===0){ kpi=ss[i].nextElementSibling; break; } } }
   if(!kpi){ var all=root.querySelectorAll('.grid'); for(var j=0;j<all.length;j++){ if(all[j]!==chartsGrid){ kpi=all[j]; break; } } }
   if(kpi===chartsGrid)kpi=null;
   if(kpi){ try{ kpi.style.setProperty('height','auto','important'); kpi.style.setProperty('max-height','none','important'); kpi.style.setProperty('min-height','0','important'); }catch(e){} }
   var wrap=document.createElement('div');
   wrap.innerHTML='<div class="dash-tabs"><button type="button" data-dt="resumo">Resumo</button><button type="button" data-dt="categorias">Categorias</button><button type="button" data-dt="planejado">Planejado</button></div>'
    +'<div class="dash-pane" data-dp="resumo"></div><div class="dash-pane" data-dp="categorias"></div><div class="dash-pane" data-dp="planejado"></div>';
   var pRes=wrap.querySelector('[data-dp="resumo"]'), pCat=wrap.querySelector('[data-dp="categorias"]'), pPla=wrap.querySelector('[data-dp="planejado"]');
   if(kpi)pRes.appendChild(kpi);
   pRes.appendChild(cRec);
   if(cCat)pCat.appendChild(cCat);
   if(cPlan)pPla.appendChild(cPlan);
   var pnode=chartsGrid.parentNode;
   var titles=root.querySelectorAll('.sec-title');
   for(var t=0;t<titles.length;t++){ if((titles[t].textContent||'').indexOf('Gráficos')===0 && titles[t].parentNode)titles[t].parentNode.removeChild(titles[t]); }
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
 render=function(){ _r(); patch(); };
 try{ new MutationObserver(function(){ patch(); }).observe(document.getElementById('content')||document.body,{childList:true,subtree:false}); }catch(e){}
 try{ var n=0; var iv=setInterval(function(){patch(); if(++n>24)clearInterval(iv);},250); }catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();