/* Geradores do 5º ano — Lote E (fases 15 a 17; livro A Conquista Matemática 5, U6 Frações):
   Ideias de fração · Frações equivalentes · Probabilidade e porcentagem.
   Reaproveita do 4º ano a resposta-fração (n × 100 + d, duas caixinhas para digitar, fração em pé com `fr`), a pizza, a barra e o quadro de 100.
   No 5º ano a fração pode ser imprópria (7/3) e o denominador pode passar de 10 (8/12, 12/18).
   Decisões da Joyce (plano do Lote E):
   - número misto só em escolher e em "complete" (falta o inteiro, numa caixinha, ou a fração, nas duas caixinhas);
   - chance em fração: aceita também a fração simplificada (`aceita`) e o erro mostra as duas (3/6 = 1/2);
   - porcentagem só 10%, 25%, 50%, 75% e 100%, de quantidades redondas.
   As dicas nunca trazem números. */
const mdc5=(a,b)=>b?mdc5(b,a%b):a;
const valFr5=c=>Math.floor(c/100)/(c%100);
const AVOS5={11:"onze",12:"doze",13:"treze",14:"catorze",15:"quinze",16:"dezesseis",18:"dezoito",20:"vinte"};
const NUMX5=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove","dez","onze","doze","treze","catorze","quinze","dezesseis","dezessete","dezoito","dezenove","vinte"];
const lerFr5=(n,d)=>d<=10?lerFr4(n,d):`${NUMX5[n]} ${AVOS5[d]} avos`;
/* opções de fração: 4 frações de VALORES diferentes (nunca uma equivalente à certa, para não haver duas certas) */
function opcoesFr5(c,sim){
  const ok=x=>{const n=Math.floor(x/100),d=x%100;return Number.isInteger(x)&&d>=2&&d<=60&&n>=1&&n<=99};
  const s=[c],tem=x=>s.some(y=>Math.abs(valFr5(y)-valFr5(x))<1e-9);
  for(const x of embaralhar(sim||[]))if(s.length<4&&ok(x)&&!tem(x))s.push(x);
  const n0=Math.floor(c/100),d0=c%100;let g=0;
  while(s.length<4&&g++<300){const d=Math.max(2,d0+rnd(-2,2)),n=Math.max(1,n0+rnd(-3,3)),x=fracCod(n,d);if(ok(x)&&!tem(x))s.push(x)}
  return embaralhar(s);
}
function fechaFr5(tipo,sp){
  const {lac,...r0}=sp,r={...r0,fr:true,respTxt:fracTxt(sp.resposta),chave:sp.enunciado+(sp.visual?JSON.stringify(sp.visual):"")};
  if(tipo==="escolha"){const op=opcoesFr5(sp.resposta,sp.sim);return{...r,tipo:"escolha",opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,fracTxt(o)]))}}
  if(tipo==="lacuna")return{...r,tipo:"lacuna",frac:true,enunciado:lac||`${sp.enunciado} Resposta: ___`};
  return{...r,tipo:"digitar",frac:true};
}
/* escolha entre frações dadas (todas de valores diferentes): a certa é `certa` */
const escFr5=(sp,ops,certa)=>({...sp,tipo:"escolha",fr:true,resposta:certa,calc:`${Math.floor(certa/100)}*100+${certa%100}`,opcoes:embaralhar(ops),rotulos:Object.fromEntries(ops.map(o=>[o,fracTxt(o)])),respTxt:fracTxt(certa),sim:[],chave:sp.enunciado+ops.join()});
/* várias pizzas (cada pizza é 1 inteiro) para as frações impróprias */
function svgPizzas5(d,n){const k=Math.max(1,Math.ceil(n/d));return `<div class="pizzas5" data-pizzas="${k}" data-d="${d}" data-n="${n}">${Array.from({length:k},(_,i)=>svgPizza(d,Math.max(0,Math.min(d,n-i*d)),{r:48})).join("")}</div>`}
/* barras uma embaixo da outra (equivalentes): linhas = [[d, n], ...] */
function svgBarras5(linhas){return `<div class="barras5" data-barras="${linhas.map(l=>l.join("/")).join(",")}">${linhas.map(([d,n])=>svgBarraFr(d,n)).join("")}</div>`}

/* ---------- 15. Ideias de fração ---------- */
function montarFracoes5(d,tipo,nivel){
  const dica="O número de baixo diz em quantas partes iguais o inteiro foi dividido; o de cima diz quantas partes pegamos. Se o de cima é maior que o de baixo, passou de um inteiro: junte as partes em inteiros e veja o que sobra.";
  const pint=()=>{const dd=rnd(3,12),n=rnd(1,dd-1),pz=dd<=10&&Math.random()<.5;return fechaFr5(tipo,{enunciado:`Que fração ${pz?"da pizza":"da barra"} está pintada?`,lac:`Complete: a parte pintada é ___ ${pz?"da pizza":"da barra"}.`,resposta:fracCod(n,dd),calc:`${n}*100+${dd}`,visual:pz?{tipo:"pizza",d:dd,n}:{tipo:"barraFr",d:dd,n},dica,sim:[fracCod(dd-n,dd),fracCod(n,dd+1),fracCod(n+1,dd)],erro:`O inteiro foi dividido em ${dd} partes iguais (embaixo) e ${n} estão pintadas (em cima): ${n}/${dd}.`})};
  const escreve=()=>{const dd=umDe([3,4,5,6,8,10,12,15,20]),n=rnd(1,dd-1);if(!NUMX5[n])return escreve();return fechaFr5(tipo,{enunciado:`Como se escreve "${lerFr5(n,dd)}" com números?`,lac:`Complete: ${lerFr5(n,dd)} = ___`,resposta:fracCod(n,dd),calc:`${n}*100+${dd}`,dica,sim:[fracCod(dd-n,dd),fracCod(n,dd+1),fracCod(n+1,dd)],erro:`"${lerFr5(n,dd)}": ${dd} partes embaixo e ${n} em cima: ${n}/${dd}.`})};
  const le=()=>{const dd=umDe([3,4,5,6,8,10,12,15]),n=rnd(1,dd-1);const nomes=[lerFr5(n,dd),lerFr5(dd-n===n?1:dd-n,dd),dd<=10?lerFr4(n,dd===10?9:dd+1):lerFr5(n,dd===12?15:12),n+1<dd?lerFr5(n+1,dd):lerFr5(1,dd)];
    if(new Set(nomes).size<4)return le();return{...fechaNome4({enunciado:`Como se lê a fração ${n}/${dd}?`,dica,erro:`${n}/${dd} se lê "${lerFr5(n,dd)}".`},nomes,nomes[0]),fr:true}};
  const inteiro=()=>{const dd=rnd(2,9),n=umDe([rnd(1,dd-1),dd,rnd(dd+1,2*dd)]),r=n<dd?"menor que 1 inteiro":n===dd?"igual a 1 inteiro":"maior que 1 inteiro";
    return{...fechaNome4({enunciado:`A fração ${n}/${dd} é…`,visual:{tipo:"pizzas5",d:dd,n},dica,erro:n<dd?`${n} partes de ${dd}: não chega a 1 inteiro.`:n===dd?`${dd}/${dd}: todas as partes, 1 inteiro.`:`${n} é mais que ${dd}: passou de 1 inteiro.`},["menor que 1 inteiro","igual a 1 inteiro","maior que 1 inteiro","igual a zero"],r),fr:true}};
  const quantas=()=>{const dd=rnd(2,12),k=rnd(1,3);return fecha4(tipo,{enunciado:`Quantos ${dd<=10?NOME_FR4[dd]+"s":AVOS5[dd]+" avos"} formam ${k===1?"1 inteiro":k+" inteiros"}?`,lac:`Complete: ${k===1?"1 inteiro":k+" inteiros"} = ___/${dd}`,resposta:k*dd,calc:`${k}*${dd}`,dica,sim:[dd,k+dd,k*dd+1,k*dd-1].filter(x=>x>0&&x!==k*dd),erro:`Cada inteiro tem ${dd} partes: ${k} × ${dd} = ${k*dd}.`})};
  const tipoFr=()=>{const dd=rnd(3,9),q=rnd(0,2),n=q===0?rnd(2,dd-1):q===1?dd*rnd(1,3):rnd(dd+1,3*dd);if(q===2&&n%dd===0)return tipoFr();const r=q===0?"própria":q===1?"aparente":"imprópria";
    return{...fechaNome4({enunciado:`A fração ${n}/${dd} é própria, imprópria ou aparente?`,dica,erro:q===0?`O de cima (${n}) é menor que o de baixo (${dd}): própria, menor que 1 inteiro.`:q===1?`${n} ÷ ${dd} = ${n/dd}, sem sobra: aparente (vale um número inteiro).`:`O de cima (${n}) é maior que o de baixo (${dd}) e sobra pedaço: imprópria.`},["própria","imprópria","aparente","unitária"],r),fr:true}};
  const aparente=()=>{const dd=rnd(2,9),k=rnd(2,5),n=dd*k;return{...fecha4(tipo,{enunciado:`A fração ${n}/${dd} vale quantos inteiros?`,lac:`Complete: ${n}/${dd} = ___ inteiros`,resposta:k,calc:`${n}/${dd}`,dica,sim:[k+1,k-1,n,dd].filter(x=>x>0&&x!==k),erro:`${n} ÷ ${dd} = ${k}: são ${k} inteiros.`}),fr:true}};
  const deQuant=()=>{const dd=rnd(2,8),n=rnd(1,dd-1),q=dd*rnd(3,12),r=q/dd*n;return{...fecha4(tipo,{enunciado:`Quanto é ${n}/${dd} de ${q}?`,lac:`Complete: ${n}/${dd} de ${q} = ___`,resposta:r,calc:`${q}/${dd}*${n}`,dica:"Para achar uma fração de uma quantidade: divida pelo número de baixo e multiplique pelo de cima.",sim:[q/dd,q*n,r+n,q-r].filter(x=>Number.isInteger(x)&&x>0&&x!==r),erro:`${q} ÷ ${dd} = ${q/dd}; ${q/dd} × ${n} = ${r}.`}),fr:true}};
  const pizzas=()=>{const dd=rnd(3,6),n=rnd(dd+1,3*dd-1);if(n%dd===0)return pizzas();return fechaFr5(tipo,{enunciado:"Cada pizza é 1 inteiro. Que fração representa a parte pintada de todas as pizzas juntas?",lac:"Complete: a parte pintada das pizzas é ___",resposta:fracCod(n,dd),calc:`${n}*100+${dd}`,visual:{tipo:"pizzas5",d:dd,n},dica,sim:[fracCod(n,dd*Math.ceil(n/dd)),fracCod(n-dd,dd),fracCod(n+1,dd)],erro:`Cada pizza tem ${dd} partes; pintadas ao todo: ${n}. A fração é ${n}/${dd} (imprópria: passou de 1 inteiro).`})};
  const paraImp=()=>{const dd=rnd(2,9),q=rnd(1,4),r=rnd(1,dd-1),n=q*dd+r;return fechaFr5(tipo,{enunciado:`${q} ${q>1?"inteiros":"inteiro"} e ${r}/${dd} é igual a que fração imprópria?`,lac:`Complete: ${q} ${q>1?"inteiros":"inteiro"} e ${r}/${dd} = ___`,resposta:fracCod(n,dd),calc:`(${q}*${dd}+${r})*100+${dd}`,dica:"De número misto para fração: inteiros vezes o de baixo, mais o de cima; o de baixo continua o mesmo.",sim:[fracCod(q+r,dd),fracCod(q*r+dd,dd),fracCod(n,dd+1),fracCod(n+1,dd)],erro:`${q} × ${dd} + ${r} = ${n}: ${q} ${q>1?"inteiros":"inteiro"} e ${r}/${dd} = ${n}/${dd}.`})};
  const paraMisto=()=>{const dd=rnd(2,9),q=rnd(1,4),r=rnd(1,dd-1),n=q*dd+r,cert=`${q} ${r}/${dd}`;const nomes=[cert,`${r} ${q}/${dd}`.replace(/^0 /,""),`${q+1} ${r}/${dd}`,`${q} ${r===dd-1?1:r+1}/${dd}`];
    if(new Set(nomes).size<4||r>=dd||q===r)return paraMisto();return{...fechaNome4({enunciado:`A fração ${n}/${dd} é igual a qual número misto?`,dica:"Para virar número misto, veja quantas vezes o de baixo cabe no de cima: são os inteiros; o que sobra fica em cima, com o mesmo de baixo.",erro:`${n} ÷ ${dd} = ${q} e sobra ${r}: ${q} inteiros e ${r}/${dd}.`},nomes,cert),fr:true}};
  const mistoInt=()=>{const dd=rnd(2,9),q=rnd(1,4),r=rnd(1,dd-1),n=q*dd+r;return{...fecha4("lacuna",{enunciado:`Complete: ${n}/${dd} = ___ inteiros e ${r}/${dd}`,resposta:q,calc:`(${n}-${r})/${dd}`,dica:"Veja quantas vezes o número de baixo cabe no de cima: são os inteiros.",sim:[q+1,r,n,dd],erro:`${n} ÷ ${dd} = ${q} e sobra ${r}: ${q} inteiros e ${r}/${dd}.`}),fr:true}};
  const mistoFr=()=>{const dd=rnd(2,9),q=rnd(1,4),r=rnd(1,dd-1),n=q*dd+r;return fechaFr5("lacuna",{enunciado:`Complete: ${n}/${dd} = ${q} ${q>1?"inteiros":"inteiro"} e ___`,lac:`Complete: ${n}/${dd} = ${q} ${q>1?"inteiros":"inteiro"} e ___`,resposta:fracCod(r,dd),calc:`(${n}-${q}*${dd})*100+${dd}`,dica:"Tire os inteiros: cada inteiro usa todas as partes do número de baixo. O que sobra fica em cima.",sim:[fracCod(q,dd),fracCod(r,n),fracCod(r+1,dd)],erro:`${q} × ${dd} = ${q*dd}; sobram ${n} − ${q*dd} = ${r}: ${r}/${dd}.`})};
  const maior=()=>{const mesmoD=Math.random()<.5;let ops;if(mesmoD){const dd=rnd(5,12),ns=[];while(ns.length<4){const x=rnd(1,dd+3);if(!ns.includes(x))ns.push(x)}ops=ns.map(n=>fracCod(n,dd))}else{const n=rnd(1,4),ds=[];while(ds.length<4){const x=rnd(n+1,12);if(!ds.includes(x))ds.push(x)}ops=ds.map(x=>fracCod(n,x))}
    const certa=ops.reduce((a,b)=>valFr5(b)>valFr5(a)?b:a);return escFr5({enunciado:"Qual destas frações é a maior?",dica:"Mesmo número de baixo: ganha o maior em cima. Mesmo número de cima: ganha o menor embaixo, porque cada pedaço é maior.",erro:`${mesmoD?"Mesmo número de baixo: ganha quem pega mais partes":"Mesmo número de cima: quanto menos partes no inteiro, maior o pedaço"}. A maior é ${fracTxt(certa)}.`},ops,certa)};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const dd=rnd(2,6),q=rnd(1,3),r=rnd(1,dd-1),t=`${q*dd+r}/${dd}`;if(vd.has(t)||vd.has(q+" "+r+"/"+dd))continue;vd.add(t);vd.add(q+" "+r+"/"+dd);pares.push({e:t,d:`${q} ${r}/${dd}`})}
    return{...relac4("Ligue cada fração imprópria ao seu número misto.",pares,"fr15",dica),fr:true}}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[pint,le,inteiro,pint]:[pint,escreve,quantas];
  else if(nivel==="prata")pool=tipo==="escolha"?[tipoFr,pizzas,deQuant,aparente]:[pizzas,deQuant,aparente];
  else pool=tipo==="escolha"?[paraMisto,maior,paraImp]:tipo==="lacuna"?[mistoInt,mistoFr,paraImp]:[paraImp,paraImp];
  const q=umDe(pool)();return q.tipo?q:fechaFr5(tipo,q);
}

/* ---------- 16. Frações equivalentes ---------- */
function montarEquiv5(d,tipo,nivel){
  const dica="Frações equivalentes valem o mesmo. O que fizer em cima, faça embaixo: multiplique ou divida os dois pelo mesmo número. Para simplificar, divida os dois até não dar mais (fração irredutível).";
  const barras=()=>{const [a,b]=umDe([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5]]),k=umDe([2,3,4].filter(x=>b*x<=12)),D=b*k;return{...fecha4(tipo,{enunciado:`As duas barras têm o mesmo tamanho. A de cima tem ${a}/${b} pintado. Quantas partes da de baixo, que tem ${D} partes, é preciso pintar para ficar igual?`,lac:`Complete: ${a}/${b} = ___/${D}`,resposta:a*k,calc:`${a}*${D}/${b}`,visual:{tipo:"barras5",linhas:[[b,a],[D,0]]},dica,sim:[a,a*k+1,D-a*k,b*k].filter(x=>x>0&&x!==a*k),erro:`Cada parte de cima virou ${k} embaixo: ${a} × ${k} = ${a*k}. ${a}/${b} = ${a*k}/${D}.`}),fr:true}};
  const qualEq=()=>{const [a,b]=umDe([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]),k=rnd(2,4),certa=fracCod(a*k,b*k),ops=[certa];const cand=[fracCod(a+k,b+k),fracCod(a*k,b*k+1),fracCod(a*k+1,b*k),fracCod(a+1,b*k),fracCod(a,b*k),fracCod(b*k,a*k)];
    for(const x of embaralhar(cand))if(ops.length<4&&!ops.some(y=>Math.abs(valFr5(y)-valFr5(x))<1e-9)&&x%100>=2)ops.push(x);if(ops.length<4)return qualEq();
    return escFr5({enunciado:`Qual destas frações é equivalente a ${a}/${b}?`,dica,erro:`Multiplicando em cima e embaixo por ${k}: ${a}/${b} = ${a*k}/${b*k}.`},ops,certa)};
  const falta=()=>{const [a,b]=umDe([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[5,6]]),k=rnd(2,6),D=b*k;return{...fecha4(tipo,{enunciado:`Que número completa ${a}/${b} = ?/${D}?`,lac:`Complete: ${a}/${b} = ___/${D}`,resposta:a*k,calc:`${a}*${D}/${b}`,dica,sim:[a*k+1,a+D-b,D-a,a*D].filter(x=>x>0&&x!==a*k),erro:`${b} × ${k} = ${D} embaixo, então em cima também × ${k}: ${a} × ${k} = ${a*k}.`}),fr:true}};
  const multip=()=>{const [a,b]=umDe([[1,2],[1,3],[2,3],[3,4],[2,5],[3,5],[4,7],[5,6]]),k=rnd(2,5);return fechaFr5(tipo,{enunciado:`Multiplique em cima e embaixo de ${a}/${b} por ${k}. Que fração equivalente você obtém?`,lac:`Complete: ${a}/${b} = ___ (× ${k} em cima e embaixo)`,resposta:fracCod(a*k,b*k),calc:`(${a}*${k})*100+${b}*${k}`,dica,sim:[fracCod(a*k,b),fracCod(a,b*k),fracCod(a+k,b+k)],erro:`${a} × ${k} = ${a*k} e ${b} × ${k} = ${b*k}: ${a*k}/${b*k}.`})};
  const comDen=()=>{const [a,b]=umDe([[1,2],[2,3],[3,4],[2,5],[5,6]]),k=rnd(2,5),D=b*k;return fechaFr5(tipo,{enunciado:`Qual fração com ${D} embaixo é equivalente a ${a}/${b}?`,lac:`Complete: ${a}/${b} = ___ (com ${D} embaixo)`,resposta:fracCod(a*k,D),calc:`(${a}*${D}/${b})*100+${D}`,dica,sim:[fracCod(a,D),fracCod(a*k+1,D),fracCod(D-a*k,D)],erro:`${b} × ${k} = ${D}; ${a} × ${k} = ${a*k}: ${a*k}/${D}.`})};
  const simplif=()=>{let a,b,g;do{const p=rnd(1,8),q=rnd(p+1,9);if(mdc5(p,q)!==1)continue;g=rnd(2,9);a=p*g;b=q*g}while(!a||b>60);const p=a/g,q=b/g;
    return fechaFr5(tipo,{enunciado:`Simplifique ${a}/${b} até a fração irredutível.`,lac:`Complete: ${a}/${b} simplificada até o fim = ___`,resposta:fracCod(p,q),calc:`(${a}/${g})*100+(${b}/${g})`,dica,sim:[fracCod(a/2|0||1,b/2|0||2),fracCod(p+1,q),fracCod(q,p+q)],erro:`Dividindo os dois por ${g}: ${a} ÷ ${g} = ${p} e ${b} ÷ ${g} = ${q}. ${p}/${q} não simplifica mais.`})};
  const irred=()=>{const ops=[];let certa;do{const n=rnd(1,8),dd=rnd(n+1,12);if(mdc5(n,dd)===1){certa=fracCod(n,dd)}}while(!certa);ops.push(certa);let g=0;
    while(ops.length<4&&g++<300){const n=rnd(1,6),dd=rnd(n+1,9),k=rnd(2,3),x=fracCod(n*k,dd*k);if(!ops.some(y=>Math.abs(valFr5(y)-valFr5(x))<1e-9))ops.push(x)}
    return escFr5({enunciado:"Qual destas frações é irredutível (não dá para simplificar)?",dica,erro:`${fracTxt(certa)} não tem nenhum número (além do 1) que divida o de cima e o de baixo. As outras ainda dão para simplificar.`},ops,certa)};
  const compara=()=>{const PAR=[[[2,3],[3,4]],[[1,2],[2,5]],[[3,4],[5,6]],[[2,3],[5,8]],[[1,3],[2,5]],[[3,5],[2,3]],[[5,6],[7,8]],[[1,4],[2,9]]],[[a,b],[c,e]]=umDe(PAR),x=fracCod(a,b),y=fracCod(c,e),certa=valFr5(x)>valFr5(y)?x:y,ops=[x,y];
    let g=0;while(ops.length<4&&g++<200){const n=rnd(1,5),dd=rnd(n+1,10),z=fracCod(n,dd);if(!ops.some(w=>Math.abs(valFr5(w)-valFr5(z))<1e-9)&&valFr5(z)<valFr5(certa))ops.push(z)}
    const D=b*e/mdc5(b,e);return escFr5({enunciado:`Qual destas frações é a maior?`,dica,erro:`Com o mesmo número de baixo (${D}): ${a}/${b} = ${a*D/b}/${D} e ${c}/${e} = ${c*D/e}/${D}. A maior é ${fracTxt(certa)}.`},ops,certa)};
  const divide=()=>{let a,b,g;do{const p=rnd(1,6),q=rnd(p+1,9);g=rnd(2,6);a=p*g;b=q*g}while(b>48);return{...fecha4(tipo,{enunciado:`Dividindo em cima e embaixo de ${a}/${b} pelo mesmo número, chegamos a ?/${b/g}. Qual é o número de cima?`,lac:`Complete: ${a}/${b} = ___/${b/g}`,resposta:a/g,calc:`${a}*${b/g}/${b}`,dica,sim:[a/g+1,a-b/g,g,a].filter(x=>x>0&&x!==a/g),erro:`${b} ÷ ${g} = ${b/g}; então ${a} ÷ ${g} = ${a/g}.`}),fr:true}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const [a,b]=umDe([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[1,5],[3,5]]),k=rnd(2,4),t=`${a*k}/${b*k}`;if(vd.has(`${a}/${b}`)||vd.has(t))continue;vd.add(`${a}/${b}`);vd.add(t);pares.push({e:t,d:`${a}/${b}`})}
    return{...relac4("Ligue cada fração à sua forma irredutível.",pares,"eq16",dica),fr:true}}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[qualEq,barras,qualEq]:[barras,barras];
  else if(nivel==="prata")pool=tipo==="escolha"?[qualEq,falta,multip]:[falta,multip,comDen];
  else pool=tipo==="escolha"?[irred,compara,simplif]:tipo==="lacuna"?[simplif,divide]:[simplif,simplif,divide];
  const q=umDe(pool)();return q.tipo?q:fechaFr5(tipo,q);
}

/* ---------- 17. Probabilidade e porcentagem ---------- */
const PCT5=[[10,"um décimo",10],[25,"um quarto",4],[50,"metade",2],[75,"três quartos",0],[100,"o todo",1]];
function montarPorcent5(d,tipo,nivel){
  const dica="Chance em fração: em cima os casos que você quer, embaixo todos os casos. Porcentagem é parte de cem: cinquenta por cento é a metade, vinte e cinco por cento é metade da metade, dez por cento é dividir por dez.";
  const chanceFr=(sp,bons,tot)=>{const g=mdc5(bons,tot),c=fracCod(bons,tot),s=fracCod(bons/g,tot/g);return{...fechaFr5(tipo,{...sp,resposta:c,calc:`${bons}*100+${tot}`.replace(/^(\d+)\*100\+(\d+)$/,"$1*100+$2"),sim:[fracCod(tot-bons,tot),fracCod(bons,tot+1),fracCod(1,tot)],erro:sp.erro+(g>1?` Simplificada: ${bons}/${tot} = ${bons/g}/${tot/g} (vale também).`:"")}),aceita:g>1?[s]:[]}};
  const dado=()=>{const q=rnd(0,2);if(q===0){const n=rnd(1,6);return chanceFr({enunciado:`Jogando um dado comum, qual é a chance de sair o ${n}? Responda em fração.`,lac:`Jogando um dado, a chance de sair o ${n} é ___`,visual:{tipo:"dado"},dica,erro:`1 caso bom (o ${n}) em 6 casos: 1/6.`},1,6)}
    if(q===1){const par=Math.random()<.5;return chanceFr({enunciado:`Jogando um dado comum, qual é a chance de sair um número ${par?"par":"ímpar"}? Responda em fração.`,lac:`A chance de sair um número ${par?"par":"ímpar"} no dado é ___`,visual:{tipo:"dado"},dica,erro:`${par?"2, 4 e 6":"1, 3 e 5"}: 3 casos bons em 6: 3/6.`},3,6)}
    const k=rnd(2,5);return chanceFr({enunciado:`Jogando um dado comum, qual é a chance de sair um número menor que ${k+1}? Responda em fração.`,lac:`A chance de sair menos que ${k+1} no dado é ___`,visual:{tipo:"dado"},dica,erro:`Os números de 1 a ${k}: ${k} casos bons em 6: ${k}/6.`},k,6)};
  const urna=()=>{const [c1,c2]=embaralhar(COR5).slice(0,2),a=rnd(1,7),b=rnd(1,7),t=a+b;if(t<3)return urna();const pede=Math.random()<.5?c1:c2,bons=pede===c1?a:b;
    const sp=chanceFr({enunciado:`A urna tem ${a} bolinha${a>1?"s":""} ${a>1?PLC5[c1]:c1} e ${b} ${b>1?PLC5[c2]:c2}. Qual é a chance de tirar uma ${pede}? Responda em fração.`,lac:`Com ${a} ${a>1?PLC5[c1]:c1} e ${b} ${b>1?PLC5[c2]:c2}, a chance de sair ${pede} é ___`,visual:{tipo:"urna",bolas:[{cor:c1,n:a},{cor:c2,n:b}]},dica,erro:`${bons} casos bons em ${t} bolinhas: ${bons}/${t}.`},bons,t);return{...sp,calc:`${bons}*100+(${a}+${b})`}};
  const tres=()=>{const cs=embaralhar(COR5).slice(0,3),ns=cs.map(()=>rnd(1,5)),t=ns.reduce((x,y)=>x+y,0),i=rnd(0,2);
    const sp=chanceFr({enunciado:`A urna tem ${cs.map((c,j)=>`${ns[j]} ${ns[j]>1?PLC5[c]:c}`).join(", ").replace(/, ([^,]+)$/," e $1")}. Qual é a chance de tirar uma ${cs[i]}? Responda em fração.`,lac:`A chance de sair ${cs[i]} é ___`,visual:{tipo:"urna",bolas:cs.map((c,j)=>({cor:c,n:ns[j]}))},dica,erro:`${ns[i]} casos bons em ${t} bolinhas: ${ns[i]}/${t}.`},ns[i],t);return{...sp,calc:`${ns[i]}*100+(${ns.join("+")})`}};
  const pintado=()=>{const n=umDe([10,20,25,30,40,50,60,70,75,80,90,100]);return fecha4(tipo,{enunciado:"Que porcentagem do quadro de 100 quadradinhos está pintada?",lac:"Complete: está pintado ___% do quadro.",u:"%",resposta:n,calc:`${n}`,visual:{tipo:"cent",n},dica,sim:[100-n,n+10,n-5,n/10].filter(x=>Number.isInteger(x)&&x>0&&x!==n),erro:`${n} quadradinhos de 100: ${n}%.`})};
  const pctFr=()=>{const [p,nm]=umDe(PCT5.filter(x=>x[0]!==100)),c={10:110,25:104,50:102,75:304}[p];return fechaFr5(tipo,{enunciado:`${p}% é igual a qual fração irredutível?`,lac:`Complete: ${p}% = ___ (fração irredutível)`,resposta:c,calc:`${Math.floor(c/100)}*100+${c%100}`,dica,sim:[104,102,110,304,105],erro:`${p}% = ${p}/100 = ${fracTxt(c)} (${nm}).`})};
  const frPct=()=>{const [p,c]=umDe([[50,102],[25,104],[75,304],[10,110],[20,105]].filter(x=>x[0]!==20)),fr=fracTxt(c);return{...fecha4(tipo,{enunciado:`A fração ${fr} é quantos por cento?`,lac:`Complete: ${fr} = ___%`,u:"%",resposta:p,calc:`100*${Math.floor(c/100)}/${c%100}`,dica,sim:[p+25,p-10,c%100,100-p].filter(x=>x>0&&x!==p),erro:`${fr} de 100 = ${p}: ${p}%.`}),fr:true}};
  const deQ=()=>{const [p]=umDe(PCT5),Q=umDe([20,40,60,80,100,120,160,200,240,300,400]),r=Q*p/100;if(!Number.isInteger(r))return deQ();
    return fecha4(tipo,{enunciado:`Quanto é ${p}% de ${Q}?`,lac:`Complete: ${p}% de ${Q} = ___`,resposta:r,calc:`${Q}*${p}/100`,dica,sim:[Q/2,Q/4,Q/10,r+10,Q-r].filter(x=>Number.isInteger(x)&&x>0&&x!==r),erro:p===50?`50% é a metade: ${Q} ÷ 2 = ${r}.`:p===25?`25% é metade da metade: ${Q} ÷ 2 = ${Q/2}; ${Q/2} ÷ 2 = ${r}.`:p===10?`10% é dividir por 10: ${Q} ÷ 10 = ${r}.`:p===75?`75% = 50% + 25%: ${Q/2} + ${Q/4} = ${r}.`:`100% é tudo: ${Q}.`})};
  const desconto=()=>{const P=rnd(4,30)*10,[p]=umDe([[10],[50],[25]]),dsc=P*p/100;if(!Number.isInteger(dsc))return desconto();return fecha4(tipo,{enunciado:`Um brinquedo custa R$ ${P}. Na promoção tem ${p}% de desconto. Quanto vai custar?`,lac:`R$ ${P} com ${p}% de desconto = R$ ___`,u:"reais",resposta:P-dsc,calc:`${P}-${P}*${p}/100`,dica,sim:[dsc,P-p,P+dsc,P-dsc+10].filter(x=>x>0&&x!==P-dsc),erro:`${p}% de ${P} = ${dsc}; ${P} − ${dsc} = ${P-dsc} reais.`})};
  const alunos=()=>{const T=umDe([20,40,60,80,100,200]),[p]=umDe(PCT5.filter(x=>x[0]<100)),r=T*p/100;if(!Number.isInteger(r))return alunos();return fecha4(tipo,{enunciado:`Numa escola com ${T} alunos, ${p}% gostam de Pokémon de fogo. Quantos alunos são?`,u:"alunos",resposta:r,calc:`${T}*${p}/100`,dica,sim:[T-r,r+10,T/10,T/2].filter(x=>Number.isInteger(x)&&x>0&&x!==r),erro:`${p}% de ${T} = ${r} alunos.`})};
  if(tipo==="relacionar"){const pares=embaralhar([{e:"50%",d:"1/2"},{e:"25%",d:"1/4"},{e:"10%",d:"1/10"},{e:"75%",d:"3/4"},{e:"100%",d:"1 inteiro"}]).slice(0,4);return{...relac4("Ligue cada porcentagem à sua fração.",pares,"pc17",dica),fr:true}}
  let pool;
  if(nivel==="bronze")pool=[dado,urna,dado,urna];
  else if(nivel==="prata")pool=tipo==="escolha"?[pintado,pctFr,frPct]:[pintado,frPct,pctFr];
  else pool=tipo==="lacuna"?[deQ,desconto,tres]:[deQ,desconto,alunos,tres];
  return umDe(pool)();
}
Object.assign(GER,{
  fracoes5:(d,tipo,nivel)=>montarFracoes5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  equiv5:(d,tipo,nivel)=>montarEquiv5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  porcent5:(d,tipo,nivel)=>montarPorcent5(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
