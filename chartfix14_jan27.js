successfully downloaded text file (SHA: 32732c354e107c52eabaa1f073af00c32516453b)
(function(){
try{
 if(typeof V==='undefined'||V._ch14)return; V._ch14=1;
 var PAL=['#6d5efc','#ff5d8f','#38a3ff','#ffb23f','#12c48b','#9a7bff','#f2546b','#00b8d9','#ff8a4c','#7bc62d','#e05fb0','#3bb2b8','#c9a227','#8b97b3'];
 function ensureColors(){
  var changed=0;
  try{
   if(typeof CATC==='undefined')window.CATC={};
   var used={}; for(var k in CATC){ if(CATC[k])used[CATC[k]]=1; }
   var pi=0;
   function pick(){ for(var t=0;t<PAL.length*4;t++){ var c=PAL[(pi++)%PAL.length]; if(!used[c]){used[c]=1;return c;} } var c=PAL[(pi++)%PAL.length]; used[c]=1; return c; }
   (state.cats||[]).forEach(function(c){ if(!c||!c.n)return; if(!CATC[c.n]){CATC[c.n]=pick();changed++;} });
   (state.tx||[]).forEach(function(t){ if(t&&t.t==='despesa'&&t.c&&!CATC[t.c]){CATC[t.c]=pick();changed++;} });
   if(!CATC['Sem categoria']){CATC['Sem categoria']='#b6bfd1';changed++;}
  }catch(e){}
  return changed;
 }
 function catsData(){
  var p=String(state.period||'2027-01'), h=(state.hist||{})[p]||{};
  var desp=+h.desp||0, map={}, sum=0;
  (state.tx||[]).forEach(function(t){
   if(!t||t.t!=='despesa')return;
   if(String(t.d).slice(0,7)!==p)return;
   var v=+t.v||0; if(v<=0)return;
   var name=t.c||'Sem categoria';
   map[name]=(map[name]||0)+v; sum+=v;
  });
  var res=Math.round((desp-sum)*100)/100;
  if(res>0.01){ map['Sem categoria']=Math.round(((map['Sem categoria']||0)+res)*100)/100; sum=Math.round((sum+res)*100)/100; }
  var arr=Object.keys(map).map(function(k){return [k,Math.round(map[k]*100)/100];});
  arr.sort(function(a,b){return b[1]-a[1];});
  var total=Math.max(desp,sum);
  return {arr:arr,total:total};
 }
 function donutHtml(){
  var d=catsData(), arr=d.arr, total=d.total||1, C2=2*Math.PI*62, acc=0;
  var s='<div class="donut-wrap"><svg viewBox="0 0 200 200" class="donut-svg">', labs='';
  arr.forEach(function(c){
   if(!c[1])return;
   var col=(window.CATC&&CATC[c[0]])||'#8b97b3', len=C2*c[1]/total, frac=c[1]/total;
   s+='<circle cx="100" cy="100" r="62" fill="none" stroke="'+col+'" stroke-width="26" stroke-dasharray="'+len.toFixed(2)+' '+(C2-len).toFixed(2)+'" stroke-dashoffset="'+(-acc).toFixed(2)+'" transform="rotate(-90 100 100)"/>';
   if(frac>=0.07){var mid=((acc+len/2)/C2)*Math.PI*2-Math.PI/2;labs+='<text x="'+(100+Math.cos(mid)*62).toFixed(1)+'" y="'+(100+Math.sin(mid)*62+4).toFixed(1)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">'+Math.round(frac*100)+'%</text>';}
   acc+=len;
  });
  s+=labs;
  s+='<text x="100" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="#6b7a93">despesas</text>';
  s+='<text x="100" y="119" text-anchor="middle" font-size="12.5" font-weight="800" fill="#141b2d">'+(typeof fmtMoney==='function'?fmtMoney(total):('R$ '+total.toFixed(2)))+'</text></svg>';
  var lg='<div class="lg">';
  arr.forEach(function(c){
   if(!c[1])return;
   lg+='<div class="lg-row"><span class="dot" style="background:'+((window.CATC&&CATC[c[0]])||'#8b97b3')+'"></span>'+c[0]+'<span class="lg-val">'+(typeof fmtMoney==='function'?fmtMoney(c[1]):c[1].toFixed(2))+' · '+Math.round(c[1]/total*100)+'%</span></div>';
  });
  lg+='</div>';
  return s+lg+'</div>';
 }
 function sub(){
  try{ var p=String(state.period||'2027-01'); var m=+p.slice(5,7), y=p.slice(0,4);
   var MN=window.MONTHS||['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
   return MN[m-1]+' de '+y;
  }catch(e){ return ''; }
 }
 function head(){ return '<div class="chart-head" style="display:block"><div><h3>Despesas por categoria</h3><div class="chart-sub">'+sub()+'</div></div></div>'; }
 function patch(){
  try{
   var chg=ensureColors();
   if(chg>0&&!V._ch14r){V._ch14r=1;setTimeout(function(){try{_r();patch();}catch(e){}},10);}
   var root=document.getElementById('content')||document.body;
   var hs=root.querySelectorAll('h3');
   for(var i=0;i<hs.length;i++){
    if((hs[i].textContent||'').trim()==='Despesas por categoria'){
     var cc=hs[i].closest('.chart-card');
     if(cc&&cc.dataset.ch13!=='1'){ cc.innerHTML=head()+donutHtml(); cc.dataset.ch13='1'; }
    }
   }
  }catch(e){}
 }
 var _r=render;
 render=function(){ _r(); patch(); try{setTimeout(patch,60);setTimeout(patch,300);}catch(e){} };
 try{ new MutationObserver(function(){ patch(); }).observe(document.getElementById('content')||document.body,{childList:true,subtree:false}); }catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
 console.log('CH14 donut colors+100% carregado');
}catch(e){}
})();