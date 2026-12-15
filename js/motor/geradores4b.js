/* Geradores do 4º ano — Lote B (fases 6 a 9): Medidas de comprimento, Perímetro e área, Multiplicar, Propriedades da multiplicação.
   Mesmo formato do Lote A (js/motor/geradores4.js): cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Níveis: bronze = ideia e números pequenos · prata = procedimento completo · ouro = problemas de 2 passos e pegadinhas.
   Toda questão de conta traz `calc` (a expressão que dá a resposta): os testes recalculam por ela. As respostas são sempre inteiros de 0 a 99999.
   As dicas nunca trazem números (para não entregar a resposta). Questões "completar" ganham "Resposta: ___ unidade." quando não têm lacuna própria. */

/* fecha a questão no tipo pedido: lacuna usa `lac` (enunciado próprio) ou acrescenta "Resposta: ___ u."; os demais seguem o formato do Lote A */
function fecha4(tipo,sp){
  const {lac,u,...r0}=sp,r=sp.visual?{...r0,chave:sp.enunciado+JSON.stringify(sp.visual)}:r0;   // desenhos diferentes são questões diferentes
  if(tipo==="lacuna"){const e=lac||(u?`${sp.enunciado} Resposta: ___ ${u}.`:sp.enunciado);return{...r,enunciado:e,tipo:"lacuna"}}
  return baseQ(tipo,r);
}
function relac4(enunciado,pares,chave,dica,erro){
  const respTxt=pares.map(p=>`${p.e} → ${p.d}`).join("; ");
  return{tipo:"relacionar",enunciado,pares,direita:embaralhar(pares.map(p=>p.d)),resposta:1,respTxt,chave:chave+respTxt,dica,erro:erro||`Os pares certos são: ${respTxt}.`};
}
const simA=(r,extra)=>[r*10,Math.floor(r/10),r+1,r-1,r*2,...(extra||[])].filter(x=>Number.isInteger(x)&&x>=0&&x!==r);

/* ---------- 6. Medidas de comprimento ---------- */
const FMM4={mm:1,cm:10,m:1000,km:1000000},NOME_U4={mm:"milímetros",cm:"centímetros",m:"metros",km:"quilômetros"};
function montarComprimento4(d,tipo,nivel){
  const dica="Cada unidade é dez vezes a vizinha: do quilômetro para o metro, do metro para o centímetro e do centímetro para o milímetro. Para passar para uma unidade menor, multiplique; para uma maior, divida.";
  const conv=(u1,u2,n)=>{
    const f1=FMM4[u1],f2=FMM4[u2],r=n*f1/f2,calc=f1>=f2?`${n}*${f1/f2}`:`${n}/${f2/f1}`;
    return{enunciado:`Quantos ${NOME_U4[u2]} há em ${n} ${u1}?`,lac:`Complete: ${n} ${u1} = ___ ${u2}`,resposta:r,calc,dica,sim:simA(r,[n]),erro:`${n} ${u1} = ${r} ${u2}, porque ${f1>=f2?`1 ${u1} tem ${f1/f2} ${u2}: ${n} × ${f1/f2}`:`${f2/f1} ${u1} formam 1 ${u2}: ${n} ÷ ${f2/f1}`} = ${r}.`};
  };
  const convB=()=>{const k=umDe([["m","cm"],["cm","mm"],["km","m"],["cm","m"],["mm","cm"]]),[u1,u2]=k,g=FMM4[u1]/FMM4[u2];
    const n=g>=1?rnd(2,9):rnd(2,9)*(FMM4[u2]/FMM4[u1]);return conv(u1,u2,n)};
  const convP=()=>{const k=umDe([["m","cm"],["cm","mm"],["km","m"],["cm","m"],["mm","cm"],["m","mm"],["m","km"]]),[u1,u2]=k,g=FMM4[u1]/FMM4[u2];
    const n=g>=1?rnd(11,99):rnd(11,99)*(FMM4[u2]/FMM4[u1]);return conv(u1,u2,n)};
  const convO=()=>{const k=umDe([["m","cm"],["km","m"],["m","mm"],["cm","m"],["m","km"],["km","cm"]].filter(x=>FMM4[x[0]]/FMM4[x[1]]!==1e5||true)),[u1,u2]=k,g=FMM4[u1]/FMM4[u2];
    if(u1==="km"&&u2==="cm")return conv("km","m",rnd(11,99));
    const n=g>=1?rnd(11,99):rnd(11,99)*(FMM4[u2]/FMM4[u1]);return conv(u1,u2,n)};
  const compos=()=>{
    if(Math.random()<.5){const a=rnd(2,9),b=rnd(10,99);return{enunciado:`Quantos centímetros há em ${a} m e ${b} cm?`,lac:`Complete: ${a} m e ${b} cm = ___ cm`,resposta:a*100+b,calc:`${a}*100+${b}`,dica:"Converta a parte maior para a unidade menor e some com a outra parte.",sim:[a+b,a*10+b,a*100-b,a*1000+b],erro:`${a} m = ${a*100} cm, e ${a*100} + ${b} = ${a*100+b} cm.`}}
    const a=rnd(2,9),b=rnd(10,99)*10;return{enunciado:`Quantos metros há em ${a} km e ${b} m?`,lac:`Complete: ${a} km e ${b} m = ___ m`,resposta:a*1000+b,calc:`${a}*1000+${b}`,dica:"Converta a parte maior para a unidade menor e some com a outra parte.",sim:[a*100+b,a+b,a*1000-b,a*10000+b],erro:`${a} km = ${a*1000} m, e ${a*1000} + ${b} = ${a*1000+b} m.`}};
  const palmo=()=>{const p=rnd(11,20),k=rnd(3,9);return{enunciado:`Cada palmo de Lia mede ${p} cm. A mesa tem ${k} palmos. Quantos centímetros mede a mesa?`,u:"cm",resposta:k*p,calc:`${k}*${p}`,dica:"Medir com palmos é repetir a mesma medida: some o palmo tantas vezes quantas ele cabe, ou multiplique.",sim:[k+p,k*p+p,k*p-p,p*10],erro:`${k} palmos de ${p} cm: ${k} × ${p} = ${k*p} cm.`}};
  const regua=()=>{const n=rnd(2,10);return{enunciado:"Na régua, a barrinha começa no 0. Quantos centímetros ela mede?",lac:"Na régua, a barrinha começa no 0. Complete: ela mede ___ cm.",resposta:n,calc:`${n}`,visual:{tipo:"regua",n},dica:"Veja em que número da régua a barrinha termina: como ela começa no zero, esse número é o comprimento.",sim:[n+1,n-1,n+2,n*10],erro:`A barrinha vai do 0 até o ${n}: mede ${n} cm.`}};
  const fita=()=>{const a=rnd(2,9),b=rnd(30,a*100-30);return{enunciado:`Uma fita tem ${a} m. Foram usados ${b} cm. Quantos centímetros sobraram?`,u:"cm",resposta:a*100-b,calc:`${a}*100-${b}`,dica:"As duas medidas precisam estar na mesma unidade: passe os metros para centímetros e depois subtraia.",sim:[a-b>0?a-b:b-a,a*10-b>0?a*10-b:b,a*100+b,a*100-b+10],erro:`${a} m = ${a*100} cm, e ${a*100} − ${b} = ${a*100-b} cm.`}};
  const trilha=()=>{const a=rnd(2,9),b=rnd(300,a*1000-200);return{enunciado:`Uma trilha tem ${a} km. Já foram percorridos ${b} m. Quantos metros ainda faltam?`,u:"m",resposta:a*1000-b,calc:`${a}*1000-${b}`,dica:"Passe os quilômetros para metros antes de subtrair: as duas medidas precisam estar na mesma unidade.",sim:[a-b>0?a-b:b,a*100-b>0?a*100-b:b,a*1000+b],erro:`${a} km = ${a*1000} m, e ${a*1000} − ${b} = ${a*1000-b} m.`}};
  const corte=()=>{const a=rnd(3,9),p=rnd(20,60),k=rnd(2,Math.max(2,Math.floor((a*100-20)/p)));if(k*p>=a*100)return corte();return{enunciado:`De uma fita de ${a} m, Lia cortou ${k} pedaços de ${p} cm. Quantos centímetros sobraram?`,u:"cm",resposta:a*100-k*p,calc:`${a}*100-${k}*${p}`,dica:"Primeiro descubra quanto foi cortado ao todo (pedaços × tamanho), depois tire da fita, na mesma unidade.",sim:[a*100-p,a*100-k,k*p,a*100+k*p],erro:`Cortou ${k} × ${p} = ${k*p} cm. A fita tem ${a*100} cm: ${a*100} − ${k*p} = ${a*100-k*p} cm.`}};
  const ana=()=>{const a=rnd(2,9),b=rnd(2,18)*50,c=rnd(2,18)*50;return{enunciado:`Ana andou ${a} km e ${b} m de manhã e mais ${c} m à tarde. Quantos metros andou no total?`,u:"m",resposta:a*1000+b+c,calc:`${a}*1000+${b}+${c}`,dica:"Passe os quilômetros para metros e some as três partes: todas na mesma unidade.",sim:[a+b+c,a*100+b+c,a*1000+b,a*1000+c],erro:`${a} km = ${a*1000} m. Total: ${a*1000} + ${b} + ${c} = ${a*1000+b+c} m.`}};
  if(tipo==="relacionar"){
    const pares=[],vistos=new Set(),vd=new Set();let g=0;
    while(pares.length<4&&g++<200){
      const [u1,u2]=umDe(nivel==="bronze"?[["m","cm"],["cm","mm"],["km","m"]]:[["m","cm"],["cm","mm"],["km","m"],["m","mm"]]);
      const n=nivel==="bronze"?rnd(2,9):rnd(2,40),r=n*FMM4[u1]/FMM4[u2],e=`${n} ${u1}`,dd=`${r} ${u2}`;
      if(vistos.has(e)||vd.has(dd)||vistos.has(dd)||vd.has(e))continue;vistos.add(e);vd.add(dd);pares.push({e,d:dd});
    }
    return relac4("Ligue cada medida à mesma medida em outra unidade.",pares,"m6",dica);
  }
  const pool=nivel==="bronze"?[convB,convB,convB,palmo,regua]:nivel==="prata"?[convP,convP,compos,compos,fita]:[convO,compos,trilha,corte,ana];
  return fecha4(tipo,umDe(pool)());
}

/* ---------- 7. Perímetro e área ---------- */
const celRet=(w,h)=>{const L=[];for(let r=0;r<h;r++)for(let c=0;c<w;c++)L.push([r,c]);return L};
/* figura em L (degrau): h1 fileiras de w1 em cima e h2 fileiras de w2 (menor) embaixo, alinhadas à esquerda */
const celL=(w1,h1,w2,h2)=>{const L=celRet(w1,h1);for(let r=0;r<h2;r++)for(let c=0;c<w2;c++)L.push([h1+r,c]);return L};
function montarPerimArea4(d,tipo,nivel){
  const dicaP="Perímetro é o contorno da figura: some todos os lados. Área é o espaço de dentro: conte os quadradinhos ou multiplique comprimento por largura.";
  const MALHA="Cada quadradinho da malha mede 1 cm de lado.";
  const areaR=()=>{const w=rnd(2,7),h=rnd(2,5);return{enunciado:`${MALHA} Qual é a área da figura da malha, em quadradinhos?`,u:"quadradinhos",resposta:w*h,calc:`${w}*${h}`,visual:{tipo:"malha",cel:celRet(w,h)},dica:"A área é quantos quadradinhos cabem dentro da figura: conte fileira por fileira ou multiplique fileiras por colunas.",sim:[w+h,2*(w+h),w*h+w,w*h-h],erro:`${h} fileiras de ${w} quadradinhos: ${h} × ${w} = ${w*h}.`}};
  const perR=()=>{const w=rnd(2,7),h=rnd(2,5);return{enunciado:`${MALHA} Qual é o perímetro da figura da malha, em cm?`,u:"cm",resposta:2*(w+h),calc:`2*(${w}+${h})`,visual:{tipo:"malha",cel:celRet(w,h)},dica:"O perímetro é o contorno: ande em volta da figura somando o tamanho de todos os lados, sem esquecer nenhum.",sim:[w*h,w+h,2*w+h,w+2*h],erro:`Os lados medem ${w}, ${h}, ${w} e ${h}: ${w} + ${h} + ${w} + ${h} = ${2*(w+h)} cm.`}};
  const dimL=()=>{const w1=rnd(4,7),h1=rnd(1,3),w2=rnd(2,w1-1),h2=rnd(1,3);return{w1,h1,w2,h2}};
  const areaL=()=>{const {w1,h1,w2,h2}=dimL();return{enunciado:`${MALHA} Qual é a área da figura da malha, em quadradinhos?`,u:"quadradinhos",resposta:w1*h1+w2*h2,calc:`${w1}*${h1}+${w2}*${h2}`,visual:{tipo:"malha",cel:celL(w1,h1,w2,h2)},dica:"Separe a figura em retângulos, conte os quadradinhos de cada um e some.",sim:[w1*h1,w2*h2,w1*(h1+h2),(w1+w2)*(h1+h2)],erro:`Parte de cima: ${h1} × ${w1} = ${w1*h1}. Parte de baixo: ${h2} × ${w2} = ${w2*h2}. Total: ${w1*h1+w2*h2}.`}};
  const perL=()=>{const {w1,h1,w2,h2}=dimL();return{enunciado:`${MALHA} Qual é o perímetro da figura da malha, em cm?`,u:"cm",resposta:2*(w1+h1+h2),calc:`2*(${w1}+${h1+h2})`,visual:{tipo:"malha",cel:celL(w1,h1,w2,h2)},dica:"Dê a volta na figura somando todos os lados do contorno, inclusive os degraus.",sim:[w1*h1+w2*h2,w1+h1+h2,2*(w1+h1),2*(w1+h1+h2)+2],erro:`Dando a volta, a figura tem o mesmo perímetro de um retângulo de ${w1} por ${h1+h2}: 2 × (${w1} + ${h1+h2}) = ${2*(w1+h1+h2)} cm.`}};
  const retT=()=>{const a=rnd(8,40),b=rnd(5,a-1);return{enunciado:`Um retângulo mede ${a} cm de comprimento e ${b} cm de largura. Qual é o perímetro, em cm?`,u:"cm",resposta:2*(a+b),calc:`2*(${a}+${b})`,dica:"O retângulo tem dois lados de cada medida: some o comprimento e a largura e dobre o resultado.",sim:[a+b,a*b,2*a+b,a+2*b],erro:`${a} + ${b} + ${a} + ${b} = ${2*(a+b)} cm.`}};
  const quadT=()=>{const a=rnd(6,49);return{enunciado:`Um quadrado tem lado de ${a} cm. Qual é o perímetro, em cm?`,u:"cm",resposta:4*a,calc:`4*${a}`,dica:"O quadrado tem quatro lados iguais: some todos ou multiplique o lado por quatro.",sim:[2*a,a*a,3*a,a+4],erro:`4 lados de ${a} cm: 4 × ${a} = ${4*a} cm.`}};
  const poliT=()=>{const L=Array.from({length:4},()=>rnd(5,30));return{enunciado:`Os lados de um polígono medem ${L[0]} cm, ${L[1]} cm, ${L[2]} cm e ${L[3]} cm. Qual é o perímetro, em cm?`,u:"cm",resposta:L.reduce((a,b)=>a+b,0),calc:L.join("+"),dica:"O perímetro é a soma de todos os lados do contorno.",sim:[L[0]+L[1]+L[2],L[1]+L[2]+L[3],2*(L[0]+L[1]),L.reduce((a,b)=>a+b,0)+10],erro:`${L.join(" + ")} = ${L.reduce((a,b)=>a+b,0)} cm.`}};
  const compT=()=>{let a=rnd(20,80),b=rnd(20,80);while(a===b)b=rnd(20,80);const hi=Math.max(a,b),lo=Math.min(a,b);return{enunciado:`Uma figura tem área de ${a} quadradinhos e outra tem ${b}. Quantos quadradinhos a figura maior tem a mais?`,u:"quadradinhos",resposta:hi-lo,calc:`${hi}-${lo}`,dica:"Comparar áreas é comparar o número de quadradinhos: a diferença é uma subtração.",sim:[hi+lo,hi-lo+10,hi-lo-10,lo],erro:`${hi} − ${lo} = ${hi-lo} quadradinhos a mais.`}};
  const cerca=()=>{const a=rnd(10,40),b=rnd(6,30),v=rnd(2,4);return{enunciado:`Um terreno retangular de ${a} m por ${b} m será cercado com ${v} voltas de arame. Quantos metros de arame serão usados?`,u:"m",resposta:v*2*(a+b),calc:`${v}*2*(${a}+${b})`,dica:"Cada volta é o perímetro do terreno. Calcule uma volta e depois multiplique pelo número de voltas.",sim:[2*(a+b),v*(a+b),v*a*b,v*2*a+b],erro:`Uma volta: 2 × (${a} + ${b}) = ${2*(a+b)} m. Com ${v} voltas: ${v} × ${2*(a+b)} = ${v*2*(a+b)} m.`}};
  const ladoQ=()=>{const k=rnd(5,40);return{enunciado:`O perímetro de um quadrado é ${4*k} cm. Quanto mede cada lado, em cm?`,u:"cm",resposta:k,calc:`${4*k}/4`,dica:"O quadrado tem quatro lados iguais: o perímetro foi dividido igualmente entre eles.",sim:[4*k/2,k*k,k+4,k*2],erro:`${4*k} ÷ 4 = ${k} cm.`}};
  const outroLado=()=>{const a=rnd(6,30),b=rnd(4,25);return{enunciado:`Um retângulo tem perímetro de ${2*(a+b)} cm e um lado de ${a} cm. Quanto mede o outro lado, em cm?`,u:"cm",resposta:b,calc:`${2*(a+b)}/2-${a}`,dica:"O perímetro tem dois lados de cada medida: metade do perímetro é comprimento mais largura. Tire o lado que você já sabe.",sim:[a+b,2*(a+b)-a,(a+b)*2-2*a,b+a-1],erro:`Metade do perímetro: ${2*(a+b)} ÷ 2 = ${a+b}. Tirando ${a}: ${a+b} − ${a} = ${b} cm.`}};
  const ladrilho=()=>{const a=rnd(6,20),b=rnd(5,19);return{enunciado:`Uma sala retangular mede ${a} m por ${b} m. Quantos ladrilhos de 1 m² cobrem o chão?`,u:"ladrilhos",resposta:a*b,calc:`${a}*${b}`,dica:"Cada ladrilho cobre um quadrado: a área é comprimento vezes largura.",sim:[2*(a+b),a+b,a*b+a,a*b-b],erro:`${a} × ${b} = ${a*b} ladrilhos.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set(),area=nivel==="ouro";let g=0;
    while(pares.length<4&&g++<200){const a=rnd(3,15),b=rnd(2,a),dd=area?`${a*b} m²`:`${2*(a+b)} cm`;if(vd.has(dd))continue;vd.add(dd);pares.push({e:`Retângulo ${a} ${area?"m":"cm"} por ${b} ${area?"m":"cm"}`,d:dd})}
    return relac4(area?"Ligue cada retângulo à sua área.":"Ligue cada retângulo ao seu perímetro.",pares,"pa7",dicaP);
  }
  const pool=nivel==="bronze"?[areaR,areaR,perR,perR]:nivel==="prata"?[areaL,perL,retT,quadT,poliT,compT]:[cerca,ladoQ,outroLado,ladrilho,perL,areaL];
  return fecha4(tipo,umDe(pool)());
}

/* ---------- 8. Multiplicar ---------- */
function montarMultiplicacao4(d,tipo,nivel){
  const dica="Multiplicar é somar parcelas iguais. Decomponha o número maior em centenas, dezenas e unidades, multiplique cada parte e some os resultados. Por dez, por cem ou por mil, o número ganha zeros.";
  const grupos=()=>{const g=rnd(3,9),c=rnd(2,9);return{enunciado:`Há ${g} caixas com ${c} lápis em cada uma. Quantos lápis há ao todo?`,u:"lápis",resposta:g*c,calc:`${g}*${c}`,dica:"São grupos iguais: some a quantidade de cada caixa ou multiplique o número de caixas por quanto cabe em cada uma.",sim:[g+c,g*c+c,g*c-g,g*10],erro:`${g} grupos de ${c}: ${g} × ${c} = ${g*c}.`}};
  const arranjo=()=>{const f=rnd(2,6),c=rnd(3,8);return{enunciado:`Há ${f} fileiras com ${c} cadeiras em cada uma. Quantas cadeiras há?`,u:"cadeiras",resposta:f*c,calc:`${f}*${c}`,visual:{tipo:"arranjo",f,c},dica:"Fileiras e colunas formam um retângulo: o total é o número de fileiras vezes o de colunas.",sim:[f+c,f*c+c,f*c-f,2*(f+c)],erro:`${f} fileiras de ${c}: ${f} × ${c} = ${f*c}.`}};
  const dezMil=()=>{const n=rnd(2,99),m=umDe([10,100,1000]);return{enunciado:`Quanto é ${n} × ${m}?`,lac:`Complete: ${n} × ${m} = ___`,resposta:n*m,calc:`${n}*${m}`,dica:"Multiplicar por dez, cem ou mil é acrescentar ao número um, dois ou três zeros.",sim:[n*m*10,n*m/10,n*10,n+m],erro:`${n} × ${m}: acrescenta ${String(m).length-1} zero${m>10?"s":""} e dá ${n*m}.`}};
  const simples=(lo,hi,bmin,bmax)=>()=>{const a=rnd(lo,hi),b=rnd(bmin,bmax);return{enunciado:`Quanto é ${a} × ${b}?`,lac:`Complete: ${a} × ${b} = ___`,resposta:a*b,calc:`${a}*${b}`,dica,sim:[a*b+a,a*b-a,a*b+b*10,a*b+100],erro:`${a} × ${b} = ${a*b}.`}};
  const mulP=()=>{const mil=Math.random()<.6;return simples(mil?1000:100,mil?9999:999,2,9)()};
  const mulO=()=>simples(12,999,11,99)();
  /* fatores de DOIS algarismos (livro, U4 p. 106–109: 16 × 12, 15 × 22, 36 × 20) */
  const mul22=()=>{const a=rnd(12,99),b=rnd(11,49);return{enunciado:`Quanto é ${a} × ${b}?`,lac:`Complete: ${a} × ${b} = ___`,resposta:a*b,calc:`${a}*${b}`,dica:"Separe o número de baixo em dezenas e unidades: multiplique por cada parte (a dezena com o zerinho guardando a casa) e some as duas linhas.",sim:[a*b+a,a*b-a,a*(b%10)+a*Math.floor(b/10),a*b+10],erro:`${a} × ${b} = ${a} × ${b%10} + ${a} × ${b-b%10} = ${a*(b%10)} + ${a*(b-b%10)} = ${a*b}.`}};
  const dec22=()=>{const a=rnd(12,49),t=umDe([10,20,30]),u=rnd(2,9),b=t+u;return{enunciado:`Complete: ${a} × ${b} = ${a} × ${t} + ${a} × ___`,resposta:u,calc:`${b}-${t}`,dica:"Separe o segundo número em dezenas inteiras e unidades: a lacuna é a parte das unidades.",sim:[b,t,a,u+10],erro:`${b} = ${t} + ${u}, então ${a} × ${b} = ${a} × ${t} + ${a} × ${u}.`}};
  const partes=()=>{const u=rnd(1,9),t=umDe([20,30,40,50,60,70,80,90,120,230,340,450,560]),b=rnd(2,9),a=t+u;return{enunciado:`Calculando ${a} × ${b} por partes: ${t} × ${b} = ${t*b}. E ${u} × ${b} = ?`,lac:`Calculando ${a} × ${b} por partes: ${t} × ${b} = ${t*b}. E ${u} × ${b} = ___`,resposta:u*b,calc:`${u}*${b}`,dica:"Decomponha o número em duas partes fáceis, multiplique cada uma e depois some os resultados.",sim:[u+b,u*b+b,t*b,a*b],erro:`${u} × ${b} = ${u*b}. Somando as partes: ${t*b} + ${u*b} = ${a*b}.`}};
  const decomp=()=>{const u=rnd(1,9),t=umDe([20,30,40,50,60,70,80,90]),b=rnd(2,9),a=t+u;return{enunciado:`Complete: ${a} × ${b} = ${t} × ${b} + ___ × ${b}`,resposta:u,calc:`${a}-${t}`,dica:"Decomponha o número: o que sobra, além das dezenas inteiras, é a outra parte do número.",sim:[b,u+10,t,a],erro:`${a} = ${t} + ${u}, então ${a} × ${b} = ${t} × ${b} + ${u} × ${b}.`}};
  const canetas=()=>{const k=rnd(12,48),c=rnd(12,36),tot=k*c,v=rnd(Math.floor(tot*.2),Math.floor(tot*.8));return{enunciado:`Uma loja comprou ${k} caixas com ${c} canetas cada uma e vendeu ${v}. Quantas canetas sobraram?`,u:"canetas",resposta:tot-v,calc:`${k}*${c}-${v}`,dica:"Primeiro descubra quantas canetas havia ao todo (caixas × canetas por caixa); depois tire as vendidas.",sim:[tot+v,tot,v,tot-v+10],erro:`${k} × ${c} = ${tot}. Depois ${tot} − ${v} = ${tot-v}.`}};
  const album=()=>{const p=rnd(12,40),f=rnd(4,9),m=p*f+rnd(20,200);return{enunciado:`Um álbum tem ${p} páginas com ${f} figurinhas em cada uma. Quantas figurinhas faltam para chegar a ${m}?`,u:"figurinhas",resposta:m-p*f,calc:`${m}-${p}*${f}`,dica:"Calcule quantas figurinhas cabem no álbum (páginas × figurinhas por página) e veja quanto falta para chegar ao total pedido.",sim:[m+p*f,p*f,m-p-f,m-p*f+10],erro:`${p} × ${f} = ${p*f}. Faltam ${m} − ${p*f} = ${m-p*f}.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    while(pares.length<4&&g++<200){
      const [a,b]=nivel==="bronze"?[rnd(2,9),rnd(2,9)]:nivel==="prata"?[rnd(100,999),rnd(2,9)]:[rnd(12,99),rnd(11,49)],r=a*b;
      if(vd.has(String(r)))continue;vd.add(String(r));pares.push({e:`${a} × ${b} = ?`,d:String(r)});
    }
    return relac4("Ligue cada multiplicação ao seu resultado.",pares,"x8",dica);
  }
  let pool;
  if(nivel==="bronze")pool=[grupos,arranjo,dezMil,dezMil];
  else if(nivel==="prata")pool=tipo==="lacuna"?[mulP,mul22,decomp,dec22]:[mulP,mulP,mul22,mul22,partes];
  else pool=[mulO,mulO,canetas,album];
  return fecha4(tipo,umDe(pool)());
}

/* ---------- 9. Propriedades da multiplicação ---------- */
function montarPropMult4(d,tipo,nivel){
  const dica="Na multiplicação a ordem dos fatores não muda o produto. Multiplicar por um não muda o número, e por zero o resultado é zero. Agrupe fatores para formar números redondos e use a distributiva: a vezes a soma é a soma das vezes.";
  const comut=()=>{let a=rnd(3,12),b=rnd(3,12);while(a===b)b=rnd(3,12);return{enunciado:`Complete: ${a} × ${b} = ${b} × ___`,resposta:a,calc:`${a}`,dica:"A ordem dos fatores não muda o produto (propriedade comutativa).",sim:[b,a*b,a+b,a+1],erro:`Pela propriedade comutativa, ${a} × ${b} = ${b} × ${a}. A lacuna é ${a}.`}};
  const neutro=()=>{const n=rnd(15,999),i=Math.random()<.5;return{enunciado:`Quanto é ${i?`${n} × 1`:`1 × ${n}`}?`,lac:i?`Complete: ${n} × 1 = ___`:`Complete: ___ × 1 = ${n}`,resposta:n,calc:`${n}*1`,dica:"O número um é o elemento neutro da multiplicação: multiplicar por um não muda o número.",sim:[n+1,n-1,n*10,0],erro:`Multiplicar por 1 não muda nada: o resultado é ${n}.`}};
  const zero=()=>{const n=rnd(15,999),i=Math.random()<.5;return{enunciado:`Quanto é ${i?`${n} × 0`:`0 × ${n}`}?`,lac:i?`Complete: ${n} × 0 = ___`:`Complete: 0 × ${n} = ___`,resposta:0,calc:`${n}*0`,dica:"Qualquer número multiplicado por zero dá zero: não sobra nenhum grupo.",sim:[n,1,10,n+1],erro:`Qualquer número vezes zero é zero: o resultado é 0.`}};
  const PARES=[[2,5],[5,2],[4,25],[25,4],[5,20],[20,5],[2,50],[50,2]];
  const assoc=()=>{const [a,c]=umDe(PARES),b=rnd(3,19);return{enunciado:`Quanto é ${a} × ${b} × ${c}?`,lac:`Complete: (${a} × ${c}) × ${b} = ___ × ${b}`,resposta:a*b*c,calc:`${a}*${b}*${c}`,dica:"Troque a ordem e agrupe os fatores que formam um número redondo (propriedades comutativa e associativa): fica bem mais fácil.",sim:[a*b+c,a*b*c+b,a*c+b,a*b*c-c],erro:`${a} × ${c} = ${a*c}, e ${a*c} × ${b} = ${a*b*c}.`}};
  const assocL=()=>{const [a,c]=umDe(PARES),b=rnd(3,19);return{enunciado:`Complete: (${a} × ${c}) × ${b} = ___ × ${b}`,resposta:a*c,calc:`${a}*${c}`,dica:"Resolva primeiro o que está entre parênteses: é o grupo que forma um número redondo.",sim:[a+c,a*c*b,b,a*b],erro:`${a} × ${c} = ${a*c}, então a lacuna é ${a*c}.`}};
  const distD=()=>{const a=rnd(3,19),u=rnd(2,9);return{enunciado:`Quanto é ${a} × 10 + ${a} × ${u}?`,resposta:a*(10+u),calc:`${a}*10+${a}*${u}`,dica:"Esta soma é a decomposição de uma multiplicação (propriedade distributiva): junte os dois resultados.",sim:[a*10+u,a*10,a*u,a*(10+u)+a],erro:`${a} × 10 = ${a*10} e ${a} × ${u} = ${a*u}. Somando: ${a*(10+u)}. É o mesmo que ${a} × ${10+u}.`}};
  const distL=()=>{const a=rnd(3,19),u=rnd(2,9),b=10+u;return{enunciado:`Complete: ${a} × ${b} = ${a} × 10 + ${a} × ___`,resposta:u,calc:`${b}-10`,dica:"Decomponha o segundo fator em dez mais o que sobra: a lacuna é essa parte que sobra.",sim:[b,a,u+10,a*u],erro:`${b} = 10 + ${u}, então ${a} × ${b} = ${a} × 10 + ${a} × ${u}.`}};
  const distO=()=>{const a=rnd(12,99),u=rnd(2,9);return{enunciado:`Quanto é ${a} × 10 + ${a} × ${u}?`,resposta:a*(10+u),calc:`${a}*10+${a}*${u}`,dica:"Esta soma é a decomposição de uma multiplicação (propriedade distributiva): junte os dois resultados.",sim:[a*10+u,a*10,a*u,a*(10+u)+a],erro:`${a} × 10 = ${a*10} e ${a} × ${u} = ${a*u}. Somando: ${a*(10+u)}.`}};
  const SD="Resolva primeiro o que está entre parênteses; se não houver, a multiplicação vem antes da adição e da subtração.";
  const expr=(tx,calc,r,sim,erro)=>({enunciado:`Calcule: ${tx} = ?`,lac:`Complete: ${tx} = ___`,resposta:r,calc,dica:SD,sim,erro});
  const paren1=()=>{const a=rnd(2,15),b=rnd(2,15),c=rnd(2,9),r=(a+b)*c;return expr(`(${a} + ${b}) × ${c}`,`(${a}+${b})*${c}`,r,[a+b*c,a*c+b,r+c,r-c],`${a} + ${b} = ${a+b}, e ${a+b} × ${c} = ${r}.`)};
  const paren2=()=>{const b=rnd(8,30),c=rnd(2,b-2),a=rnd(2,9),r=a*(b-c);return expr(`${a} × (${b} − ${c})`,`${a}*(${b}-${c})`,r,[a*b-c,a*b,r+a,r-a],`${b} − ${c} = ${b-c}, e ${a} × ${b-c} = ${r}.`)};
  const prec1=()=>{const a=rnd(2,30),b=rnd(2,9),c=rnd(2,9),r=a+b*c;return expr(`${a} + ${b} × ${c}`,`${a}+${b}*${c}`,r,[(a+b)*c,a+b+c,r+b,r-c],`A multiplicação vem primeiro: ${b} × ${c} = ${b*c}, e ${a} + ${b*c} = ${r}.`)};
  const prec2=()=>{const b=rnd(2,9),c=rnd(2,9),a=b*c+rnd(2,40),r=a-b*c;return expr(`${a} − ${b} × ${c}`,`${a}-${b}*${c}`,r,[(a-b)*c,a-b-c,r+b,r+c],`A multiplicação vem primeiro: ${b} × ${c} = ${b*c}, e ${a} − ${b*c} = ${r}.`)};
  const desc=()=>{const a=rnd(6,25),b=rnd(3,12),p=a*b,pri=Math.random()<.5;return pri?{enunciado:`Qual é o valor de ☐? ☐ × ${b} = ${p}`,lac:`Complete: ___ × ${b} = ${p}`,resposta:a,calc:`${p}/${b}`,dica:"A divisão desfaz a multiplicação: o fator que falta é o produto dividido pelo outro fator.",sim:[p-b,p+b,b,a+1],erro:`☐ × ${b} = ${p}, então ☐ = ${p} ÷ ${b} = ${a}.`}:{enunciado:`Qual é o valor de ☐? ${b} × ☐ = ${p}`,lac:`Complete: ${b} × ___ = ${p}`,resposta:a,calc:`${p}/${b}`,dica:"A divisão desfaz a multiplicação: o fator que falta é o produto dividido pelo outro fator.",sim:[p-b,p+b,b,a+1],erro:`${b} × ☐ = ${p}, então ☐ = ${p} ÷ ${b} = ${a}.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    const mk=()=>{const k=umDe(nivel==="bronze"?[0,0,1]:nivel==="prata"?[0,1,2]:[1,2,3]),a=rnd(2,9),b=rnd(2,9),c=rnd(2,9);
      if(k===0)return[`${a} × ${b}`,a*b];if(k===1)return[`${a} × ${b} × ${c}`,a*b*c];if(k===2)return[`(${a} + ${b}) × ${c}`,(a+b)*c];return[`${a} + ${b} × ${c}`,a+b*c]};
    while(pares.length<4&&g++<300){const [ex,r]=mk();if(vd.has(String(r)))continue;vd.add(String(r));pares.push({e:`${ex} = ?`,d:String(r)})}
    return relac4("Ligue cada expressão ao seu resultado. Lembre: parênteses primeiro, depois multiplicação.",pares,"pm9",dica);
  }
  let pool;
  if(nivel==="bronze")pool=tipo==="lacuna"?[comut,comut,neutro,zero]:[comut,neutro,neutro,zero];
  else if(nivel==="prata")pool=tipo==="lacuna"?[comut,assocL,assocL,distL,distL]:[assoc,assoc,assoc,distD,distD,comut];
  else pool=tipo==="lacuna"?[paren1,paren2,prec1,prec2,desc,desc]:[paren1,paren2,prec1,prec2,desc,distO];
  return fecha4(tipo,umDe(pool)());
}

Object.assign(GER,{
  comprimento4:(d,tipo,nivel)=>montarComprimento4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  perimarea4:(d,tipo,nivel)=>montarPerimArea4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  multiplicacao4:(d,tipo,nivel)=>montarMultiplicacao4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  propmult4:(d,tipo,nivel)=>montarPropMult4(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
