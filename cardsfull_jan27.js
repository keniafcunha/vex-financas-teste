(function(){
try{
 if(typeof state==='undefined'||!state||!state.cards||typeof V==='undefined'||!V.contas)return;
 if(V._cf27)return;
 function addM(ymd,n){
  if(typeof addMonths==='function')return addMonths(ymd,n);
  var y=+ymd.slice(0,4),m=+ymd.slice(5,7),d=+ymd.slice(8,10);
  var t0=y*12+(m-1)+n;var ny=Math.floor(t0/12),nm=t0%12+1;
  var last=new Date(ny,nm,0).getDate();if(d>last)d=last;
  return ny+'-'+('0'+nm).slice(-2)+'-'+('0'+d).slice(-2);
 }
 function ex(mo,n,a,v,pi){for(var i=0;i<state.tx.length;i++){var x=state.tx[i];if(String(x.d).slice(0,7)!==mo)continue;if(x.n!==n||x.a!==a)continue;if(Math.abs((x.v||0)-v)>0.005)continue;if(x.parcI===pi)return true;}return false;}
 var src=state.tx.slice(),added=0;
 for(var s=0;s<src.length;s++){
  var t=src[s];
  if(!t||t.t!=='despesa'||!t.d||t.rec)continue;
  var obs=String(t.obs||'');
  var mm=/Parcela\s+([0-9]+)\s+de\s+([0-9]+)/.exec(obs);
  var T=(t.parc&&t.parc>1)?t.parc:(mm?parseInt(mm[2],10):0);
  var X=t.parcI?t.parcI:(mm?parseInt(mm[1],10):0);
  if(!T||!X||X>=T)continue;
  if(!t.parc)t.parc=T;if(!t.parcI)t.parcI=X;
  if(!t.grp)t.grp='gp27c_'+s;
  for(var p=X+1;p<=T;p++){
   var d3=addM(t.d,p-X),mo=String(d3).slice(0,7);
   if(ex(mo,t.n,t.a,t.v,p))continue;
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
 var MES=function(){return String(state.period||'2027-01').slice(0,7);};
 function cardOf(nm){var c=null;(state.cards||[]).forEach(function(x){if(x&&x.n===nm)c=x;});return c;}
 function sums(c){
  var mes=MES(),jan=0,fut=0;
  (state.tx||[]).forEach(function(t){
   if(!t||t.a!==c.n||t.t!=='despesa')return;
   var m=String(t.d).slice(0,7);
   if(m===mes)jan+=t.v;else if(m>mes)fut+=t.v;
  });
  jan=Math.round(jan*100)/100;fut=Math.round(fut*100)/100;
  return {jan:jan,fut:fut,used:Math.round((jan+fut)*100)/100};
 }
 function pctOf2(a,b){if(!b||b<=0)return 0;var r=Math.round(a/b*100);return isFinite(r)?Math.min(100,Math.max(0,r)):0;}
 var _vc=V.contas;
 V._cf27=1;
 V.contas=function(){
  var out=_vc();
  if(Q&&Q.cartao){
   var c=cardOf(Q.cartao);
   if(!c)return out;
   var S=sums(c),lim=c.lim||0,disp=Math.max(0,Math.round((lim-S.used)*100)/100),pc=pctOf2(S.used,lim);
   var tail='';
   var iList=out.indexOf('<div class="card list"');
   if(iList>=0)tail=out.slice(iList);
   var h='<div style="margin-bottom:12px"><a href="#/contas" style="text-decoration:none;font-weight:700;color:var(--v);font-size:13px">‹ Contas e cartões</a></div>';
   h+='<div class="card"><div class="kpi-label" style="color:var(--v)">'+esc(String(c.brand||'').toUpperCase())+'</div><h3 style="font-size:18px;margin:6px 0 14px">'+esc(c.n)+'</h3>';
   h+='<div class="stat-row" style="margin-top:0"><div class="stat"><span class="muted small">Fatura aberta</span><b>'+fmtMoney(S.jan)+'</b></div>';
   h+='<div class="stat"><span class="muted small">Parcelas futuras</span><b>'+fmtMoney(S.fut)+'</b></div>';
   h+='<div class="stat"><span class="muted small">Limite disponível</span><b class="pos">'+fmtMoney(disp)+'</b></div></div>';
   if(lim>0){
    h+='<div class="progress accent" style="margin-top:14px"><i style="width:'+pc+'%"></i></div>';
    h+='<div class="muted small" style="margin-top:6px">'+pc+'% do limite de '+fmtMoney(lim)+' · vence '+fmtDate(c.due)+'</div>';
    h+='<div class="muted small" style="margin-top:4px">Comprometido '+fmtMoney(S.used)+' (fatura + parcelas futuras)</div>';
   }else{
    h+='<div class="muted small" style="margin-top:10px">Comprometido '+fmtMoney(S.used)+' (fatura + parcelas futuras) · limite não informado</div>';
   }
   h+='<div style="margin-top:12px"><button class="btn btn-soft" data-limedit="'+esc(c.n)+'">'+(lim>0?'Alterar limite ('+fmtMoney(lim)+')':'Definir limite')+'</button></div></div>';
   return h+tail;
  }
  var idx=out.indexOf('<div class="grid cols-3">');
  if(idx<0)return out;
  var cards=(state.cards||[]).map(function(c){
   var S=sums(c),lim=c.lim||0,av=Math.max(0,Math.round((lim-S.used)*100)/100),pc=pctOf2(S.used,lim);
   var h='<a class="card tap" href="#/contas?cartao='+encodeURIComponent(c.n)+'" style="display:block;text-decoration:none;color:inherit">';
   h+='<div class="kpi-label" style="color:var(--v)">'+esc(String(c.brand||'').toUpperCase())+'</div>';
   h+='<h3 style="font-size:16px;margin:6px 0 14px">'+esc(c.n)+'</h3>';
   h+='<div class="muted small">Fatura aberta</div><div style="font-size:22px;font-weight:800;margin:2px 0 12px">'+fmtMoney(S.jan)+'</div>';
   if(lim>0){
    h+='<div class="progress accent"><i style="width:'+pc+'%"></i></div>';
    h+='<div class="muted small" style="margin-top:6px">'+pc+'% do limite de '+fmtMoney(lim)+'</div>';
    h+='<div class="muted small" style="margin-top:4px">Comprometido '+fmtMoney(S.used)+' · disponível '+fmtMoney(av)+'</div>';
   }else{
    h+='<div class="progress accent"><i style="width:0%"></i></div><div class="muted small" style="margin-top:6px">Comprometido '+fmtMoney(S.used)+' · limite não informado</div>';
   }
   h+='<div style="margin-top:14px"><span class="tag badge-warn">vence '+fmtDate(c.due)+'</span></div></a>';
   return h;
  }).join('');
  return out.slice(0,idx)+'<div class="grid cols-3">'+cards+'</div>';
 };
 try{save();}catch(e){}
 if(typeof render==='function'){try{render();}catch(e){}}
}catch(e){}
})();