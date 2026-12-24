(function(){
try{
 if(typeof state==='undefined'||!state)return;
 if(window._parc2_27)return;window._parc2_27=1;
 function mon(d){return String(d||'').slice(0,7);}
 function addM(ymd,n){
  var y=+String(ymd).slice(0,4),m=+String(ymd).slice(5,7),d=+String(ymd).slice(8,10);
  var t0=y*12+(m-1)+n;var ny=Math.floor(t0/12),nm=t0%12+1;
  var last=new Date(ny,nm,0).getDate();if(d>last)d=last;
  return ny+'-'+('0'+nm).slice(-2)+'-'+('0'+d).slice(-2);
 }
 var busy=false;
 function run(){
  if(busy)return;busy=true;
  try{
   if(!Array.isArray(state.tx))return;
   var done=Array.isArray(state.parcDone27)?state.parcDone27:[];
   var keys={};done.forEach(function(k){keys[k]=1;});
   var changed=false,added=[];
   var list=state.tx.slice();
   list.forEach(function(t){
    try{
     if(!t||!t.d)return;
     if(!(t.parc&&t.parc>1))return;
     var pi=+t.parcI||1;
     if(pi>=t.parc)return;
     if(!t.grp){t.grp='gp27n_'+mon(t.d)+'_'+String(t.n||'').replace(/[^A-Za-z0-9]/g,'').slice(0,14)+'_'+Math.round((+t.v||0)*100)+'_'+t.parc;changed=true;}
     for(var p=pi+1;p<=t.parc;p++){
      var d2=addM(t.d,p-pi);
      var k=t.grp+'#'+p;
      if(keys[k])continue;
      var ex=false;
      for(var i=0;i<state.tx.length;i++){
       var x=state.tx[i];
       if(!x)continue;
       if(x.grp===t.grp&&+x.parcI===p){ex=true;break;}
       if(mon(x.d)===mon(d2)&&x.n===t.n&&x.a===t.a&&Math.abs((+x.v||0)-(+t.v||0))<0.005&&+x.parc===+t.parc){ex=true;break;}
      }
      keys[k]=1;done.push(k);changed=true;
      if(ex)continue;
      var nt={d:d2,n:t.n,c:t.c,a:t.a,t:t.t,v:t.v,parc:t.parc,parcI:p,grp:t.grp,gen:true};
      if(t.rec)nt.rec=true;
      if(t.obs)nt.obs=String(t.obs).replace(/Parcela\s+[0-9]+\s+de\s+[0-9]+/,'Parcela '+p+' de '+t.parc);
      state.tx.push(nt);added.push(nt);
     }
    }catch(e){}
   });
   if(changed)state.parcDone27=done;
   if(added.length){
    added.forEach(function(nt){try{if(typeof addToHist==='function')addToHist(nt);}catch(e){}});
    try{if(typeof save==='function')save();}catch(e){}
    try{if(typeof toast==='function')toast(added.length+' parcela(s) lançada(s) nos próximos meses ✓');}catch(e){}
    setTimeout(function(){try{if(typeof render==='function')render();}catch(e){}},40);
   }
  }catch(e){}
  finally{busy=false;}
 }
 var _r=render;
 render=function(){_r();try{run();}catch(e){}};
 run();
 setTimeout(function(){try{run();}catch(e){}},250);
}catch(e){}
})();