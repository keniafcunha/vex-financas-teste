(function(){
try{
 if(typeof V==='undefined'||!V.dashboard)return;
 if(V._dash27h)return;
 var _vd=V.dashboard;
 var CSS='.d27h{display:flex;flex-direction:column;gap:7px;box-sizing:border-box}'
 +'.d27h .blk{flex:0 0 auto;margin:2px 2px -2px;font-size:12.5px;font-weight:800;letter-spacing:.02em}'
 +'.d27h .kpi{display:flex;flex-direction:row;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;flex:1 1 0;min-height:0;box-sizing:border-box;text-decoration:none}'
 +'.d27h .kpi-ic{width:36px;height:36px;border-radius:12px;flex:0 0 auto}'
 +'.d27h .kpi-ic svg{width:18px;height:18px}'
 +'.d27h .kpi-tx{min-width:0;flex:1}'
 +'.d27h .kpi-label{font-size:12.5px;line-height:1.15}'
 +'.d27h .kpi-val{font-size:clamp(20px,3vh,26px);line-height:1.15;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
 +'.d27h .kpi-sub{font-size:10.5px;line-height:1.2}'
 +'.d27h .big .kpi-ic{width:clamp(36px,5vh,46px);height:clamp(36px,5vh,46px);border-radius:14px}'
 +'.d27h .big .kpi-ic svg{width:clamp(18px,2.6vh,22px);height:clamp(18px,2.6vh,22px)}'
 +'.d27h .big .kpi-val{font-size:clamp(24px,4vh,34px);font-weight:800}'
 +'.d27h .pair{flex:1 1 0;display:grid;grid-template-columns:1fr 1fr;gap:8px;min-height:0}'
 +'.d27h .pair .kpi{padding:11px 12px;gap:9px}'
 +'.d27h .pair .kpi-ic{width:30px;height:30px;border-radius:10px}'
 +'.d27h .pair .kpi-ic svg{width:15px;height:15px}'
 +'.d27h .pair .kpi-label{font-size:11px}'
 +'.d27h .pair .kpi-val{font-size:clamp(16px,2.6vh,22px)}'
 +'.d27h .pair .kpi-sub{font-size:9.5px}'
 +'.hero27h{display:inline-block;padding:4px 11px;border-radius:999px;background:#f1efff;color:#6d5efc;font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;margin:0 0 8px}'
 +'@media(max-height:640px){.d27h .pair .kpi-sub{display:none}.d27h .kpi{padding:9px 11px}}';
 if(!document.getElementById('dash27hcss')){var st=document.createElement('style');st.id='dash27hcss';st.textContent=CSS;document.head.appendChild(st);}
 V.dashboard=function(){
  var out=_vd();
  var p=String(state.period||'2027-01');
  var mo=+p.slice(5,7),yr=p.slice(0,4);
  var name=(typeof MONTHS!=='undefined'&&MONTHS[mo-1])?MONTHS[mo-1]:p;
  var i1=out.indexOf('<div class="d27g">');
  if(i1<0)return out;
  var hs=out.indexOf('background:linear-gradient(120deg,#6d5efc');
  var cut=i1;
  if(hs>=0){var hc=out.lastIndexOf('<div class="card"',hs);if(hc>=0&&hc<i1)cut=hc;}
  var chip='<div class="hero27h">'+name+' de '+yr+'</div>';
  var post=out.slice(i1).split('class="d27g"').join('class="d27h"');
  return out.slice(0,cut)+chip+post;
 };
 function fit(){
  try{
   var el=document.querySelector('.d27h');if(!el)return;
   var r=el.getBoundingClientRect();
   var avail=Math.round(window.innerHeight-r.top-10);
   if(!(avail>0))return;
   if(avail<360)avail=360;
   el.style.height=avail+'px';
  }catch(e){}
 }
 V._dash27h=1;
 var _r=render;
 render=function(){_r();try{requestAnimationFrame(fit);}catch(e){try{fit();}catch(e2){}}};
 window.addEventListener('resize',function(){try{fit();}catch(e){}});
 window.addEventListener('hashchange',function(){setTimeout(fit,30);});
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();