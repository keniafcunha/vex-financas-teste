(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 if(state.recFev27)return;
 function addM(ymd,n){
  if(typeof addMonths==='function')return addMonths(ymd,n);
  var y=+ymd.slice(0,4),m=+ymd.slice(5,7),d=+ymd.slice(8,10);
  var t0=y*12+(m-1)+n;var ny=Math.floor(t0/12),nm=t0%12+1;
  var last=new Date(ny,nm,0).getDate();if(d>last)d=last;
  return ny+'-'+('0'+nm).slice(-2)+'-'+('0'+d).slice(-2);
 }
 var END='2027-12';
 var src=state.tx.slice();
 function exists(mo,n,a,v,parcI){
  for(var i=0;i<state.tx.length;i++){
   var x=state.tx[i];
   if(String(x.d).slice(0,7)!==mo)continue;
   if(x.n!==n||x.a!==a)continue;
   if(Math.abs((x.v||0)-v)>0.005)continue;
   if(parcI){if(x.parcI===parcI)return true;}
   else return true;
  }
  return false;
 }
 var nRec=0,nPar=0,added=0;
 for(var s=0;s<src.length;s++){
  var t=src[s];
  if(!t||!t.d)continue;
  var mo=String(t.d).slice(0,7);
  if(mo<'2027-01')continue;
  if(t.rec){
   var k=1;
   while(k<=240){
    var d2=addM(t.d,k);
    if(String(d2).slice(0,7)>END)break;
    k++;
    if(exists(String(d2).slice(0,7),t.n,t.a,t.v,0))continue;
    var nt={d:d2,n:t.n,c:t.c,a:t.a,t:t.t,v:t.v,rec:true,gen:true};
    if(t.obs)nt.obs=t.obs;
    if(t.parc)nt.parc=t.parc;
    state.tx.push(nt);added++;nRec++;
   }
  }
  if(t.parc&&t.parc>1&&t.parcI&&t.parcI<t.parc){
   if(!t.grp)t.grp='gp27_'+s;
   for(var p=t.parcI+1;p<=t.parc;p++){
    var d3=addM(t.d,p-t.parcI);
    var mm3=String(d3).slice(0,7);
    if(exists(mm3,t.n,t.a,t.v,p))continue;
    var np={d:d3,n:t.n,c:t.c,a:t.a,t:t.t,v:t.v,parc:t.parc,parcI:p,grp:t.grp,gen:true};
    if(t.obs)np.obs=String(t.obs).replace(/Parcela\s+[0-9]+\s+de\s+[0-9]+/,'Parcela '+p+' de '+t.parc);
    state.tx.push(np);added++;nPar++;
   }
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
   if(x.pend)h.pend=Math.round(((h.pend||0)+x.v)*100)/100;
  }
  state.hist=hist;
 }
 state.recFev27=1;
 if(typeof save==='function')save();
 if(typeof render==='function')render();
 if(added&&typeof toast==='function')toast(nRec+' recorrência(s) e '+nPar+' parcela(s) lançadas até dez/2027 ✓');
}catch(e){}
})();