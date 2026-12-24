(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.parc27b)return;
 function addM(ymd,n){
  if(typeof addMonths==='function')return addMonths(ymd,n);
  var y=+ymd.slice(0,4),m=+ymd.slice(5,7),d=+ymd.slice(8,10);
  var t0=y*12+(m-1)+n;var ny=Math.floor(t0/12),nm=t0%12+1;
  var last=new Date(ny,nm,0).getDate();if(d>last)d=last;
  return ny+'-'+('0'+nm).slice(-2)+'-'+('0'+d).slice(-2);
 }
 function exists(mo,n,a,v,parcI){
  for(var i=0;i<state.tx.length;i++){
   var x=state.tx[i];
   if(String(x.d).slice(0,7)!==mo)continue;
   if(x.n!==n||x.a!==a)continue;
   if(Math.abs((x.v||0)-v)>0.005)continue;
   if(x.parcI===parcI)return true;
  }
  return false;
 }
 var src=state.tx.slice(),added=0;
 for(var s=0;s<src.length;s++){
  var t=src[s];
  if(!t||t.t!=='despesa'||!t.d||t.rec)continue;
  var obs=String(t.obs||'');
  var m=/Parcela\s+([0-9]+)\s+de\s+([0-9]+)/.exec(obs);
  var T=(t.parc&&t.parc>1)?t.parc:(m?parseInt(m[2],10):0);
  var X=t.parcI?t.parcI:(m?parseInt(m[1],10):0);
  if(!T||!X||X>=T)continue;
  if(!t.parc)t.parc=T;
  if(!t.parcI)t.parcI=X;
  if(!t.grp)t.grp='gp27b_'+s;
  for(var p=X+1;p<=T;p++){
   var d3=addM(t.d,p-X);
   var mo=String(d3).slice(0,7);
   if(exists(mo,t.n,t.a,t.v,p))continue;
   var np={d:d3,n:t.n,c:t.c,a:t.a,t:t.t,v:t.v,parc:T,parcI:p,grp:t.grp,gen:true};
   var o2=obs.replace(/Parcela\s+[0-9]+\s+de\s+[0-9]+/,'Parcela '+p+' de '+T);
   o2=o2.replace(/venc\.\s*[0-9]{2}\/[0-9]{2}\/[0-9]{4}/,'venc. '+d3.slice(8,10)+'/'+d3.slice(5,7)+'/'+d3.slice(0,4));
   if(o2)np.obs=o2;
   state.tx.push(np);added++;
  }
 }
 if(added){
  var hist={};
  for(var i=0;i<state.tx.length;i++){
   var x=state.tx[i];var m2=String(x.d).slice(0,7);
   if(m2<'2027-01')continue;
   var h=hist[m2];if(!h){h={rec:0,desp:0,pend:0,cats:[]};hist[m2]=h;}
   if(x.t==='receita'){h.rec=Math.round((h.rec+x.v)*100)/100;}
   else{
    h.desp=Math.round((h.desp+x.v)*100)/100;
    var hit=false;for(var j=0;j<h.cats.length;j++){if(h.cats[j][0]===x.c){h.cats[j][1]=Math.round((h.cats[j][1]+x.v)*100)/100;hit=true;break;}}
    if(!hit)h.cats.push([x.c,x.v]);
   }
  }
  state.hist=hist;
 }
 state.parc27b=1;
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
 if(typeof toast==='function')toast(added+' parcela(s) futuras lançadas ✓');
}catch(e){}
})();