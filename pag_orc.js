(function(){
window.addEventListener('error',function(ev){
try{
var d=document.createElement('div');
d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#f2546b;color:#fff;padding:8px 12px;border-radius:10px;font:12px/1.4 sans-serif';
d.textContent='Erro no app: '+(ev.message||'');
document.body.appendChild(d);
}catch(e){}
});
try{
function ensure(){
var ok=false;
for(var i=0;i<PAGES.length;i++){if(PAGES[i].id==='orcamentos')ok=true;}
if(!ok)PAGES.push({id:'orcamentos',t:'Orçamentos',ic:'orcamentos'});
}
ensure();
if(!state.budgets)state.budgets=[];
var bd=null;
function num(s){s=String(s||'').trim();if(typeof vexNum==='function'){var v=vexNum(s);if(v)return v;}return parseFloat(s.split('.').join('').split(',').join('.'))||0;}
function setBud(n,v){
var arr=state.budgets,hit=false;
for(var i=0;i<arr.length;i++){if(arr[i].n===n){arr[i].p=v;hit=true;}}
if(!hit)arr.push({n:n,p:v});
if(v<=0)state.budgets=arr.filter(function(b){return b.n!==n;});
save();
}
function openBud(n){
if(!bd){
bd=document.createElement('dialog');bd.className='modal';
bd.innerHTML='<div class="modal-head"><h3 id="budT">Planejamento</h3><button type="button" class="x" id="budX" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="budVal">Quanto planejou para este mês</label><input id="budVal" inputmode="decimal" placeholder="0,00"></div><div class="muted small" id="budInfo" style="margin-top:-6px"></div></div><div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" class="ghost" id="budDel">Remover</button><button type="button" class="primary" style="flex:1" id="budSave">Salvar</button></div>';
document.body.appendChild(bd);
$('budX').onclick=function(){bd.close();};
$('budSave').onclick=function(){
var v=num($('budVal').value);
if(!(v>0)){toast('Informe o valor planejado');return;}
setBud(bd.dataset.n,v);bd.close();toast('Planejamento salvo');render();
};
$('budDel').onclick=function(){setBud(bd.dataset.n,0);bd.close();toast('Planejamento removido');render();};
}
bd.dataset.n=n;
$('budT').textContent=n;
var cur=0;(state.budgets||[]).forEach(function(b){if(b.n===n)cur=b.p;});
$('budVal').value=cur>0?String(cur.toFixed(2)).split('.').join(','):'';
var h=state.hist[state.period]||{cats:[]},rf=0;
(h.cats||[]).forEach(function(c){if(c[0]===n)rf=c[1];});
$('budInfo').textContent='Gasto neste mês: '+fmtMoney(rf);
bd.showModal();
}
V.orcamentos=function(){
var h=state.hist[state.period]||{cats:[]};
var map={};(h.cats||[]).forEach(function(c){map[c[0]]=c[1];});
var names=[],plan={};
(state.budgets||[]).forEach(function(b){plan[b.n]=b.p;if(names.indexOf(b.n)<0)names.push(b.n);});
(state.cats||[]).forEach(function(c){if(c.t==='despesa'&&names.indexOf(c.n)<0)names.push(c.n);});
var totP=0,totR=0;
names.forEach(function(n){totP+=(plan[n]||0);totR+=(map[n]||0);});
var rows=names.map(function(n){
var p=plan[n]||0,r=map[n]||0;
var over=p>0&&r>p;
var pc=p>0?Math.min(100,Math.round(r/p*100)):0;
var bar=p>0?('<div class="b-track" style="margin-top:8px"><div class="b-fill" style="width:'+pc+'%;background:'+(over?'linear-gradient(90deg,#f2546b,#ff8fa3)':(CATC[n]||'#6d5efc'))+'"></div></div>'):'';
var right=p>0?('<div style="font-weight:800" class="'+(over?'neg':'')+'">'+fmtMoney(r)+'</div><div class="muted small">de '+fmtMoney(p)+'</div>'):'<div class="muted small">definir</div>';
return '<div class="list-row tap" data-bud="'+esc(n)+'" style="cursor:pointer"><div class="grow"><div style="font-weight:700">'+esc(n)+'</div>'+(p>0&&r>0?'<div class="muted small">'+Math.round(r/p*100)+'% do planejado</div>':'')+bar+'</div><div class="right">'+right+'</div></div>';
}).join('');
var top='<div class="stat-row"><div class="stat"><span class="muted small">Planejado</span><b>'+fmtMoney(totP)+'</b></div><div class="stat"><span class="muted small">Realizado</span><b class="'+(totP>0&&totR>totP?'neg':'pos')+'">'+fmtMoney(totR)+'</b></div></div>';
var body=rows?('<div class="card list" style="padding:6px 18px">'+rows+'</div>'):'<div class="empty">Sem categorias de despesa para planejar.</div>';
return '<div class="page-head"><div><h2 style="font-size:19px;font-weight:800">Orçamentos</h2></div></div>'+top+body;
};
if(!window.__vexBudClick){
window.__vexBudClick=1;
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-bud]');
if(!b)return;
openBud(b.getAttribute('data-bud'));
});
}
function fixFab(){
var fab=$('fab');if(!fab)return;
var raw=(location.hash||'').replace('#/','').split('?')[0]||'dashboard';
fab.style.display=(raw==='orcamentos')?'none':'';
}
fixFab();
if(window.MutationObserver){var cc=$('content');if(cc)new MutationObserver(fixFab).observe(cc,{childList:true});}
window.addEventListener('hashchange',function(){setTimeout(fixFab,0);});
render();
}catch(err){
var d=document.createElement('div');
d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#f2546b;color:#fff;padding:8px 12px;border-radius:10px;font:12px/1.4 sans-serif';
d.textContent='Erro no app: '+(err&&err.message?err.message:String(err));
document.body.appendChild(d);
}
})();
