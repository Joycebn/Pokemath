/* Geradores do 4º ano — Lote A (fases 1 a 5): Casas dos números, Comparar e ordenar, Somar, Subtrair, Propriedades e inversas.
   Mesmo formato dos geradores do 3º ano (js/motor/geradores.js): cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Níveis: bronze = ideia e números menores · prata = o procedimento completo (5 algarismos, reagrupamento) · ouro = problemas de 2 passos e pegadinhas.
   Os números aparecem SEMPRE só com algarismos (sem espaço ou ponto de milhar), para a criança poder digitar igual ao que vê.
   Toda questão de conta traz `calc` (a expressão que dá a resposta) — os testes recalculam por ela. As respostas são sempre números inteiros. */
const nivelA=(d,nivel)=>nivel||(d>=3?"ouro":"bronze");
const dg=n=>[...String(n)].map(Number);
const casaVal=(n,i)=>dg(n)[i]*Math.pow(10,String(n).length-1-i);
/* quatro opções diferentes, sempre entre 0 e 99999 (as "parecidas" primeiro: são os erros mais comuns) */
function opcoesA(c,sim){
  const s=new Set([c]),cand=[...embaralhar(sim||[]),...embaralhar([c+1,c-1,c+10,c-10,c+100,c-100,c+1000,c-1000])];
  for(const x of cand){if(s.size>=4)break;if(Number.isInteger(x)&&x>=0&&x<=99999&&x!==c)s.add(x)}
  let k=1;while(s.size<4){const x=c+k*3;if(x<=99999)s.add(x);else s.add(Math.max(0,c-k*3));k++}
  return embaralhar([...s]);
}
const virgulaE=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1];
const baseQ=(tipo,sp,extra)=>{
  if(tipo==="escolha")return{...sp,tipo:"escolha",opcoes:opcoesA(sp.resposta,sp.sim||[])};
  return{...sp,tipo:"digitar",...(extra||{})};
};

/* ---------- 1. Casas dos números (até 99999) ---------- */
const NOMES_P4=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar"],ABR_P4=["U","D","C","UM","DM"];
/* número de len algarismos todos diferentes; comZero = com um zero no meio (pegadinha), senão sem nenhum zero */
function numDistintos(len,comZero){
  for(;;){
    const ds=embaralhar([0,1,2,3,4,5,6,7,8,9]).slice(0,len);
    if(ds[0]===0)continue;
    if(comZero?!ds.slice(1,len-1).includes(0):ds.includes(0))continue;
    return +ds.join("");
  }
}
function montarPosicional4(d,tipo,nivel){
  const len=nivel==="bronze"?4:5,zero=nivel==="ouro"&&Math.random()<.6,n=numDistintos(len,zero),s=String(n),ds=dg(n);
  const dica="Cada casa vale 10 vezes a casa da direita: de U para D, C, UM e DM o valor ganha sempre mais um zero. Veja em que casa o algarismo está.";
  const naoZero=ds.map((x,i)=>i).filter(i=>ds[i]>0),k=i=>len-1-i;
  const i=umDe(naoZero),dig=ds[i],v=casaVal(n,i),outros=[1,10,100,1000,10000].slice(0,len).map(m=>dig*m).filter(x=>x!==v);
  const termos=naoZero.map(j=>casaVal(n,j));
  const valor=()=>({enunciado:`No número ${n}, qual é o valor do algarismo ${dig}?`,resposta:v,calc:`${n}%${Math.pow(10,k(i)+1)}-${n}%${Math.pow(10,k(i))}`,dica,sim:outros,
    erro:`O ${dig} está na casa das ${NOMES_P4[k(i)]}. ${dig} ${NOMES_P4[k(i)]} valem ${v}.`});
  const soma=()=>({enunciado:`Quanto é ${termos.join(" + ")}?`,resposta:n,calc:termos.join("+"),dica,sim:[n+1000,n-1000,n+100,n-10],
    erro:`Junte as partes: ${termos.join(" + ")} = ${n}. Onde não há parte (zero), a casa fica vazia.`});
  const dezenas=()=>({enunciado:`Quantas dezenas inteiras tem o número ${n}?`,resposta:Math.floor(n/10),calc:`Math.floor(${n}/10)`,dica:"Uma dezena tem 10 unidades. Tire o algarismo das unidades: o que sobra à esquerda são as dezenas inteiras.",sim:[Math.floor(n/100),n%10,Math.floor(n/10)+1],
    erro:`${n} tem ${Math.floor(n/10)} dezenas inteiras (e sobram ${n%10} unidades): tire o último algarismo.`});
  const partesTxt=naoZero.map(j=>`${ds[j]} ${ABR_P4[k(j)]}`);
  const compor=()=>({enunciado:`Qual número tem ${virgulaE(partesTxt)}?`,resposta:n,calc:`${termos.join("+")}`,dica:"U são unidades, D dezenas, C centenas, UM unidades de milhar e DM dezenas de milhar. A casa que não aparece fica com zero.",sim:[+s.replace(/(\d)(\d)/,"$2$1"),n+1000,n-100,+(s.replace(/0/,"")||0)],
    erro:`${partesTxt.join(" + ")}: ${termos.join(" + ")} = ${n}. As casas que não foram ditas valem zero.`});
  if(tipo==="lacuna"){
    const f=naoZero.length>=2?umDe(naoZero):naoZero[0],partes=naoZero.map(j=>j===f?"___":String(casaVal(n,j))).join(" + ");
    return{tipo:"lacuna",enunciado:`Complete: ${n} = ${partes}`,resposta:casaVal(n,f),calc:`${n}-(${termos.filter(x=>x!==casaVal(n,f)).join("+")||0})`,dica,
      erro:`O ${ds[f]} está na casa das ${NOMES_P4[k(f)]}, então vale ${casaVal(n,f)}. ${n} = ${termos.join(" + ")}.`};
  }
  if(tipo==="relacionar"){
    const esc=embaralhar(naoZero).slice(0,4).sort((a,b)=>a-b),pares=esc.map(j=>({e:`algarismo ${ds[j]}`,d:String(casaVal(n,j))})),respTxt=pares.map(p=>`${p.e} vale ${p.d}`).join("; ");
    return{tipo:"relacionar",enunciado:`No número ${n}, ligue cada algarismo ao seu valor.`,pares,direita:embaralhar(pares.map(p=>p.d)),resposta:1,respTxt,chave:"p4"+n+respTxt,dica,erro:`Cada algarismo vale pela casa onde está: ${respTxt}.`};
  }
  const fam=nivel==="bronze"?[valor,soma]:nivel==="prata"?[valor,soma,dezenas,compor]:[valor,dezenas,compor,compor,soma];
  const sp=(tipo==="escolha"&&nivel==="ouro"&&Math.random()<.5?compor:umDe(fam))();
  return baseQ(tipo,sp);
}

/* ---------- 2. Comparar e ordenar ---------- */
const ORD_EXT={1:"primeiro",2:"segundo",3:"terceiro",4:"quarto",5:"quinto",6:"sexto",7:"sétimo",8:"oitavo",9:"nono",10:"décimo",11:"décimo primeiro",12:"décimo segundo",13:"décimo terceiro",14:"décimo quarto",15:"décimo quinto",16:"décimo sexto",17:"décimo sétimo",18:"décimo oitavo",19:"décimo nono",20:"vigésimo",100:"centésimo"};
const ordenado=o=>[...o].sort((a,b)=>a-b);
function ordinalQ(){
  const r=Math.random();
  if(r<.4){const b=umDe([3,5,8,9,12,15,18,19,99]);return{enunciado:`Na corrida, Ana chegou logo depois de quem chegou em ${b}º lugar. Em que lugar Ana chegou?`,resposta:b+1,calc:`${b}+1`,dica:"Logo depois é a posição seguinte: a que vem depois na fila dos ordinais.",erro:`Logo depois do ${b}º vem o ${b+1}º lugar.`,sim:[b-1,b,b+2]}}
  if(r<.8){const b=umDe([4,6,10,13,16,20,100]);return{enunciado:`Na corrida, Davi chegou logo antes de quem chegou em ${b}º lugar. Em que lugar Davi chegou?`,resposta:b-1,calc:`${b}-1`,dica:"Logo antes é a posição anterior: a que vem antes na fila dos ordinais.",erro:`Logo antes do ${b}º vem o ${b-1}º lugar.`,sim:[b+1,b,b-2]}}
  const b=rnd(12,20),q=rnd(2,5);return{enunciado:`Carla chegou ${q} lugares antes do ${b}º lugar. Em que lugar Carla chegou?`,resposta:b-q,calc:`${b}-${q}`,dica:"Antes é para trás na fila: conte para trás a partir do lugar dado.",erro:`${q} lugares antes do ${b}º é o ${b-q}º: ${b} − ${q} = ${b-q}.`,sim:[b+q,b-q+1,b-q-1]};
}
function montarComparar4(d,tipo,nivel){
  const len=nivel==="bronze"?4:5,dd=nivel==="bronze"?1:3,dica="Compare casa por casa, começando pela esquerda (a casa de maior valor). O primeiro algarismo diferente decide qual número é maior.";
  const w=()=>Math.random()<.5?"maior":"menor",expl=(o,q,r)=>`Em ordem do menor para o maior: ${ordenado(o).join(" < ")}. O ${q} é ${r}. Compare casa por casa, da esquerda para a direita.`;
  const antSuc=()=>{const dir=umDe(["antecessor","sucessor"]),n=umDe([rnd(1001,9998),rnd(10001,89998),rnd(2,9)*1000,rnd(2,9)*10000,rnd(1,8)*1000+999,rnd(1,8)*10000+9999].filter(x=>x>=1000&&x<=99998));
    const r=dir==="antecessor"?n-1:n+1;return{dir,n,r,sp:{enunciado:`Qual é o ${dir} de ${n}?`,resposta:r,calc:dir==="antecessor"?`${n}-1`:`${n}+1`,dica:dir==="antecessor"?"Antecessor é o número que vem logo antes: tire 1. Cuidado com os zeros: 4000 − 1 = 3999.":"Sucessor é o número que vem logo depois: some 1. Cuidado com os noves: 3999 + 1 = 4000.",erro:`O ${dir} de ${n} é ${r} (${dir==="antecessor"?"1 a menos":"1 a mais"}).`,sim:[dir==="antecessor"?n+1:n-1,r+(dir==="antecessor"?-10:10),n]}}};
  const algarismos=()=>{const q=w(),comZero=Math.random()<.7,ds=comZero?embaralhar([0,...embaralhar([1,2,3,4,5,6,7,8,9]).slice(0,3)]):embaralhar([1,2,3,4,5,6,7,8,9]).slice(0,4),
      asc=[...ds].sort((a,b)=>a-b);let r;if(q==="maior")r=+asc.slice().reverse().join("");else{const i=asc.findIndex(v=>v>0),t=asc.slice(),p=t.splice(i,1);r=+(p.concat(t).join(""))}
    return{enunciado:`Qual é o ${q} número que dá para formar com os algarismos ${virgulaE(ds)}, sem repetir?`,resposta:r,calc:String(r),dica:q==="maior"?"Para o maior número, coloque o maior algarismo na casa de maior valor (à esquerda) e siga em ordem decrescente.":"Para o menor número, coloque o menor algarismo na casa de maior valor. Cuidado: o zero não pode ficar na frente, senão o número encolhe.",
      erro:`${q==="maior"?"Maior":"Menor"} número com ${ds.join(", ")}: ${r}.`,sim:[+ds.join(""),+[...ds].reverse().join(""),r+9,r-9]}};
  if(tipo==="relacionar"){
    if(nivel==="ouro"&&Math.random()<.5){
      const ns=embaralhar([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,100]).slice(0,4).sort((a,b)=>a-b),pares=ns.map(x=>({e:ORD_EXT[x],d:`${x}º`})),respTxt=pares.map(p=>`${p.e} = ${p.d}`).join("; ");
      return{tipo:"relacionar",enunciado:"Ligue cada ordinal por extenso ao seu número.",pares:embaralhar(pares),direita:embaralhar(pares.map(p=>p.d)),resposta:1,respTxt,chave:"o4"+respTxt,dica:"Ordinais mostram a posição na fila: 1º primeiro, 2º segundo, 10º décimo, 20º vigésimo, 100º centésimo.",erro:`Os pares certos são: ${respTxt}.`};
    }
    const SIN=["maior que (>)","menor que (<)","igual (=)"],o=numerosParecidos(4,len,dd),eq=o[0],mx=Math.max(o[1],o[2]),mn=Math.min(o[1],o[2]),mx2=Math.max(o[3],o[0]),mn2=Math.min(o[3],o[0]);
    const L=embaralhar([{e:`${mx} ▢ ${mn}`,d:SIN[0]},{e:`${mn2} ▢ ${mx2}`,d:SIN[1]},{e:`${eq} ▢ ${eq}`,d:SIN[2]}]);
    const respTxt=L.map(p=>p.e.replace("▢",p.d.includes(">")?">":p.d.includes("<")?"<":"=")).join("; ");
    return{tipo:"relacionar",enunciado:"Ligue o sinal correto em cada situação.",pares:L,direita:embaralhar([...SIN]),resposta:1,respTxt,chave:"c4"+respTxt,relDica:"Toque numa situação e depois no sinal.",dica,erro:`Os sinais certos são: ${respTxt}.`};
  }
  if(tipo==="lacuna"){
    if(nivel!=="bronze"&&(nivel==="prata"||Math.random()<.75)){
      const o=numerosParecidos(nivel==="prata"?4:5,len,dd),cr=Math.random()<.5,s=ordenado(o),f=cr?s:[...s].reverse(),respTxt=f.join(cr?" < ":" > ");
      return{tipo:"ordenar",enunciado:`Coloque os números em ordem ${cr?"crescente (do menor para o maior)":"decrescente (do maior para o menor)"}. Toque um por um, do primeiro ao último.`,nums:o,ordemCerta:f,ord:{fila:[]},resposta:1,respTxt,chave:"o"+s.join()+cr,
        dica:cr?"Crescente é do menor para o maior. Procure primeiro o menor número (compare casa por casa, da esquerda), depois o próximo menor, e assim por diante.":"Decrescente é do maior para o menor. Procure primeiro o maior número (compare casa por casa, da esquerda), depois o próximo maior, e assim por diante.",erro:`Em ordem ${cr?"crescente":"decrescente"}: ${respTxt}.`};
    }
    if(nivel==="ouro"){const a=antSuc(),cr=a.dir==="sucessor";return{tipo:"lacuna",enunciado:`O ${a.dir} de ${a.n} é ___`,resposta:a.r,calc:a.sp.calc,dica:a.sp.dica,erro:a.sp.erro,chave:"l"+a.dir+a.n}}
    const o=numerosParecidos(3,len,dd),cr=Math.random()<.5,s=ordenado(o),f=cr?s:[...s].reverse();
    return{tipo:"lacuna",enunciado:`Os números ${o.join(", ").replace(/, (\d+)$/," e $1")} em ordem ${cr?"crescente (do menor para o maior)":"decrescente (do maior para o menor)"}: ${f[0]}, ___, ${f[2]}.`,resposta:s[1],dica,erro:`Em ordem ${cr?"crescente":"decrescente"}: ${f.join(", ")}. O que faltava é ${s[1]}.`,chave:"m"+s.join()+cr};
  }
  if(tipo==="escolha"){
    if(nivel==="ouro"&&Math.random()<.35){const q=ordinalQ(),s=new Set([q.resposta]);for(const x of q.sim)if(s.size<4&&x>=1&&x<=100)s.add(x);let k=2;while(s.size<4){const x=q.resposta+k;if(x<=100)s.add(x);else s.add(q.resposta-k);k++}
      return{...q,tipo:"escolha",opcoes:embaralhar([...s])}}
    const o=numerosParecidos(4,len,dd),q=w(),r=q==="maior"?Math.max(...o):Math.min(...o);
    return{tipo:"escolha",enunciado:`Qual destes números é o ${q}?`,opcoes:o,resposta:r,chave:"e"+ordenado(o).join()+q,dica,erro:expl(o,q,r),calc:`Math.${q==="maior"?"max":"min"}(${o.join(",")})`};
  }
  /* digitar */
  const o3=numerosParecidos(nivel==="bronze"?rnd(2,3):3,len,dd),q=w(),r=q==="maior"?Math.max(...o3):Math.min(...o3);
  const maiorMenor=()=>({enunciado:`Escreva o ${q} número: ${listaE(o3)}.`,resposta:r,calc:`Math.${q==="maior"?"max":"min"}(${o3.join(",")})`,dica,erro:expl(o3,q,r),chave:"d"+ordenado(o3).join()+q});
  let sp;
  if(nivel==="bronze")sp=maiorMenor();
  else if(nivel==="prata")sp=Math.random()<.5?maiorMenor():antSuc().sp;
  else{const x=Math.random();sp=x<.4?algarismos():x<.8?ordinalQ():maiorMenor()}
  return{tipo:"digitar",...sp};
}

/* ---------- 3. Somar ---------- */
const colSemVai4=(a,b)=>{const x=dg(a).reverse(),y=dg(b).reverse();return x.every((v,i)=>v+(y[i]||0)<=9)&&y.every((v,i)=>v+(x[i]||0)<=9)};
function explicaSoma(a,b){
  const x=dg(a).reverse(),y=dg(b).reverse(),n=Math.max(x.length,y.length),p=[];let c=0;
  for(let i=0;i<n;i++){const t=(x[i]||0)+(y[i]||0)+c,nome=NOMES_P4[i];p.push(`${nome}: ${x[i]||0} + ${y[i]||0}${c?" + 1 que veio":""} = ${t}${t>9?` (escreva ${t%10} e vai 1)`:""}`);c=t>9?1:0}
  if(c)p.push(`o 1 que sobrou desce para a casa seguinte`);return`Some coluna por coluna, começando pelas unidades. ${p.join("; ")}. Resultado: ${a+b}.`;
}
/* duas parcelas: Bronze sem reagrupar, 4 algarismos · Prata com reagrupamento (4 ou 5 algarismos) · Ouro: com reagrupamento em cadeia, 5 algarismos */
function parcelasSoma(nivel){
  if(nivel==="bronze"){
    for(;;){const a=[],b=[];for(let k=0;k<4;k++){const x=rnd(0,9);a.push(x);b.push(rnd(0,9-x))}
      if(a[3]===0||b[3]+b[2]===0)continue;const A=+a.reverse().join(""),B=+b.reverse().join("");if(B<100)continue;return[A,B]}
  }
  for(let g=0;g<500;g++){
    const cinco=nivel==="ouro"||Math.random()<.6,A=cinco?rnd(10000,79999):rnd(1000,8999),B=cinco?rnd(1000,99999-A):rnd(100,9999-A>100?9999-A:100);
    if(A+B>99999||B<100||colSemVai4(A,B))continue;if(nivel==="ouro"){const c=(Math.floor(A/100)%10)+(Math.floor(B/100)%10)>=9&&(A%100)+(B%100)>=100;if(!c&&g<300)continue}return[A,B];
  }
  return[4829,3476];
}
function montarAdicao4(d,tipo,nivel){
  const dicaBase="Some coluna por coluna, começando pelas unidades (à direita). Quando uma coluna passa de 9, escreva a unidade e eleve a dezena (o “vai um”) para a coluna ao lado.";
  const simples=()=>{const[a,b]=parcelasSoma(nivel),r=a+b;return{a,b,r}};
  if(tipo==="relacionar"){
    const L=[],vistos=new Set();let g=0;while(L.length<4&&g++<80){const s=simples();if(vistos.has(s.r))continue;vistos.add(s.r);L.push(s)}
    const pares=L.map(x=>({e:`${x.a} + ${x.b}`,d:String(x.r)})),respTxt=pares.map(p=>`${p.e} = ${p.d}`).join("; ");
    return{tipo:"relacionar",enunciado:"Ligue cada conta ao seu resultado.",pares,direita:embaralhar(pares.map(p=>p.d)),resposta:1,respTxt,chave:"a4"+respTxt,dica:"Resolva cada conta separada, coluna por coluna, e ligue ao resultado certo.",erro:`Os resultados são: ${respTxt}.`};
  }
  if(tipo==="lacuna"){
    const {a,b,r}=simples(),lado=Math.random()<.5?"b":"a",falta=lado==="b"?b:a;
    return{tipo:"lacuna",enunciado:`Complete a conta: ${lado==="b"?`${a} + ___ = ${r}`:`___ + ${b} = ${r}`}`,resposta:falta,calc:lado==="b"?`${r}-${a}`:`${r}-${b}`,dica:"Para achar a parcela que falta, tire do total a parcela que você já tem (a subtração desfaz a adição).",erro:`A lacuna é ${falta}, porque ${a} + ${b} = ${r}.`,fat:[a,b]};
  }
  const fabs=[];
  const conta=()=>{const{a,b,r}=simples();return{enunciado:`${a} + ${b} = ?`,resposta:r,calc:`${a}+${b}`,visual:{tipo:"conta",op:"+",a,b},dica:dicaBase,erro:explicaSoma(a,b),sim:[r-10,r+10,r-100,r+100]}};
  const historia=()=>{const{a,b,r}=simples(),h=umDe([
    [`Na escola há ${a} meninas e ${b} meninos. Quantos alunos há ao todo?`,"Juntar as duas quantidades é somar."],
    [`Uma caixa tinha ${a} figurinhas e ganhou mais ${b}. Com quantas figurinhas ficou?`,"Ganhar mais é acrescentar: some."],
    [`Um sítio colheu ${a} laranjas num dia e ${b} no outro. Quantas laranjas colheu nos dois dias?`,"Os dois dias juntos: some as quantidades."]]);
    return{enunciado:h[0],resposta:r,calc:`${a}+${b}`,dica:h[1]+" Comece pelas unidades.",erro:explicaSoma(a,b),sim:[r-10,r+10,r-100,r+100]}};
  const tres=()=>{for(;;){const a=rnd(1200,4999),b=rnd(1200,4999),c=rnd(1200,4999);if(colSemVai4(a,b)&&colSemVai4(a+b,c))continue;const r=a+b+c;return{enunciado:`${a} + ${b} + ${c} = ?`,resposta:r,calc:`${a}+${b}+${c}`,dica:"Com três parcelas, some duas primeiro e depois some a terceira ao resultado.",erro:`${a} + ${b} = ${a+b}; ${a+b} + ${c} = ${r}.`,sim:[r-10,r+10,r-100,r+100]}}};
  const doisPassos=()=>{
    const A=rnd(2000,8999),B=rnd(1500,9999-A>1500?9999-A:1500),C=rnd(1000,9000);
    const mes=umDe([{o:"camisas",q:"Quantas camisas",p:["em maio","em junho","em julho"],t:"nos três meses"},{o:"livros",q:"Quantos livros",p:["em março","em abril","em maio"],t:"nos três meses"},{o:"ingressos",q:"Quantos ingressos",p:["na sexta","no sábado","no domingo"],t:"nos três dias"}]);
    if(Math.random()<.5){const r=A+B+C;if(r>99999)return conta();return{enunciado:`Uma loja vendeu ${A} ${mes.o} ${mes.p[0]} e ${B} ${mes.p[1]}. Depois vendeu mais ${C} ${mes.p[2]}. ${mes.q} vendeu ${mes.t}?`,resposta:r,calc:`${A}+${B}+${C}`,dica:"São três quantidades: some as duas primeiras e depois some a terceira.",erro:`${A} + ${B} = ${A+B}; depois ${A+B} + ${C} = ${r}.`,sim:[r-100,r+100,A+B,r+1000]}}
    const G=rnd(500,Math.min(A+B-1,4000));return{enunciado:`Bia tinha ${A} pontos, ganhou ${B} e depois gastou ${G}. Com quantos pontos ficou?`,resposta:A+B-G,calc:`${A}+${B}-${G}`,dica:"Primeiro some os pontos ganhos; depois tire os que foram gastos.",erro:`${A} + ${B} = ${A+B}; depois ${A+B} − ${G} = ${A+B-G}.`,sim:[A+B+G,A+B,A-G+B+100,A+B-G+1000]};
  };
  const falta=()=>{const M=umDe([10000,10000,5000,6000,9000]),a=rnd(M===10000?5001:M-4000,M-500);return{enunciado:`Quanto falta somar a ${a} para chegar a ${M}?`,resposta:M-a,calc:`${M}-${a}`,dica:"Para completar até o número, a diferença é o que falta: pense no que você precisa juntar.",erro:`${a} + ${M-a} = ${M}, então faltam ${M-a}.`,sim:[M+a>99999?M-a+100:M+a,M-a+1000,M-a-100]}};
  const mental=()=>{const base=umDe([1000,2000,3000,4000,5000,6000]),f=umDe([1,2,3]),a=base-f,b=rnd(1111,4999),r=a+b;return{enunciado:`Calcule de cabeça: ${a} + ${b} = ?`,resposta:r,calc:`${a}+${b}`,dica:`Dica de cálculo mental: arredonde um número para o mais próximo (o redondo é mais fácil de somar), some e depois ajuste o que sobrou ou faltou.`,erro:`${a} está perto de ${base}: ${base} + ${b} = ${base+b}, e como foi somado ${f} a mais, tire ${f}: ${r}.`,sim:[base+b,r+f*2,r-10,r+10]}};
  if(nivel==="bronze")fabs.push(conta,conta,historia);
  else if(nivel==="prata")fabs.push(conta,conta,tres,historia);
  else fabs.push(doisPassos,doisPassos,falta,mental,conta);
  const sp=umDe(fabs)();
  return baseQ(tipo,sp);
}

/* ---------- 4. Subtrair ---------- */
const colSemEmp4=(a,b)=>{const x=dg(a).reverse(),y=dg(b).reverse();return y.every((v,i)=>v<=(x[i]||0))};
function explicaSub(a,b){
  const x=dg(a).reverse(),y=dg(b).reverse(),n=x.length,p=[],w=x.slice();
  for(let i=0;i<n;i++){const t=y[i]||0;if(w[i]<t){let j=i+1;while(j<n&&w[j]===0){w[j]=9;j++}if(j<n)w[j]--;w[i]+=10;p.push(`${NOMES_P4[i]}: ${w[i]-10<t?"não dá, então empreste (vira "+w[i]+")":""} ${w[i]} − ${t} = ${w[i]-t}`.replace(/\s+/g," "));w[i]-=t}else{p.push(`${NOMES_P4[i]}: ${w[i]} − ${t} = ${w[i]-t}`);w[i]-=t}}
  return`Subtraia coluna por coluna, começando pelas unidades; se a de cima for menor, peça emprestado à casa da esquerda (se ela for 0, vá buscar mais longe). ${p.join("; ")}. Resultado: ${a-b}.`;
}
function parcelasSub(nivel,paraZero){
  if(nivel==="bronze"){for(;;){const a=[],b=[];for(let k=0;k<4;k++){const x=rnd(0,9);a.push(x);b.push(rnd(0,x))}if(a[3]<2||b[2]+b[3]===0&&Math.random()<.5)continue;const A=+a.reverse().join(""),B=+b.reverse().join("");if(A<=B||B<10)continue;return[A,B]}}
  for(let g=0;g<800;g++){
    const cinco=nivel==="ouro"||Math.random()<.6;let A;
    if(nivel==="ouro"&&Math.random()<.6){const d1=rnd(2,9),z=umDe([2,3]);A=d1*Math.pow(10,z)+(Math.random()<.5?0:rnd(1,9))+(cinco&&z<4?rnd(1,9)*Math.pow(10,z+1):0);if(String(A).length<4)continue}
    else A=cinco?rnd(10000,99999):rnd(1000,9999);
    if(paraZero&&!/00|0\d0/.test(String(A)))continue;
    const B=rnd(String(A).length>=5?1000:100,A-1);if(B<100||B>=A||colSemEmp4(A,B))continue;
    if(nivel==="prata"&&Math.random()<.5&&!/0/.test(String(A).slice(1))&&g<400)continue;
    return[A,B];
  }
  return[5003,1468];
}
function montarSubtracao4(d,tipo,nivel){
  const dicaBase="Subtraia coluna por coluna, começando pelas unidades. Se o número de cima for menor, peça emprestado à casa da esquerda; se essa casa for zero, procure a próxima casa com algum valor.";
  const simples=()=>{const[a,b]=parcelasSub(nivel),r=a-b;return{a,b,r}};
  if(tipo==="relacionar"){
    const L=[],vistos=new Set();let g=0;while(L.length<4&&g++<80){const s=simples();if(vistos.has(s.r))continue;vistos.add(s.r);L.push(s)}
    const pares=L.map(x=>({e:`${x.a} − ${x.b}`,d:String(x.r)})),respTxt=pares.map(p=>`${p.e} = ${p.d}`).join("; ");
    return{tipo:"relacionar",enunciado:"Ligue cada conta ao seu resultado.",pares,direita:embaralhar(pares.map(p=>p.d)),resposta:1,respTxt,chave:"s4"+respTxt,dica:"Resolva cada conta separada, coluna por coluna, e ligue ao resultado certo.",erro:`Os resultados são: ${respTxt}.`};
  }
  if(tipo==="lacuna"){
    const{a,b,r}=simples();
    if(nivel==="ouro"&&Math.random()<.5){const[a2,b2]=parcelasSub("ouro",true),r2=a2-b2;return{tipo:"lacuna",enunciado:`Para conferir ${a2} − ${b2}, complete a adição: ___ + ${b2} = ${a2}`,resposta:r2,calc:`${a2}-${b2}`,dica:"A adição desfaz a subtração: o resultado da subtração, mais o número que foi tirado, volta ao número de cima.",erro:`${a2} − ${b2} = ${r2}. Conferindo: ${r2} + ${b2} = ${a2}.`,fat:[a2,b2]}}
    const lado=Math.random()<.5?"b":"a",falta=lado==="b"?b:a;
    return{tipo:"lacuna",enunciado:`Complete a conta: ${lado==="b"?`${a} − ___ = ${r}`:`___ − ${b} = ${r}`}`,resposta:falta,calc:lado==="b"?`${a}-${r}`:`${r}+${b}`,dica:lado==="b"?"O que foi tirado é a diferença entre o total e o que sobrou.":"Para achar o número de partida, junte o que sobrou com o que foi tirado.",erro:`A lacuna é ${falta}, porque ${a} − ${b} = ${r}.`,fat:[a,b]};
  }
  const fabs=[];
  const conta=()=>{const{a,b,r}=simples();return{enunciado:`${a} − ${b} = ?`,resposta:r,calc:`${a}-${b}`,visual:{tipo:"conta",op:"-",a,b},dica:dicaBase,erro:explicaSub(a,b),sim:[r+10,r-10,r+100,r-100]}};
  const historia=()=>{const{a,b,r}=simples(),h=umDe([
    [`Havia ${a} livros na biblioteca e saíram ${b}. Quantos livros ficaram?`,"Saíram, ou seja, tirar: subtraia."],
    [`Ana tem ${a} figurinhas e Beto tem ${b}. Quantas Ana tem a mais?`,"Para saber quanto uma quantidade tem a mais, compare: subtraia a menor da maior."],
    [`Uma estrada tem ${a} metros e já foram feitos ${b}. Quantos metros faltam fazer?`,"Para saber o que falta (completar), tire do total o que já foi feito."]]);
    return{enunciado:h[0],resposta:r,calc:`${a}-${b}`,dica:h[1],erro:explicaSub(a,b),sim:[r+10,r-10,r+100,r-100]}};
  const dois=()=>{const A=rnd(12000,60000),B=rnd(1500,6000),C=rnd(1500,6000);const r=A-B-C;return{enunciado:`Uma fábrica tinha ${A} peças. Vendeu ${B} de manhã e depois vendeu mais ${C} à tarde. Quantas peças sobraram?`,resposta:r,calc:`${A}-${B}-${C}`,dica:"Tire a primeira venda e, do que sobrou, tire a segunda.",erro:`${A} − ${B} = ${A-B}; depois ${A-B} − ${C} = ${r}.`,sim:[A-B,r+1000,r-100,A-B+C]}};
  const conferir=()=>{const[a,b]=parcelasSub("ouro",true),r=a-b;return{enunciado:`Joana fez ${a} − ${b} = ${r}. Para conferir, ela somou ${r} + ${b}. Qual é o resultado dessa soma?`,resposta:a,calc:`${r}+${b}`,dica:"Se a subtração estiver certa, somar o resultado ao número que foi tirado devolve o número de cima.",erro:`${r} + ${b} = ${a}, o mesmo número de cima: a conta está certa.`,sim:[a+10,a-10,a+100,r]}};
  const zeros=()=>{const[a,b]=parcelasSub("ouro",true),r=a-b;return{enunciado:`${a} − ${b} = ?`,resposta:r,calc:`${a}-${b}`,visual:{tipo:"conta",op:"-",a,b},dica:"Cuidado com os zeros: quando a casa ao lado é 0, vá buscar numa casa mais longe. Os zeros do meio viram 9.",erro:explicaSub(a,b),sim:[r+10,r-10,r+100,r+1000]}};
  const falta=()=>{const M=umDe([10000,10000,5000,7000]),a=rnd(M===10000?1201:M-4800,M-300);return{enunciado:`Quanto falta para ${a} chegar a ${M}?`,resposta:M-a,calc:`${M}-${a}`,dica:"Completar é descobrir a diferença: tire do total o que já se tem.",erro:`${M} − ${a} = ${M-a}. Conferindo: ${a} + ${M-a} = ${M}.`,sim:[M-a+10,M-a-100,M-a+1000]}};
  if(nivel==="bronze")fabs.push(conta,conta,historia);
  else if(nivel==="prata")fabs.push(conta,conta,historia);
  else fabs.push(dois,zeros,conferir,falta,historia);
  return baseQ(tipo,umDe(fabs)());
}

/* ---------- 5. Propriedades e inversas (+ e −) ---------- */
function montarPropriedades4(d,tipo,nivel){
  const dicaInv="A adição e a subtração são operações inversas: uma desfaz a outra. Se a + b = c, então c − b = a e c − a = b.";
  const dicaDes="Para achar o número que falta, use a operação inversa: se o número que falta está somando, subtraia; se está subtraindo, some.";
  const grande=nivel==="bronze"?[100,899]:nivel==="prata"?[1000,4999]:[1000,9999];
  const inversaA=()=>{const a=rnd(...grande),b=rnd(Math.floor(grande[0]/5),grande[1]),c=a+b,usa=Math.random()<.5?b:a;return{enunciado:`Se ${a} + ${b} = ${c}, então ${c} − ${usa} = ___`,resposta:c-usa,calc:`${c}-${usa}`,dica:dicaInv,erro:`${a} + ${b} = ${c}, então ${c} − ${usa} = ${c-usa}: a subtração desfaz a adição.`,sim:[c+usa,usa,c-usa+10,c-usa-10]}};
  const inversaS=()=>{const c=rnd(...grande),b=rnd(Math.floor(grande[0]/4),c-Math.floor(grande[0]/4)),a=c+b>99999?c:c+b,x=a-b;void x;return{enunciado:`Se ${a} − ${b} = ${a-b}, então ${a-b} + ${b} = ___`,resposta:a,calc:`${a-b}+${b}`,dica:dicaInv,erro:`${a} − ${b} = ${a-b}, então ${a-b} + ${b} = ${a}: a adição desfaz a subtração.`,sim:[a-b,a+10,a-10,b]}};
  const pequeno=nivel==="bronze"?[10,90]:[100,900];
  const desc1=()=>{const b=rnd(...pequeno),r=b+rnd(...pequeno),usaSomar=Math.random()<.5;return usaSomar?{enunciado:`Qual é o valor de ☐? ☐ + ${b} = ${r}`,resposta:r-b,calc:`${r}-${b}`,dica:dicaDes,erro:`☐ + ${b} = ${r}, então ☐ = ${r} − ${b} = ${r-b}.`,sim:[r+b,b,r-b+10,r-b-10]}:{enunciado:`Qual é o valor de ☐? ☐ − ${b} = ${r}`,resposta:r+b,calc:`${r}+${b}`,dica:dicaDes,erro:`☐ − ${b} = ${r}, então ☐ = ${r} + ${b} = ${r+b}.`,sim:[r-b,r,r+b+10,r+b-10]}};
  const desc2=()=>{const a=rnd(...pequeno),r=a+rnd(...pequeno),somar=Math.random()<.5;return somar?{enunciado:`Qual é o valor de ☐? ${a} + ☐ = ${r}`,resposta:r-a,calc:`${r}-${a}`,dica:dicaDes,erro:`${a} + ☐ = ${r}, então ☐ = ${r} − ${a} = ${r-a}.`,sim:[r+a,a,r-a+10,r-a-10]}:{enunciado:`Qual é o valor de ☐? ${r} − ☐ = ${a}`,resposta:r-a,calc:`${r}-${a}`,dica:dicaDes,erro:`${r} − ☐ = ${a}, então ☐ = ${r} − ${a} = ${r-a}.`,sim:[r+a,a,r-a+10,r-a-10]}};
  const comut=()=>{const a=rnd(...pequeno),b=rnd(...pequeno),lado=Math.random()<.5;const A=lado?a:b,B=lado?b:a;return{enunciado:`Complete: ${A} + ${B} = ${B} + ___`,resposta:A,calc:`${A}`,dica:"Na adição a ordem das parcelas não muda o resultado (propriedade comutativa): a + b = b + a.",erro:`Pela propriedade comutativa, ${A} + ${B} = ${B} + ${A}. A lacuna é ${A}.`,sim:[B,A+B,A+10,A-10]}};
  const assoc=()=>{const grande2=nivel==="ouro",a=grande2?rnd(2,9)*50+rnd(0,1)*0:rnd(2,9)*5+rnd(0,4)*10,m=grande2?1000:100;let A=grande2?rnd(2,9)*100+50:rnd(11,89),C=m-A,B=grande2?rnd(111,899):rnd(11,98);void a;
    const ord=Math.random()<.5;const x=ord?[A,B,C]:[B,A,C];const r=A+B+C;return{enunciado:`Quanto é ${x.join(" + ")}?`,resposta:r,calc:x.join("+"),dica:`Com a propriedade associativa e a comutativa você troca a ordem e agrupa as parcelas que formam um número redondo (${m===1000?"mil":"cem"}) para somar mais fácil.`,erro:`${A} + ${C} = ${m} (um número redondo), e ${m} + ${B} = ${r}.`,sim:[r-10,r+10,r-100,r+m/10]}};
  const parenteses=()=>{
    const f=umDe(["a","b","c"]),big=nivel==="ouro";
    if(f==="a"){const B=rnd(big?150:15,big?900:60),Cc=rnd(big?100:5,big?400:25),A=B+Cc+rnd(big?200:10,big?900:50);return{enunciado:`Calcule: ${A} − (${B} + ${Cc}) = ?`,resposta:A-(B+Cc),calc:`${A}-(${B}+${Cc})`,dica:"Resolva primeiro o que está entre parênteses e depois faça a outra operação.",erro:`Primeiro os parênteses: ${B} + ${Cc} = ${B+Cc}. Depois ${A} − ${B+Cc} = ${A-B-Cc}.`,sim:[A-B+Cc,A+B+Cc,A-B-Cc+10,A-B-Cc-10]}}
    if(f==="b"){const A=rnd(big?400:40,big?990:90),B=rnd(big?100:10,big?390:35),Cc=rnd(big?100:5,big?800:60);return{enunciado:`Calcule: (${A} − ${B}) + ${Cc} = ?`,resposta:A-B+Cc,calc:`(${A}-${B})+${Cc}`,dica:"Resolva primeiro o que está entre parênteses e depois faça a outra operação.",erro:`Primeiro os parênteses: ${A} − ${B} = ${A-B}. Depois ${A-B} + ${Cc} = ${A-B+Cc}.`,sim:[A-B-Cc,A+B+Cc,A-B+Cc+10,A-B+Cc-10]}}
    const A=rnd(big?300:30,big?900:90),B=rnd(big?100:10,big?400:40),Cc=rnd(big?50:5,big?200:30),Dd=rnd(big?10:1,big?90:9);return{enunciado:`Calcule: (${A} − ${B}) + (${Cc} + ${Dd}) = ?`,resposta:A-B+Cc+Dd,calc:`(${A}-${B})+(${Cc}+${Dd})`,dica:"Resolva primeiro cada parênteses e depois junte os dois resultados.",erro:`${A} − ${B} = ${A-B} e ${Cc} + ${Dd} = ${Cc+Dd}. Depois ${A-B} + ${Cc+Dd} = ${A-B+Cc+Dd}.`,sim:[A-B+Cc-Dd,A+B+Cc+Dd,A-B+Cc+Dd+10,A-B+Cc+Dd-10]};
  };
  const pensei=()=>{
    const um=Math.random()<.45,v1=rnd(1,2)===1?"somei":"tirei";
    if(um){const x=rnd(300,4000),k=rnd(100,900),res=v1==="somei"?x+k:x-k;if(res<=0)return pensei();return{enunciado:`Pensei num número, ${v1} ${k} e obtive ${res}. Qual número pensei?`,resposta:x,calc:v1==="somei"?`${res}-${k}`:`${res}+${k}`,dica:"Trabalhe de trás para frente: desfaça a operação com a operação inversa.",erro:`${v1==="somei"?`Desfaço o somei: ${res} − ${k} = ${x}`:`Desfaço o tirei: ${res} + ${k} = ${x}`}.`,sim:[v1==="somei"?res+k:res-k,x+100,x-100,res]}}
    const x=rnd(500,5000),k1=rnd(100,900),k2=rnd(100,900),v2=Math.random()<.5?"somei":"tirei";let y=v1==="somei"?x+k1:x-k1,res=v2==="somei"?y+k2:y-k2;if(y<=0||res<=0)return pensei();
    const volta=v2==="somei"?res-k2:res+k2;
    return{enunciado:`Pensei num número, ${v1} ${k1} e depois ${v2} ${k2} e obtive ${res}. Qual era o número?`,resposta:x,calc:`${res}${v2==="somei"?"-":"+"}${k2}${v1==="somei"?"-":"+"}${k1}`,dica:"Trabalhe de trás para frente: desfaça a última operação primeiro, depois a anterior, sempre com a operação inversa.",erro:`De trás para frente: desfaço o ${v2} (${v2==="somei"?res+" − "+k2:res+" + "+k2} = ${volta}) e depois o ${v1} (${v1==="somei"?volta+" − "+k1:volta+" + "+k1} = ${x}).`,sim:[x+100,x-100,volta,x+k1]};
  };
  if(tipo==="relacionar"){
    const L=[],vistos=new Set();let g=0;while(L.length<4&&g++<80){const a=rnd(...(nivel==="bronze"?[100,500]:grande)),b=rnd(50,Math.min(a-1,nivel==="bronze"?400:2000)),soma=Math.random()<.5,c=a+b,e=soma?`${a} + ${b} = ?`:`${c} − ${b} = ?`,r=soma?c:a;if(vistos.has(r))continue;vistos.add(r);L.push({e,d:String(r)})}
    const respTxt=L.map(p=>`${p.e.replace("?",p.d)}`).join("; ");
    return{tipo:"relacionar",enunciado:"Ligue cada conta ao resultado. Se quiser conferir, use a operação inversa.",pares:L,direita:embaralhar(L.map(p=>p.d)),resposta:1,respTxt,chave:"p5"+respTxt,dica:dicaInv,erro:`Os resultados são: ${respTxt}.`};
  }
  let fabs;
  if(tipo==="lacuna")fabs=nivel==="bronze"?[inversaA,inversaS,desc1,desc2]:nivel==="prata"?[inversaA,inversaS,desc1,desc2,comut,comut]:[inversaA,inversaS,desc2,comut,parenteses];
  else fabs=nivel==="bronze"?[inversaA,inversaS,desc1,desc2]:nivel==="prata"?[inversaA,inversaS,desc1,desc2,comut,assoc,assoc,parenteses,parenteses]:[pensei,pensei,pensei,assoc,parenteses,desc1];
  let sp=umDe(fabs)();
  if(tipo==="lacuna"&&/\?/.test(sp.enunciado)&&!/___/.test(sp.enunciado)){
    if(/Calcule: (.*) = \?$/.test(sp.enunciado))sp={...sp,enunciado:sp.enunciado.replace("Calcule:","Complete:").replace(/ = \?$/," = ___")};
    else if(/☐/.test(sp.enunciado))sp={...sp,enunciado:sp.enunciado.replace("Qual é o valor de ☐? ","Complete: ").replace(/☐/g,"___")};
  }
  return tipo==="lacuna"?{...sp,tipo:"lacuna"}:baseQ(tipo,sp);
}

Object.assign(GER,{
  posicional4:(d,tipo,nivel)=>montarPosicional4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  comparar4:(d,tipo,nivel)=>montarComparar4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  adicao4:(d,tipo,nivel)=>montarAdicao4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  subtracao4:(d,tipo,nivel)=>montarSubtracao4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  propriedades4:(d,tipo,nivel)=>montarPropriedades4(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
