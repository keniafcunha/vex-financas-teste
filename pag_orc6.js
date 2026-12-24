(function(){
try{
if(!state.budgets)state.budgets=[];
var __ok=false;
for(var __i=0;__i<PAGES.length;__i++){if(PAGES[__i].id==='orcamentos')__ok=true;}
if(!__ok)PAGES.push({id:'orcamentos',t:'Orçamentos',ic:'orcamentos'});
var __o=[],__ord=[],__ci=-1;
for(var __j=0;__j<PAGES.length;__j++){if(PAGES[__j].id==='orcamentos')__o.push(PAGES[__j]);else __ord.push(PAGES[__j]);}
__o.forEach(function(p){__ord.push(p);});
for(var __k=0;__k<__ord.length;__k++){if(__ord[__k].id==='categorias')__ci=__k;}
if(__ci>=0&&__ord.length>__ci+1&&__ord[__ci+1].id!=='orcamentos'){var __x=__ord.splice(__ord.length-1,1)[0];__ord.splice(__ci+1,0,__x);}
PAGES.length=0;__ord.forEach(function(p){PAGES.push(p);});


if(!window.__vexBudClick){
window.__vexBudClick=1;
document.addEventListener('click',function(e){
if(!e.target.closest)return;
var b=e.target.closest('[data-bud]');
if(!b)return;
openBud(b.getAttribute('data-bud'));
});
}
var bd=null;
function num(s){s=String(s||'').trim();if(typeof vexNum==='function'){var v=vexNum(s);if(v)return v;}return parseFloat(s.split('.').join('').split(',').join('.'))||0;}
function findBud(n,per){
var arr=state.budgets,oneoff=null;
for(var i=0;i<arr.length;i++){
if(arr[i].n!==n)continue;
if(arr[i].rec!==false)return arr[i];
if(arr[i].m===per)return arr[i];
if(!oneoff)oneoff=arr[i];
}
return oneoff;
}
function setBud(n,v,isRec,per){
state.budgets=(state.budgets||[]).filter(function(b){
if(b.n!==n)return true;
if(isRec&&b.rec!==false)return false;
if(!isRec&&b.rec===false&&b.m===per)return false;
return true;
});
if(v>0)state.budgets.push({n:n,p:v,rec:!!isRec,m:per});
if(typeof save==='function')save();
}
function openBud(n){
var per=state.period;
if(!bd){
bd=document.createElement('dialog');bd.className='modal';
bd.innerHTML='<div class="modal-head"><h3 id="budT">Planejamento</h3><button type="button" class="x" id="budX" data-budclose="1" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="budVal">Quanto planejou para este mês</label><input id="budVal" inputmode="decimal" placeholder="0,00"></div><div class="field"><label for="budRec">Repetir esse planejamento</label><select id="budRec" style="width:100%;padding:12px;border-radius:12px;border:1px solid #e3e6f0;font-size:15px;background:#fff"><option value="1">Todo mês (recorrente)</option><option value="0">Só neste mês</option></select></div><div class="muted small" id="budInfo" style="margin-top:-6px"></div></div><div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" class="ghost" id="budDel">Remover</button><button type="button" class="primary" style="flex:1" id="budSave">Salvar</button></div>';
document.body.appendChild(bd);
bd.addEventListener('click',function(e){
var el=e.target;
if(el===bd){bd.close();return;}
while(el&&el!==bd){
if(el.getAttribute&&(el.getAttribute('data-budclose')||el.id==='budX')){bd.close();return;}
el=el.parentNode;
}
},true);
bd.addEventListener('cancel',function(){bd.close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&bd&&bd.open)bd.close();});
$('budX').onclick=function(){bd.close();};
$('budSave').onclick=function(){
var v=num($('budVal').value);
if(!(v>0)){toast('Informe o valor planejado');return;}
var rc=$('budRec').value==='1';
setBud(bd.dataset.n,v,rc,per);bd.close();toast(rc?'Planejamento salvo (todo mês)':'Planejamento salvo (só neste mês)');render();
};
$('budDel').onclick=function(){setBud(bd.dataset.n,0,true,per);setBud(bd.dataset.n,0,false,per);bd.close();toast('Planejamento removido');render();};
}
bd.dataset.n=n;
$('budT').textContent=n;
var cur=findBud(n,per);
$('budVal').value=cur&&cur.p>0?String(cur.p.toFixed(2)).split('.').join(','):'';
$('budRec').value=(cur&&cur.rec!==false)?'1':'0';
if(!cur)$('budRec').value='1';
var h=state.hist[per]||{cats:[]},rf=0;
(h.cats||[]).forEach(function(c){if(c[0]===n)rf=c[1];});
$('budInfo').textContent='Gasto neste mês: '+fmtMoney(rf);
bd.showModal();
}
window.openBud=openBud;
V.orcamentos=function(){
var per=state.period;
var h=state.hist[per]||{cats:[]};
var map={};(h.cats||[]).forEach(function(c){map[c[0]]=c[1];});
var plan={},recm={},names=[];
(state.budgets||[]).forEach(function(b){
var applies=(b.rec!==false)||(b.m===per);
if(!applies)return;
plan[b.n]=b.p;recm[b.n]=(b.rec!==false);
if(names.indexOf(b.n)<0)names.push(b.n);
});
(state.cats||[]).forEach(function(c){
if(c.t==='despesa'&&names.indexOf(c.n)<0)names.push(c.n);
});
var totP=0,totR=0;
names.forEach(function(n){totP+=(plan[n]||0);totR+=(map[n]||0);});
var rows=names.map(function(n){
var p=plan[n]||0,r=map[n]||0;
var over=p>0&&r>p;
var pc=p>0?Math.min(100,Math.round(r/p*100)):0;
var bar=p>0?('<div class="b-track" style="margin-top:8px"><div class="b-fill" style="width:'+pc+'%;background:'+(over?'linear-gradient(90deg,#f2546b,#ff8fa3)':(CATC[n]||'#6d5efc'))+'"></div></div>'):'';
var right=p>0?('<div style="font-weight:800" class="'+(over?'neg':'')+'">'+fmtMoney(r)+'</div><div class="muted small">de '+fmtMoney(p)+'</div>'):'<div class="muted small">definir</div>';
var badge=p>0?('<span class="muted small" style="font-size:11px;border:1px solid #e3e6f0;border-radius:999px;padding:1px 7px;margin-left:6px">'+(recm[n]?'todo mês':'só neste mês')+'</span>'):'';
var sub=(p>0&&r>0)?('<div class="muted small">'+Math.round(r/p*100)+'% do planejado</div>'):'';
return '<div class="list-row tap" data-bud="'+esc(n)+'" style="cursor:pointer"><div class="grow"><div style="font-weight:700">'+esc(n)+badge+'</div>'+sub+bar+'</div><div class="right">'+right+'</div></div>';
}).join('');
var top='<div class="stat-row"><div class="stat"><span class="muted small">Planejado</span><b>'+fmtMoney(totP)+'</b></div><div class="stat"><span class="muted small">Realizado</span><b class="'+(totP>0&&totR>totP?'neg':'pos')+'">'+fmtMoney(totR)+'</b></div></div>';
var body=rows?('<div class="card list" style="padding:6px 18px">'+rows+'</div>'):'<div class="empty">Sem categorias de despesa para planejar.</div>';
return '<div class="page-head"><div><h2 style="font-size:19px;font-weight:800">Orçamentos</h2></div></div>'+top+body;
};
if(typeof window.__vexFixFab!=='function'){
window.__vexFixFab=function(){
var fab=$('fab');if(!fab)return;
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
fab.style.display=(raw==='orcamentos')?'none':'';
};
var cc=$('content');if(cc&&window.MutationObserver)new MutationObserver(window.__vexFixFab).observe(cc,{childList:true});
window.addEventListener('hashchange',function(){setTimeout(window.__vexFixFab,0);});
window.__vexFixFab();
}
render();
}catch(err){
var d=document.createElement('div');
d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#f2546b;color:#fff;padding:8px 12px;border-radius:10px;font:12px/1.4 sans-serif';
d.textContent='Erro no app: '+(err&&err.message?err.message:String(err));
document.body.appendChild(d);
}
})();
