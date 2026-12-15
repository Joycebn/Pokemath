/* Geradores do 4º ano — Lote F (fases 20 a 23, o último do 4º ano): Decimais e dinheiro, Padrões e múltiplos, Tabelas e gráficos, Acaso e possibilidades.
   Mesmo formato dos outros lotes. Decimais até centésimos: guardados em CENTÉSIMOS inteiros (0,25 → 25) com `dec` (digitar com vírgula, lido por parseDin);
   dinheiro em centavos com `din` (como no 3º ano). Nomes (par, ímpar, certo, impossível, +4…) só em escolher/ligar (código + rótulo).
   Tabelas e gráficos reaproveitam os desenhos do 3º ano (tabela, pictograma, colunas, barras) e os dados de dadosEst/dadosDupla.
   Chance só em palavras (decisão da Joyce). As dicas não trazem números. */
const decTxt4=h=>{const s=(h/100).toFixed(2).replace(".",",");return s.endsWith(",00")?s.slice(0,-3):s.endsWith("0")?s.slice(0,-1):s};
const dec2Txt4=h=>(h/100).toFixed(2).replace(".",",");
const NUM_D4=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove"];
/* quadro de 100 quadradinhos com n pintados (centésimos) */
function svgCent4(n){let s="";for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;s+=`<rect data-q="${i}" data-pintada="${i<n?1:0}" x="${4+c*16}" y="${4+r*16}" width="16" height="16" fill="${i<n?"#1e63d6":"#fff"}" stroke="#9aa3b5" stroke-width="1"/>`}
  return `<svg viewBox="0 0 168 168" role="img" aria-label="quadro de 100 quadradinhos com ${n} pintados">${s}<rect x="4" y="4" width="160" height="160" fill="none" stroke="#16224a" stroke-width="3"/></svg>`}
/* escolha com decimais (código = centésimos) */
function fechaDec4(tipo,sp){
  const {lac,...r0}=sp,r={...r0,dec:true,respTxt:decTxt4(sp.resposta),chave:sp.enunciado+(sp.visual?JSON.stringify(sp.visual):"")};
  if(tipo==="escolha"){const s=new Set([sp.resposta]);for(const x of embaralhar(sp.sim||[]))if(s.size<4&&Number.isInteger(x)&&x>=0&&x!==sp.resposta)s.add(x);let k=1;while(s.size<4){s.add(sp.resposta+k*10);k++}
    const op=embaralhar([...s]);return{...r,tipo:"escolha",dec:false,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,decTxt4(o)]))}}
  if(tipo==="lacuna")return{...r,tipo:"lacuna",enunciado:lac||`${sp.enunciado} Resposta: ___`};
  return{...r,tipo:"digitar"};
}
function fechaDin4(tipo,sp){
  const {lac,...r0}=sp,r={...r0,din:true,respTxt:Rs(sp.resposta),chave:sp.enunciado};
  if(tipo==="escolha"){const s=new Set([sp.resposta]);for(const x of embaralhar(sp.sim||[]))if(s.size<4&&Number.isInteger(x)&&x>0&&x!==sp.resposta)s.add(x);let k=1;while(s.size<4){s.add(sp.resposta+k*100);k++}
    const op=embaralhar([...s]);return{...r,tipo:"escolha",opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,Rs(o)]))}}
  if(tipo==="lacuna")return{...r,tipo:"lacuna",enunciado:lac||`${sp.enunciado} Resposta: R$ ___`};
  return{...r,tipo:"digitar"};
}
const reais4=(lo,hi,passo)=>rnd(lo,hi)*100+rnd(0,99/passo|0)*passo;
const calcRs4=c=>`(${Math.floor(c/100)}*100+${c%100})`;

/* ---------- 20. Decimais e dinheiro ---------- */
function montarDecimais4(d,tipo,nivel){
  const dica="A vírgula separa o inteiro (antes dela) das partes (depois dela). O primeiro algarismo depois da vírgula são os décimos; o segundo, os centésimos. O centavo é o centésimo do real.";
  const barra=()=>{const n=rnd(1,9);return{enunciado:"A barra inteira foi dividida em partes iguais. Que número decimal mostra a parte pintada?",lac:"A barra tem 10 partes iguais. Com vírgula, a parte pintada é ___",resposta:n*10,calc:`${n}*10`,visual:{tipo:"barraFr",d:10,n},dica,sim:[n,(10-n)*10,n*10+1,n*100].filter(x=>x<=99999),erro:`A barra tem 10 partes e ${n} estão pintadas: ${n}/10 = ${decTxt4(n*10)} (${NUM_D4[n]} ${n>1?"décimos":"décimo"}).`}};
  const ler=()=>{const n=rnd(1,9);return{enunciado:`Como se escreve "${NUM_D4[n]} ${n>1?"décimos":"décimo"}" com vírgula?`,lac:`Complete: ${NUM_D4[n]} ${n>1?"décimos":"décimo"} = ___`,resposta:n*10,calc:`${n}*10`,dica,sim:[n,n*100,(10-n)*10,n*10+5],erro:`Décimo é o primeiro lugar depois da vírgula: ${decTxt4(n*10)}.`}};
  const frac=()=>{const n=rnd(1,9);return{enunciado:`Como se escreve a fração ${n}/10 com vírgula?`,lac:`Complete: ${n}/10 = ___`,resposta:n*10,calc:`${n}*10`,dica,sim:[n,n*100,n*10+1,(10-n)*10],erro:`${n}/10 são ${NUM_D4[n]} ${n>1?"décimos":"décimo"}: ${decTxt4(n*10)}.`}};
  const cent=()=>{const n=rnd(11,99);if(n%10===0)return cent();return{enunciado:"O quadro inteiro tem 100 quadradinhos. Que número decimal mostra a parte pintada?",lac:"O quadro tem 100 quadradinhos. Com vírgula, a parte pintada é ___",resposta:n,calc:`${n}`,visual:{tipo:"cent",n},dica,sim:[n*10,100-n,Math.floor(n/10)*10,n+10],erro:`São ${n} quadradinhos de 100: ${n}/100 = ${dec2Txt4(n)}.`}};
  const fracC=()=>{const n=rnd(11,99);if(n%10===0)return fracC();return{enunciado:`Como se escreve a fração ${n}/100 com vírgula?`,lac:`Complete: ${n}/100 = ___`,resposta:n,calc:`${n}`,dica,sim:[n*10,Math.floor(n/10),100-n,n+1],erro:`${n} centésimos: ${dec2Txt4(n)}.`}};
  const reta=()=>{const m=rnd(1,9);return{enunciado:"A reta de 0 a 1 foi dividida em 10 partes iguais. Que número decimal o ponto vermelho marca?",lac:"A reta de 0 a 1 tem 10 partes iguais. O ponto vermelho marca ___",resposta:m*10,calc:`${m}*10`,visual:{tipo:"retaFr",d:10,m},dica,sim:[m,(10-m)*10,(m+1)*10,m*100],erro:`O ponto andou ${m} de 10 partes: ${decTxt4(m*10)}.`}};
  const comp=(menor)=>{const a=rnd(1,9)*10,b=rnd(11,99),c=rnd(1,9);if(b%10===0||b===a||c===a||c===b)return comp(menor);const ns=embaralhar([a,b,c]),alvo=menor?Math.min(a,b,c):Math.max(a,b,c);
    return{enunciado:`Qual é o ${menor?"menor":"maior"} número: ${ns.map(decTxt4).join(", ").replace(/, ([^,]+)$/," ou $1")}?`,lac:`Entre ${ns.map(decTxt4).join(", ").replace(/, ([^,]+)$/," e $1")}, o ${menor?"menor":"maior"} é ___`,resposta:alvo,calc:`Math.${menor?"min":"max"}(${a},${b},${c})`,visual:{tipo:"cent",n:alvo},dica:"Complete com zero para todos terem dois algarismos depois da vírgula e compare os centésimos.",sim:ns,erro:`Com dois algarismos depois da vírgula: ${ns.map(dec2Txt4).join(", ")}. O ${menor?"menor":"maior"} é ${decTxt4(alvo)}.`}};
  const cents=()=>{const r=rnd(1,9),c=rnd(1,19)*5;return{enunciado:`Quantos centavos há em R$ ${r},${String(c).padStart(2,"0")}?`,lac:`Complete: R$ ${r},${String(c).padStart(2,"0")} = ___ centavos`,resposta:r*100+c,calc:`${r}*100+${c}`,dica,sim:[r+c,r*10+c,r*100,c],erro:`R$ 1 = 100 centavos: ${r} × 100 + ${c} = ${r*100+c} centavos.`}};
  const soma=()=>{const a=reais4(1,6,5),b=reais4(1,5,5),t=a+b;return{enunciado:`Comprei um lanche de ${Rs(a)} e um suco de ${Rs(b)}. Quanto gastei?`,lac:`Complete: ${Rs(a)} + ${Rs(b)} = R$ ___`,resposta:t,calc:`${calcRs4(a)}+${calcRs4(b)}`,dica:"Monte a conta em pé com a vírgula embaixo da vírgula: centavos com centavos, reais com reais. Cem centavos viram um real.",sim:[t+100,t-100,t+10,Math.abs(a-b)],erro:`Vírgula embaixo de vírgula: ${Rs(a)} + ${Rs(b)} = ${Rs(t)}.`}};
  const troco=()=>{const p=umDe([10,20,50]),c=reais4(1,p-1,5);if(c>=p*100)return troco();const t=p*100-c;return{enunciado:`Paguei uma compra de ${Rs(c)} com uma nota de R$ ${p},00. Quanto recebi de troco?`,lac:`Complete: R$ ${p},00 − ${Rs(c)} = R$ ___`,resposta:t,calc:`${p}*100-${calcRs4(c)}`,dica:"Troco é quanto falta do preço até o valor pago: subtraia, com a vírgula embaixo da vírgula.",sim:[t+100,t-100,t+10,c],erro:`${Rs(p*100)} − ${Rs(c)} = ${Rs(t)}.`}};
  const dif=()=>{const a=rnd(30,95),b=rnd(5,a-5);return{enunciado:`Quanto é ${dec2Txt4(a)} − ${dec2Txt4(b)}?`,lac:`Complete: ${dec2Txt4(a)} − ${dec2Txt4(b)} = ___`,resposta:a-b,calc:`${a}-${b}`,dica:"Vírgula embaixo de vírgula: subtraia centésimos de centésimos e décimos de décimos.",sim:[a+b,a-b+10,a-b-10,Math.abs(a-b-1)],erro:`${dec2Txt4(a)} − ${dec2Txt4(b)} = ${dec2Txt4(a-b)}.`}};
  /* números maiores que 1 (livro, U9 p. 243–245): 1,5 · 1,74 · 2,06 · 3,2 = 32 décimos; quadro de ordens U , d c */
  const NUMI4=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove"];
  const quadroOrd=(u,d1,c1)=>({tipo:"tabela",titulo:"Quadro de ordens (U , d c)",cols:["Ordem","U","d","c"],linhas:[["algarismo",u,d1,c1]]});
  const inteiroD=()=>{const u=rnd(1,9),dd=rnd(1,9);return{enunciado:`Como se escreve "${NUMI4[u]} ${u>1?"inteiros":"inteiro"} e ${NUMI4[dd]} ${dd>1?"décimos":"décimo"}" com vírgula?`,lac:`Complete: ${NUMI4[u]} ${u>1?"inteiros":"inteiro"} e ${NUMI4[dd]} ${dd>1?"décimos":"décimo"} = ___`,resposta:u*100+dd*10,calc:`${u}*100+${dd}*10`,dica,sim:[u*100+dd,dd*100+u*10,u*10+dd,u*100+dd*10+100],erro:`Inteiros antes da vírgula, décimos logo depois: ${decTxt4(u*100+dd*10)}.`}};
  const quadro=()=>{const u=rnd(1,9),d1=rnd(0,9),c1=rnd(1,9);return{enunciado:"Que número decimal está no quadro de ordens?",lac:"Com vírgula, o número do quadro de ordens é ___",resposta:u*100+d1*10+c1,calc:`${u}*100+${d1}*10+${c1}`,visual:quadroOrd(u,d1,c1),dica,sim:[u*100+c1*10+d1,u*10+d1,d1*100+u*10+c1,u*100+d1*10],erro:`${u} inteiro${u>1?"s":""}, ${d1} décimo${d1===1?"":"s"} e ${c1} centésimo${c1===1?"":"s"}: ${dec2Txt4(u*100+d1*10+c1)}.`}};
  const zeroMeio=()=>{const u=rnd(1,9),c1=rnd(1,9);return{enunciado:`Como se escreve "${NUMI4[u]} ${u>1?"inteiros":"inteiro"} e ${NUMI4[c1]} ${c1>1?"centésimos":"centésimo"}" com vírgula?`,lac:`Complete: ${NUMI4[u]} ${u>1?"inteiros":"inteiro"} e ${NUMI4[c1]} ${c1>1?"centésimos":"centésimo"} = ___`,resposta:u*100+c1,calc:`${u}*100+${c1}`,dica:"Os centésimos ficam na segunda casa depois da vírgula: se não há décimos, complete a primeira casa com zero.",sim:[u*100+c1*10,u*10+c1,c1*100+u,u*100+c1+10],erro:`Sem décimos, a casa dos décimos leva zero: ${dec2Txt4(u*100+c1)}.`}};
  const quantosD=()=>{const u=rnd(1,9),dd=rnd(1,9),n=u*10+dd;return{enunciado:`Quantos décimos há em ${u},${dd}?`,lac:`Complete: ${u},${dd} = ___ décimos`,resposta:n,calc:`${u}*10+${dd}`,dica:"Cada inteiro tem dez décimos: transforme os inteiros em décimos e junte com os décimos que já estão lá.",sim:[u+dd,u*100+dd,dd,n+10],erro:`${u} inteiro${u>1?"s":""} = ${u*10} décimos; mais ${dd}: ${n} décimos.`}};
  const quantosC=()=>{const u=rnd(1,9),cc=rnd(11,99),n=u*100+cc;if(cc%10===0)return quantosC();return{enunciado:`Quantos centésimos há em ${u},${cc}?`,lac:`Complete: ${u},${cc} = ___ centésimos`,resposta:n,calc:`${u}*100+${cc}`,dica:"Cada inteiro tem cem centésimos: transforme os inteiros em centésimos e junte com os que já estão depois da vírgula.",sim:[u+cc,u*10+cc,cc,n+100],erro:`${u} inteiro${u>1?"s":""} = ${u*100} centésimos; mais ${cc}: ${n} centésimos.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const n=rnd(1,9),t=decTxt4(n*10);if(vd.has(t))continue;vd.add(t);pares.push({e:`${NUM_D4[n]} ${n>1?"décimos":"décimo"}`,d:t})}return relac4("Ligue cada nome ao número decimal.",pares,"d20",dica)}
  let pool;
  if(nivel==="bronze")pool=[barra,ler,frac,cents,inteiroD];
  else if(nivel==="prata")pool=[cent,fracC,reta,()=>comp(false),()=>comp(true),quadro,zeroMeio];
  else pool=[soma,troco,dif,soma,quantosD,quantosC];
  const q=umDe(pool)();
  if(/centavos há em|Quantos (décimos|centésimos) há em/.test(q.enunciado))return fecha4(tipo,q);
  return q.calc.includes("*100+")&&/R\$/.test(q.enunciado)?fechaDin4(tipo,q):fechaDec4(tipo,q);
}

/* ---------- 21. Padrões e múltiplos ---------- */
function montarPadroes4(d,tipo,nivel){
  const dica="Descubra o que acontece de um número para o próximo (soma, tira ou multiplica sempre o mesmo). Par termina em zero, dois, quatro, seis ou oito. Múltiplos de um número são a tabuada dele.";
  const seq=(op)=>{const k=op==="×"?umDe([2,3]):rnd(2,9),a=op==="−"?rnd(60,99):rnd(1,20),t=Array.from({length:5},(_,i)=>op==="+"?a+i*k:op==="−"?a-i*k:a*Math.pow(k,i));if(op==="×"&&t[4]>99999)return seq(op);return{t,k,op}};
  const prox=(op)=>{const {t,k}=seq(op),r=op==="+"?t[4]+k:op==="−"?t[4]-k:t[4]*k;return{enunciado:`Qual é o próximo número da sequência? ${t.join(", ")}, ___`,lac:`Complete a sequência: ${t.join(", ")}, ___`,resposta:r,calc:op==="+"?`${t[4]}+${k}`:op==="−"?`${t[4]}-${k}`:`${t[4]}*${k}`,dica,sim:[r+1,r-1,t[4],r+k],erro:`A regra é ${op}${k}: ${t[4]} ${op} ${k} = ${r}.`}};
  const falta=()=>{const op=umDe(["+","+","−"]),{t,k}=seq(op),i=rnd(1,3),r=t[i],tx=t.map((x,j)=>j===i?"___":x).join(", ");return{enunciado:`Que número falta na sequência? ${tx}`,lac:`Complete: ${tx}`,resposta:r,calc:`${t[i-1]}${op==="−"?"-":"+"}${k}`,dica,sim:[r+1,r-1,r+k,r-k].filter(x=>x>=0),erro:`De um número para o outro muda sempre ${k}: o que falta é ${r}.`}};
  const regra=()=>{const op=umDe(["+","−","×"]),{t,k}=seq(op),certo=`${op}${k}`,out=[`${op}${k+1}`,`${op==="×"?"+":"×"}${k}`,`${op==="−"?"+":"−"}${k}`,`${op}${Math.max(1,k-1)}`].filter(x=>x!==certo);
    const nomes=[certo,...out.slice(0,3)];return fechaNome4({enunciado:`Qual é a regra da sequência ${t.join(", ")}…?`,dica,erro:`De um número para o próximo: ${t[0]} ${op} ${k} = ${t[1]}. A regra é ${certo}.`},nomes,certo,{chave:"regra"+t.join()})};
  const parimp=()=>{const n=rnd(100,9999);return fechaNome4({enunciado:`O número ${n} é par ou ímpar?`,dica,erro:`Olhe só o último algarismo (${n%10}): ${n%2?"ímpar":"par"}.`},["par","ímpar","nem par nem ímpar","par e ímpar"],n%2?"ímpar":"par",{chave:"pi"+n})};
  const proxPar=()=>{const n=rnd(10,999),imp=Math.random()<.5,r=imp?(n%2?n+2:n+1):(n%2?n+1:n+2);return{enunciado:`Qual é o próximo número ${imp?"ímpar":"par"} depois de ${n}?`,lac:`Complete: o próximo ${imp?"ímpar":"par"} depois de ${n} é ___`,resposta:r,calc:`${n}+${r-n}`,dica,sim:[n+1,n+2,n+3,n].filter(x=>x!==r),erro:`Contando depois de ${n}: o próximo ${imp?"ímpar":"par"} é ${r}.`}};
  const mult=()=>{const b=rnd(3,9),k=rnd(3,12),r=b*k,ops=new Set([r]);while(ops.size<4){const x=b*rnd(2,12)+rnd(1,b-1);ops.add(x)}const op=embaralhar([...ops]);
    return{enunciado:`Qual destes números é múltiplo de ${b}: ${op.slice(0,3).join(", ")} ou ${op[3]}?`,tipo:"escolha",resposta:r,calc:`${r}`,opcoes:op,dica,sim:[],chave:"m"+b+op.join(),erro:`${r} = ${b} × ${k}: está na tabuada do ${b}. Os outros não estão.`}};
  const ehMult=()=>{const b=rnd(2,10),sim=Math.random()<.5,n=sim?b*rnd(3,15):b*rnd(3,15)+rnd(1,b-1);return fechaNome4({enunciado:`${n} é múltiplo de ${b}?`,dica,erro:sim?`Sim: ${n} = ${b} × ${n/b}.`:`Não: ${n} não está na tabuada do ${b} (sobra ${n%b} na divisão).`},["sim","não","só às vezes","depende"],sim?"sim":"não",{chave:"em"+n+"_"+b})};
  const kesimo=()=>{const b=rnd(3,9),k=rnd(5,12);return{enunciado:`O Pyri guarda ${b} pokébolas por dia, sempre o mesmo tanto. Quantas ele terá juntado no ${k}º dia?`,lac:`Guardando ${b} pokébolas por dia, no ${k}º dia o Pyri terá ___ pokébolas.`,resposta:b*k,calc:`${b}*${k}`,dica,sim:[b*k+b,b*k-b,b+k],erro:`São os múltiplos de ${b}: ${b} × ${k} = ${b*k}.`}};
  const quantos=()=>{const b=umDe([2,5,10,3,4]),lim=b*rnd(4,10);return{enunciado:`Quantos múltiplos de ${b} há de 1 até ${lim}?`,lac:`Complete: de 1 até ${lim} há ___ múltiplos de ${b}.`,resposta:lim/b,calc:`${lim}/${b}`,dica,sim:[lim/b+1,lim/b-1,lim],erro:`${b}, ${2*b}, ${3*b}… até ${lim}: são ${lim} ÷ ${b} = ${lim/b}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const op=umDe(["+","−","×"]),{t,k}=seq(op),r=`${op}${k}`;if(vd.has(r))continue;vd.add(r);pares.push({e:t.slice(0,4).join(", "),d:r})}return relac4("Ligue cada sequência à sua regra.",pares,"p21",dica)}
  const num=tipo==="digitar"||tipo==="lacuna";let pool;
  if(nivel==="bronze")pool=num?[()=>prox("+"),()=>prox("−"),proxPar]:[parimp,()=>prox("+"),()=>prox("−")];
  else if(nivel==="prata")pool=num?[falta,()=>prox("×"),falta]:[regra,regra,falta,()=>prox("×")];
  else pool=num?[kesimo,quantos]:[mult,mult,ehMult,kesimo];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fecha4(tipo,q);
}

/* ---------- 22. Tabelas e gráficos ---------- */
function montarTabGraf4(d,tipo,nivel){
  const dica="Leia primeiro o título, depois ache a linha e a coluna (ou a coluna e o eixo) e só então o número. No pictograma, veja quanto vale cada ícone na legenda.";
  const nomesP=it=>it.map(x=>x.nome);
  const tabLer=()=>{const it=dadosEst(4,12,48),x=umDe(it);return{enunciado:`Quantos ${x.nome} foram capturados, segundo a tabela?`,lac:`Na tabela, foram capturados ___ ${x.nome}.`,resposta:x.n,calc:`${x.n}`,visual:visTab2(it),dica,sim:it.map(y=>y.n).filter(n=>n!==x.n),erro:`Na linha do ${x.nome}, a quantidade é ${x.n}.`}};
  const pic=()=>{const vale=umDe([2,5,10]),it=dadosEst(4,1,6),x=umDe(it),r=x.n*vale;return{enunciado:`No pictograma, cada ícone vale ${vale}. Quantos ${x.nome} foram capturados?`,lac:`Cada ícone vale ${vale}. Complete: foram ___ ${x.nome}.`,resposta:r,calc:`${x.n}*${vale}`,visual:visPic(it,vale),dica,sim:[x.n,r+vale,r-vale,x.n+vale],erro:`${x.n} ícones de ${vale}: ${x.n} × ${vale} = ${r}.`}};
  const dupla=()=>{const D=dadosDupla(3,3,2,15),i=rnd(0,2),j=rnd(0,2),r=D.itens[i].v[j];return{enunciado:`Na tabela, quantos ${D.itens[i].nome} foram capturados na ${D.dias[j]}?`,lac:`Complete: na ${D.dias[j]}, foram ___ ${D.itens[i].nome}.`,resposta:r,calc:`${r}`,visual:visDupla(D),dica:"Ande pela linha do nome e pela coluna do dia: o número fica no encontro das duas.",sim:D.itens[i].v.concat(D.itens.map(x=>x.v[j])).filter(x=>x!==r),erro:`Na linha do ${D.itens[i].nome} e na coluna da ${D.dias[j]}: ${r}.`}};
  const col=(t)=>{const passo=umDe([5,10]),it=dadosEst(4,1,8,passo),x=umDe(it),max=Math.max(...it.map(y=>y.n))+passo;return{enunciado:`No gráfico de ${t==="colunas"?"colunas":"barras"}, quantos ${x.nome} foram capturados?`,lac:`No gráfico de ${t}, foram capturados ___ ${x.nome}.`,resposta:x.n,calc:`${x.n}`,visual:visGraf(it,t,passo,max),dica,sim:it.map(y=>y.n).filter(n=>n!==x.n),erro:`A ${t==="colunas"?"coluna":"barra"} do ${x.nome} chega no ${x.n}.`}};
  const amais=()=>{const passo=umDe([5,10]),it=dadosEst(4,1,8,passo),[a,b]=parMaior(it),max=a.n+passo;return{enunciado:`Quantos ${a.nome} foram capturados a mais que ${b.nome}?`,lac:`Foram capturados ___ ${a.nome} a mais que ${b.nome}.`,resposta:a.n-b.n,calc:`${a.n}-${b.n}`,visual:visGraf(it,"colunas",passo,max),dica:"Quantos a mais é a diferença: o maior menos o menor.",sim:[a.n+b.n,a.n,b.n].filter(x=>x!==a.n-b.n),erro:`${a.n} − ${b.n} = ${a.n-b.n}.`}};
  const total=()=>{const D=dadosDupla(3,3,2,15),j=rnd(0,2),r=D.itens.reduce((s,x)=>s+x.v[j],0);return{enunciado:`Quantos Pokémon foram capturados ao todo na ${D.dias[j]}?`,lac:`Complete: na ${D.dias[j]}, foram ___ ao todo.`,resposta:r,calc:D.itens.map(x=>x.v[j]).join("+"),visual:visDupla(D),dica:"Desça pela coluna do dia e some todos os números dela.",sim:[r+1,r-1,r+10],erro:`Somando a coluna da ${D.dias[j]}: ${D.itens.map(x=>x.v[j]).join(" + ")} = ${r}.`}};
  const quemMais=()=>{const passo=umDe([5,10]),it=dadosEst(4,1,8,passo),[a]=parMaior(it),max=a.n+passo;return fechaNome4({enunciado:"Qual Pokémon foi o mais capturado, segundo o gráfico?",visual:visGraf(it,umDe(["colunas","barras"]),passo,max),dica,erro:`A ${"maior"} é a do ${a.nome} (${a.n}).`},nomesP(it),a.nome,{chave:"qm"+it.map(x=>x.nome+x.n).join()})};
  if(tipo==="relacionar"){const it=dadosEst(4,12,48);return relac4("Ligue cada Pokémon à sua quantidade na tabela.",it.map(x=>({e:x.nome,d:String(x.n)})),"t22"+it.map(x=>x.n).join(),dica)}
  const num=tipo==="digitar"||tipo==="lacuna";let pool;
  if(nivel==="bronze")pool=num?[tabLer,pic]:[tabLer,pic];
  else if(nivel==="prata")pool=num?[dupla,()=>col("colunas"),()=>col("barras")]:[dupla,()=>col("colunas"),()=>col("barras")];
  else pool=num?[amais,total]:[amais,total,quemMais];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fecha4(tipo,q);
}

/* ---------- 23. Acaso e possibilidades ---------- */
function montarAcaso4(d,tipo,nivel){
  const dica="Certo é quando sempre acontece; impossível é quando nunca acontece; possível é quando pode ou não acontecer. Tem mais chance a cor que tem mais bolinhas. Para contar resultados, liste todos os casos sem esquecer nenhum.";
  const COR=["azul","vermelha","verde","amarela"],PLC={azul:"azuis",vermelha:"vermelhas",verde:"verdes",amarela:"amarelas"};
  const urnaCPI=()=>{const tipoU=rnd(0,2),c1=umDe(COR),c2=umDe(COR.filter(c=>c!==c1)),bolas=tipoU===0?[{cor:c1,n:rnd(4,8)}]:[{cor:c1,n:rnd(2,6)},{cor:c2,n:rnd(2,6)}],pede=tipoU===2?umDe(COR.filter(c=>c!==c1&&c!==c2)):umDe(tipoU===0?[c1,c2]:[c1,c2]);
    const tem=bolas.some(b=>b.cor===pede),so=bolas.length===1&&tem,r=so?"certo":tem?"possível":"impossível";
    return fechaNome4({enunciado:`Tirando uma bolinha sem olhar, sair uma bolinha ${pede} é…`,visual:{tipo:"urna",bolas},dica,erro:r==="certo"?`Só há bolinhas ${PLC[pede]}: é certo.`:r==="possível"?`Há bolinhas ${PLC[pede]} e de outra cor: é possível.`:`Não há nenhuma bolinha ${pede}: é impossível.`},["certo","possível","impossível","sempre"],r,{chave:"u"+JSON.stringify(bolas)+pede})};
  const dado=()=>{const n=rnd(1,9),r=n<=6?"possível":"impossível";return fechaNome4({enunciado:`Jogando um dado comum (de 1 a 6), sair o número ${n} é…`,visual:{tipo:"dado"},dica,erro:n<=6?`O ${n} está no dado: é possível (pode sair ou não).`:`O dado só vai até 6: sair ${n} é impossível.`},["certo","possível","impossível","sempre"],r,{chave:"d"+n})};
  const cores=()=>{const k=rnd(2,4),bolas=embaralhar(COR).slice(0,k).map(cor=>({cor,n:rnd(1,4)}));return{enunciado:"Quantas cores diferentes podem sair desta urna?",lac:"Desta urna podem sair ___ cores diferentes.",resposta:k,calc:`${k}`,visual:{tipo:"urna",bolas},dica,sim:[1,2,3,4,5].filter(x=>x!==k),erro:`Na urna há ${k} cores diferentes.`}};
  const mais=()=>{const [c1,c2]=embaralhar(COR).slice(0,2),a=rnd(1,7),b=rnd(1,7);if(a===b)return mais();const bolas=[{cor:c1,n:a},{cor:c2,n:b}],r=a>b?c1:c2;return fechaNome4({enunciado:"Qual cor tem mais chance de sair?",visual:{tipo:"urna",bolas},dica,erro:`A ${r} tem mais bolinhas (${Math.max(a,b)} contra ${Math.min(a,b)}): tem mais chance.`},COR,r,{chave:"m"+JSON.stringify(bolas)})};
  const prov=()=>{const [c1,c2]=embaralhar(COR).slice(0,2),a=rnd(6,9),bolas=[{cor:c1,n:a},{cor:c2,n:1}],pede=umDe([c1,c2]),r=pede===c1?"muito provável":"pouco provável";return fechaNome4({enunciado:`Sair uma bolinha ${pede} é…`,visual:{tipo:"urna",bolas},dica,erro:pede===c1?`Quase todas são ${PLC[c1]}: é muito provável.`:`Só há uma ${c2}: é pouco provável.`},["muito provável","pouco provável","impossível","certo"],r,{chave:"p"+JSON.stringify(bolas)+pede})};
  const iguala=()=>{const [c1,c2]=embaralhar(COR).slice(0,2),a=rnd(5,9),b=rnd(1,a-1),bolas=[{cor:c1,n:a},{cor:c2,n:b}];return{enunciado:`Quantas bolinhas ${PLC[c2]} é preciso colocar para as duas cores terem a mesma chance?`,lac:`Para as duas cores terem a mesma chance, é preciso colocar ___ bolinhas ${PLC[c2]}.`,resposta:a-b,calc:`${a}-${b}`,visual:{tipo:"urna",bolas},dica:"Mesma chance é quando as duas cores têm a mesma quantidade de bolinhas.",sim:[a,b,a+b].filter(x=>x!==a-b),erro:`Há ${a} ${PLC[c1]} e ${b} ${PLC[c2]}: faltam ${a} − ${b} = ${a-b}.`}};
  const combos=()=>{const [ctx,a,b,u1,u2]=umDe([["camisetas e bermudas",rnd(2,5),rnd(2,4),"camisetas","bermudas"],["sabores de sorvete e coberturas",rnd(2,6),rnd(2,4),"sabores","coberturas"],["pães e recheios",rnd(2,4),rnd(2,5),"pães","recheios"]]);
    return{enunciado:`Com ${a} ${u1} e ${b} ${u2}, de quantos jeitos diferentes dá para escolher 1 de cada?`,lac:`Com ${a} ${u1} e ${b} ${u2}, dá para escolher 1 de cada de ___ jeitos.`,resposta:a*b,calc:`${a}*${b}`,dica,sim:[a+b,a*b+1,a*b-1,a],erro:`Para cada uma das ${a} ${u1} há ${b} ${u2}: ${a} × ${b} = ${a*b} jeitos.`}};
  const moedas=()=>{const [t,r,c]=umDe([["duas moedas",4,"2 × 2"],["uma moeda e um dado",12,"2 × 6"],["três moedas",8,"2 × 2 × 2"],["dois dados",36,"6 × 6"],["uma moeda e uma roleta de 3 cores",6,"2 × 3"],["uma moeda e uma roleta de 4 cores",8,"2 × 4"],["um dado e uma roleta de 3 cores",18,"6 × 3"]]);return{enunciado:`Quantos resultados diferentes são possíveis ao jogar ${t} ao mesmo tempo?`,lac:`Jogando ${t} ao mesmo tempo, são ___ resultados possíveis.`,resposta:r,calc:c.replace(/ × /g,"*"),dica,sim:[r/2,r+2,r-1,r+1].filter(Number.isInteger),erro:`Listando todos os casos: ${c} = ${r} resultados.`}};
  const ladosDado=()=>({enunciado:"Quantos resultados diferentes podem sair ao jogar um dado comum?",lac:"Jogando um dado comum, podem sair ___ resultados diferentes.",resposta:6,calc:"6",visual:{tipo:"dado"},dica,sim:[5,7,12,1],erro:"O dado tem 6 faces: 1, 2, 3, 4, 5 e 6."});
  if(tipo==="relacionar"){const pares=embaralhar([{e:"sempre acontece",d:"certo"},{e:"nunca acontece",d:"impossível"},{e:"pode ou não acontecer",d:"possível"},{e:"quase sempre acontece",d:"muito provável"},{e:"quase nunca acontece",d:"pouco provável"}]).slice(0,4);return relac4("Ligue cada frase à palavra certa.",pares,"a23",dica)}
  const num=tipo==="digitar"||tipo==="lacuna";let pool;
  if(nivel==="bronze")pool=num?[cores,ladosDado]:[urnaCPI,urnaCPI,dado];
  else if(nivel==="prata")pool=num?[iguala,cores]:[mais,mais,prov];
  else pool=num?[combos,moedas]:[combos,moedas,mais];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fecha4(tipo,q);
}
Object.assign(GER,{decimais4:montarDecimais4,padroes4:montarPadroes4,tabgraf4:montarTabGraf4,acaso4:montarAcaso4});
