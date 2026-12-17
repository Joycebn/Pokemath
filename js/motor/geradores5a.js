/* Geradores do 5º ano — Lote A (fases 1 a 4; livro A Conquista Matemática 5, U1 e U2):
   Números até 999 999 · Arredondar e comparar · Somar e subtrair · Expressões, igualdade e calculadora.
   Mesmo formato do 4º ano (fecha4, relac4, fechaNome4, baseQ): cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Os números grandes aparecem como no livro, com espaço entre as classes (482 315); a criança digita só os algarismos.
   Toda questão de conta traz `calc` (os testes recalculam por ela). As dicas nunca trazem números. */
const f5=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const NOMES5=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar","centenas de milhar"],ABR5=["U","D","C","UM","DM","CM"];
/* número por extenso (até 999 999), como no livro: 482 315 = quatrocentos e oitenta e dois mil, trezentos e quinze */
const EXT_U=["","um","dois","três","quatro","cinco","seis","sete","oito","nove","dez","onze","doze","treze","catorze","quinze","dezesseis","dezessete","dezoito","dezenove"];
const EXT_D=["","","vinte","trinta","quarenta","cinquenta","sessenta","setenta","oitenta","noventa"];
const EXT_C=["","cento","duzentos","trezentos","quatrocentos","quinhentos","seiscentos","setecentos","oitocentos","novecentos"];
function ext3(n){if(n===0)return"";if(n===100)return"cem";const c=Math.floor(n/100),r=n%100,p=[];if(c)p.push(EXT_C[c]);if(r){if(r<20)p.push(EXT_U[r]);else{const d=Math.floor(r/10),u=r%10;p.push(u?`${EXT_D[d]} e ${EXT_U[u]}`:EXT_D[d])}}return p.join(" e ")}
function porExtenso5(n){if(n===0)return"zero";const m=Math.floor(n/1000),r=n%1000;const pm=m?(m===1?"mil":ext3(m)+" mil"):"",pr=ext3(r);
  if(!pm)return pr;if(!pr)return pm;return pm+((r<100||r%100===0)?" e ":", ")+pr}
/* 6 algarismos; comZero = com zero no meio (pegadinha) */
function num5(comZero){let s;do{s=String(rnd(1,9));for(let i=1;i<6;i++)s+=String(comZero&&(i===1||i===3||i===5)&&Math.random()<.5?0:rnd(comZero?0:1,9))}while(comZero&&!/0/.test(s.slice(1)));return +s}
/* nas opções de escolher, os números grandes aparecem com espaço entre as classes, como no livro (o código continua sendo o número) */
const esc5=q=>q&&q.tipo==="escolha"&&!q.rotulos&&q.opcoes&&q.opcoes.some(o=>o>=1000)?{...q,rotulos:Object.fromEntries(q.opcoes.map(o=>[o,f5(o)])),respTxt:f5(q.resposta)}:q;
const valorPos5=(n,k)=>Math.floor(n/Math.pow(10,k))%10*Math.pow(10,k);

/* ---------- 1. Números até 999 999 ---------- */
function montarNumeros5(d,tipo,nivel){
  const dica="Separe o número de três em três algarismos, da direita para a esquerda: cada grupo é uma classe (unidades simples e milhares). Cada casa vale dez vezes a casa da direita.";
  const valor=(comZero)=>{const n=num5(comZero),s=String(n);let ks=[];for(let k=0;k<6;k++){const dg=s[5-k];if(dg!=="0"&&s.split(dg).length===2)ks.push(k)}if(!ks.length)return valor(comZero);const k=umDe(ks),dg=+s[5-k],v=dg*Math.pow(10,k);
    return{enunciado:`No número ${f5(n)}, qual é o valor do algarismo ${dg}?`,lac:`Complete: no número ${f5(n)}, o algarismo ${dg} vale ___`,resposta:v,calc:`${dg}*${Math.pow(10,k)}`,dica,sim:[dg,v*10,v/10,dg*Math.pow(10,(k+1)%6),dg*Math.pow(10,(k+5)%6)].filter(x=>Number.isInteger(x)&&x!==v),erro:`O ${dg} está na casa das ${NOMES5[k]} (${ABR5[k]}): vale ${dg} × ${f5(Math.pow(10,k))} = ${f5(v)}.`}};
  const somaPart=()=>{const n=num5(Math.random()<.4),parts=[5,4,3,2,1,0].map(k=>valorPos5(n,k)).filter(x=>x>0);
    return{enunciado:`Quanto é ${parts.map(f5).join(" + ")}?`,lac:`Complete: ${parts.map(f5).join(" + ")} = ___`,resposta:n,calc:parts.join("+"),dica,sim:[n+1000,n-1000,n+10,Math.floor(n/10)],erro:`Juntando os valores das casas: ${f5(n)}.`}};
  const extenso=()=>{const n=num5(Math.random()<.5);return{enunciado:`Como se escreve com algarismos: "${porExtenso5(n)}"?`,resposta:n,calc:`${n}`,dica,sim:[n+1000,n-1000,n+100,n+10],erro:`${porExtenso5(n)} = ${f5(n)}.`}};
  const ordens=()=>{const ds=[rnd(1,9),rnd(0,9),rnd(0,9),rnd(0,9),rnd(0,9),rnd(0,9)],n=+ds.join(""),txt=ds.map((x,i)=>`${x} ${ABR5[5-i]}`).filter((t,i)=>ds[i]>0).join(", ").replace(/, ([^,]+)$/," e $1");
    return{enunciado:`Qual número tem ${txt}?`,lac:`Complete: ${txt} formam o número ___`,resposta:n,calc:ds.map((x,i)=>`${x}*${Math.pow(10,5-i)}`).join("+"),dica,sim:[+ds.slice().reverse().join("")||n+1,n+1000,n-1,n*10].filter(x=>x<1e6),erro:`Cada algarismo na sua casa (CM, DM, UM, C, D, U): ${f5(n)}.`}};
  const decompL=()=>{const n=num5(false),k=rnd(0,5),parts=[5,4,3,2,1,0].map(j=>valorPos5(n,j)),alvo=parts[5-k];
    return{enunciado:`Complete: ${f5(n)} = ${parts.map((p,i)=>i===5-k?"___":f5(p)).join(" + ")}`,resposta:alvo,calc:`${n}-(${parts.filter((_,i)=>i!==5-k).join("+")})`,dica,sim:[alvo/10,alvo*10,+String(alvo)[0]].filter(x=>Number.isInteger(x)&&x!==alvo),erro:`Falta a casa das ${NOMES5[k]}: ${f5(alvo)}.`}};
  const classe=()=>{const n=num5(Math.random()<.4),mil=Math.random()<.5,r=mil?Math.floor(n/1000):n%1000;
    return{enunciado:`No número ${f5(n)}, que número forma a classe ${mil?"dos milhares":"das unidades simples"}?`,lac:`Complete: no número ${f5(n)}, a classe ${mil?"dos milhares":"das unidades simples"} é ___`,resposta:r,calc:mil?`Math.floor(${n}/1000)`:`${n}%1000`,dica,sim:[mil?n%1000:Math.floor(n/1000),Math.floor(n/100)%1000,r+1,r*10].filter(x=>x!==r),erro:`Separando de 3 em 3: ${f5(n)}. A classe ${mil?"dos milhares":"das unidades simples"} é ${r}.`}};
  const inteiros=()=>{const n=num5(Math.random()<.5),[q,nm]=umDe([[10,"dezenas"],[100,"centenas"],[1000,"milhares"]]),r=Math.floor(n/q);
    const ms=nm==="milhares";return{enunciado:`${ms?"Quantos":"Quantas"} ${nm} ${ms?"inteiros":"inteiras"} tem o número ${f5(n)}?`,lac:`Complete: ${f5(n)} tem ___ ${nm} ${ms?"inteiros":"inteiras"}`,resposta:r,calc:`Math.floor(${n}/${q})`,dica:"Para contar as dezenas, centenas ou milhares inteiros, cubra as casas que ficam à direita dessa casa e leia o que sobra.",sim:[Math.floor(n/(q*10)),Math.floor(n/(q/10||1)),r+1,valorPos5(n,String(q).length-1)/q].filter(x=>Number.isInteger(x)&&x!==r),erro:`Cubra as casas da direita: ${f5(n)} tem ${f5(r)} ${nm} ${ms?"inteiros":"inteiras"}.`}};
  const maiorMenor=()=>{let ds;do{ds=embaralhar([0,1,2,3,4,5,6,7,8,9]).slice(0,6)}while(!ds.includes(0)&&Math.random()<.5);const maior=Math.random()<.5,ord=[...ds].sort((a,b)=>maior?b-a:a-b);
    if(!maior&&ord[0]===0){const i=ord.findIndex(x=>x>0);[ord[0],ord[i]]=[ord[i],ord[0]]}const r=+ord.join("");
    return{enunciado:`Qual é o ${maior?"maior":"menor"} número de 6 algarismos que dá para formar com ${ds.join(", ").replace(/, (\d)$/," e $1")}, sem repetir${maior?"":" (sem começar com zero)"}?`,resposta:r,calc:`${r}`,dica:"Para o maior, coloque os algarismos do maior para o menor; para o menor, do menor para o maior, mas o zero não pode ficar na frente.",sim:[+[...ord].reverse().join("")||r+9,r+9,r-9,+String(r).split("").sort().join("")].filter(x=>x!==r&&x>99999&&x<1e6),erro:`${maior?"Do maior para o menor":"Do menor para o maior, sem zero na frente"}: ${f5(r)}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const n=num5(false),k=rnd(1,5),dg=String(n)[5-k],v=+dg*Math.pow(10,k);if(vd.has(String(v))||String(n).split(dg).length!==2)continue;vd.add(String(v));pares.push({e:`o ${dg} de ${f5(n)}`,d:f5(v)})}
    return relac4("Ligue cada algarismo ao valor que ele tem no número.",pares,"n5",dica)}
  let pool;
  if(nivel==="bronze")pool=tipo==="lacuna"?[()=>valor(false),somaPart]:[()=>valor(false),somaPart,extenso];
  else if(nivel==="prata")pool=tipo==="lacuna"?[ordens,decompL,classe]:[ordens,classe,extenso,decompL];
  else pool=tipo==="lacuna"?[()=>valor(true),inteiros]:[()=>valor(true),inteiros,maiorMenor];
  return esc5(fecha4(tipo,umDe(pool)()));
}

/* ---------- 2. Arredondar e comparar ---------- */
const ARR5=[[10,"dezena"],[100,"centena"],[1000,"milhar"]];
const arred5=(n,q)=>Math.round(n/q)*q;
function montarArred5(d,tipo,nivel){
  const dica="Para comparar, olhe casa por casa da esquerda para a direita: a primeira casa diferente decide. Para arredondar, olhe o algarismo logo à direita da casa pedida: cinco ou mais, sobe; menos de cinco, fica.";
  const comparar=()=>{const a=num5(false),mexe=rnd(1,4),b=a+(Math.random()<.5?1:-1)*rnd(1,9)*Math.pow(10,mexe);if(b>999999||b<100000)return comparar();   /* v46: o vizinho nunca passa de 999 999 */
    const [x,y]=embaralhar([a,b]),maior=Math.random()<.5,r=maior?Math.max(x,y):Math.min(x,y);
    return{enunciado:`Escreva o ${maior?"maior":"menor"} número: ${f5(x)} ou ${f5(y)}.`,lac:`Complete: entre ${f5(x)} e ${f5(y)}, o ${maior?"maior":"menor"} é ___`,resposta:r,calc:`Math.${maior?"max":"min"}(${x},${y})`,dica,sim:[maior?Math.min(x,y):Math.max(x,y),r+1,r-1,r+10],erro:`Da esquerda para a direita, a primeira casa diferente decide: o ${maior?"maior":"menor"} é ${f5(r)}.`}};
  const tamanho=()=>{const a=rnd(100000,999999),b=rnd(10000,99999),maior=Math.random()<.5,[x,y]=embaralhar([a,b]),r=maior?a:b;
    return{enunciado:`Escreva o ${maior?"maior":"menor"} número: ${f5(x)} ou ${f5(y)}.`,lac:`Complete: entre ${f5(x)} e ${f5(y)}, o ${maior?"maior":"menor"} é ___`,resposta:r,calc:`Math.${maior?"max":"min"}(${x},${y})`,dica:"Antes de tudo, conte os algarismos: o número com mais algarismos é o maior.",sim:[maior?b:a,r+1,r-1],erro:`${f5(a)} tem 6 algarismos e ${f5(b)} tem 5: o ${maior?"maior":"menor"} é ${f5(r)}.`}};
  const arred=(qs)=>{const [q,nm]=umDe(qs),n=rnd(1000,99999);if(n%q===0)return arred(qs);const r=arred5(n,q);
    return{enunciado:`Arredonde ${f5(n)} para ${nm==="milhar"?"o":"a"} ${nm} mais próxim${nm==="milhar"?"o":"a"}.`,lac:`Complete: ${f5(n)} arredondado para ${nm==="milhar"?"o":"a"} ${nm} mais próxim${nm==="milhar"?"o":"a"} é ___`,resposta:r,calc:`Math.round(${n}/${q})*${q}`,dica,sim:[Math.floor(n/q)*q,Math.ceil(n/q)*q,arred5(n,q*10),r+q].filter(x=>x!==r),erro:`Olhe o algarismo à direita da casa ${nm==="milhar"?"do milhar":"da "+nm}: ${r>n?"é 5 ou mais, sobe":"é menos de 5, fica"}. Dá ${f5(r)}.`}};
  const ordenar=()=>{const a=num5(false),ns=embaralhar([a,a+rnd(1,9)*Math.pow(10,rnd(1,3)),a-rnd(1,9)*Math.pow(10,rnd(1,3))]),cr=Math.random()<.5,o=[...ns].sort((x,y)=>cr?x-y:y-x);if(new Set(ns).size<3)return ordenar();
    return{enunciado:`Os números ${ns.map(f5).join(", ")} em ordem ${cr?"crescente":"decrescente"}: ${f5(o[0])}, ___, ${f5(o[2])}.`,resposta:o[1],calc:`${o[1]}`,dica,sim:[o[0],o[2],o[1]+10],erro:`Em ordem ${cr?"crescente":"decrescente"}: ${o.map(f5).join(", ")}.`}};
  const vizinho=()=>{const base=rnd(1,9)*Math.pow(10,rnd(3,5)),suc=Math.random()<.5,n=suc?base-1:base,r=suc?n+1:n-1;
    return{enunciado:`Qual é o ${suc?"sucessor":"antecessor"} de ${f5(n)}?`,lac:`Complete: o ${suc?"sucessor":"antecessor"} de ${f5(n)} é ___`,resposta:r,calc:suc?`${n}+1`:`${n}-1`,dica:"O sucessor vem logo depois (mais um); o antecessor vem logo antes (menos um).",sim:[suc?n-1:n+1,r+10,r-10,r*10].filter(x=>x>0&&x!==r),erro:`${suc?"Sucessor = número + 1":"Antecessor = número − 1"}: ${f5(r)}.`}};
  const estima=()=>{const sub=Math.random()<.4,a=rnd(1200,9800),b=rnd(1100,sub?a-200:9800);if(a%1000===0||b%1000===0)return estima();const ra=arred5(a,1000),rb=arred5(b,1000),r=sub?ra-rb:ra+rb;if(r<=0)return estima();
    return{enunciado:`Arredondando cada número para o milhar mais próximo, quanto dá ${f5(a)} ${sub?"−":"+"} ${f5(b)}, aproximadamente?`,lac:`Estime arredondando para o milhar: ${f5(a)} ${sub?"−":"+"} ${f5(b)} ≈ ___`,resposta:r,calc:`Math.round(${a}/1000)*1000${sub?"-":"+"}Math.round(${b}/1000)*1000`,dica:"Arredonde cada número para o milhar mais próximo e faça a conta com os números redondos.",sim:[sub?a-b:a+b,r+1000,r-1000,Math.floor(a/1000)*1000+(sub?-1:1)*Math.floor(b/1000)*1000].filter(x=>x!==r&&x>=0),erro:`${f5(a)} ≈ ${f5(ra)} e ${f5(b)} ≈ ${f5(rb)}: ${f5(ra)} ${sub?"−":"+"} ${f5(rb)} = ${f5(r)}.`}};
  const qualArred=()=>{const c=rnd(11,98)*100,ops=new Set,certo=c+umDe([-40,-30,-20,-10,10,20,30,40]);ops.add(certo);while(ops.size<4){const x=c+umDe([-90,-80,-70,-60,60,70,80,90,-150,150]);if(arred5(x,100)!==c)ops.add(x)}const op=embaralhar([...ops]);
    return{enunciado:`Qual destes números, arredondado para a centena mais próxima, dá ${f5(c)}: ${op.map(f5).join(", ").replace(/, ([^,]+)$/," ou $1")}?`,tipo:"escolha",opcoes:op,resposta:certo,calc:`${certo}`,dica,sim:[],chave:"qa"+c+op.join(),erro:`${f5(certo)} fica mais perto de ${f5(c)}: a dezena é ${String(certo).slice(-2,-1)}${certo%100>=50?", 5 ou mais, sobe":", menos de 5, fica"}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const n=rnd(10000,99999),r=arred5(n,1000);if(vd.has(r)||n%1000===0)continue;vd.add(r);pares.push({e:f5(n),d:f5(r)})}
    return relac4("Ligue cada número ao seu arredondamento para o milhar mais próximo.",pares,"a5",dica)}
  let pool;
  if(nivel==="bronze")pool=[comparar,comparar,tamanho];
  else if(nivel==="prata")pool=tipo==="escolha"?[()=>arred([ARR5[0],ARR5[1]]),ordenar,qualArred]:[()=>arred([ARR5[0],ARR5[1]]),()=>arred([ARR5[0],ARR5[1]]),ordenar];
  else pool=tipo==="escolha"?[()=>arred([ARR5[2]]),estima,vizinho,qualArred]:[()=>arred([ARR5[2]]),estima,vizinho];
  const q=umDe(pool)();return esc5(q.tipo==="escolha"?q:fecha4(tipo,q));
}

/* ---------- 3. Somar e subtrair ---------- */
function montarSomaSub5(d,tipo,nivel){
  const dica="Monte a conta em pé: unidade embaixo de unidade. Comece pelas unidades. Na soma, quando passar de nove, sobe um; na subtração, quando não dá, peça emprestado à casa da esquerda (os zeros viram nove). Confira pela operação inversa.";
  const soma=(lo,hi)=>()=>{let a,b;do{a=rnd(lo,hi);b=rnd(lo,hi)}while(a+b>999999||((a%10)+(b%10)<10&&Math.random()<.7));
    return{enunciado:`Quanto é ${f5(a)} + ${f5(b)}?`,lac:`Complete: ${f5(a)} + ${f5(b)} = ___`,resposta:a+b,calc:`${a}+${b}`,dica,sim:[a+b+10,a+b-10,a+b+1000,a+b-100],erro:`Coluna por coluna, com o que sobe: ${f5(a)} + ${f5(b)} = ${f5(a+b)}.`}};
  const subZ=()=>{const a=umDe([100000,200000,300000,400000,500000,200500,300400,100200,50000,70000]),b=rnd(Math.floor(a/5),a-1001);
    return{enunciado:`Quanto é ${f5(a)} − ${f5(b)}?`,lac:`Complete: ${f5(a)} − ${f5(b)} = ___`,resposta:a-b,calc:`${a}-${b}`,dica,sim:[a-b+10,a-b-10,a-b+1000,b].filter(x=>x!==a-b&&x>=0),erro:`Com empréstimo pelos zeros: ${f5(a)} − ${f5(b)} = ${f5(a-b)}.`}};
  const sub=()=>{const a=rnd(200000,999999),b=rnd(10000,a-1000);
    return{enunciado:`Quanto é ${f5(a)} − ${f5(b)}?`,lac:`Complete: ${f5(a)} − ${f5(b)} = ___`,resposta:a-b,calc:`${a}-${b}`,dica,sim:[a-b+10,a-b-10,a-b+1000,a-b-100],erro:`Coluna por coluna, pedindo emprestado quando não dá: ${f5(a)} − ${f5(b)} = ${f5(a-b)}.`}};
  const comut=()=>{const a=rnd(10000,99999),b=rnd(10000,99999);return{enunciado:`Complete: ${f5(a)} + ${f5(b)} = ${f5(b)} + ___`,resposta:a,calc:`${a}`,dica:"Na adição, a ordem das parcelas não muda o resultado (propriedade comutativa).",sim:[b,a+b,a+1],erro:`Trocar a ordem não muda a soma: a lacuna é ${f5(a)}.`}};
  const assoc=()=>{const a=rnd(100,999)*10,b=rnd(10,99)*100,c=1000-((a+b)%1000||1000)+rnd(1,9)*1000;return{enunciado:`Quanto é ${f5(a)} + ${f5(b)} + ${f5(c)}?`,lac:`Complete: ${f5(a)} + ${f5(b)} + ${f5(c)} = ___`,resposta:a+b+c,calc:`${a}+${b}+${c}`,dica:"Some primeiro as parcelas que formam um número redondo (propriedade associativa): fica mais fácil.",sim:[a+b+c+100,a+b+c-1000,a+b,b+c],erro:`${f5(a)} + ${f5(b)} + ${f5(c)} = ${f5(a+b+c)}.`}};
  const prob2=()=>{const t=rnd(80,200)*1000+rnd(0,9)*100,v=rnd(20,70)*1000+rnd(1,9)*100,c=rnd(10,50)*1000+rnd(1,9)*100,r=t-v+c;
    return{enunciado:`Uma fábrica tinha ${f5(t)} figurinhas no estoque. Vendeu ${f5(v)} e depois recebeu ${f5(c)}. Quantas figurinhas tem agora?`,u:"figurinhas",resposta:r,calc:`${t}-${v}+${c}`,dica:"Faça uma conta de cada vez: primeiro tire o que foi vendido, depois some o que chegou.",sim:[t+v+c,t-v-c,t-v,r+1000],erro:`${f5(t)} − ${f5(v)} = ${f5(t-v)} e ${f5(t-v)} + ${f5(c)} = ${f5(r)}.`}};
  const popul=()=>{const a=rnd(100,400)*1000+rnd(0,999),b=rnd(50,300)*1000+rnd(0,999),mais=Math.random()<.5;
    return mais?{enunciado:`Uma cidade tem ${f5(a)} habitantes e a vizinha tem ${f5(b)}. Quantos habitantes têm as duas juntas?`,u:"habitantes",resposta:a+b,calc:`${a}+${b}`,dica:"Juntar é somar.",sim:[Math.abs(a-b),a+b+1000,a+b-10],erro:`${f5(a)} + ${f5(b)} = ${f5(a+b)}.`}
      :{enunciado:`Uma cidade tem ${f5(Math.max(a,b))} habitantes e a vizinha tem ${f5(Math.min(a,b))}. Quantos habitantes a maior tem a mais?`,u:"habitantes",resposta:Math.abs(a-b),calc:`${Math.max(a,b)}-${Math.min(a,b)}`,dica:"Quantos a mais é a diferença: o maior menos o menor.",sim:[a+b,Math.abs(a-b)+1000,Math.abs(a-b)-10].filter(x=>x>=0),erro:`${f5(Math.max(a,b))} − ${f5(Math.min(a,b))} = ${f5(Math.abs(a-b))}.`}};
  const confere=()=>{const a=rnd(200,900)*1000+rnd(0,999),b=rnd(100,a/1000-50)*1000+rnd(0,999),r=a-b;
    return{enunciado:`Joana fez ${f5(a)} − ${f5(b)} = ${f5(r)}. Para conferir, ela somou ${f5(r)} + ___. Que número ela somou?`,lac:`Para conferir ${f5(a)} − ${f5(b)} = ${f5(r)}, complete: ${f5(r)} + ___ = ${f5(a)}`,resposta:b,calc:`${a}-${r}`,dica:"Subtração e adição são inversas: o resultado mais o número tirado volta ao número do começo.",sim:[a,r,a+r,b+1000],erro:`${f5(r)} + ${f5(b)} = ${f5(a)}: somamos o número que foi tirado.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const a=rnd(10,99)*1000,b=rnd(10,99)*1000,s=Math.random()<.5,r=s?a+b:Math.abs(a-b);if(vd.has(r))continue;vd.add(r);pares.push({e:s?`${f5(a)} + ${f5(b)}`:`${f5(Math.max(a,b))} − ${f5(Math.min(a,b))}`,d:f5(r)})}
    return relac4("Ligue cada conta ao seu resultado.",pares,"s5",dica)}
  let pool;
  if(nivel==="bronze")pool=[soma(10000,99999),soma(100000,499999),soma(10000,99999)];
  else if(nivel==="prata")pool=[subZ,sub,subZ,comut,assoc];
  else pool=[prob2,popul,confere,popul];
  return esc5(fecha4(tipo,umDe(pool)()));
}

/* ---------- 4. Expressões, igualdade e calculadora ---------- */
function montarExpr5(d,tipo,nivel){
  const dica="Sem parênteses, resolva da esquerda para a direita; com parênteses, resolva primeiro o que está dentro deles. Numa igualdade, o que você faz de um lado, faz do outro: ela continua verdadeira.";
  const exprSem=()=>{const a=rnd(12,90)*100+rnd(0,9)*10,b=rnd(2,40)*10,c=rnd(2,40)*10,r=a+b-c;return{enunciado:`Calcule: ${f5(a)} + ${f5(b)} − ${f5(c)}`,lac:`Complete: ${f5(a)} + ${f5(b)} − ${f5(c)} = ___`,resposta:r,calc:`${a}+${b}-${c}`,dica,sim:[a-b-c,a+b+c,a-(b-c)+2*c,r+100].filter(x=>x>=0&&x!==r),erro:`Da esquerda para a direita: ${f5(a)} + ${f5(b)} = ${f5(a+b)} e ${f5(a+b)} − ${f5(c)} = ${f5(r)}.`}};
  const exprPar=()=>{const a=rnd(30,99)*100,b=rnd(5,15)*100,c=rnd(2,9)*100,r=a-(b+c);return{enunciado:`Calcule: ${f5(a)} − (${f5(b)} + ${f5(c)})`,lac:`Complete: ${f5(a)} − (${f5(b)} + ${f5(c)}) = ___`,resposta:r,calc:`${a}-(${b}+${c})`,dica,sim:[a-b+c,a+b+c,r+c,r-100],erro:`Primeiro os parênteses: ${f5(b)} + ${f5(c)} = ${f5(b+c)}. Depois ${f5(a)} − ${f5(b+c)} = ${f5(r)}.`}};
  const desc=()=>{const op=umDe(["+","−a","−b"]),x=rnd(12,99)*100+rnd(0,9)*10,k=rnd(5,60)*50;
    if(op==="+"){const t=x+k;return{enunciado:`Qual é o valor de ☐? ☐ + ${f5(k)} = ${f5(t)}`,lac:`Complete: ___ + ${f5(k)} = ${f5(t)}`,resposta:x,calc:`${t}-${k}`,dica,sim:[t+k,x+100,k,t].filter(v=>v!==x),erro:`Tire ${f5(k)} dos dois lados: ☐ = ${f5(t)} − ${f5(k)} = ${f5(x)}.`}}
    if(op==="−a"){const t=x-k;if(t<=0)return desc();return{enunciado:`Qual é o valor de ☐? ☐ − ${f5(k)} = ${f5(t)}`,lac:`Complete: ___ − ${f5(k)} = ${f5(t)}`,resposta:x,calc:`${t}+${k}`,dica,sim:[t-k,x+100,k,t].filter(v=>v!==x&&v>=0),erro:`Some ${f5(k)} dos dois lados: ☐ = ${f5(t)} + ${f5(k)} = ${f5(x)}.`}}
    const t=x+k;return{enunciado:`Qual é o valor de ☐? ${f5(t)} − ☐ = ${f5(x)}`,lac:`Complete: ${f5(t)} − ___ = ${f5(x)}`,resposta:k,calc:`${t}-${x}`,dica,sim:[t+x,k+100,x,t].filter(v=>v!==k),erro:`${f5(t)} − ${f5(x)} = ${f5(k)}, então ☐ = ${f5(k)}.`}};
  const igual=()=>{const a=rnd(2,9)*100,b=rnd(2,9)*100,k=rnd(1,9)*10,mais=Math.random()<.5;
    return{enunciado:`Sabendo que ${f5(a)} + ${f5(b)} = ${f5(a+b)}, complete para a igualdade continuar verdadeira: ${f5(a)} + ${f5(b)} ${mais?"+":"−"} ${k} = ${f5(a+b)} ${mais?"+":"−"} ___`,resposta:k,calc:`${k}`,dica,sim:[k*2,a,b,k+10],erro:`O que se faz de um lado, faz do outro: ${mais?"somou":"tirou"} ${k} de um lado, ${mais?"soma":"tira"} ${k} do outro.`}};
  const balanca=()=>{const m=rnd(3,9)*100+50,t=rnd(1,9)*10;return{enunciado:`Uma balança de pratos está equilibrada, com ${m} g em cada prato. Se tirarmos ${t} g de um prato, quantos gramas precisamos tirar do outro para ela continuar equilibrada?`,u:"gramas",resposta:t,calc:`${t}`,dica,sim:[m-t,m,t*2,t+10],erro:`Para continuar igual, tire o mesmo dos dois lados: ${t} g.`}};
  const igualSN=()=>{const a=rnd(2,9)*100,b=rnd(2,9)*100,k=rnd(1,9)*10,certo=Math.random()<.5,k2=certo?k:k+umDe([10,20]);
    return fechaNome4({enunciado:`A igualdade ${f5(a)} + ${f5(b)} = ${f5(a+b)} continua verdadeira se somarmos ${k} de um lado e ${k2} do outro?`,dica,erro:certo?`Sim: somamos o mesmo (${k}) dos dois lados.`:`Não: de um lado somamos ${k} e do outro ${k2}, que não é o mesmo.`},["sim","não","só às vezes","depende"],certo?"sim":"não",{chave:`ig${a}_${b}_${k}_${k2}`})};
  const visor=()=>{const sub=Math.random()<.4,a=rnd(100000,800000),b=rnd(10000,sub?a-1:999999-a),r=sub?a-b:a+b;return{enunciado:`Na calculadora, Lia digitou ${f5(a)} ${sub?"−":"+"} ${f5(b)} e apertou a tecla =. Que número apareceu no visor?`,lac:`Complete: ${f5(a)} ${sub?"−":"+"} ${f5(b)} = ___ (resultado no visor)`,resposta:r,calc:`${a}${sub?"-":"+"}${b}`,visual:{tipo:"calc",visor:"0"},dica:"Confira o visor com uma estimativa: arredonde os números e faça a conta de cabeça.",sim:[r+1000,r-1000,r+10,sub?a+b:Math.abs(a-b)],erro:`${f5(a)} ${sub?"−":"+"} ${f5(b)} = ${f5(r)}.`}};
  const quebrada=()=>{const dg=rnd(1,9);let N,M,k,g=0;do{N=rnd(11,99)*100+dg*10;M=Math.ceil(N/1000)*1000;k=M-N;g++}while((String(M).includes(String(dg))||String(k).includes(String(dg))||k<=0)&&g<200);
    if(String(M).includes(String(dg))||String(k).includes(String(dg))||k<=0)return quebrada();
    return{enunciado:`A tecla do ${dg} da calculadora está quebrada. Para aparecer ${f5(N)} no visor, Lia digitou ${f5(M)} − ___ . Que número ela digitou depois do sinal de menos?`,lac:`Complete: a tecla ${dg} quebrou; ${f5(M)} − ___ = ${f5(N)}`,resposta:k,calc:`${M}-${N}`,visual:{tipo:"calc",visor:String(N),quebrada:String(dg)},dica:"Troque a tecla quebrada por uma conta que só usa as teclas que funcionam: parta de um número redondo e tire a diferença.",sim:[k+10,k-10,N,M].filter(x=>x>0&&x!==k),erro:`${f5(M)} − ${f5(N)} = ${f5(k)}, e o ${f5(k)} não usa a tecla ${dg}.`}};
  const probExpr=()=>{const t=rnd(10,30)*100,g1=rnd(2,9)*50,g2=rnd(2,9)*25,r=t-g1-g2;return{enunciado:`Bia tinha R$ ${f5(t)}. Gastou R$ ${f5(g1)} num tênis e R$ ${f5(g2)} numa mochila. Quantos reais sobraram?`,u:"reais",resposta:r,calc:`${t}-${g1}-${g2}`,dica:"Escreva uma expressão com tudo o que foi gasto e resolva da esquerda para a direita.",sim:[t-g1+g2,t-g1,g1+g2,r+100],erro:`${f5(t)} − ${f5(g1)} − ${f5(g2)} = ${f5(r)}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const a=rnd(10,50)*100,b=rnd(2,9)*100,c=rnd(1,9)*100,par=Math.random()<.5,r=par?a-(b+c):a-b+c;if(vd.has(r))continue;vd.add(r);pares.push({e:par?`${f5(a)} − (${f5(b)} + ${f5(c)})`:`${f5(a)} − ${f5(b)} + ${f5(c)}`,d:f5(r)})}
    return relac4("Ligue cada expressão ao seu valor.",pares,"e5",dica)}
  let pool;
  if(nivel==="bronze")pool=[exprSem,exprPar,exprSem];
  else if(nivel==="prata")pool=tipo==="escolha"?[desc,igual,balanca,igualSN]:[desc,desc,igual,balanca];
  else pool=[visor,quebrada,probExpr,visor];
  const q=umDe(pool)();return esc5(q.tipo==="escolha"?q:fecha4(tipo,q));
}
Object.assign(GER,{
  numeros5:(d,tipo,nivel)=>montarNumeros5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  arred5:(d,tipo,nivel)=>montarArred5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  somasub5:(d,tipo,nivel)=>montarSomaSub5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  expr5:(d,tipo,nivel)=>montarExpr5(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
