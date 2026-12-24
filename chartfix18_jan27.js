
(function(){
try{
 if(typeof V==='undefined'||V._ch18)return; V._ch18=1;
 function style2(){
  try{
   if(document.getElementById('ch18css'))return;
   var st=document.createElement('style'); st.id='ch18css';
   st.textContent='.ch18-top{display:flex;gap:6px;background:#eef0f7;border-radius:14px;padding:4px;margin:2px 0 10px;flex:0 0 auto}'
    +'.ch18-top button{flex:1;border:0;background:transparent;padding:10px 6px;border-radius:11px;font-weight:700;font-size:13px;color:#6b7a93;font-family:inherit;cursor:pointer}'
    +'.ch18-top button.on{background:#fff;color:#141b2d;box-shadow:0 2px 8px rgba(20,27,45,.08)}'
    +'.ch18-wrap{display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box}'
    +'.ch18-wrap .dash-pane{display:none;flex:1 1 0;min-height:0;box-sizing:border-box;overflow-y:auto}'
    +'.ch18-wrap .dash-pane.on{display:flex;flex-direction:column;gap:10px}'
    +'.ch18-wrap .dash-pane[data-dp="resumo"]{overflow:hidden}'
    +'.ch18-wrap .dash-pane .d27h,.ch18-wrap .dash-pane .d27g{height:auto !important;max-height:none !important;min-height:0 !important;flex:1 1 0;overflow:hidden;gap:6px}'
    +'.ch18-wrap .dash-pane .chart-card{flex:0 0 auto;margin:0}'
    +'.ch18-wrap .dash-pane .chart-card .chart-head{margin-bottom:2px !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi{padding-top:9px;padding-bottom:9px}'
    +'@media(max-height:700px){.ch18-wrap .dash-pane .d27h .blk{display:none}}';
   document.head.appendChild(st);
  }catch(e){}
 }
 function layout(){
  try{
   var root=document.getElementById('content')||document.body;
   var top=root.querySelector('.ch18-top'); var wrap=root.querySelector('.ch18-wrap');
   if(!top||!wrap)return;
   var avail=Math.round(window.innerHeight-top.getBoundingClientRect().bottom-14);
   if(avail<320)avail=320;
   wrap.style.height=avail+'px';
   var ps=wrap.querySelectorAll('.dash-pane');
   for(var i=0;i<ps.length;i++){ ps[i].style.height=avail+'px'; }
  }catch(e){}
 }
 function patch(){
  try{
   style2();
   var root=document.getElementById('content')||document.body;
   var pane=root.querySelector('.dash-pane');
   if(!pane)return;
   var wrap=pane.parentElement;
   var chip=root.querySelector('.hero27h'); if(chip&&chip.parentNode)chip.parentNode.removeChild(chip);
   var tabs=wrap.querySelector('.dash-tabs');
   if(tabs&&!tabs.classList.contains('ch18-top')){
    tabs.classList.add('ch18-top');
    root.insertBefore(tabs, root.firstChild);
   }
   wrap.classList.add('ch18-wrap');
   if(!wrap.dataset.ch18bound){
    wrap.dataset.ch18bound='1';
    var tb=root.querySelector('.ch18-top');
    if(tb){ tb.addEventListener('click',function(){ setTimeout(layout,20); }); }
   }
   layout();
  }catch(e){}
 }
 var _r=render;
 render=function(){ _r(); patch(); try{setTimeout(patch,60);setTimeout(patch,350);}catch(e){} };
 window.addEventListener('resize',function(){try{layout();}catch(e){}});
 try{ new MutationObserver(function(){ patch(); }).observe(document.getElementById('content')||document.body,{childList:true,subtree:false}); }catch(e){}
 try{ var n=0; var iv=setInterval(function(){patch(); if(++n>24)clearInterval(iv);},250); }catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();