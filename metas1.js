function vexFmtBr(d){if(!d)return '';var p=String(d).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:d;}
V.metas=function(){
var gs=state.goals||[];
var tiles=gs.map(function(g,i){
var pc=Math.min(100,pctOf(g.s,g.t));
var prazo='';
if(g.d){var dd=Math.ceil((new Date(g.d+'T00:00:00')-new Date())/86400000);prazo=dd<0?'Prazo vencido · '+vexFmtBr(g.d):(dd===0?'Vence hoje':'Até '+vexFmtBr(g.d)+' · '+dd+' dias');}
return '<button data-goal="'+i+'" style="text-align:left;font:inherit;color:inherit;background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:14px;box-shadow:var(--sh);display:flex;flex-direction:column;gap:8px;min-height:140px"><div style="display:flex;align-items:center;gap:8px"><span style="flex:0 0 auto;width:34px;height:34px;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;color:var(--v)">'+vexIconSvg('target',20)+'</span><span style="font-weight:800;font-size:14px;line-height:1.2">'+esc(g.n)+'</span></div><div class="muted small">'+(g.note?esc(g.note):'&nbsp;')+'</div><div class="progress accent" style="margin-top:auto"><i style="width:'+pc+'%"></i></div><div class="muted small" style="display:flex;justify-content:space-between;gap:6px"><span>'+fmtMoney(g.s)+' de '+fmtMoney(g.t)+'</span><strong style="color:var(--ink)">'+pc+'%</strong></div>'+(prazo?'<div class="muted small">'+prazo+'</div>':'')+'</button>';
}).join('');
var add='<button id="goalAdd" style="font:inherit;color:var(--v);background:var(--surface);border:1.5px dashed #cfd4ea;border-radius:22px;padding:14px;min-height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-weight:800">+ Nova meta</button>';
return head('Metas','Toque em uma meta para ver ou editar.')+'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">'+tiles+add+'</div>';
};
var gDlg=null,gIdx=-1;
function vexOpenGoal(i){
if(!gDlg){
gDlg=document.createElement('dialog');gDlg.className='modal';
gDlg.innerHTML='<div class="modal-head"><h3 id="goalTitle">Nova meta</h3><button type="button" class="x" id="goalX" aria-label="Fechar">×</button></div><div class="modal-body"><div class="field"><label for="goalName">Nome da meta</label><input id="goalName" placeholder="Ex.: Viagem, festa de aniversário, moto"></div><div class="field"><label for="goalVal">Valor da meta</label><input id="goalVal" inputmode="decimal" placeholder="0,00"></div><div class="field"><label for="goalDt">Até quando</label><input id="goalDt" type="date"></div><div class="field"><label for="goalNote">Observação</label><textarea id="goalNote" rows="3" placeholder="Opcional"></textarea></div></div><div style="display:flex;gap:10px;padding:0 18px 18px"><button type="button" id="goalDel" class="ghost" style="color:var(--red)">Excluir</button><button type="button" id="goalSave" class="primary" style="flex:1">Salvar meta</button></div>';
document.body.appendChild(gDlg);
$('goalX').onclick=function(){gDlg.close();};
$('goalSave').onclick=vexSaveGoal;
$('goalDel').onclick=function(){if(gIdx>=0&&state.goals[gIdx]&&window.confirm('Excluir a meta "'+state.goals[gIdx].n+'"? ')){state.goals.splice(gIdx,1);save();gDlg.close();render();toast('Meta excluída');}};
}
gIdx=(typeof i==='number')?i:-1;
var g=gIdx>=0?(state.goals[gIdx]||null):null;
$('goalTitle')?0:0;$('goalTitle').textContent=g?'Editar meta':'Nova meta';
$('goalName').value=g?g.n:'';
$('goalVal').value=g?String(g.t).split('.').join(','):'';
$('goalDt').value=g&&g.d?g.d:'';
$('goalNote').value=g&&g.note?g.note:'';
$('goalDel').style.display=g?'':'none';
gDlg.showModal();
}
function vexSaveGoal(){
var n=$('goalName').value.trim();
var raw=String($('goalVal').value).trim().split('.').join('').split(',').join('.');
var v=parseFloat(raw);
if(!n){toast('Dê um nome para a meta');return;}
if(!(v>0)){toast('Informe o valor da meta');return;}
var d=$('goalDt').value||'';
var note=$('goalNote').value.trim();
if(gIdx>=0&&state.goals[gIdx]){var g=state.goals[gIdx];g.n=n;g.t=v;g.d=d;g.note=note;}
else state.goals.push({n:n,t:v,s:0,d:d,note:note});
save();gDlg.close();render();toast('Meta salva');
}
document.addEventListener('click',function(e){
var el=(e.target&&e.target.closest)?e.target.closest('[data-goal]'):null;
if(el){vexOpenGoal(parseInt(el.getAttribute('data-goal'),10));return;}
if(e.target&&e.target.id==='goalAdd'){vexOpenGoal(-1);}
});
