// Regras de mesclagem entre aparelhos e da configuração externa.  node tests/teste_regras.js
const R=require("../js/nuvem/regras.js");let ok=0;const bad=[];const t=(n,c,d)=>{c?ok++:bad.push(n+(d!==undefined?" "+JSON.stringify(d):""))};
const P=(o)=>({nome:"x",n:1,nivel:1,xp:0,amizade:0,rar:"raro",...o});
const A={_ts:100,coins:50,comp:25,caught:{25:P({nivel:3,xp:10,amizade:4,n:2}),4:P({nivel:1})},fases:{f1:{viu:true,niveis:{bronze:{ok:true,perfeito:true,vezes:2}}}},stats:{"3x4":{ok:5,err:1}},hist:{"2026-11-20":5},hist2:{"2026-11-20":{ok:4,err:1}},
  tentNivel:{dia:"2026-11-23",c:{"f1|bronze":2}},feitas:{dia:"2026-11-23",n:6},coinsHoje:{dia:"2026-11-23",n:20},cap:{dia:"2026-11-23",n:1,tab:{3:"2026-11-23"}},uso:{a:{dia:"2026-11-23",n:1}},streak:3,last:"2026-11-22",inicio:"2026-11-20",tutorialVisto:false,inv:{pocao:1},cfg:{tempo:60}};
const B={_ts:200,coins:30,comp:7,caught:{25:P({nivel:2,xp:90,amizade:9,n:1}),7:P({nivel:5})},fases:{f1:{viu:true,niveis:{bronze:{ok:false,falhou:true,vezes:1},prata:{ok:true,vezes:1}}},f2:{viu:true}},stats:{"3x4":{ok:3,err:4},"5x5":{ok:1,err:0}},hist:{"2026-11-20":2,"2026-11-21":9},hist2:{"2026-11-21":{ok:1,err:1}},
  tentNivel:{dia:"2026-11-23",c:{"f1|bronze":1,"f1|prata":1}},feitas:{dia:"2026-11-23",n:3},coinsHoje:{dia:"2026-11-23",n:35},cap:{dia:"2026-11-23",n:2,tab:{4:"2026-11-23"}},uso:{a:{dia:"2026-11-22",n:5},b:{dia:"2026-11-23",n:1}},streak:1,last:"2026-11-23",inicio:"2026-11-23",tutorialVisto:true,inv:{},cfg:{tempo:90}};
const M=R.mesclar(A,B),M2=R.mesclar(B,A);
t("união dos Pokémon dos dois aparelhos",[25,4,7].every(i=>M.caught[i]));
t("o Pokémon repetido fica com o maior nível (e o XP desse nível)",M.caught[25].nivel===3&&M.caught[25].xp===10&&M.caught[25].amizade===9&&M.caught[25].n===2);
t("nível concluído nunca é desfeito (ok vence falhou)",M.fases.f1.niveis.bronze.ok===true&&M.fases.f1.niveis.bronze.perfeito===true&&!M.fases.f1.niveis.bronze.falhou&&M.fases.f1.niveis.bronze.vezes===2);
t("níveis e fases de cada lado são mantidos",M.fases.f1.niveis.prata.ok===true&&!!M.fases.f2);
t("estatísticas e histórico: o maior de cada",M.stats["3x4"].ok===5&&M.stats["3x4"].err===4&&M.stats["5x5"].ok===1&&M.hist["2026-11-20"]===5&&M.hist["2026-11-21"]===9&&M.hist2["2026-11-20"].ok===4&&M.hist2["2026-11-21"].ok===1);
t("contadores do dia: maior valor (não dá para burlar o limite trocando de aparelho)",M.tentNivel.c["f1|bronze"]===2&&M.tentNivel.c["f1|prata"]===1&&M.feitas.n===6&&M.coinsHoje.n===35&&M.cap.n===2&&M.cap.tab[3]&&M.cap.tab[4]);
t("uso por item: mesmo dia = maior; dia mais novo vence",M.uso.a.n===1&&M.uso.a.dia==="2026-11-23"&&M.uso.b.n===1);
t("contador de outro dia: vale o dia mais novo",R.mesclar({_ts:1,tentNivel:{dia:"2026-11-22",c:{x:3}},caught:{},fases:{}},{_ts:2,tentNivel:{dia:"2026-11-23",c:{y:1}},caught:{},fases:{}}).tentNivel.c.x===undefined);
t("valores soltos vêm do lado mais recente (moedas, inventário, ajustes, companheiro)",M.coins===30&&M.cfg.tempo===90&&M.comp===7&&JSON.stringify(M.inv)==="{}");
t("ofensiva: vale a do lado com estudo mais recente, inteira",M.streak===1&&M.last==="2026-11-23"&&M.inicio==="2026-11-23");
t("tutorial visto em qualquer lado vale",M.tutorialVisto===true);
t("_ts fica com o maior",M._ts===200);
t("a ordem dos argumentos não muda o conjunto de conquistas",JSON.stringify(Object.keys(M2.caught).sort())===JSON.stringify(Object.keys(M.caught).sort())&&M2.caught[25].nivel===3&&M2.fases.f1.niveis.bronze.ok===true&&M2.coins===30);
t("não altera os originais",A.caught[7]===undefined&&B.caught[4]===undefined&&A.coins===50);
t("idempotente: juntar de novo não muda nada",R.igual(R.mesclar(M,B),M)&&R.igual(R.mesclar(M,M),M)&&R.igual(R.mesclar(M,A),M));
t("comparação ignora a ordem das chaves",R.igual({a:1,b:{c:2,d:3}},{b:{d:3,c:2},a:1})&&!R.igual({a:1},{a:2}));
t("companheiro inexistente é corrigido",(()=>{const x=R.mesclar({_ts:2,comp:99,caught:{25:P()},fases:{}},{_ts:1,caught:{},fases:{}});return x.comp===25})());
t("nuvem vazia/inválida: mantém o local; local inválido: usa a nuvem",R.mesclar(A,null).coins===50&&R.mesclar(null,B).coins===30);
t("formato antigo de fase (ok/vezes na própria fase) é mantido",R.mesclar({_ts:1,fases:{a:{ok:true,vezes:3,perfeita:true}},caught:{}},{_ts:2,fases:{a:{vezes:1}},caught:{}}).fases.a.ok===true);
/* configuração externa */
const c=R.configDaLinha({tempo_desafio:45,questoes_por_fase:10,ano_escolar_liberado:5,tentativas_dia:2,extras:{meta:5,teto:99999,dificuldade:"dificil",hack:1,max:11,moedaAcerto:"3"}});
t("linha da tabela vira ajustes do app",c.tempo===45&&c.questoesPorFase===10&&c.anoEscolar===5&&c.tentativasFaseDia===2&&c.meta===5);
t("extras: limita valores, ignora desconhecidos e tipos errados",c.teto===1000&&c.dificuldade==="dificil"&&c.hack===undefined);
t("tabuadas até: só 10 ou 12",c.max===undefined&&R.configDaLinha({extras:{max:12}}).max===12&&R.configDaLinha({extras:{max:10}}).max===10);
t("texto no lugar de número é ignorado",c.moedaAcerto===undefined);
const est={cfg:{tempo:60,x:1}};t("aplicar muda só o necessário e avisa",R.aplicarConfig(est,{tempo:45})===true&&est.cfg.tempo===45&&est.cfg.x===1&&R.aplicarConfig(est,{tempo:45})===false);
t("linha vazia não mexe em nada",Object.keys(R.configDaLinha(null)).length===0&&R.aplicarConfig({cfg:{}},{})===false);
/* v51: lendário da zona — junta os dois aparelhos, vale a data mais antiga, nunca some */
{const L=R.mesclar({_ts:1,caught:{},fases:{},lendZona:{3:"2026-12-20",4:"2026-12-22"}},{_ts:2,caught:{},fases:{},lendZona:{4:"2026-12-21",5:"2026-12-23"}});
t("lendário da zona: entregue em qualquer aparelho conta; vale a data mais antiga",JSON.stringify(L.lendZona)===JSON.stringify({3:"2026-12-20",4:"2026-12-21",5:"2026-12-23"}),L.lendZona);
const L2=R.mesclar({_ts:5,caught:{},fases:{}},{_ts:2,caught:{},fases:{},lendZona:{4:"2026-12-21"}});
t("lendário da zona: o lado mais novo sem lendZona não apaga a entrega do outro",L2.lendZona&&L2.lendZona[4]==="2026-12-21",L2.lendZona);
t("lendário da zona: ninguém recebeu → o campo não aparece",!("lendZona" in R.mesclar({_ts:1,caught:{},fases:{}},{_ts:2,caught:{},fases:{}})));
t("lendário da zona: juntar de novo não muda nada",R.igual(R.mesclar(L,L),L));}
/* v52: baús da ofensiva — nenhum some; aberto em qualquer aparelho conta (vale a abertura mais antiga) */
{const A={_ts:1,caught:{},fases:{},baus:{"i:7:madeira":{tipo:"madeira",dia:7,ganho:"2026-12-01",aberto:"2026-12-02",premio:{moedas:30}},"i:14:prata":{tipo:"prata",dia:14,ganho:"2026-12-08",aberto:null}}};
const B={_ts:2,caught:{},fases:{},baus:{"i:7:madeira":{tipo:"madeira",dia:7,ganho:"2026-12-01",aberto:null},"i:14:prata":{tipo:"prata",dia:14,ganho:"2026-12-08",aberto:"2026-12-09",premio:{moedas:60}},"i:28:ouro":{tipo:"ouro",dia:28,ganho:"2026-12-22",aberto:null}}};
const M=R.mesclar(A,B);
t("baús: os dos dois aparelhos ficam (3)",Object.keys(M.baus).length===3,Object.keys(M.baus));
t("baús: aberto em qualquer aparelho conta como aberto, com o prêmio",M.baus["i:7:madeira"].aberto==="2026-12-02"&&M.baus["i:7:madeira"].premio.moedas===30&&M.baus["i:14:prata"].aberto==="2026-12-09",M.baus);
const M2=R.mesclar({_ts:1,caught:{},fases:{},baus:{"i:7:madeira":{tipo:"madeira",dia:7,aberto:"2026-12-05"}}},{_ts:2,caught:{},fases:{},baus:{"i:7:madeira":{tipo:"madeira",dia:7,aberto:"2026-12-03"}}});
t("baús: aberto nos dois, vale a abertura mais antiga",M2.baus["i:7:madeira"].aberto==="2026-12-03");
t("baús: ninguém tem baú → o campo não aparece",!("baus" in R.mesclar({_ts:1,caught:{},fases:{}},{_ts:2,caught:{},fases:{}})));
t("baús: juntar de novo não muda nada",R.igual(R.mesclar(M,M),M));}
/* v64: preço dos premium na vitrine (extras.precos_premium) */
{const c=R.configDaLinha({extras:{precos_premium:{25:2500,249:0,448:120000,612:-5,"abc":10,150:"9",384:1234.6}}});
 t("v64: preços dos premium: só número do Pokémon com valor numérico, de 0 a 99 999, arredondado",JSON.stringify(c.precosPremium)===JSON.stringify({25:2500,249:0,384:1235,448:99999,612:0}),c.precosPremium);
 t("v64: sem precos_premium, nada de preço na configuração",!("precosPremium" in R.configDaLinha({extras:{meta:5}})));
 const e={cfg:{precosPremium:{25:2500}}};t("v64: preço igual ao que já está não conta como mudança; preço novo conta",R.aplicarConfig(e,{precosPremium:{25:2500}})===false&&R.aplicarConfig(e,{precosPremium:{25:2600}})===true&&e.cfg.precosPremium[25]===2600);
 const o={25:1};const e2={cfg:{}};R.aplicarConfig(e2,{precosPremium:o});o[25]=9;t("v64: a configuração guarda uma cópia dos preços",e2.cfg.precosPremium[25]===1);}
/* v69: ajustes que vieram da aba Prof. */
{const c=R.configDaLinha({extras:{tz:"America/Manaus",reduzir:true,lembrete:false,hora:"07:05",max:12,capDia:3,bonusRepet:30,capSemana:5}});
 t("v69: fuso, reduzir movimento, lembrete, horário e capturas vêm do responsável",c.tz==="America/Manaus"&&c.reduzir===true&&c.lembrete===false&&c.hora==="07:05"&&c.max===12&&c.capDia===3&&c.bonusRepet===30&&c.capSemana===5,c);
 const m=R.configDaLinha({extras:{tz:"<script>",reduzir:"sim",lembrete:1,hora:"25:00"}});
 t("v69: valores estranhos são ignorados (fuso inválido, texto no lugar de sim/não, hora 25:00)",!("tz" in m)&&!("reduzir" in m)&&!("lembrete" in m)&&!("hora" in m),m);
 t("v69: hora 23:59 vale, 9:00 sem zero não",R.configDaLinha({extras:{hora:"23:59"}}).hora==="23:59"&&!("hora" in R.configDaLinha({extras:{hora:"9:00"}})));}
console.log(`PASSARAM: ${ok}   FALHARAM: ${bad.length}`);if(bad.length)console.log(bad.map(x=>" ✗ "+x).join("\n"));process.exit(bad.length?1:0);
