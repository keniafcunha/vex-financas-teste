(function(){
try{
 if(window._clean27)return;window._clean27=1;
 try{window.heroBlock=function(){return '';};}catch(e){}
 try{window.chartLine=function(){return '';};}catch(e){}
 function sweep(){
  try{
   var root=document.getElementById('content');if(!root)return;
   var cards=root.querySelectorAll('.card,.chart-card');
   for(var i=cards.length-1;i>=0;i--){
    var t=cards[i].textContent||'';
    if(t.indexOf('Olá, Kenia')>=0||t.indexOf('Evolução do saldo')>=0){
     if(cards[i].parentNode)cards[i].parentNode.removeChild(cards[i]);
    }
   }
  }catch(e){}
 }
 var _r=render;
 render=function(){_r();try{sweep();}catch(e){}try{setTimeout(sweep,80);setTimeout(sweep,300);}catch(e){}};
 try{new MutationObserver(sweep).observe(document.getElementById('content')||document.body,{childList:true,subtree:true});}catch(e){}
 try{sweep();}catch(e){}
}catch(e){}
})();