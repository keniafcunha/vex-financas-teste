var KEY='vex_financas_v2';
var MONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
var MON3=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
var ICONS={dashboard:"<rect x='3' y='3' width='7.5' height='9' rx='1.6'/><rect x='13.5' y='3' width='7.5' height='5.5' rx='1.6'/><rect x='13.5' y='11.5' width='7.5' height='9.5' rx='1.6'/><rect x='3' y='15' width='7.5' height='6' rx='1.6'/>",lancamentos:"<path d='M4 7h16M4 12h16M4 17h9'/><circle cx='18' cy='17' r='2'/>",cartoes:"<rect x='2.5' y='5' width='19' height='14' rx='2.6'/><path d='M2.5 10h19'/><path d='M6 15h4'/>",terceiros:"<circle cx='9' cy='8.5' r='3.2'/><path d='M2.8 19.5c.4-3 2.8-4.6 6.2-4.6s5.8 1.6 6.2 4.6'/><path d='M16 5.6a3 3 0 0 1 0 5.8M18.4 19.4c-.2-1.9-1-3.3-2.4-4'/>",metas:"<circle cx='12' cy='12' r='8.5'/><circle cx='12' cy='12' r='4.6'/><circle cx='12' cy='12' r='1' fill='currentColor' stroke='none'/>",orcamentos:"<path d='M3.5 8V6.6A1.6 1.6 0 0 1 5.1 5h11.3'/><rect x='3.5' y='8' width='17' height='11' rx='2.4'/><path d='M20.5 12h-4a2 2 0 0 0 0 4h4'/>",relatorios:"<path d='M3.5 20h17'/><path d='M6.5 20v-6M11 20V6M15.5 20v-9'/>",importacoes:"<path d='M12 15V4M12 4 8 8M12 4l4 4'/><path d='M4 16v2.4A1.6 1.6 0 0 0 5.6 20h12.8a1.6 1.6 0 0 0 1.6-1.6V16'/>",contas:"<path d='M3 10 12 4l9 6'/><path d='M5.5 10v8M9.5 10v8M14.5 10v8M18.5 10v8'/><path d='M3.5 19.5h17'/>",config:"<circle cx='12' cy='12' r='3.1'/><path d='M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6'/>",menu:"<path d='M4 7h16M4 12h16M4 17h16'/>",cal:"<rect x='3.5' y='5' width='17' height='15' rx='3'/><path d='M3.5 10h17M8 3.5v3M16 3.5v3'/>"};
function svg(n){return "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>"+(ICONS[n]||'')+"</svg>";}
var PAGES=[{id:'dashboard',t:'Dashboard',ic:'dashboard'},{id:'lancamentos',t:'Lançamentos',ic:'lancamentos'},{id:'cartoes',t:'Cartões',ic:'cartoes'},{id:'terceiros',t:'Terceiros',ic:'terceiros'},{id:'metas',t:'Metas',ic:'metas'},{id:'orcamentos',t:'Orçamentos',ic:'orcamentos'},{id:'relatorios',t:'Relatórios',ic:'relatorios'},{id:'importacoes',t:'Importações',ic:'importacoes'},{id:'contas',t:'Contas',ic:'contas'},{id:'config',t:'Configurações',ic:'config'}];
var CATC={'Moradia':'#6d5efc','Alimentação':'#ff5d8f','Transporte':'#38a3ff','Lazer':'#ffb23f','Saúde':'#12c48b','Assinaturas':'#9a7bff','Salário':'#12c48b','Outros':'#8b97b3'};
var DEMO={
profile:{name:'Kenia Cunha'},
period:'2026-12',
hist:{
'2026-07':{rec:7120,desp:5880,pend:420,cats:[['Moradia',2300],['Alimentação',1620],['Transporte',540],['Lazer',420],['Saúde',260],['Assinaturas',139],['Outros',601]]},
'2026-08':{rec:7250,desp:5690,pend:380,cats:[['Moradia',2300],['Alimentação',1580],['Transporte',480],['Lazer',300],['Saúde',190],['Assinaturas',139],['Outros',701]]},
'2026-09':{rec:7480,desp:6740,pend:610,cats:[['Moradia',2300],['Alimentação',1710],['Transporte',610],['Lazer',520],['Saúde',380],['Assinaturas',139],['Outros',1081]]},
'2026-10':{rec:7820,desp:6380,pend:480,cats:[['Moradia',2450],['Alimentação',1690],['Transporte',520],['Lazer',440],['Saúde',300],['Assinaturas',139],['Outros',841]]},
'2026-11':{rec:7860,desp:6070,pend:355.2,cats:[['Moradia',2500],['Alimentação',1640],['Transporte',430],['Lazer',350],['Saúde',280],['Assinaturas',139],['Outros',731]]},
'2026-12':{rec:6320,desp:5519,pend:512.4,cats:[['Moradia',2500],['Alimentação',1890],['Transporte',420],['Lazer',310],['Saúde',260],['Assinaturas',139],['Outros',0]]},
'2027-01':{rec:7150,desp:5980,pend:300,cats:[['Moradia',2500],['Alimentação',1720],['Transporte',560],['Lazer',380],['Saúde',300],['Assinaturas',139],['Outros',381]]}
},
balances:{'2026-06':12180,'2026-07':13420,'2026-08':14980,'2026-09':15720,'2026-10':17160,'2026-11':18949.5,'2026-12':19750.5,'2027-01':20920.5},
accounts:[{id:'a1',n:'Conta Nubank',k:'Conta corrente',b:4820.5},{id:'a2',n:'Itaú',k:'Conta corrente',b:2350},{id:'a3',n:'Carteira',k:'Dinheiro',b:180},{id:'a4',n:'Reserva CDB',k:'Investimento',b:12400}],
cards:[{n:'Nubank Ultravioleta',brand:'Mastercard',lim:12000,open:2184.37,due:'2026-12-28'},{n:'Itaú Click',brand:'Visa',lim:6000,open:764.9,due:'2027-01-05'},{n:'Mercado Pago',brand:'Mastercard',lim:3000,open:213.45,due:'2027-01-10'}],
third:[{n:'Marina Souza',v:320,note:'Almoço + ingressos'},{n:'João Pedro',v:150,note:'Parcela do presente'},{n:'Carla Mendes',v:89.9,note:'Farmácia'}],
goals:[{n:'Reserva de emergência',t:20000,s:12400},{n:'Viagem Chapada Diamantina',t:8000,s:3200},{n:'Notebook novo',t:6000,s:1850}],
budgets:[{n:'Moradia',p:2800},{n:'Alimentação',p:1600},{n:'Transporte',p:600},{n:'Lazer',p:400},{n:'Saúde',p:500},{n:'Assinaturas',p:150},{n:'Outros',p:600}],
upcoming:[{d:'2026-12-28',n:'Fatura Nubank Ultravioleta',k:'Cartão',v:2184.37},{d:'2026-12-30',n:'Energia — Cemig',k:'Conta',v:180},{d:'2027-01-05',n:'Fatura Itaú Click',k:'Cartão',v:764.9},{d:'2027-01-10',n:'Fatura Mercado Pago',k:'Cartão',v:213.45},{d:'2027-01-15',n:'IPVA — parcela 1',k:'Imposto',v:412}],
tx:[
{d:'2026-12-22',n:'Supermercado Pão de Açúcar',c:'Alimentação',a:'Conta Nubank',t:'despesa',v:412.3},
{d:'2026-12-20',n:'Compras do mês — Assaí',c:'Alimentação',a:'Nubank Ultravioleta',t:'despesa',v:613},
{d:'2026-12-17',n:'iFood — jantares',c:'Alimentação',a:'Nubank Ultravioleta',t:'despesa',v:230},
{d:'2026-12-11',n:'iFood — almoços',c:'Alimentação',a:'Nubank Ultravioleta',t:'despesa',v:170},
{d:'2026-12-12',n:'Restaurante',c:'Alimentação',a:'Nubank Ultravioleta',t:'despesa',v:168.5},
{d:'2026-12-08',n:'Padaria e cafés',c:'Alimentação',a:'Carteira',t:'despesa',v:200},
{d:'2026-12-05',n:'Feira e hortifruti',c:'Alimentação',a:'Carteira',t:'despesa',v:96.2},
{d:'2026-12-18',n:'Aluguel',c:'Moradia',a:'Itaú',t:'despesa',v:1800},
{d:'2026-12-18',n:'Condomínio',c:'Moradia',a:'Itaú',t:'despesa',v:450},
{d:'2026-12-10',n:'Energia — Cemig',c:'Moradia',a:'Conta Nubank',t:'despesa',v:180},
{d:'2026-12-10',n:'Internet — Vivo Fibra',c:'Moradia',a:'Conta Nubank',t:'despesa',v:70},
{d:'2026-12-21',n:'Combustível',c:'Transporte',a:'Itaú',t:'despesa',v:210},
{d:'2026-12-20',n:'Uber para reunião',c:'Transporte',a:'Nubank Ultravioleta',t:'despesa',v:34.9},
{d:'2026-12-14',n:'Uber fim de semana',c:'Transporte',a:'Nubank Ultravioleta',t:'despesa',v:87.5},
{d:'2026-12-12',n:'Estacionamento',c:'Transporte',a:'Carteira',t:'despesa',v:32.6},
{d:'2026-12-06',n:'Lavagem do carro',c:'Transporte',a:'Carteira',t:'despesa',v:55},
{d:'2026-12-15',n:'Cinema com as meninas',c:'Lazer',a:'Carteira',t:'despesa',v:72},
{d:'2026-12-13',n:'Show — ingressos',c:'Lazer',a:'Itaú',t:'despesa',v:138},
{d:'2026-12-19',n:'Jantar fora',c:'Lazer',a:'Nubank Ultravioleta',t:'despesa',v:100},
{d:'2026-12-17',n:'Farmácia Drogasil',c:'Saúde',a:'Conta Nubank',t:'despesa',v:87.4},
{d:'2026-12-09',n:'Consulta dermatologista',c:'Saúde',a:'Itaú',t:'despesa',v:172.6},
{d:'2026-12-19',n:'Netflix',c:'Assinaturas',a:'Nubank Ultravioleta',t:'despesa',v:44.9},
{d:'2026-12-18',n:'Spotify',c:'Assinaturas',a:'Nubank Ultravioleta',t:'despesa',v:21.9},
{d:'2026-12-16',n:'iCloud',c:'Assinaturas',a:'Nubank Ultravioleta',t:'despesa',v:12.9},
{d:'2026-12-15',n:'Amazon Prime',c:'Assinaturas',a:'Nubank Ultravioleta',t:'despesa',v:19.9},
{d:'2026-12-05',n:'Academia (app)',c:'Assinaturas',a:'Conta Nubank',t:'despesa',v:39.4},
{d:'2026-12-21',n:'Salário — empresa',c:'Salário',a:'Itaú',t:'receita',v:6200},
{d:'2026-12-14',n:'Reembolso Marina',c:'Outros',a:'Conta Nubank',t:'receita',v:120}
]
};
var state=null;
try{state=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){state=null;}
if(!state||!state.hist||!state.tx){state=JSON.parse(JSON.stringify(DEMO));}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function fmtMoney(v){return Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
function fmtShort(v){if(Math.abs(v)>=1000)return 'R$ '+(v/1000).toFixed(1).replace('.',',').replace(',0','')+' mil';return fmtMoney(v);}
function fmtDate(d){var p=String(d).split('-');return p[2]+'/'+p[1];}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function pctOf(a,b){return Math.min(100,Math.round(a/b*100));}
function $(id){return document.getElementById(id);}
function shift(p,k){var y=+p.slice(0,4),m=+p.slice(5,7);var d=new Date(Date.UTC(y,m-1+k,1));return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0');}
var content=$('content'),nav=$('nav'),sidebar=$('sidebar'),overlay=$('overlay');
var Q={};
function renderNav(cur){nav.innerHTML=PAGES.map(function(p){return '<a href="#/'+p.id+'" class="'+(p.id===cur?'active':'')+'">'+svg(p.ic)+'<span>'+p.t+'</span></a>';}).join('');}
function head(title,sub){return '<div class="page-head"><div><h2 style="font-size:19px;font-weight:800">'+title+'</h2><p>'+sub+'</p></div><button class="btn btn-soft" data-add>+ Lançamento</button></div>';}
var V={};