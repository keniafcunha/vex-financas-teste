(function(){
try{
 if(typeof state==='undefined'||!state||!state.tx)return;
 function norm(s){return String(s||'').trim().toLowerCase().replace(/ +/g,' ');}
 function isInf(n){var k=norm(n);return k.indexOf('infpay')===0||k.indexOf('jim.com')===0||k.indexOf('jimcom')===0;}
 function catOf(nm,tp){var cs=state.cats||[];for(var i=0;i<cs.length;i++){if(cs[i].n===nm&&(cs[i].t||'despesa')===tp)return cs[i];}return null;}
 function ensureCat(nm,tp,ic){var c=catOf(nm,tp);if(c)return c;c={n:nm,t:tp,ic:ic||(typeof vexIconGuess==='function'?vexIconGuess(nm):'pricetag'),subs:[]};state.cats.push(c);return c;}
 function ensureSub(c,s){if(c.subs.indexOf(s)<0)c.subs.push(s);}
 function recalcCards(){
  (state.cards||[]).forEach(function(cd){
   var sm=0;state.tx.forEach(function(t){if(t.a===cd.n&&t.t==='despesa')sm+=t.v;});
   cd.open=Math.round(sm*100)/100;
  });
 }
 function hasTx(a,n,v,d){var f=false;state.tx.forEach(function(t){if(f)return;if(t.a===a&&t.n===n&&Math.abs((t.v||0)-v)<0.005&&String(t.d)===d)f=true;});return f;}
 function catFor(n,def){var c='';state.tx.forEach(function(t){if(!c&&t.n===n)c=t.c;});return c||def;}
 function build(o,dobs){
  var k=norm(o.n);
  var t={d:o.d,n:o.n,c:(isInf(o.n)?'Empréstimo':catFor(o.n,o.c)),a:o.a,t:'despesa',v:o.v,parc:o.parc||1};
  if(o.parcI)t.parcI=o.parcI;
  t.obs=o.obs;
  if(isInf(o.n)){var cc=ensureCat('Empréstimo','despesa','coins');ensureSub(cc,'Infinity Pay');t.subs=[{s:'Infinity Pay',v:o.v}];}
  return t;
 }
 if(!state.recup27){
  state.recup27=1;
  var D1='2027-01-15',A1='Cartão Magalu',A2='Itaú Click';
  var L1=[
   [A1,'INFPAY Wiliam Nascimento',47.62,'Parcela 1 de 12 · final 5663','Outros'],
   [A1,'INFPAY Wiliam Nascimento',61.84,'Parcela 2 de 10 · final 5663','Outros'],
   [A1,'Mercado Livre',48.16,'Parcela 4 de 6 · final 7811','Outros'],
   [A1,'JIM.COM Wiliam Nascimento',69.5,'Parcela 10 de 12 · final 5663','Outros'],
   [A2,'Mercado Livre',19.19,'Parcela 1 de 2 · final 5474','Outros'],
   [A2,'Mercado Livre',25.57,'Parcela 1 de 2 · final 5474','Outros'],
   [A2,'Eduardo Gomes Lagoas',24.42,'final 4070','Outros'],
   [A2,'Bruno Rodrigo',50.49,'final 4070','Outros'],
   [A2,'Amanda Souto Alvarenga',136.83,'final 4070','Outros'],
   [A2,'Samar Presentes',6.4,'final 4070','Outros'],
   [A2,'Mercearia Ivo e Almeida',30.9,'final 4070','Alimentação'],
   [A2,'FRI Costa Vitorino',49.65,'final 4070','Alimentação'],
   [A2,'INFPAY Wiliam Nascimento',84.32,'Parcela 2 de 10 · final 4070','Outros'],
   [A2,'Mercado Livre',41.65,'Parcela 3 de 6 · final 5474','Outros'],
   [A2,'Mercado Livre Tatiane',99.95,'Parcela 4 de 4 · final 5474','Outros'],
   [A2,'Mercado Livre 2 Produtos',92.64,'Parcela 9 de 10 · final 5474','Outros']
  ];
  var D2='2027-01-12',AI='Cartão Inter';
  var L2=[
   ['Supermercado FRI Costa Vitorino','Alimentação',3,0,0],
   ['Brazilguay','Outros',20.9,0,0],
   ['Samar Presentes','Outros',10.4,0,0],
   ['INFPAY Wiliam Nascimento','Outros',38.08,12,1],
   ['O Boticário (HNA)','Outros',69.8,0,0],
   ['Mercado Livre Clipspap','Outros',35.9,0,0],
   ['Tradição Grill e Beer','Alimentação',79.46,0,0],
   ['Spotify (EBN)','Assinaturas',40.9,0,0],
   ['Império Gelado','Alimentação',94.8,0,0],
   ['José Aparecido Ramos D','Outros',52.3,0,0],
   ['Mama Mia Pizzas','Alimentação',68.65,0,0],
   ['Mercado Livre','Outros',72.99,3,1],
   ['Mercado Livre','Outros',16.46,3,1],
   ['Wellhub','Assinaturas',99.99,0,0],
   ['Panificadora Siqueira','Alimentação',44.59,0,0],
   ['Mercado Livre','Outros',94,0,0],
   ['Canva (EBN Canva0488)','Assinaturas',24.15,12,8],
   ['JIM.com Wiliam Nascimento','Outros',114.15,12,8],
   ['JIM.com Wiliam Nascimento','Outros',26.63,12,10],
   ['JIM.com Wiliam Nascimento','Outros',148.64,12,12],
   ['JIM.com Wiliam Nascimento','Outros',117.96,12,6],
   ['Leitura Contagem','Outros',54.92,4,3],
   ['Mercearia Ivo e Almeida','Alimentação',119.41,3,3],
   ['STB Suya Acessórios','Outros',61.33,3,3],
   ['Amazon Marketplace','Outros',31.57,5,5],
   ['Shein','Outros',105.45,3,1],
   ['INFPAY Wiliam Nascimento','Outros',50.59,10,2],
   ['Claudia Adri','Outros',63.3,3,3]
  ];
  var added=[],k,r,o,t;
  for(k=0;k<L1.length;k++){
   r=L1[k];
   if(hasTx(r[0],r[1],r[2],D1))continue;
   o={d:D1,n:r[1],c:r[4],a:r[0],v:r[2],obs:r[3]+' · fatura Itaú venc. 15/01/2027'};
   t=build(o);state.tx.unshift(t);if(typeof addToHist==='function')addToHist(t);added.push(t);
  }
  for(k=0;k<L2.length;k++){
   r=L2[k];
   if(hasTx(AI,r[0],r[2],D2))continue;
   o={d:D2,n:r[0],c:r[1],a:AI,v:r[2],obs:(r[3]>1?('Parcela '+r[4]+' de '+r[3]+' · '):'')+'fatura Inter venc. 12/01/2027'};
   if(r[3]>1){o.parc=r[3];o.parcI=r[4];}
   t=build(o);state.tx.push(t);if(typeof addToHist==='function')addToHist(t);added.push(t);
  }
  if(added.length){recalcCards();if(typeof save==='function')save();if(typeof render==='function')render();
   if(typeof toast==='function')toast('Lançamento recuperado: '+added[0].n+' · '+fmtMoney(added[0].v));
  }
 }
 if(!state.trash)state.trash=[];
 if(typeof removeTx==='function'){
  var _rt=removeTx;
  removeTx=function(i){var t=state.tx[i];if(t){try{state.trash.unshift(t);if(state.trash.length>30)state.trash.pop();}catch(err){}}return _rt(i);};
 }
 if(typeof V!=='undefined'&&V&&V.lancamentos){
  var _vl=V.lancamentos;
  V.lancamentos=function(){
   var out=_vl();
   var tr=state.trash||[];
   if(tr.length){
    var rows=tr.slice(0,12).map(function(t,i){
     return '<div style="display:flex;align-items:center;gap:10px;padding:12px 0;border-top:1px solid var(--line)"><div class="grow"><div style="font-weight:700">'+esc(t.n)+'</div><div class="muted small">'+esc(t.c||'')+' · '+fmtDate(t.d)+' · '+fmtMoney(t.v)+'</div></div><button type="button" class="btn btn-soft" data-recup="'+i+'">Recuperar</button></div>';
    }).join('');
    out+='<div class="sec-title" style="margin-top:18px"><h3 style="font-size:15px;font-weight:800">Excluídos recentemente</h3><span>toque para recuperar</span></div><div class="card" style="padding:0 18px">'+rows+'</div>';
   }
   return out;
  };
 }
 document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-recup]'):null;if(!b)return;
  var k=parseInt(b.getAttribute('data-recup'),10);
  var tr=state.trash||[];var t=tr.splice(k,1)[0];if(!t)return;
  state.tx.unshift(t);if(typeof addToHist==='function')addToHist(t);
  recalcCards();if(typeof save==='function')save();if(typeof render==='function')render();
  if(typeof toast==='function')toast('Lançamento recuperado ✓');
 });
}catch(e){}
})();