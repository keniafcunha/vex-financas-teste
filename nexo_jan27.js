(function(){
try{
 var AN='Nexo Soluções', SUB='seu dinheiro, com clareza';
 document.title=AN+' · '+SUB;
 try{var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#1d4ed8');}catch(e){}
 function apply(){
  try{
   var bm=document.querySelector('.brand-mark');if(bm&&bm.textContent!=='N')bm.textContent='N';
   var bn=document.querySelector('.brand-name');if(bn&&bn.textContent!==AN)bn.textContent=AN;
   var bs=document.querySelector('.brand-sub');if(bs&&bs.textContent!==SUB)bs.textContent=SUB;
   var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),n;
   while((n=w.nextNode())){
    var v=n.nodeValue;
    if(v&&v.indexOf('Vex')>=0)n.nodeValue=v.split('Vex Finanças').join(AN).split('Vex').join('Nexo');
   }
  }catch(e){}
 }
 apply();
 try{var _r=render;render=function(){_r();apply();};}catch(e){}
 try{new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});}catch(e){}
}catch(e){}
})();