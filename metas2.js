var vexMetasTab='metas';
var vexDesafioRows=[10,20,30,40,50,70,100,130,160,190,200];
function vexDesafioState(){return state.challenge||(state.challenge={});}
function vexSeg(active){
function b(id,label){return '<button data-mtab="'+id+'" style="flex:1;font:inherit;font-weight:800;font-size:13.5px;padding:9px 0;border:0;border-radius:14px;background:'+(active===id?'var(--surface)':'transparent')+';color:'+(active===id?'var(--ink)':'var(--muted)')+';box-shadow:'+(active===id?'0 1px 3px rgba(20,27,45,.14)':'none')+'">'+label+'</button>';}
return '<div style="display:flex;gap:4px;background:#eceefb;border-radius:18px;padding:4px;margin-bottom:14px">'+b('metas','Metas')+b('desafio','Desafio')+'</div>';
}
function vexPad(n){return n<10?'0'+n:''+n;}
function vexDesafioHTML(){
var st=vexDesafioState(),total=0,cells='';
var circV='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c3cbe0" stroke-width="2.2" style="display:block"><circle cx="12" cy="12" r="9"/></svg>';
var circC='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="display:block"><circle cx="12" cy="12" r="10" fill="#12c48b"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
for(var r=0;r<vexDesafioRows.length;r++){
var v=vexDesafioRows[r];
for(var c=0;c<10;c++){
var id=r*10+c,d=st[id];
if(d)total+=v;
var dt=d?vexFmtBr(d).slice(0,5):'';
cells+='<button data-ch="'+id+'" aria-label="'+(d?'Guardado':'Marcar')+' R$ '+v+'" style="font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:5px 1px 4px;min-height:48px;border-radius:11px;border:1px solid '+(d?'#a9e6cf':'#dfe4f2')+';background:'+(d?'#ecfaf4':'var(--surface)')+'"><span style="font-weight:800;font-size:8.5px;line-height:1;white-space:nowrap;color:var(--ink)">R$ '+v+'</span>'+(d?circC+'<span style="font-size:7.5px;font-weight:700;color:#0a9a6c;line-height:1">'+dt+'</span>':circV)+'</button>';
}
}
var pc=Math.min(100,Math.round(total/10000*100));
return '<div style="background:var(--surface);border:1px solid var(--line);border-radius:24px;padding:14px 12px 16px;box-shadow:var(--sh)"><div style="text-align:center;margin-bottom:12px"><h2 style="font-size:19px;font-weight:800;letter-spacing:-.02em">Desafio R$ 10.000</h2><div style="height:3px;width:96px;margin:6px auto 0;border-radius:3px;background:linear-gradient(90deg,#12c48b,#6d5efc)"></div></div><div style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px">'+cells+'</div><div style="margin-top:16px"><div class="progress accent"><i style="width:'+pc+'%"></i></div><div style="margin-top:10px;text-align:center;background:#16202e;color:#fff;border-radius:14px;padding:11px;font-weight:800;font-size:14px">TOTAL: '+fmtMoney(total)+' de R$ 10.000</div></div></div>';
}
V.metas=function(){
var seg=vexSeg(vexMetasTab);
if(vexMetasTab==='desafio')return head('Metas','Desafio dos R$ 10.000 — toque no valor quando guardar.')+seg+vexDesafioHTML();
var gs=state.goals||[];
var tiles=gs.map(function(g,i){
var pc=Math.min(100,pctOf(g.s,g.t));
var prazo='';
if(g.d){var dd=Math.ceil((new Date(g.d+'T00:00:00')-new Date())/86400000);prazo=dd<0?'Prazo vencido · '+vexFmtBr(g.d):(dd===0?'Vence hoje':'Até '+vexFmtBr(g.d)+' · '+dd+' dias');}
return '<button data-goal="'+i+'" style="text-align:left;font:inherit;color:inherit;background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:14px;box-shadow:var(--sh);display:flex;flex-direction:column;gap:8px;min-height:140px"><div style="display:flex;align-items:center;gap:8px"><span style="flex:0 0 auto;width:34px;height:34px;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;color:var(--v)">'+vexIconSvg('target',20)+'</span><span style="font-weight:800;font-size:14px;line-height:1.2">'+esc(g.n)+'</span></div><div class="muted small">'+(g.note?esc(g.note):'&nbsp;')+'</div><div class="progress accent" style="margin-top:auto"><i style="width:'+pc+'%"></i></div><div class="muted small" style="display:flex;justify-content:space-between;gap:6px"><span>'+fmtMoney(g.s)+' de '+fmtMoney(g.t)+'</span><strong style="color:var(--ink)">'+pc+'%</strong></div>'+(prazo?'<div class="muted small">'+prazo+'</div>':'')+'</button>';
}).join('');
var add='<button id="goalAdd" style="font:inherit;color:var(--v);background:var(--surface);border:1.5px dashed #cfd4ea;border-radius:22px;padding:14px;min-height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-weight:800">+ Nova meta</button>';
return head('Metas','Toque em uma meta para ver ou editar.')+seg+'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">'+tiles+add+'</div>';
};
document.addEventListener('click',function(e){
if(!e.target||!e.target.closest)return;
var tab=e.target.closest('[data-mtab]');
if(tab){vexMetasTab=tab.getAttribute('data-mtab');render();return;}
var cell=e.target.closest('[data-ch]');
if(cell){
var id=cell.getAttribute('data-ch'),st=vexDesafioState();
if(st[id]){
var mm=vexFmtBr(st[id]);
if(!window.confirm('Remover o valor marcado em '+mm+'?'))return;
delete st[id];
}else{var n=new Date();st[id]=n.getFullYear()+'-'+vexPad(n.getMonth()+1)+'-'+vexPad(n.getDate());}
save();render();
}
});
