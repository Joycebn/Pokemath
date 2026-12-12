/* Geradores do 4º ano — Lote D (fases 14 e 15): Frações e Fração de uma quantidade.
   Mesmo formato dos Lotes A, B e C: cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Respostas que são FRAÇÕES: guardadas como um número só, n × 100 + d (3/4 → 304), com `fr` (mostrar a fração em pé) e `frac`
   (digitar em duas caixinhas: em cima as partes que pegamos, embaixo o todo). Na escolha, os rótulos mostram "3/4".
   Denominadores de 2 a 10; frações sempre menores que o inteiro. A fração de uma quantidade sempre dá número inteiro.
   Toda questão traz `calc`, que os testes recalculam; as dicas não trazem números. */
const NOME_FR4={2:"meio",3:"terço",4:"quarto",5:"quinto",6:"sexto",7:"sétimo",8:"oitavo",9:"nono",10:"décimo"};
const NUM_FR4=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove","dez"];
const lerFr4=(n,d)=>`${NUM_FR4[n]} ${NOME_FR4[d]}${n>1?"s":""}`;
const DICA_FR4="O número de baixo é o todo: em quantas partes iguais ele foi dividido. O número de cima diz quantas dessas partes pegamos (ou pintamos).";
/* quatro frações diferentes (menores que o inteiro), a certa entre elas */
function opcoesFr4(c,sim){
  const ok=x=>{const n=Math.floor(x/100),d=x%100;return Number.isInteger(x)&&d>=2&&d<=10&&n>=1&&n<d};
  const s=new Set([c]);for(const x of embaralhar(sim||[]))if(s.size<4&&ok(x))s.add(x);
  const n0=Math.floor(c/100),d0=c%100;let g=0;
  while(s.size<4&&g++<200){const d=Math.max(2,Math.min(10,d0+rnd(-2,2))),n=rnd(1,d-1),x=fracCod(n,d);if(ok(x))s.add(x)}
  return embaralhar([...s]);
}
/* fecha a questão de resposta-fração no tipo pedido */
function fechaFr4(tipo,sp){
  const {lac,...r0}=sp,r={...r0,fr:true,respTxt:fracTxt(sp.resposta),chave:sp.enunciado+(sp.visual?JSON.stringify(sp.visual):"")};
  if(tipo==="escolha"){const op=opcoesFr4(sp.resposta,sp.sim);return{...r,tipo:"escolha",opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,fracTxt(o)]))}}
  if(tipo==="lacuna")return{...r,tipo:"lacuna",frac:true,enunciado:lac||`${sp.enunciado} Resposta: ___`};
  return{...r,tipo:"digitar",frac:true};
}
/* questão de resposta inteira, mas com fração no enunciado (mostrada em pé) */
const fechaInt4=(tipo,sp)=>({...fecha4(tipo,sp),fr:true});
const distintos4=(k,a,b)=>{const s=new Set();while(s.size<k)s.add(rnd(a,b));return[...s]};

/* ---------- 14. Frações ---------- */
function montarFracoes4(d,tipo,nivel){
  const pint=(fig)=>{const dd=rnd(2,8),n=rnd(1,dd-1),c=fracCod(n,dd),nome=fig==="pizza"?"pizza":"barra de chocolate";
    return{enunciado:`Que fração da ${nome} está pintada?`,lac:`Complete: a parte pintada é ___ da ${nome}.`,resposta:c,calc:`${n}*100+${dd}`,
      visual:fig==="pizza"?{tipo:"pizza",d:dd,n}:{tipo:"barraFr",d:dd,n},dica:DICA_FR4,sim:[fracCod(dd-n,dd),fracCod(n,dd+1),fracCod(n+1,dd),fracCod(n,dd-1)],
      erro:`A ${nome} foi dividida em ${dd} partes iguais (o todo, embaixo) e ${n} estão pintadas (em cima): ${n}/${dd}.`}};
  const partes=()=>{const dd=rnd(2,10);return{enunciado:"Em quantas partes iguais a pizza inteira foi dividida?",lac:"Complete: a pizza foi dividida em ___ partes iguais.",resposta:dd,calc:`${dd}`,
      visual:{tipo:"pizza",d:dd,n:0},dica:DICA_FR4,sim:[dd+1,dd-1,dd*2,dd+2],erro:`Contando as fatias, a pizza foi dividida em ${dd} partes iguais. Esse é o número de baixo da fração: o todo.`}};
  const baixo=()=>{const dd=rnd(3,10),n=rnd(1,dd-1),qual=Math.random()<.6;
    return qual?{enunciado:`Na fração ${n}/${dd}, qual número mostra o todo, isto é, em quantas partes iguais ele foi dividido?`,lac:`Complete: na fração ${n}/${dd}, o todo foi dividido em ___ partes iguais.`,resposta:dd,calc:`${dd}`,dica:DICA_FR4,sim:[n,dd+n,dd-1,dd+1],erro:`O número de baixo (${dd}) é o todo: em quantas partes iguais foi dividido. O de cima (${n}) é quantas partes pegamos.`}
      :{enunciado:`Na fração ${n}/${dd}, quantas partes foram pegas (o número de cima)?`,lac:`Complete: na fração ${n}/${dd}, foram pegas ___ partes.`,resposta:n,calc:`${n}`,dica:DICA_FR4,sim:[dd,dd-n,n+1,n+2],erro:`O número de cima (${n}) diz quantas partes pegamos; o de baixo (${dd}) é o todo.`}};
  const comeu=()=>{const dd=rnd(3,10),n=rnd(1,dd-1),c=fracCod(n,dd);
    return{enunciado:`Uma pizza foi cortada em ${dd} pedaços iguais e o Pyri comeu ${n}. Que fração da pizza o Pyri comeu?`,lac:`Complete: o Pyri comeu ___ da pizza.`,resposta:c,calc:`${n}*100+${dd}`,dica:DICA_FR4,
      sim:[fracCod(dd-n,dd),fracCod(n,dd+1),fracCod(dd-1,dd),fracCod(1,dd)],erro:`O todo são ${dd} pedaços (embaixo) e ele comeu ${n} (em cima): ${n}/${dd}.`}};
  const leitura=()=>{const dd=rnd(2,10),n=rnd(1,dd-1),c=fracCod(n,dd);
    return{enunciado:`Como se escreve "${lerFr4(n,dd)}" com números?`,lac:`Complete: ${lerFr4(n,dd)} = ___`,resposta:c,calc:`${n}*100+${dd}`,dica:"Meio, terço, quarto, quinto… dizem o número de baixo (o todo). O primeiro número dito é o de cima.",
      sim:[fracCod(dd-n,dd),fracCod(n,dd===10?9:dd+1),dd>n+1?fracCod(n+1,dd):fracCod(1,dd)],erro:`"${lerFr4(n,dd)}": ${NOME_FR4[dd]} quer dizer ${dd} partes (embaixo) e ${NUM_FR4[n]} é o de cima: ${n}/${dd}.`}};
  const reta=()=>{const dd=rnd(2,10),m=rnd(1,dd-1),c=fracCod(m,dd);
    return{enunciado:"Que fração o ponto vermelho marca na reta de 0 a 1?",lac:"Complete: o ponto marca ___",resposta:c,calc:`${m}*100+${dd}`,visual:{tipo:"retaFr",d:dd,m},
      dica:"De zero a um é o todo. Conte em quantas partes iguais ele foi dividido (embaixo) e quantas partes o ponto andou desde o zero (em cima).",
      sim:[fracCod(dd-m,dd),fracCod(m,dd+1),fracCod(m+1,dd),fracCod(m,dd-1)],erro:`De 0 a 1 há ${dd} partes iguais e o ponto andou ${m}: ${m}/${dd}.`}};
  const maiorDen=(menor)=>{const dd=rnd(4,10),ns=distintos4(3,1,dd-1),alvo=menor?Math.min(...ns):Math.max(...ns),c=fracCod(alvo,dd),l=ns.map(n=>`${n}/${dd}`).join(", ").replace(/, ([^,]+)$/," ou $1");
    return{enunciado:`Qual é a ${menor?"menor":"maior"} fração: ${l}?`,lac:`Complete: a ${menor?"menor":"maior"} entre ${l} é ___`,resposta:c,calc:`Math.${menor?"min":"max"}(${ns.join(",")})*100+${dd}`,dica:"Com o mesmo número de baixo, o todo foi dividido do mesmo jeito: ganha quem pegou mais partes (o de cima maior).",
      sim:ns.map(n=>fracCod(n,dd)),erro:`Todas têm ${dd} embaixo (mesmo todo, mesmas partes). Quem tem ${menor?"menos":"mais"} partes em cima é ${alvo}/${dd}.`}};
  const maiorNum=(menor)=>{const n=rnd(1,3),ds=distintos4(3,n+1,10),alvo=menor?Math.max(...ds):Math.min(...ds),c=fracCod(n,alvo),l=ds.map(x=>`${n}/${x}`).join(", ").replace(/, ([^,]+)$/," ou $1");
    return{enunciado:`Qual é a ${menor?"menor":"maior"} fração: ${l}?`,lac:`Complete: a ${menor?"menor":"maior"} entre ${l} é ___`,resposta:c,calc:`${n}*100+Math.${menor?"max":"min"}(${ds.join(",")})`,dica:"Com o mesmo número de cima, pense na pizza: dividida para mais gente, cada pedaço fica menor.",
      sim:ds.map(x=>fracCod(n,x)),erro:`Todas pegam ${n} ${n>1?"partes":"parte"}. Quanto mais partes no todo (embaixo), menor o pedaço: a ${menor?"menor":"maior"} é ${n}/${alvo}.`}};
  const sobrou=()=>{const dd=rnd(3,10),n=rnd(1,dd-1),c=fracCod(dd-n,dd);
    return{enunciado:`Uma barra de chocolate tem ${dd} pedaços iguais. Comi ${n}. Que fração da barra sobrou?`,lac:"Complete: sobrou ___ da barra.",resposta:c,calc:`(${dd}-${n})*100+${dd}`,dica:"O todo continua o mesmo (embaixo). Em cima, conte só os pedaços que ficaram.",
      sim:[fracCod(n,dd),fracCod(dd-n,dd+1),fracCod(Math.max(1,dd-n-1),dd)],erro:`O todo são ${dd} pedaços; sobraram ${dd} − ${n} = ${dd-n}: ${dd-n}/${dd}.`}};
  const quem=()=>{const mesmoDen=Math.random()<.5;let a,b,ca,cb;
    if(mesmoDen){const dd=rnd(4,10),[x,y]=distintos4(2,1,dd-1);ca=fracCod(x,dd);cb=fracCod(y,dd);a=`${x}/${dd}`;b=`${y}/${dd}`}
    else{const n=rnd(1,3),[x,y]=distintos4(2,n+1,10);ca=fracCod(n,x);cb=fracCod(n,y);a=`${n}/${x}`;b=`${n}/${y}`}
    const v=c=>Math.floor(c/100)/(c%100),c=v(ca)>v(cb)?ca:cb;
    return{enunciado:`Duas pizzas do mesmo tamanho. Ana comeu ${a} de uma e Bia comeu ${b} da outra. Quem comeu mais? Escreva a fração de quem comeu mais.`,lac:`Complete: comeu mais quem comeu ___ da pizza.`,resposta:c,calc:`${Math.floor(c/100)}*100+${c%100}`,
      dica:"Mesmo número de baixo: ganha o maior em cima. Mesmo número de cima: ganha o menor embaixo, porque os pedaços são maiores.",sim:[ca,cb],erro:`Comeu mais quem comeu ${fracTxt(c)}: ${mesmoDen?"com o mesmo todo, pegou mais partes":"com o mesmo número de partes, o pedaço era maior (o todo foi dividido em menos partes)"}.`}};
  const falta=()=>{const dd=rnd(3,10),n=rnd(1,dd-1),c=fracCod(dd-n,dd);
    return{enunciado:`Já pintei ${n}/${dd} do muro. Que fração falta pintar para completar o muro inteiro?`,lac:`Complete: falta pintar ___ do muro.`,resposta:c,calc:`(${dd}-${n})*100+${dd}`,dica:"O muro inteiro tem todas as partes do número de baixo. Veja quantas partes ainda faltam.",
      sim:[fracCod(n,dd),fracCod(dd-n,dd+1),fracCod(Math.max(1,dd-n-1),dd)],erro:`O inteiro é ${dd}/${dd}. Faltam ${dd} − ${n} = ${dd-n} partes: ${dd-n}/${dd}.`}};
  const meio=()=>{const dd=rnd(5,10),ns=distintos4(3,1,dd-1).sort((a,b)=>a-b),emb=embaralhar(ns),l=emb.map(n=>`${n}/${dd}`).join(", ").replace(/, ([^,]+)$/," e $1");
    return{enunciado:`Colocando ${l} da menor para a maior, qual fração fica no meio?`,lac:`Complete: no meio fica ___`,resposta:fracCod(ns[1],dd),calc:`${ns[1]}*100+${dd}`,dica:"Com o mesmo número de baixo, basta ordenar os números de cima.",
      sim:ns.map(n=>fracCod(n,dd)),erro:`Da menor para a maior: ${ns.map(n=>`${n}/${dd}`).join(" < ")}. No meio fica ${ns[1]}/${dd}.`}};
  const dois=()=>{const dd=rnd(6,10),a=rnd(1,3),b=rnd(1,dd-a-1),r=dd-a-b;
    return{enunciado:`Uma pizza foi cortada em ${dd} pedaços iguais. O Pyri comeu ${a} e a Ana comeu ${b}. Que fração da pizza sobrou?`,lac:`Complete: sobrou ___ da pizza.`,resposta:fracCod(r,dd),calc:`(${dd}-${a}-${b})*100+${dd}`,dica:"Primeiro some os pedaços comidos; depois veja quantos ficaram. O todo, embaixo, não muda.",
      sim:[fracCod(a+b,dd),fracCod(dd-a,dd),fracCod(dd-b,dd)],erro:`Comeram ${a} + ${b} = ${a+b} pedaços; sobraram ${dd} − ${a+b} = ${r}: ${r}/${dd}.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    while(pares.length<4&&g++<300){const dd=nivel==="bronze"?rnd(2,5):rnd(2,10),n=rnd(1,dd-1),t=`${n}/${dd}`;if(vd.has(t))continue;vd.add(t);pares.push({e:lerFr4(n,dd),d:t})}
    return{...relac4("Ligue cada nome à sua fração.",pares,"fr14",DICA_FR4),fr:true,relDica:"Toque no nome e depois na fração."};
  }
  let pool;
  if(nivel==="bronze")pool=[()=>pint("pizza"),()=>pint("barra"),partes,baixo,comeu,leitura];
  else if(nivel==="prata")pool=[reta,reta,()=>maiorDen(false),()=>maiorDen(true),()=>maiorNum(false),()=>maiorNum(true),sobrou];
  else pool=[quem,quem,falta,meio,dois];
  const q=umDe(pool)();
  return q.resposta>=100?fechaFr4(tipo,q):fechaInt4(tipo,q);
}

/* ---------- 15. Fração de uma quantidade ---------- */
const OBJ_FR4=[["🍬","balas"],["🍪","biscoitos"],["⚽","bolas"],["🍎","maçãs"],["⭐","figurinhas"]];
function montarFracQ4(d,tipo,nivel){
  const dica="O número de baixo reparte o todo em grupos iguais (divida); o número de cima diz quantos grupos pegamos (multiplique). Faça na ordem: primeiro a divisão, depois a multiplicação.";
  const unit=()=>{const dd=umDe([2,3,4]),k=rnd(2,6),t=dd*k,[em,nm]=umDe(OBJ_FR4);
    return{enunciado:`Quanto é 1/${dd} de ${t} ${nm}?`,u:nm,resposta:k,calc:`${t}/${dd}`,visual:{tipo:"grupos",emoji:em,total:t,grupos:dd},dica,sim:[t,dd,k+1,k-1],
      erro:`1/${dd} de ${t}: repartimos ${t} em ${dd} grupos iguais. ${t} ÷ ${dd} = ${k}.`}};
  const metade=()=>{const k=rnd(3,20),t=2*k;return{enunciado:`Quanto é a metade (1/2) de ${t}?`,lac:`Complete: 1/2 de ${t} = ___`,resposta:k,calc:`${t}/2`,dica,sim:[t,k+1,k-1,k+2],erro:`Metade é 1/2: ${t} ÷ 2 = ${k}.`}};
  const naoUnit=(ctx)=>{const dd=rnd(3,10),n=rnd(2,dd-1),k=rnd(2,10),t=dd*k,r=k*n,[em,nm]=umDe(OBJ_FR4);
    return ctx?{enunciado:`Ana tem ${t} ${nm} e deu ${n}/${dd} delas ao irmão. Quantas ${nm} ela deu?`,u:nm,resposta:r,calc:`${t}/${dd}*${n}`,dica,sim:[k,t-r,r+n,t/n|0].filter(x=>x>0),erro:`${t} ÷ ${dd} = ${k} (um grupo); ${k} × ${n} = ${r}. Ela deu ${r} ${nm}.`}
      :{enunciado:`Quanto é ${n}/${dd} de ${t}?`,lac:`Complete: ${n}/${dd} de ${t} = ___`,resposta:r,calc:`${t}/${dd}*${n}`,dica,sim:[k,t-r,r+k,t*n],erro:`Na ordem: ${t} ÷ ${dd} = ${k} e depois ${k} × ${n} = ${r}.`}};
  const sobra=()=>{const dd=rnd(3,10),n=rnd(1,dd-1),k=rnd(2,10),t=dd*k,u=k*n,r=t-u;
    return{enunciado:`Uma caixa tinha ${t} ovos e foram usados ${n}/${dd} deles. Quantos ovos sobraram?`,u:"ovos",resposta:r,calc:`${t}-${t}/${dd}*${n}`,dica,sim:[u,k,r+k,r-k].filter(x=>x>0),erro:`Usados: ${t} ÷ ${dd} × ${n} = ${u}. Sobraram ${t} − ${u} = ${r}.`}};
  const volta1=()=>{const dd=rnd(2,10),k=rnd(2,12);return{enunciado:`1/${dd} de um número é ${k}. Qual é esse número?`,lac:`Complete: se 1/${dd} de um número é ${k}, o número é ___`,resposta:k*dd,calc:`${k}*${dd}`,dica:"Se uma parte vale isso, o todo tem tantas partes quanto o número de baixo: multiplique.",sim:[k+dd,k,k*(dd+1),k*(dd-1)].filter(x=>x>0),erro:`O todo tem ${dd} partes de ${k}: ${k} × ${dd} = ${k*dd}.`}};
  const voltaN=()=>{const dd=rnd(3,8),n=rnd(2,dd-1),k=rnd(2,9),m=n*k;return{enunciado:`${n}/${dd} de um número é ${m}. Qual é esse número?`,lac:`Complete: se ${n}/${dd} de um número é ${m}, o número é ___`,resposta:k*dd,calc:`${m}/${n}*${dd}`,dica:"Descubra quanto vale uma parte (divida pelo número de cima) e depois junte todas as partes do todo (multiplique pelo de baixo).",sim:[m*dd,k,m+dd,k*n].filter(x=>x>0),erro:`Uma parte: ${m} ÷ ${n} = ${k}. O todo tem ${dd} partes: ${k} × ${dd} = ${k*dd}.`}};
  const turma=()=>{const dd=umDe([2,3,4,5]),n=rnd(1,dd-1),k=rnd(4,8),t=dd*k,r=t-k*n;
    return{enunciado:`Numa turma de ${t} alunos, ${n}/${dd} são meninas. Quantos são meninos?`,u:"meninos",resposta:r,calc:`${t}-${t}/${dd}*${n}`,dica,sim:[k*n,k,t-k].filter(x=>x>0&&x!==r),erro:`Meninas: ${t} ÷ ${dd} × ${n} = ${k*n}. Meninos: ${t} − ${k*n} = ${r}.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    while(pares.length<4&&g++<300){const dd=nivel==="bronze"?rnd(2,4):rnd(2,10),n=nivel==="bronze"?1:rnd(1,dd-1),k=rnd(2,9),t=dd*k,r=k*n,e=`${n}/${dd} de ${t}`;
      if(vd.has(String(r))||vd.has(e))continue;vd.add(String(r));vd.add(e);pares.push({e,d:String(r)})}
    return{...relac4("Ligue cada fração da quantidade ao resultado.",pares,"fq15",dica),fr:true};
  }
  let pool;
  if(nivel==="bronze")pool=[unit,unit,metade];
  else if(nivel==="prata")pool=[()=>naoUnit(false),()=>naoUnit(false),()=>naoUnit(true)];
  else pool=[sobra,volta1,voltaN,turma];
  return fechaInt4(tipo,umDe(pool)());
}
Object.assign(GER,{fracoes4:montarFracoes4,fracq4:montarFracQ4});
