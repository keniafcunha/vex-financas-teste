(function(){
try{
 if(typeof state==='undefined'||!state||!Array.isArray(state.third))return;
 if(window._terParc27)return;window._terParc27=1;
 function addM(ymd,k){
  var y=+ymd.slice(0,4),m=+ymd.slice(5,7),d=ymd.slice(8,10);
  var t0=y*12+(m-1)+k;
  var ny=Math.floor(t0/12),nm=t0%12+1;
  var last=new Date(ny,nm,0).getDate();
  var dd=Math.min(+d||1,last);
  return ny+'-'+('0'+nm).slice(-2)+'-'+('0'+dd).slice(-2);
 }
 var expanded=0;
 if(!state.terParc27){
  var list=state.third.slice();
  list.forEach(function(t){
   try{
    if(!t||t.rec)return;
    if(!(t.parc&&t.parc>1))return;
    if(!t.dt)return;
    var N=t.parc,base=t.dt,paid=t.paid||0;
    for(var k=1;k<N;k++){
     var d=addM(base,k),dup=false;
     for(var i=0;i<state.third.length;i++){
      var x=state.third[i];
      if(x&&x.n===t.n&&x.dir===t.dir&&x.dt===d&&Math.abs((Number(x.v)||0)-(Number(t.v)||0))<0.005){dup=true;break;}
     }
     if(dup)continue;
     state.third.push({n:t.n,v:t.v,note:(t.note||'')+' '+(k+1)+'/'+N,dir:t.dir,acc:t.acc,ok:false,rec:false,parc:1,paid:0,dt:d});
     expanded++;
    }
    t.parc=1;t.paid=0;
   }catch(e){}
  });
  state.terParc27=1;
  if(expanded){try{save();}catch(e){}}
 }
 var _vt=(typeof V!=='undefined'&&V&&typeof V.terceiros==='function')?V.terceiros:null;
 if(_vt&&!V._terMon27b){
  V._terMon27b=1;
  V.terceiros=function(){
   var out=_vt();
   try{
    var q=(typeof Q!=='undefined'&&Q)?Q:{};
    if(q.ter!==undefined&&q.ter!=='')return out;
   }catch(e){}
   return out;
  };
  V.terceiros=function(){
   var q=(typeof Q!=='undefined'&&Q)?Q:{};
   var out=_vt();
   try{
    if(q.ter===undefined||q.ter==='')return out;
    var det=state.third[+q.ter];
    if(!det)return out;
    var mes=(typeof state.period==='string')?state.period:'';
    if(!mes)return out;
    var dv=(det.dir==='p')?'p':'r';
    var sum=0,hasDate=false;
    state.third.forEach(function(x){
     if(!x||x.n!==det.n)return;
     if((x.dir==='p'?'p':'r')!==dv)return;
     var m=x.dt?String(x.dt).slice(0,7):'';
     if(m)hasDate=true;
     if(!m||m===mes)sum+=Number(x.v)||0;
    });
    if(!hasDate)return out;
    var money=(typeof fmtMoney==='function')?fmtMoney(sum):String(sum);
    out=out.replace(/(<span class="muted">Total com [^<]*<\/span><b class="det-val">)([^<]*)(<\/b>)/,function(m0,a,b,c){return a+money+c;});
   }catch(e){}
   return out;
  };
 }
 if(expanded){try{if(typeof render==='function')render();}catch(e){}try{if(typeof toast==='function')toast('Parcelas lançadas nos próximos meses: '+expanded+' ✓');}catch(e){}}
}catch(e){}
})();