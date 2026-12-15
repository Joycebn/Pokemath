/* Geradores do 4º ano — Lote C (fases 10 a 13): Dividir, Multiplicar e dividir (com calculadora), Massa e capacidade, Tempo e temperatura.
   Mesmo formato dos Lotes A e B (js/motor/geradores4.js e geradores4b.js): cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Níveis: bronze = ideia e números pequenos · prata = procedimento completo · ouro = problemas de 2 passos e pegadinhas.
   Toda questão de conta traz `calc` (a expressão que dá a resposta): os testes recalculam por ela. As respostas são sempre inteiros de 0 a 99999.
   As dicas nunca trazem números (para não entregar a resposta). Desenhos novos (calculadora, termômetro, frasco, balança) saem em `visual`. */

/* ---------- 10. Dividir ---------- */
const COISAS_C4=[["🍬","balas"],["🍪","biscoitos"],["⚽","bolas"],["🍎","maçãs"]];
function montarDivisao4(d,tipo,nivel){
  const dica="Dividir é repartir em partes iguais ou ver quantas vezes um número cabe em outro. Use a tabuada ao contrário. Na conta com resto, o resto é sempre menor que o divisor.";
  const reparte=()=>{const p=rnd(2,5),q=rnd(2,9),t=p*q,[em,nm]=umDe(COISAS_C4);
    return{enunciado:`Repartindo ${t} ${nm} igualmente em ${p} pratos, ${nm==="biscoitos"?"quantos":"quantas"} ${nm} ficam em cada prato?`,u:nm,resposta:q,calc:`${t}/${p}`,visual:{tipo:"reparte",emoji:em,total:t,pratos:p},dica,sim:[p,t,q+1,q-1],erro:`${t} ÷ ${p} = ${q}, porque ${p} × ${q} = ${t}: cada prato fica com ${q}.`}};
  const cabe=()=>{const b=rnd(2,5),q=rnd(2,9),a=b*q;
    return{enunciado:`Quantas vezes o ${b} cabe no ${a}?`,lac:`Complete: ${a} ÷ ${b} = ___`,resposta:q,calc:`${a}/${b}`,dica,sim:[b,a,q+1,q-1],erro:`O ${b} cabe ${q} vezes no ${a}, porque ${b} × ${q} = ${a}.`}};
  const exata=()=>{const b=rnd(2,5),q=rnd(2,10),a=b*q;
    return{enunciado:`Quanto é ${a} ÷ ${b}?`,lac:`Complete: ${a} ÷ ${b} = ___`,resposta:q,calc:`${a}/${b}`,dica,sim:[b,a-b,q+1,q-1],erro:`${a} ÷ ${b} = ${q}, porque ${b} × ${q} = ${a}.`}};
  const grupos=()=>{const b=rnd(2,5),q=rnd(2,9),a=b*q;
    return{enunciado:`Com ${a} figurinhas, quantos grupos de ${b} figurinhas posso formar?`,u:"grupos",resposta:q,calc:`${a}/${b}`,dica,sim:[b,a,q+1,q-1],erro:`${a} ÷ ${b} = ${q} grupos, porque ${b} × ${q} = ${a}.`}};
  const alg=()=>{const b=rnd(2,9),q=rnd(12,Math.min(999,Math.floor(9999/b))),a=b*q;
    return{enunciado:`Quanto é ${a} ÷ ${b}?`,lac:`Complete: ${a} ÷ ${b} = ___`,resposta:q,calc:`${a}/${b}`,dica,sim:[q+1,q-1,q+10,q-10,Math.floor(q/10)],erro:`${a} ÷ ${b} = ${q}, porque ${q} × ${b} = ${a}.`}};
  const resto=(qual)=>{const b=rnd(2,9),q=rnd(5,99),r=rnd(1,b-1),a=b*q+r;
    return qual==="q"
      ?{enunciado:`Na divisão ${a} ÷ ${b}, qual é o quociente?`,lac:`Complete: na divisão ${a} ÷ ${b}, o quociente é ___`,resposta:q,calc:`Math.floor(${a}/${b})`,dica,sim:[q+1,q-1,r,b],erro:`${b} × ${q} = ${b*q} e ${a} − ${b*q} = ${r}: o quociente é ${q} e sobram ${r}.`}
      :{enunciado:`Na divisão ${a} ÷ ${b}, qual é o resto?`,lac:`Complete: na divisão ${a} ÷ ${b}, o resto é ___`,resposta:r,calc:`${a}%${b}`,dica,sim:[q,b,r+1,b-r].filter(x=>x!==r),erro:`${b} × ${q} = ${b*q} e ${a} − ${b*q} = ${r}: o resto é ${r}, sempre menor que o divisor.`}};
  const caixas=()=>{const b=rnd(3,9),q=rnd(5,60),r=rnd(1,b-1),a=b*q+r;
    return{enunciado:`Há ${a} lápis para guardar em caixas de ${b} lápis cada. Quantas caixas completas dá para formar?`,u:"caixas",resposta:q,calc:`Math.floor(${a}/${b})`,dica,sim:[q+1,q-1,r,b],erro:`${a} ÷ ${b} dá ${q} e sobram ${r}: são ${q} caixas completas.`}};
  const dois=()=>{const t=rnd(2,5),al=rnd(12,30),tot=t*al,ks=[2,3,4,5,6,8,9].filter(k=>tot%k===0&&tot/k!==al),k=umDe(ks.length?ks:[2]),q=tot/k;if(!ks.length)return dois();
    return{enunciado:`Uma escola tem ${t} turmas com ${al} alunos cada. Dividindo todos igualmente em ${k} times, quantos alunos ficam em cada time?`,u:"alunos",resposta:q,calc:`${t}*${al}/${k}`,dica:"Primeiro descubra quantos alunos há ao todo (multiplicação); depois reparta em partes iguais (divisão).",sim:[tot,al,q+1,q-1],erro:`${t} × ${al} = ${tot} alunos e ${tot} ÷ ${k} = ${q} em cada time.`}};
  const dividendo=()=>{const b=rnd(3,9),q=rnd(10,99),r=rnd(1,b-1);
    return{enunciado:`Em uma divisão, o divisor é ${b}, o quociente é ${q} e o resto é ${r}. Qual é o dividendo?`,lac:`Complete: dividendo = ${b} × ${q} + ${r} = ___`,resposta:b*q+r,calc:`${b}*${q}+${r}`,dica:"Para conferir uma divisão, multiplique o quociente pelo divisor e some o resto: você volta ao dividendo.",sim:[b*q,q+r,b*q-r,b+q+r],erro:`${b} × ${q} = ${b*q} e ${b*q} + ${r} = ${b*q+r}: o dividendo é ${b*q+r}.`}};
  const sobra=()=>{const b=rnd(6,9),q=rnd(5,20),r=rnd(1,b-1),a=b*q+r;
    return{enunciado:`Para guardar ${a} ovos em caixas de ${b} ovos, quantos ovos sobram sem caixa?`,u:"ovos",resposta:r,calc:`${a}%${b}`,dica:dica,sim:[q,b,r+1,b-r].filter(x=>x!==r),erro:`${a} ÷ ${b} dá ${q} e sobram ${r} ovos.`}};
  const viagens=()=>{const c=umDe([4,5,6,8]),q=rnd(6,15),r=rnd(1,c-1),p=c*q+r;
    return{enunciado:`${p} pessoas vão viajar em carros de ${c} lugares. De quantos carros elas precisam, no mínimo?`,u:"carros",resposta:q+1,calc:`Math.ceil(${p}/${c})`,dica:"Se sobrar gente na divisão, ainda é preciso mais um carro para levar quem sobrou.",sim:[q,q+2,r,c],erro:`${p} ÷ ${c} dá ${q} e sobram ${r} pessoas: precisa de mais 1 carro, são ${q+1}.`}};
  /* divisor de DOIS algarismos (livro, U5 p. 139–144: 216 ÷ 18, 900 ÷ 12) */
  const dica2="Com divisor de dois algarismos, faça a tabuadinha do divisor ao lado: veja quantas vezes ele cabe, multiplique, subtraia e baixe o próximo algarismo.";
  const alg2=()=>{const b=rnd(11,29),q=rnd(11,Math.min(99,Math.floor(9999/b))),a=b*q;
    return{enunciado:`Quanto é ${a} ÷ ${b}?`,lac:`Complete: ${a} ÷ ${b} = ___`,resposta:q,calc:`${a}/${b}`,dica:dica2,sim:[q+1,q-1,q+10,q-10,Math.floor(q/10)],erro:`${a} ÷ ${b} = ${q}, porque ${q} × ${b} = ${a}.`}};
  const resto2=()=>{const b=rnd(11,25),q=rnd(11,60),r=rnd(1,b-1),a=b*q+r,qual=Math.random()<.5;
    return qual?{enunciado:`Na divisão ${a} ÷ ${b}, qual é o quociente?`,lac:`Complete: na divisão ${a} ÷ ${b}, o quociente é ___`,resposta:q,calc:`Math.floor(${a}/${b})`,dica:dica2,sim:[q+1,q-1,r,b],erro:`${b} × ${q} = ${b*q} e ${a} − ${b*q} = ${r}: o quociente é ${q} e sobram ${r}.`}
      :{enunciado:`Na divisão ${a} ÷ ${b}, qual é o resto?`,lac:`Complete: na divisão ${a} ÷ ${b}, o resto é ___`,resposta:r,calc:`${a}%${b}`,dica:dica2,sim:[q,b,r+1,b-r].filter(x=>x!==r),erro:`${b} × ${q} = ${b*q} e ${a} − ${b*q} = ${r}: o resto é ${r}, menor que o divisor.`}};
  const turmas=()=>{const b=umDe([12,15,18,20,24,25]),q=rnd(8,30),a=b*q;
    return{enunciado:`Uma escola tem ${a} alunos e vai formar turmas de ${b} alunos. Quantas turmas serão formadas?`,u:"turmas",resposta:q,calc:`${a}/${b}`,dica:dica2,sim:[q+1,q-1,b,q*2],erro:`${a} ÷ ${b} = ${q}, porque ${q} × ${b} = ${a}: são ${q} turmas.`}};
  const mochilas=()=>{const b=umDe([12,15,16,24,25]),q=rnd(15,80),a=b*q;
    return{enunciado:`O preço de ${b} mochilas iguais é ${a} reais. Qual é o preço de cada mochila, em reais?`,u:"reais",resposta:q,calc:`${a}/${b}`,dica:dica2,sim:[q+1,q-1,q+10,a-b],erro:`${a} ÷ ${b} = ${q}: cada mochila custa ${q} reais.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    while(pares.length<4&&g++<300){
      const b=nivel==="bronze"?rnd(2,5):(nivel==="ouro"?rnd(11,19):rnd(2,9)),q=nivel==="bronze"?rnd(2,10):nivel==="prata"?rnd(12,99):rnd(11,60),a=b*q;
      if(vd.has(String(q)))continue;vd.add(String(q));pares.push({e:`${a} ÷ ${b} = ?`,d:String(q)});
    }
    return relac4("Ligue cada divisão ao seu resultado.",pares,"d10",dica);
  }
  let pool;
  if(nivel==="bronze")pool=[reparte,cabe,exata,grupos];
  else if(nivel==="prata")pool=[alg,alg2,alg2,()=>resto("q"),resto2,caixas];
  else pool=[dois,dividendo,sobra,viagens,turmas,mochilas,resto2];
  return fecha4(tipo,umDe(pool)());
}

/* ---------- 11. Multiplicar e dividir (calculadora) ---------- */
function montarMultDiv4(d,tipo,nivel){
  const dica="A multiplicação e a divisão são operações inversas: uma desfaz a outra. Na calculadora, confira o resultado fazendo uma estimativa com números redondos. Resolva primeiro os parênteses; depois multiplicação e divisão, da esquerda para a direita, e só então somas e subtrações.";
  const inv1=()=>{const a=rnd(2,9),b=rnd(2,9);return{enunciado:`Se ${a} × ${b} = ${a*b}, quanto é ${a*b} ÷ ${b}?`,lac:`Complete: se ${a} × ${b} = ${a*b}, então ${a*b} ÷ ${b} = ___`,resposta:a,calc:`${a*b}/${b}`,dica,sim:[b,a*b,a+1,a-1],erro:`A divisão desfaz a multiplicação: ${a*b} ÷ ${b} = ${a}.`}};
  const fam=()=>{const a=rnd(3,9),b=rnd(3,9);while(a===b)return fam();return{enunciado:`Quanto é ${a*b} ÷ ${a}?`,lac:`Complete: ${a*b} ÷ ${a} = ___`,resposta:b,calc:`${a*b}/${a}`,dica,sim:[a,a*b,b+1,b-1],erro:`${a} × ${b} = ${a*b}, então ${a*b} ÷ ${a} = ${b}.`}};
  const falta=()=>{const a=rnd(3,9),b=rnd(3,9);return{enunciado:`Qual é o valor de ☐? ${a} × ☐ = ${a*b}`,lac:`Complete: ${a} × ___ = ${a*b}`,resposta:b,calc:`${a*b}/${a}`,dica,sim:[a,a*b,b+1,b-1],erro:`Para achar o fator que falta, divida: ${a*b} ÷ ${a} = ${b}.`}};
  const visorMul=()=>{const a=rnd(120,999),b=rnd(11,99);return{enunciado:`Na calculadora, Lia digitou ${a} × ${b} e apertou a tecla =. Que número apareceu no visor?`,lac:`Complete: ${a} × ${b} = ___ (resultado no visor)`,resposta:a*b,calc:`${a}*${b}`,visual:{tipo:"calc",visor:"0"},dica,sim:[a+b,a*b+a,a*b-b,a*b+10],erro:`${a} × ${b} = ${a*b}: esse é o número que aparece no visor.`}};
  const visorDiv=()=>{const b=rnd(11,60),q=rnd(12,99),a=b*q;return{enunciado:`Na calculadora, Lia digitou ${a} ÷ ${b} e apertou a tecla =. Que número apareceu no visor?`,lac:`Complete: ${a} ÷ ${b} = ___ (resultado no visor)`,resposta:q,calc:`${a}/${b}`,visual:{tipo:"calc",visor:"0"},dica,sim:[b,q+1,q-1,q+10],erro:`${a} ÷ ${b} = ${q}, porque ${q} × ${b} = ${a}.`}};
  const quebrada=()=>{
    for(;;){
      const dg=rnd(2,9),N=umDe([dg*11,dg*10+rnd(0,9),rnd(1,9)*100+dg*10+rnd(0,9),dg*100+rnd(10,99)]),k=rnd(1,9),M=N+k;
      if(String(M).includes(String(dg))||String(k).includes(String(dg)))continue;
      return{enunciado:`A tecla do ${dg} da calculadora está quebrada. Para aparecer ${N} no visor, Lia digitou ${M} − ___ . Qual número ela digitou depois do sinal de menos?`,lac:`Complete: a tecla ${dg} quebrou; ${M} − ___ = ${N}`,resposta:k,calc:`${M}-${N}`,visual:{tipo:"calc",visor:String(N),quebrada:String(dg)},dica:"Troque a tecla quebrada por uma conta com as teclas que funcionam: o número que falta é a diferença entre os dois números.",sim:[N,M,k+1,k-1].filter(x=>x>=0),erro:`${M} − ${k} = ${N}. Assim ela não usa a tecla ${dg}.`};
    }};
  const estimar=()=>{const h=rnd(3,9)*100,a=h-rnd(1,4),b=rnd(2,9);return{enunciado:`Para estimar ${a} × ${b}, Lia arredondou ${a} para ${h}. Quanto é ${h} × ${b}?`,lac:`Complete: ${h} × ${b} = ___ (estimativa de ${a} × ${b})`,resposta:h*b,calc:`${h}*${b}`,dica:"Arredondar para um número redondo deixa a conta fácil de fazer de cabeça. A estimativa fica perto do resultado exato.",sim:[a*b,h+b,h*b+b,h*b-b],erro:`${h} × ${b} = ${h*b}: a estimativa fica bem perto do resultado exato.`}};
  const desc=()=>{const b=rnd(3,12),q=rnd(6,25),p=b*q;return Math.random()<.5
    ?{enunciado:`Qual é o valor de ☐? ☐ × ${b} = ${p}`,lac:`Complete: ___ × ${b} = ${p}`,resposta:q,calc:`${p}/${b}`,dica,sim:[b,p,q+1,q-1],erro:`A divisão desfaz a multiplicação: ${p} ÷ ${b} = ${q}.`}
    :{enunciado:`Qual é o valor de ☐? ☐ ÷ ${b} = ${q}`,lac:`Complete: ___ ÷ ${b} = ${q}`,resposta:p,calc:`${q}*${b}`,dica,sim:[q,b,p+b,p-b],erro:`A multiplicação desfaz a divisão: ${q} × ${b} = ${p}.`}};
  const SX="Resolva primeiro os parênteses; depois as multiplicações e divisões, na ordem em que aparecem (da esquerda para a direita); por último as somas e subtrações, também na ordem em que aparecem.";
  const expr=(tx,calc,r,sim,erro)=>({enunciado:`Calcule: ${tx} = ?`,lac:`Complete: ${tx} = ___`,resposta:r,calc,dica:SX,sim,erro});
  const e1=()=>{const e=rnd(2,6),f=rnd(2,9),dd=e*f,b=rnd(2,9),c=rnd(2,9),a=rnd(10,40),r=a+b*c-f;
    return expr(`${a} + ${b} × ${c} − ${dd} ÷ ${e}`,`${a}+${b}*${c}-${dd}/${e}`,r,[(a+b)*c-f,a+b*c-dd,r+f,r-f],`${b} × ${c} = ${b*c} e ${dd} ÷ ${e} = ${f}; então ${a} + ${b*c} − ${f} = ${r}.`)};
  const e2=()=>{const c=rnd(2,6),k=rnd(3,9),s=c*k,a=rnd(2,s-1),b=s-a,dd=rnd(2,9),r=k*dd;
    return expr(`(${a} + ${b}) ÷ ${c} × ${dd}`,`(${a}+${b})/${c}*${dd}`,r,[a+b/c*dd|0,s,r+dd,r-dd],`${a} + ${b} = ${s}; ${s} ÷ ${c} = ${k}; ${k} × ${dd} = ${r}.`)};
  const e3=()=>{const c=rnd(2,6),k=rnd(2,9),a=c*rnd(2,9),b=rnd(2,9),dd=rnd(5,30);while((a*b)%c)return e3();const m=a*b/c,r=m+dd;
    return expr(`${a} × ${b} ÷ ${c} + ${dd}`,`${a}*${b}/${c}+${dd}`,r,[a*b/c*dd|0,a*b+dd,r+dd,m],`${a} × ${b} = ${a*b}; ${a*b} ÷ ${c} = ${m}; ${m} + ${dd} = ${r}.`)};
  /* × e ÷ têm a mesma força: na ordem em que aparecem (24 ÷ 4 × 2 = 6 × 2 = 12, e não 24 ÷ 8 = 3) */
  const e4=()=>{const b=rnd(2,6),k=rnd(2,9),a=b*k,c=rnd(2,9),r=k*c,err=a%(b*c)===0?a/(b*c):k+c;
    return expr(`${a} ÷ ${b} × ${c}`,`${a}/${b}*${c}`,r,[err,k+c,r+c,r-c,a*c],`Na ordem em que aparecem: ${a} ÷ ${b} = ${k} e depois ${k} × ${c} = ${r}. Fazer o × antes (${b} × ${c}) dá errado.`)};
  const caixasP=()=>{for(;;){const c=rnd(2,6),p=rnd(3,9),b=rnd(4,9),k=rnd(2,12),tot=c*p*b;if(tot%k||tot/k<2)continue;
    return{enunciado:`Uma caixa tem ${p} pacotes de ${b} balas. ${c} caixas são repartidas igualmente entre ${k} crianças. Quantas balas cada criança recebe?`,u:"balas",resposta:tot/k,calc:`${c}*${p}*${b}/${k}`,dica:"Descubra o total de balas (multiplicações) e depois reparta em partes iguais (divisão).",sim:[tot,p*b,tot/k+1,tot/k-1],erro:`${c} × ${p} × ${b} = ${tot} balas e ${tot} ÷ ${k} = ${tot/k} para cada criança.`}}};
  const troco=()=>{const n=rnd(2,9),pr=rnd(3,12),nota=umDe([50,100]);if(n*pr>=nota)return troco();return{enunciado:`Ana comprou ${n} cadernos de R$ ${pr} cada e pagou com uma nota de R$ ${nota}. Quantos reais recebeu de troco?`,u:"reais",resposta:nota-n*pr,calc:`${nota}-${n}*${pr}`,dica:"Primeiro calcule quanto custaram os cadernos (multiplicação); depois subtraia do valor pago.",sim:[n*pr,nota,nota-n*pr+pr,nota-n*pr-pr],erro:`${n} × ${pr} = ${n*pr} e ${nota} − ${n*pr} = ${nota-n*pr} de troco.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    while(pares.length<4&&g++<300){
      const a=rnd(2,9),b=rnd(2,9),p=a*b;let e,r;
      if(nivel==="bronze"){e=`${p} ÷ ${b} = ?`;r=a}
      else if(nivel==="prata"){const q=rnd(12,60),bb=rnd(11,30);e=`${q*bb} ÷ ${bb} = ?`;r=q}
      else{const c=rnd(2,9);e=umDe([`(${a} + ${b}) × ${c} = ?`,`${a} + ${b} × ${c} = ?`]);r=e.startsWith("(")?(a+b)*c:a+b*c}
      if(vd.has(String(r)))continue;vd.add(String(r));pares.push({e,d:String(r)});
    }
    return relac4(nivel==="ouro"?"Ligue cada expressão ao seu resultado. Lembre: parênteses primeiro, depois multiplicação.":"Ligue cada divisão ao seu resultado. Lembre: a divisão desfaz a multiplicação.",pares,"md11",dica);
  }
  let pool;
  if(nivel==="bronze")pool=[inv1,inv1,fam,falta];
  else if(nivel==="prata")pool=[visorMul,visorDiv,quebrada,quebrada,estimar,desc];
  else pool=[e1,e2,e3,e4,e4,caixasP,troco];
  return fecha4(tipo,umDe(pool)());
}

/* ---------- 12. Massa e capacidade ---------- */
const FM_C4={mg:1,g:1000,kg:1000000,t:1000000000},FC_C4={mL:1,L:1000};
const NOME_M4={mg:"miligramas",g:"gramas",kg:"quilogramas",t:"toneladas",mL:"mililitros",L:"litros"};
function montarMassaCap4(d,tipo,nivel){
  const dica="Quilo (kg) tem 1000 gramas (g); tonelada (t) tem 1000 quilos; litro (L) tem 1000 mililitros (mL). Para passar para uma unidade menor, multiplique; para uma maior, divida.";
  const F=u=>FM_C4[u]||FC_C4[u];
  const conv=(u1,u2,n)=>{const f1=F(u1),f2=F(u2),r=n*f1/f2,calc=f1>=f2?`${n}*${f1/f2}`:`${n}/${f2/f1}`;
    return{enunciado:`Quantos ${NOME_M4[u2]} há em ${n} ${u1}?`,lac:`Complete: ${n} ${u1} = ___ ${u2}`,resposta:r,calc,dica,sim:[n,n*10,r*10,Math.floor(r/10),r+1].filter(x=>x!==r),erro:`${n} ${u1} = ${r} ${u2}, porque ${f1>=f2?`1 ${u1} tem ${f1/f2} ${u2}: ${n} × ${f1/f2} = ${r}`:`${f2/f1} ${u1} formam 1 ${u2}: ${n} ÷ ${f2/f1} = ${r}`}.`}};
  const PB=[["kg","g"],["L","mL"],["t","kg"]],PP=[["kg","g"],["L","mL"],["t","kg"],["g","kg"],["mL","L"],["kg","t"]];
  const convB=()=>{const [a,b]=umDe(PB);return conv(a,b,rnd(2,9))};
  const convP=()=>{const [a,b]=umDe(PP);return F(a)>=F(b)?conv(a,b,rnd(11,99)):conv(a,b,rnd(2,99)*(F(b)/F(a)))};
  const metade=()=>{const [u1,u2,nm]=umDe([["kg","g","quilo"],["L","mL","litro"]]);return{enunciado:`Meio ${nm} tem quantos ${NOME_M4[u2]}?`,lac:`Complete: meio ${nm} = ___ ${u2}`,resposta:500,calc:"1000/2",dica,sim:[50,250,1000,5000],erro:`1 ${u1} tem 1000 ${u2}; a metade é 500 ${u2}.`}};
  const frasco=()=>{const ml=rnd(1,9)*100;return{enunciado:"Quantos mililitros de suco há no frasco?",lac:"Olhe o frasco: há ___ mL de suco.",resposta:ml,calc:`${ml}`,visual:{tipo:"frasco",ml,max:1000},dica:"Leia onde o nível do líquido chega na escala: cada risco grande vale 100 mL.",sim:[ml+100,ml-100,ml*10,ml/10].filter(x=>x>0),erro:`O nível do suco chega em ${ml} mL.`}};
  const balanca=()=>{const g=rnd(1,9)*100;return{enunciado:"Quantos gramas a balança está marcando?",lac:"Olhe a balança: ela marca ___ g.",resposta:g,calc:`${g}`,visual:{tipo:"balanca",g,max:1000},dica:"Leia onde o ponteiro aponta: cada risco grande vale 100 g.",sim:[g+100,g-100,g*10,g/10].filter(x=>x>0),erro:`O ponteiro aponta ${g} g.`}};
  const comp=()=>{if(Math.random()<.5){const a=rnd(2,9),b=rnd(1,9)*100;return{enunciado:`Quantos gramas há em ${a} kg e ${b} g?`,lac:`Complete: ${a} kg e ${b} g = ___ g`,resposta:a*1000+b,calc:`${a}*1000+${b}`,dica:"Passe a parte maior para a unidade menor e some o que sobrou.",sim:[a*100+b,a+b,a*1000,a*1000-b],erro:`${a} kg = ${a*1000} g e ${a*1000} + ${b} = ${a*1000+b} g.`}}
    const a=rnd(2,9),b=rnd(1,9)*50;return{enunciado:`Quantos mililitros há em ${a} L e ${b} mL?`,lac:`Complete: ${a} L e ${b} mL = ___ mL`,resposta:a*1000+b,calc:`${a}*1000+${b}`,dica:"Passe a parte maior para a unidade menor e some o que sobrou.",sim:[a*100+b,a+b,a*1000,a*1000-b],erro:`${a} L = ${a*1000} mL e ${a*1000} + ${b} = ${a*1000+b} mL.`}};
  const receita=()=>{const a=rnd(2,5),b=rnd(1,9)*100,c=rnd(1,9)*50;return{enunciado:`Uma receita leva ${a} kg e ${b} g de farinha. Já foram usados ${c} g. Quantos gramas ainda restam?`,u:"g",resposta:a*1000+b-c,calc:`${a}*1000+${b}-${c}`,dica:"Deixe tudo na mesma unidade (gramas) antes de subtrair.",sim:[a*1000-c,a*1000+b,a*1000+b+c,a*100+b-c],erro:`${a} kg e ${b} g = ${a*1000+b} g e ${a*1000+b} − ${c} = ${a*1000+b-c} g.`}};
  const copos=()=>{const c=umDe([200,250,500]),ml=rnd(2,9),n=ml*1000/c;return{enunciado:`Uma jarra tem ${ml} L de suco. Cada copo leva ${c} mL. Quantos copos dá para encher?`,u:"copos",resposta:n,calc:`${ml}*1000/${c}`,dica:"Passe os litros para mililitros e depois veja quantas vezes o copo cabe.",sim:[ml,c,n+1,n-1],erro:`${ml} L = ${ml*1000} mL e ${ml*1000} ÷ ${c} = ${n} copos.`}};
  const caminhao=()=>{const a=rnd(2,9),b=rnd(1,9)*250;if(b>=a*1000)return caminhao();return{enunciado:`Um caminhão pode levar ${a} t. Já foram carregados ${b} kg. Quantos quilogramas ainda cabem?`,u:"kg",resposta:a*1000-b,calc:`${a}*1000-${b}`,dica:"Passe as toneladas para quilogramas antes de subtrair.",sim:[a*1000+b,a-b>0?a-b:b,a*100-b,a*1000-b+100],erro:`${a} t = ${a*1000} kg e ${a*1000} − ${b} = ${a*1000-b} kg.`}};
  const miligr=()=>{const n=rnd(2,9);return{enunciado:`Quantos miligramas há em ${n} g?`,lac:`Complete: ${n} g = ___ mg`,resposta:n*1000,calc:`${n}*1000`,dica:"Um grama tem mil miligramas: para a unidade menor, multiplique.",sim:[n*100,n*10,n,n*1000+100],erro:`1 g tem 1000 mg: ${n} × 1000 = ${n*1000} mg.`}};
  if(tipo==="relacionar"){
    const pares=[],vd=new Set();let g=0;
    while(pares.length<4&&g++<300){
      const [a,b]=umDe(nivel==="bronze"?PB:PP.slice(0,3)),n=nivel==="bronze"?rnd(2,9):rnd(2,40),r=n*F(a)/F(b),e=`${n} ${a}`,dd=`${r} ${b}`;
      if(vd.has(dd)||vd.has(e))continue;vd.add(dd);vd.add(e);pares.push({e,d:dd});
    }
    return relac4("Ligue cada medida à mesma medida em outra unidade.",pares,"m12",dica);
  }
  let pool;
  if(nivel==="bronze")pool=[convB,convB,metade,frasco,balanca];
  else if(nivel==="prata")pool=[convP,convP,comp,comp,frasco,balanca];
  else pool=[receita,copos,caminhao,miligr,comp];
  return fecha4(tipo,umDe(pool)());
}

/* ---------- 13. Tempo e temperatura ---------- */
function montarTempoTemp4(d,tipo,nivel){
  const dica="Uma hora tem 60 minutos e um minuto tem 60 segundos. O dia tem 24 horas, a semana tem 7 dias e o ano tem 12 meses. No termômetro, leia onde a coluna vermelha para na escala, em graus Celsius (°C).";
  const horasMin=()=>{const h=rnd(2,6);return{enunciado:`Quantos minutos há em ${h} horas? (1 h = 60 min)`,lac:`Complete: ${h} h = ___ min (1 h = 60 min)`,resposta:h*60,calc:`${h}*60`,dica,sim:[h*10,h*100,h+60,h*60+60],erro:`1 hora tem 60 minutos: ${h} × 60 = ${h*60} minutos.`}};
  const minSeg=()=>{const m=rnd(2,9);return{enunciado:`Quantos segundos há em ${m} minutos? (1 min = 60 s)`,lac:`Complete: ${m} min = ___ s (1 min = 60 s)`,resposta:m*60,calc:`${m}*60`,dica,sim:[m*10,m*100,m+60,m*60+60],erro:`1 minuto tem 60 segundos: ${m} × 60 = ${m*60} segundos.`}};
  const minHoras=()=>{const h=rnd(2,9);return{enunciado:`Quantas horas há em ${h*60} minutos? (1 h = 60 min)`,lac:`Complete: ${h*60} min = ___ h (1 h = 60 min)`,resposta:h,calc:`${h*60}/60`,dica,sim:[h*10,h+1,h-1,60],erro:`${h*60} ÷ 60 = ${h}: são ${h} horas.`}};
  const semanas=()=>{const s=rnd(2,9);return{enunciado:`Quantos dias há em ${s} semanas?`,lac:`Complete: ${s} semanas = ___ dias`,resposta:s*7,calc:`${s}*7`,dica,sim:[s+7,s*10,s*7+1,s*7-1],erro:`1 semana tem 7 dias: ${s} × 7 = ${s*7} dias.`}};
  const diaH=()=>{const d2=rnd(2,4);return{enunciado:`Quantas horas há em ${d2} dias? (1 dia = 24 h)`,lac:`Complete: ${d2} dias = ___ h (1 dia = 24 h)`,resposta:d2*24,calc:`${d2}*24`,dica,sim:[d2*20,d2*12,d2*24+24,d2+24],erro:`1 dia tem 24 horas: ${d2} × 24 = ${d2*24} horas.`}};
  const anos=()=>{const a=rnd(2,9);return{enunciado:`Quantos meses há em ${a} anos? (1 ano = 12 meses)`,lac:`Complete: ${a} anos = ___ meses (1 ano = 12 meses)`,resposta:a*12,calc:`${a}*12`,dica,sim:[a*10,a+12,a*12+12,a*12-12],erro:`1 ano tem 12 meses: ${a} × 12 = ${a*12} meses.`}};
  const faltaHora=()=>{const h=rnd(1,12),m=umDe([10,15,20,25,35,40,45,50]);return{enunciado:"Quantos minutos faltam para o relógio completar a próxima hora?",lac:"Olhe o relógio: faltam ___ minutos para a próxima hora.",resposta:60-m,calc:`60-${m}`,visual:{tipo:"relogio",h,m},dica:"Veja quantos minutos o ponteiro grande já passou da hora e complete até 60.",sim:[m,m+5,m-5,30].filter(x=>x>0&&x!==60-m),erro:`O ponteiro grande está no ${m/5}; faltam 60 − ${m} = ${60-m} minutos.`}};
  const termo=(max)=>{const t=umDe(Array.from({length:Math.floor(max/5)},(_,i)=>(i+1)*5));return{enunciado:"Quantos graus Celsius o termômetro está marcando?",lac:"Olhe o termômetro: ele marca ___ °C.",resposta:t,calc:`${t}`,visual:{tipo:"termometro",t},dica:"Leia onde a coluna vermelha termina: cada risco grande vale 10 °C e o risco do meio vale 5 °C.",sim:[t+5,t-5,t+10,t-10].filter(x=>x>0),erro:`A coluna vermelha termina em ${t} °C.`}};
  const duraMin=()=>{const h=rnd(8,20),a=umDe([0,5,10,15,20]),b=a+umDe([10,15,25,30,35]);if(b>=60)return duraMin();return{enunciado:`Uma aula começou às ${h}h${String(a).padStart(2,"0")} e terminou às ${h}h${String(b).padStart(2,"0")}. Quantos minutos durou?`,u:"minutos",resposta:b-a,calc:`${b}-${a}`,dica:"Como a hora é a mesma, subtraia só os minutos: final menos o começo.",sim:[b+a,b,a,b-a+10],erro:`${b} − ${a} = ${b-a} minutos.`}};
  const duraH=()=>{const h=rnd(6,14),n=rnd(2,6);return{enunciado:`O passeio começou às ${h}h e terminou às ${h+n}h. Quantas horas durou?`,u:"horas",resposta:n,calc:`${h+n}-${h}`,dica:"Subtraia a hora do começo da hora do fim.",sim:[h,h+n,n+1,n-1].filter(x=>x>0&&x!==n),erro:`${h+n} − ${h} = ${n} horas.`}};
  const filme=()=>{const h=rnd(1,3),m=umDe([10,15,20,30,40,45]);return{enunciado:`Um filme dura ${h} h e ${m} min. Quantos minutos ele dura? (1 h = 60 min)`,lac:`Complete: ${h} h e ${m} min = ___ min (1 h = 60 min)`,resposta:h*60+m,calc:`${h}*60+${m}`,dica:"Passe as horas para minutos (multiplique por 60) e some os minutos que sobraram.",sim:[h*60,h+m,h*100+m,h*60-m],erro:`${h} h = ${h*60} min e ${h*60} + ${m} = ${h*60+m} minutos.`}};
  const viagem=()=>{const h1=rnd(6,9),m1=umDe([10,20,30,40,50]),h2=h1+rnd(1,3),m2=umDe([5,15,25,35,45]);const r=(h2*60+m2)-(h1*60+m1);if(r<=0)return viagem();
    return{enunciado:`Ana saiu às ${h1}h${m1} e chegou às ${h2}h${String(m2).padStart(2,"0")}. Quantos minutos durou a viagem? (1 h = 60 min)`,u:"minutos",resposta:r,calc:`(${h2}*60+${m2})-(${h1}*60+${m1})`,dica:"Passe os dois horários para minutos (horas × 60 + minutos) e subtraia.",sim:[r+60,r-10,r+10,m2-m1>0?m2-m1:m1],erro:`${h2}h${m2} = ${h2*60+m2} min e ${h1}h${m1} = ${h1*60+m1} min; a diferença é ${r} minutos.`}};
  const subiu=()=>{const a=rnd(12,24),b=a+rnd(4,14);return{enunciado:`De manhã o termômetro marcava ${a} °C e à tarde marcava ${b} °C. Quantos graus a temperatura subiu?`,u:"graus",resposta:b-a,calc:`${b}-${a}`,dica:"A variação é a diferença: a maior temperatura menos a menor.",sim:[b+a,a,b,b-a+1].filter(x=>x!==b-a),erro:`${b} − ${a} = ${b-a} graus.`}};
  const caiu=()=>{const a=rnd(28,38),b=a-rnd(4,9),c=rnd(2,6);return{enunciado:`A temperatura caiu de ${a} °C para ${b} °C e, depois, caiu mais ${c} °C. Qual é a temperatura final em °C?`,u:"°C",resposta:b-c,calc:`${b}-${c}`,dica:"Parta da temperatura em que ela já estava depois da primeira queda e desça mais.",sim:[a-c,a-b,b+c,b-c+1],erro:`Depois da primeira queda ficou em ${b} °C; ${b} − ${c} = ${b-c} °C.`}};
  const obra=()=>{const s=rnd(2,6),dd=rnd(1,6);return{enunciado:`Uma obra dura ${s} semanas e ${dd} ${dd===1?"dia":"dias"}. Quantos dias ela dura?`,u:"dias",resposta:s*7+dd,calc:`${s}*7+${dd}`,dica:"Passe as semanas para dias (multiplique por 7) e some os dias que sobraram.",sim:[s+dd,s*7,s*10+dd,s*7-dd],erro:`${s} semanas = ${s*7} dias e ${s*7} + ${dd} = ${s*7+dd} dias.`}};
  const dicaDec="Uma década tem dez anos e um século tem cem anos (ou dez décadas).";
  const decadas=()=>{const k=rnd(2,9);return{enunciado:`Quantos anos há em ${k} décadas? (1 década = 10 anos)`,lac:`Complete: ${k} décadas = ___ anos (1 década = 10 anos)`,resposta:k*10,calc:`${k}*10`,dica:dicaDec,sim:[k*100,k+10,k*12,k*10+10],erro:`1 década tem 10 anos: ${k} × 10 = ${k*10} anos.`}};
  const seculos=()=>{const k=rnd(2,5);return{enunciado:`Quantos anos há em ${k} séculos? (1 século = 100 anos)`,lac:`Complete: ${k} séculos = ___ anos (1 século = 100 anos)`,resposta:k*100,calc:`${k}*100`,dica:dicaDec,sim:[k*10,k*1000,k+100,k*100+100],erro:`1 século tem 100 anos: ${k} × 100 = ${k*100} anos.`}};
  const decSec=()=>{const k=rnd(1,3);return{enunciado:`Quantas décadas há em ${k===1?"1 século":k+" séculos"}?`,lac:`Complete: ${k===1?"1 século":k+" séculos"} = ___ décadas`,resposta:k*10,calc:`${k}*10`,dica:dicaDec,sim:[k*100,k,k*12,k*10+1],erro:`1 século = 100 anos = 10 décadas: ${k} × 10 = ${k*10} décadas.`}};
  const secDec=()=>{const k=rnd(1,4),dd=rnd(1,9);return{enunciado:`Quantos anos há em ${k===1?"1 século":k+" séculos"} e ${dd===1?"1 década":dd+" décadas"}?`,u:"anos",resposta:k*100+dd*10,calc:`${k}*100+${dd}*10`,dica:dicaDec,sim:[k*100+dd,k*10+dd*10,k*100+dd*100,k+dd],erro:`${k} × 100 = ${k*100} anos e ${dd} × 10 = ${dd*10} anos: ${k*100+dd*10} anos.`}};
  if(tipo==="relacionar"){
    const base=nivel==="bronze"?[["1 dia","24 h"],["1 semana","7 dias"],["1 ano","12 meses"],["1 h","60 min"],["2 semanas","14 dias"],["2 dias","48 h"],["1 década","10 anos"],["1 século","100 anos"]]:
      [["2 h","120 min"],["3 h","180 min"],["2 min","120 s"],["3 min","180 s"],["4 h","240 min"],["5 min","300 s"],["3 semanas","21 dias"],["3 dias","72 h"]];
    const pares=embaralhar(base).slice(0,4).map(([e,d2])=>({e,d:d2}));
    return relac4("Ligue cada tempo ao mesmo tempo em outra unidade.",pares,"t13",dica);
  }
  let pool;
  if(nivel==="bronze")pool=[faltaHora,()=>termo(40),semanas,diaH,anos,decadas];
  else if(nivel==="prata")pool=[horasMin,minSeg,minHoras,duraMin,duraH,()=>termo(40),faltaHora,seculos,decSec];
  else pool=[filme,viagem,subiu,caiu,obra,secDec];
  return fecha4(tipo,umDe(pool)());
}

Object.assign(GER,{
  divisao4:(d,tipo,nivel)=>montarDivisao4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  multdiv4:(d,tipo,nivel)=>montarMultDiv4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  massacap4:(d,tipo,nivel)=>montarMassaCap4(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  tempotemp4:(d,tipo,nivel)=>montarTempoTemp4(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
