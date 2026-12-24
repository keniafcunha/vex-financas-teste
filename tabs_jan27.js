(function(){
try{
 if(window._tabs27)return;window._tabs27=1;
 function show(k){
  try{if(window.V)V._dtab=k;}catch(e){}
  try{
   var root=document.getElementById('content');if(!root)return;
   var ps=root.querySelectorAll('.dash-pane[data-dp]');
   for(var i=0;i<ps.length;i++){
    var p=ps[i],dp=p.getAttribute('data-dp'),on=(dp===k);
    if(on){
     p.classList.add('on');
     if(dp==='resumo'){p.style.display='flex';p.style.flexDirection='column';p.style.gap='8px';p.style.overflow='hidden';}
     else{p.style.display='block';p.style.overflowY='auto';p.style.overflowX='hidden';}
    }else{p.classList.remove('on');p.style.display='none';}
   }
   var bs=root.querySelectorAll('.dash-tabs button[data-dt]');
   for(var j=0;j<bs.length;j++){
    var b=bs[j],act=b.getAttribute('data-dt')===k;
    if(act)b.classList.add('on');else b.classList.remove('on');
    b.style.background=act?'#ffffff':'transparent';
    b.style.color=act?'#141b2d':'#7d8899';
    b.style.boxShadow=act?'0 2px 8px rgba(20,27,45,.10)':'none';
    b.style.fontWeight=act?'800':'700';
   }
   var tb=root.querySelector('.dash-tabs');
   if(tb){tb.style.pointerEvents='auto';tb.style.position='relative';tb.style.zIndex='5';}
  }catch(e){}
 }
 document.addEventListener('click',function(e){
  try{
   var t=e.target,b=null;
   while(t&&t!==document){if(t.getAttribute&&t.getAttribute('data-dt')){b=t;break;}t=t.parentNode;}
   if(!b)return;
   var k=b.getAttribute('data-dt');if(!k)return;
   e.preventDefault();
   show(k);
  }catch(x){}
 },true);
}catch(e){}
})();