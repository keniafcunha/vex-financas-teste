VEXIC.backpack='M7 8a5 5 0 0 1 10 0v13H7ZM9 8h6M9 13h6M9 16h6M4 12h3M17 12h3';
VEXIC.teddy='M8 9a2 2 0 1 0 0-.01M16 9a2 2 0 1 0 0-.01M12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8M14.5 21v-3M9.5 21v-3';
VEXIC.watch='M12 8a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 10.5V13l2 1M9 8V3h6v5M9 16v5h6v-5';
VEXIC.hairdryer='M4 7h10a3 3 0 0 1 0 6H4ZM14 10l4-2v6l-4-2M17 15v6M5 13l1 4';
VEXIC.soccer='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8l3 2-1 3.5h-4L9 10ZM12 3v5M4 9l5 1M20 9l-5 1M6 18l4-3.5M18 18l-4-3.5';
VEXIC.icecream='M8 11a4 5 0 0 1 8 0ZM9 11l3 9 3-9M9 15h6';
VEXIC.beer='M6 8h10v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1ZM16 10h2a2 2 0 0 1 0 5h-2M9 11v7M13 11v7M7 8c0-2 2-3 4-3s4 1 4 3';
VEXIC.pot='M4 10h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4ZM2 12h2M20 12h2M9 7V4M15 7V4';
VEXIC.trash='M5 7h14l-1 13H6ZM9 7V4h6v3M10 11v6M14 11v6';
VEXIC.docpen='M6 3h9l4 4v6M14 3v4h4M9 9h6M9 13h4M13 21l7-7 2 2-7 7h-2Z';
VEXIC.candles='M4 20V4M4 20h16M8 8v6M8 6v2M8 14v2M13 6v8M13 4v2M13 14v3M17 10v5M17 8v2M17 15v2';
VEXIC.gold='M4 17h16l2 3H2ZM7 12h10l2 5H5ZM10 8h5l1 4h-7Z';
VEXIC.kick='M4 18h3a4 4 0 0 0 4-4l1-6h4M16 8l4 10M6 18a1.5 1.5 0 1 0 .01 0M17 18a1.5 1.5 0 1 0 .01 0';
VEXIC.umbrella='M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8ZM12 12v6a2 2 0 0 0 4 0M12 4V3';
VEXIC.solarhouse='M3 12 11 5l8 7M5 11v9h12v-9M9 12l2 2M7 15h4M17 4v3M14 5l2 2';
VEXIC.family='M7 7a2 2 0 1 0 0-.01M17 7a2 2 0 1 0 0-.01M12 15a2 2 0 1 0 0-.01M7 10v5M17 10v5M12 18v3M5 15h4M15 15h4';
VEXIC.globe='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18';
VEXIC.target='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M12 3V1M21 12h2';
var VEXICKEYS=['car','home','moneylaw','cart','nofood','health','school','ticket','shirt','plane','paw','light','faucet','wifi','fuel','gym','pills','card','chart','pig','insure','movie','gift','coffee','bag','phone','taxdoc','tools','wallet','bank','keys','calendar','scooter','bike','laptop','briefcase','barber','washer','plant','parking','balloons','coins','calculator','safe','charity','bed','pricetag','taxi','sneaker','refund','stroller','book','game','glasses','burger','train','boat','building','carkey','toolbox','headphone','wine','pizza','ring','bottle','pulse','desktop','camera','idcard','toll','basket','firstaid','register','jar','bitcoin','pie','cloche','mic','backpack','teddy','watch','hairdryer','soccer','icecream','beer','pot','trash','docpen','candles','gold','kick','umbrella','solarhouse','family','globe','target'];
function vexIconSvg(k,s){
var d=VEXIC[k]||VEXIC.pricetag;var n=s||20;
return '<svg viewBox="0 0 24 24" width="'+n+'" height="'+n+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="'+d+'"/></svg>';
}
function vexIconGuess(n){
var k=String(n||'').toLowerCase();
var T=[['morad','home'],['aluguel','home'],['casa','home'],['imovel','home'],['alimenta','burger'],['restaur','cloche'],['mercado','cart'],['supermerc','cart'],['feira','basket'],['transport','car'],['carro','car'],['combust','fuel'],['uber','taxi'],['onibus','train'],['metro','train'],['moto','scooter'],['viagem','plane'],['passagem','plane'],['lazer','movie'],['cinema','movie'],['stream','movie'],['musica','headphone'],['saude','health'],['farm','pills'],['medic','health'],['dentist','health'],['educa','school'],['curso','school'],['livro','book'],['assinatur','ticket'],['internet','wifi'],['celular','phone'],['salario','moneylaw'],['receita','moneylaw'],['freela','laptop'],['invest','chart'],['rendimento','chart'],['energia','light'],['luz','light'],['agua','faucet'],['pet','paw'],['roupa','shirt'],['moda','shirt'],['presente','gift'],['academia','gym'],['impost','taxdoc'],['taxa','taxdoc'],['cartao','card'],['banco','bank'],['bebe','stroller'],['filho','stroller'],['cafe','coffee'],['beleza','barber'],['salao','barber'],['lavanderia','washer'],['seguro','insure'],['planta','plant'],['flor','plant'],['estaciona','parking'],['viagem','plane'],['bebida','beer'],['sorvete','icecream'],['futebol','soccer'],['bola','soccer'],['remedio','pills'],['medico','health'],['doacao','charity'],['mesada','coins'],['poupanca','jar'],['cripto','bitcoin'],['familia','family'],['filhos','family'],['meta','target'],['outros','pricetag']];
for(var i=0;i<T.length;i++){if(k.indexOf(T[i][0])>=0)return T[i][1];}
return 'pricetag';
}
