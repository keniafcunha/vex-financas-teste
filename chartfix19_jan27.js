
(function(){
try{
 if(typeof V==='undefined'||V._ch19)return; V._ch19=1;
 function css(){
  try{
   if(document.getElementById('ch19css'))return;
   var st=document.createElement('style'); st.id='ch19css';
   st.textContent='.ch18-wrap .dash-pane .d27h{gap:6px !important}'
    +'.ch18-wrap .dash-pane .d27h .blk{display:none !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi{padding:7px 11px !important;gap:9px !important;border-radius:16px !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi-ic{width:30px !important;height:30px !important;border-radius:10px !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi-ic svg{width:15px !important;height:15px !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi-label{font-size:11px !important;line-height:1.1 !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi-sub{font-size:9.5px !important;line-height:1.15 !important}'
    +'.ch18-wrap .dash-pane .d27h .kpi-val{font-size:19px !important;line-height:1.1 !important}'
    +'.ch18-wrap .dash-pane .d27h .big .kpi-ic{width:34px !important;height:34px !important;border-radius:12px !important}'
    +'.ch18-wrap .dash-pane .d27h .big .kpi-val{font-size:24px !important}'
    +'.ch18-wrap .dash-pane .d27h .pair .kpi-val{font-size:16px !important}'
    +'.ch18-wrap .dash-pane .d27h .pair .kpi{padding:6px 10px !important}'
    +'.ch18-wrap .dash-pane .chart-card{padding:10px 10px 6px !important}'
    +'.ch18-wrap .dash-pane .chart-card h3{font-size:15px !important;margin:0 !important}';
   document.head.appendChild(st);
  }catch(e){}
 }
 function run(){ css(); }
 var _r=render;
 render=function(){ _r(); run(); };
 try{ new MutationObserver(function(){run();}).observe(document.getElementById('content')||document.body,{childList:true,subtree:false}); }catch(e){}
 try{ var n=0; var iv=setInterval(function(){run(); if(++n>20)clearInterval(iv);},250); }catch(e){}
 run();
}catch(e){}
})();