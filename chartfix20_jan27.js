(function(){
try{
 if(typeof V==='undefined'||V._ch20)return; V._ch20=1;
 var TAB=(window.V&&V._dtab)||'resumo';
 function style(){
  try{
   if(document.getElementById('ch20css'))return;
   var st=document.createElement('style'); st.id='ch20css';
   st.textContent='.ch20-wrap{display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box}'
    +'.ch20-wrap .dash-pane{box-sizing:border-box;margin:0 !important;padding:0 !important}'
    +'.ch20-wrap .dash-pane .d27h,.ch20-wrap .dash-pane .d27g{display:flex !important;flex-direction:column !important;gap:6px !important;height:auto !important;max-height:none !important;min-height:0 !important;flex:1 1 0 !important;overflow:hidden !important;box-sizing:border-box}'
    +'.ch20-wrap .dash-pane .d27h .blk,.ch20-wrap .dash-pane .d27g .blk{display:none !important}'
    +'.ch20-wrap .dash-pane .d27h .kpi,.ch20-wrap .dash-pane .d27g .kpi{flex:1 1 0 !important;min-height:0 !important;padding:6px 11px !important;gap:9px !important;border-radius:16px !important;box-sizing:border-box}'
    +'.ch20-wrap .dash-pane .d27h .kpi-ic,.ch20-wrap .dash-pane .d27g .kpi-ic{width:28px !important;height:28px !important;border-radius:10px !important}'
    +'.ch20-wrap .dash-pane .d27h .kpi-ic svg,.ch20-wrap .dash-pane .d27g .kpi-ic svg{width:14px !important;height:14px !important}'
    +'.ch20-wrap .dash-pane .d27h .kpi-label,.ch20-wrap .dash-pane .d27g .kpi-label{font-size:10.5px !important;line-height:1.1 !important}'
    +'.ch20-wrap .dash-pane .d27h .kpi-sub,.ch20-wrap .dash-pane .d27g .kpi-sub{font-size:9px !important;line-height:1.1 !important}'
    +'.ch20-wrap .dash-pane .d27h .kpi-val,.ch20-wrap .dash-pane .d27g .kpi-val{font-size:18px !important;line-height:1.1 !important}'
    +'.ch20-wrap .dash-pane .d27h .big .kpi-ic,.ch20-wrap .dash-pane .d27g .big .kpi-ic{width:30px !important;height:30px !important}'
    +'.ch20-wrap .dash-pane .d27h .big .kpi-val,.ch20-wrap .dash-pane .d27g .big .kpi-val{font-size:22px !important}'
    +'.ch20-wrap .dash-pane .d27h .pair .kpi,.ch20-wrap .dash-pane .d27g .pair .kpi{padding:5px 10px !important}'
    +'.ch20-wrap .dash-pane .d27h .pair .kpi-val,.ch20-wrap .dash-pane .d27g .pair .kpi-val{font-size:15px !important}'
    +'.ch20-wrap .dash-pane .chart-card{flex:0 0 auto !important;margin:0 !important;padding:10px 10px 6px !important;width:auto !important}'
    +'.ch20-wrap .dash-pane .chart-card h3{font-size:15px !important;margin:0 !important}'
    +'.ch20-wrap.ch20-xs .dash-pane .d27h .kpi-sub,.ch20-wrap.ch20-xs .dash-pane .d27g .kpi-sub{display:none !important}'
    +'.ch20-wrap.ch20-xs .dash-pane .d27h .kpi,.ch20-wrap.ch20-xs .dash-pane .d27g .kpi{padding:4px 10px !important}'
    +'.ch20-wrap.ch20-xs .dash-pane .d27h .kpi-ic,.ch20-wrap.ch20-xs .dash-pane .d27g .kpi-ic{width:24px !important;height:24px !important}'
    +'.ch20-wrap.ch20-xs .dash-pane .d27h .kpi-val,.ch20-wrap.ch20-xs .dash-pane .d27g .kpi-val{font-size:16px !important}'
    +'.ch20-wrap.ch20-xs .dash-pane .d27h .big .kpi-val,.ch20-wrap.ch20-xs .dash-pane .d27g .big .kpi-val{font-size:20px !important}'
    +'.ch20-wrap.ch20-xs .dash-pane .d27h .pair .kpi-val,.ch20-wrap.ch20-xs .dash-pane .d27g .pair .kpi-val{font-size:14px !important}'
    +'.ch20-wrap.ch20-xxs .dash-pane .d27h .kpi-label,.ch20-wrap.ch20-xxs .dash-pane .d27g .kpi-label{display:none !important}'
    +'.ch20-wrap.ch20-xxs .dash-pane .d27h .kpi-val,.ch20-wrap.ch20-xxs .dash-pane .d27g .kpi-val{font-size:15px !important}'
    +'.ch20-wrap.ch20-xxs .dash-pane .d27h .big .kpi-val,.ch20-wrap.ch20-xxs .dash-pane .d27g .big .kpi-val{font-size:18px !important}'
    +'.ch20-wrap .dash-pane .d27h .kpi-tx,.ch20-wrap .dash-pane .d27g .kpi-tx{min-width:0 !important;overflow:hidden}';
   document.head.appendChild(st);
  }catch(e){}
 }
 function findCard(root,title){
  var hs=root.querySelectorAll('h3');
  for(var i=0;i<hs.length;i++){
   var tx=(hs[i].textContent||'').trim();
   if(tx===title||tx.indexOf(title)===0){
    var p=hs[i].parentNode;
    while(p&&p!==root){
     if(p.className&&String(p.className).indexOf('chart-card')>=0)return p;
     p=p.parentNode;
    }
   }
  }
  return null;
 }
 function applyTab(k){
  TAB=k; try{V._dtab=k;}catch(e){}
  try{
   var root=document.getElementById('content'); if(!root)return;
   var tabs=root.querySelector('.dash-tabs');
   var wrap=root.querySelector('.ch20-wrap'); if(!wrap)return;
   if(tabs){
    var bs=tabs.querySelectorAll('button');
    for(var i=0;i<bs.length;i++){
     var b=bs[i], on=b.getAttribute('data-dt')===k;
     if(on)b.classList.add('on'); else b.classList.remove('on');
     b.style.background=on?'#ffffff':'transparent';
     b.style.color=on?'#141b2d':'#7d8899';
     b.style.boxShadow=on?'0 2px 8px rgba(20,27,45,.10)':'none';
     b.style.fontWeight=on?'800':'700';
    }
   }
   var ps=wrap.querySelectorAll('.dash-pane');
   for(var j=0;j<ps.length;j++){
    var p=ps[j], dp=p.getAttribute('data-dp'), act=(dp===k);
    if(act)p.classList.add('on'); else p.classList.remove('on');
    if(!act){ p.style.display='none'; continue; }
    if(dp==='resumo'){
     p.style.display='flex'; p.style.flexDirection='column'; p.style.gap='8px'; p.style.overflow='hidden';
    }else{
     p.style.display='block'; p.style.overflowY='auto'; p.style.overflowX='hidden';
     p.style.webkitOverflowScrolling='touch';
    }
   }
   fit();
  }catch(e){}
 }
 function fit(){
  try{
   var root=document.getElementById('content'); if(!root)return;
   var tabs=root.querySelector('.dash-tabs');
   var wrap=root.querySelector('.ch20-wrap'); if(!wrap||!tabs)return;
   var av=Math.round(window.innerHeight-tabs.getBoundingClientRect().bottom-12);
   if(av<280)av=280;
   wrap.style.setProperty('height',av+'px','important');
   wrap.style.setProperty('max-height',av+'px','important');
   wrap.style.setProperty('overflow','hidden','important');
   var ps=wrap.querySelectorAll('.dash-pane');
   for(var i=0;i<ps.length;i++){
    var p=ps[i], dp=p.getAttribute('data-dp');
    if(!p.classList.contains('on'))continue;
    if(dp==='resumo'){
     p.style.setProperty('height',av+'px','important');
     p.style.setProperty('max-height',av+'px','important');
     var k=p.querySelector('.d27h')||p.querySelector('.d27g');
     if(k){
      k.style.setProperty('height','auto','important');
      k.style.setProperty('max-height','none','important');
      k.style.setProperty('min-height','0','important');
      k.style.setProperty('flex','1 1 0','important');
      k.style.setProperty('overflow','hidden','important');
     }
     var cc=p.querySelector('.chart-card');
     if(cc)cc.style.setProperty('flex','0 0 auto','important');
     tighten(p,wrap,cc);
    }else{
     p.style.setProperty('height',av+'px','important');
     p.style.setProperty('max-height',av+'px','important');
    }
   }
  }catch(e){}
 }
 function tighten(p,wrap,cc){
  try{
   wrap.classList.remove('ch20-xs','ch20-xxs');
   var lv=['ch20-xs','ch20-xxs'];
   for(var n=0;n<lv.length;n++){
    var bad=false;
    var ks=p.querySelectorAll('.kpi');
    for(var j=0;j<ks.length;j++){ if(ks[j].scrollHeight>ks[j].clientHeight+2){bad=true;break;} }
    if(!bad&&cc){
     var rb=p.getBoundingClientRect(), rc=cc.getBoundingClientRect();
     if(rc.bottom>rb.bottom+1)bad=true;
    }
    if(!bad)break;
    wrap.classList.add(lv[n]);
   }
  }catch(e){}
 }
 function bindTabs(tabs){
  try{
   if(tabs.getAttribute('data-ch20'))return;
   tabs.setAttribute('data-ch20','1');
   tabs.addEventListener('click',function(e){
    var t=e.target, b=null;
    while(t&&t!==tabs){ if(t.getAttribute&&t.getAttribute('data-dt')){b=t;break;} t=t.parentNode; }
    if(!b)return;
    e.preventDefault();
    applyTab(b.getAttribute('data-dt'));
    setTimeout(function(){try{fit();}catch(x){}},60);
   },false);
  }catch(e){}
 }
 function build(){
  try{
   style();
   var root=document.getElementById('content'); if(!root)return;
   var cRec=findCard(root,'Receitas vs Despesas');
   if(!cRec){ try{root.style.removeProperty('padding-bottom');}catch(e){} return; }
   try{root.style.setProperty('padding-bottom','0px','important');}catch(e){}
   var cCat=findCard(root,'Despesas por categoria');
   var cPlan=findCard(root,'Orçamento planejado vs realizado');
   var kpi=root.querySelector('.d27h')||root.querySelector('.d27g');
   var wrap=root.querySelector('.ch20-wrap')||root.querySelector('.ch18-wrap');
   if(!wrap){
    var tmp=root.querySelector('.dash-pane');
    if(tmp&&tmp.parentNode&&tmp.parentNode!==root)wrap=tmp.parentNode;
   }
   if(!wrap){
    wrap=document.createElement('div');
    wrap.className='ch20-wrap ch18-wrap';
    wrap.innerHTML='<div class="dash-pane" data-dp="resumo"></div><div class="dash-pane" data-dp="categorias"></div><div class="dash-pane" data-dp="planejado"></div>';
    var holder=cRec.parentNode;
    if(holder&&holder!==root&&holder.parentNode===root)root.replaceChild(wrap,holder);
    else root.appendChild(wrap);
   }
   wrap.classList.add('ch20-wrap'); wrap.classList.add('ch18-wrap');
   var pRes=wrap.querySelector('.dash-pane[data-dp="resumo"]');
   var pCat=wrap.querySelector('.dash-pane[data-dp="categorias"]');
   var pPla=wrap.querySelector('.dash-pane[data-dp="planejado"]');
   function mkPane(dp,first){
    var d=document.createElement('div'); d.className='dash-pane'; d.setAttribute('data-dp',dp);
    if(first&&wrap.firstChild)wrap.insertBefore(d,wrap.firstChild); else wrap.appendChild(d);
    return d;
   }
   if(!pRes)pRes=mkPane('resumo',true);
   if(!pCat)pCat=mkPane('categorias',false);
   if(!pPla)pPla=mkPane('planejado',false);
   var tabs=root.querySelector('.dash-tabs');
   if(!tabs){
    tabs=document.createElement('div'); tabs.className='dash-tabs ch18-top';
    tabs.innerHTML='<button type="button" data-dt="resumo">Resumo</button><button type="button" data-dt="categorias">Categorias</button><button type="button" data-dt="planejado">Planejado</button>';
   }
   tabs.classList.add('ch18-top');
   if(tabs.parentNode!==root||root.firstElementChild!==tabs)root.insertBefore(tabs,root.firstChild);
   bindTabs(tabs);
   if(kpi){
    if(kpi.parentNode!==pRes||pRes.firstElementChild!==kpi)pRes.insertBefore(kpi,pRes.firstChild);
   }
   if(cRec.parentNode!==pRes||cRec.previousElementSibling!==(kpi||null))pRes.appendChild(cRec);
   if(cCat&&cCat.parentNode!==pCat)pCat.appendChild(cCat);
   if(cPlan&&cPlan.parentNode!==pPla)pPla.appendChild(cPlan);
   var titles=root.querySelectorAll('.sec-title');
   for(var t=0;t<titles.length;t++){
    var tt=(titles[t].textContent||'');
    if((tt.indexOf('Gráficos')===0||tt.indexOf('Visão geral')===0)&&titles[t].parentNode)titles[t].parentNode.removeChild(titles[t]);
   }
   var chips=root.querySelectorAll('.hero27h');
   for(var c=0;c<chips.length;c++){ if(chips[c].parentNode)chips[c].parentNode.removeChild(chips[c]); }
   var grids=root.querySelectorAll('.grid');
   for(var g=0;g<grids.length;g++){
    var gr=grids[g];
    if(gr.children.length===0&&gr.parentNode&&!wrap.contains(gr))gr.parentNode.removeChild(gr);
   }
   applyTab(TAB);
  }catch(e){}
 }
 function run(){ try{build();}catch(e){} }
 var _r=render;
 render=function(){ _r(); run(); try{setTimeout(run,60);setTimeout(run,300);}catch(e){} };
 window.addEventListener('resize',function(){try{fit();}catch(e){}});
 window.addEventListener('orientationchange',function(){setTimeout(function(){try{fit();}catch(e){}},200);});
 window.addEventListener('hashchange',function(){setTimeout(run,30);});
 try{ var n=0; var iv=setInterval(function(){run(); if(++n>16)clearInterval(iv);},250); }catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();