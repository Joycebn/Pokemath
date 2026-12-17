/* Geradores do 5º ano — Lote C (fases 7 a 10; livro A Conquista Matemática 5, U4 Multiplicação e divisão):
   Multiplicar · Possibilidades e chance · Dividir · Expressões com × e ÷.
   Mesmo formato dos Lotes A e B (fecha4, relac4, fechaNome4, esc5, f5): cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Toda questão de conta traz `calc` (os testes recalculam por ela). As dicas nunca trazem números.
   Decisões da Joyce (plano do Lote C): só parênteses (sem colchetes); a chance aparece em palavras e "1 em 6", sem fração (fração fica para a fase 17). */

/* desenho da árvore de possibilidades: a = 1ª escolha (ex.: camisetas), b = 2ª escolha (ex.: bermudas); cada galho final é uma combinação */
function svgArvore5(v){
  const A=v.a,B=v.b,n=A.length*B.length,W=300,H=Math.max(130,n*22+16),xa=96,xb=226,ya=i=>H*(i+.5)/A.length,yb=k=>8+(k+.5)*(H-16)/n;
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="árvore de possibilidades" data-arvore="${A.length}x${B.length}">`;
  s+=`<circle cx="14" cy="${H/2}" r="6" fill="#5b3d99"/>`;
  A.forEach((a,i)=>{s+=`<line x1="20" y1="${H/2}" x2="${xa-38}" y2="${ya(i)}" stroke="#5b3d99" stroke-width="2.5"/><text x="${xa-34}" y="${ya(i)+5}" font-size="13" font-weight="800" fill="#c0392b" data-galho-a="${i}">${a}</text>`;
    B.forEach((b,j)=>{const k=i*B.length+j;s+=`<line x1="${xa+38}" y1="${ya(i)}" x2="${xb-8}" y2="${yb(k)}" stroke="#2f6fd6" stroke-width="2"/><text x="${xb-4}" y="${yb(k)+4}" font-size="12" font-weight="700" fill="#1d4f9c" data-folha="${k}">${b}</text>`})});
  return s+"</svg>";
}

/* ---------- 7. Multiplicar ---------- */
function montarMultiplicar5(d,tipo,nivel){
  const dica="Monte a conta em pé, unidade embaixo de unidade, e comece pelas unidades. Com dois algarismos embaixo, faça duas linhas: a segunda começa com o zerinho guardando a casa. Por dez, cem ou mil, os zeros passeiam para o fim.";
  const conta=(a,b,erroExtra)=>({enunciado:`Quanto é ${f5(a)} × ${b}?`,lac:`Complete: ${f5(a)} × ${b} = ___`,resposta:a*b,calc:`${a}*${b}`,dica,sim:[a*b+10,a*b-10,a*(b+1),a*b+100,a*(b%10)].filter(x=>x>0&&x!==a*b),erro:`${erroExtra||"Conta armada"}: ${f5(a)} × ${b} = ${f5(a*b)}.`});
  const m31=()=>{let a,b;do{a=rnd(112,989);b=rnd(3,9)}while((a%10)*b<10);return conta(a,b,"Coluna por coluna, com o que sobe")};
  const x10=()=>{const a=Math.random()<.5?rnd(12,99):rnd(102,999),q=umDe([10,100,1000]);if(a*q>99999)return x10();const z=String(q).length-1;
    return{enunciado:`Quanto é ${f5(a)} × ${f5(q)}?`,lac:`Complete: ${f5(a)} × ${f5(q)} = ___`,resposta:a*q,calc:`${a}*${q}`,dica,sim:[a*q*10,a*q/10,a+q,a*q+1].filter(x=>Number.isInteger(x)&&x>0&&x!==a*q),erro:`Os ${z} ${z>1?"zeros passeiam":"zero passeia"} para o fim: ${f5(a)} × ${f5(q)} = ${f5(a*q)}.`}};
  const redondos=()=>{const x=rnd(2,9),y=rnd(2,9),a=x*umDe([10,100]),b=y*10;
    return{enunciado:`Quanto é ${f5(a)} × ${b}?`,lac:`Complete: ${f5(a)} × ${b} = ___`,resposta:a*b,calc:`${a}*${b}`,dica,sim:[a*b*10,a*b/10,x*y,a*b+10].filter(v=>Number.isInteger(v)&&v>0&&v!==a*b),erro:`Esconda os zeros: ${x} × ${y} = ${x*y}; depois devolva todos os zeros: ${f5(a*b)}.`}};
  const m22=()=>{const a=rnd(13,98),b=rnd(13,98);if(a%10===0||b%10===0)return m22();return conta(a,b,`Duas linhas (${a} × ${b%10} e ${a} × ${b-b%10}) e a soma`)};
  const m32=()=>{const a=rnd(105,989),b=rnd(12,98);if(a%10===0||b%10===0)return m32();return conta(a,b,`Duas linhas (${a} × ${b%10} e ${a} × ${b-b%10}) e a soma`)};
  const caixas=()=>{const [obj,cx,qq,cada]=umDe([["lápis","caixas","Quantos","cada uma"],["figurinhas","pacotes","Quantas","cada um"],["ovos","bandejas","Quantos","cada uma"],["livros","estantes","Quantos","cada uma"]]),n=rnd(12,48),k=rnd(12,65);
    return{enunciado:`Há ${k} ${cx} com ${n} ${obj} em ${cada}. ${qq} ${obj} há ao todo?`,u:obj,resposta:n*k,calc:`${k}*${n}`,dica,sim:[n+k,n*k+10,n*k-10,n*(k-1)].filter(x=>x>0&&x!==n*k),erro:`Grupos iguais é multiplicar: ${k} × ${n} = ${f5(n*k)}.`}};
  const comut=()=>{const a=rnd(13,99),b=rnd(13,99);return{enunciado:`Complete: ${a} × ${b} = ${b} × ___`,resposta:a,calc:`${a}`,dica:"Na multiplicação, a ordem dos fatores não muda o produto (propriedade comutativa).",sim:[b,a*b,a+1,a-1],erro:`Trocar a ordem não muda o resultado: a lacuna é ${a}.`}};
  const distrib=()=>{const a=rnd(3,9),t=rnd(2,9)*10,u=rnd(1,9),b=t+u;return{enunciado:`Complete: ${a} × ${b} = ${a} × ${t} + ${a} × ___`,resposta:u,calc:`${u}`,dica:"Para multiplicar por um número grande, separe-o em partes (dezenas e unidades), multiplique cada parte e some (propriedade distributiva).",sim:[t,b,a,u+10],erro:`${b} = ${t} + ${u}, então ${a} × ${b} = ${a} × ${t} + ${a} × ${u}.`}};
  const assoc=()=>{const [p,q]=umDe([[25,4],[50,2],[5,20],[20,5],[4,25],[2,50]]),c=rnd(11,99);
    return{enunciado:`Quanto é ${p} × ${q} × ${c}? (Dica: comece por ${p} × ${q}.)`,lac:`Complete: ${p} × ${q} × ${c} = ___`,resposta:p*q*c,calc:`${p}*${q}*${c}`,dica:"Agrupe primeiro os fatores que dão um número redondo; depois multiplique pelo outro (propriedade associativa).",sim:[p*q+c,p*q*c+100,p*c,q*c],erro:`${p} × ${q} = ${p*q}; ${p*q} × ${c} = ${f5(p*q*c)}.`}};
  const proporcao=()=>{const [obj,un]=umDe([["cadernos","custam R$"],["bombons","custam R$"],["pacotes de figurinhas","custam R$"]]),n=rnd(2,5),pu=rnd(3,12),k=rnd(2,4),m=n*k,t=n*pu;
    return{enunciado:`${n} ${obj} ${un} ${t}. Quanto ${un.split(" ")[0]} ${m} ${obj} iguais?`,lac:`${n} ${obj} ${un} ${t}; ${m} ${obj} ${un} ___`,u:"reais",resposta:pu*m,calc:`${t}/${n}*${m}`,dica:"Se a quantidade fica duas ou três vezes maior, o preço também fica duas ou três vezes maior (proporcionalidade).",sim:[t+m,t*m,pu*m+pu,pu],erro:`${m} é ${k} vezes ${n}, então o preço é ${k} × ${t} = ${pu*m}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set(),ve=new Set();let g=0;while(pares.length<4&&g++<300){const a=rnd(12,99),b=umDe([10,100,rnd(3,9),rnd(11,30)]),r=a*b;if(vd.has(r)||ve.has(a+"x"+b))continue;vd.add(r);ve.add(a+"x"+b);pares.push({e:`${a} × ${f5(b)}`,d:f5(r)})}
    return relac4("Ligue cada multiplicação ao seu resultado.",pares,"m5",dica)}
  let pool;
  if(nivel==="bronze")pool=[m31,x10,m31,x10];
  else if(nivel==="prata")pool=tipo==="digitar"||tipo==="escolha"?[m22,redondos,caixas,m22]:[m22,redondos,m22];
  else pool=tipo==="lacuna"?[m32,comut,distrib,assoc,proporcao]:[m32,assoc,proporcao,caixas,m32];
  return esc5(fecha4(tipo,umDe(pool)()));
}

/* ---------- 8. Possibilidades e chance ---------- */
const COR5=["azul","vermelha","verde","amarela"],PLC5={azul:"azuis",vermelha:"vermelhas",verde:"verdes",amarela:"amarelas"};
function montarPossib5(d,tipo,nivel){
  const dica="Para contar as possibilidades, multiplique: cada escolha de um grupo combina com todas as do outro. Desenhe a árvore ou o quadro para não esquecer nenhuma. Para a chance, compare os casos bons com todos os casos.";
  const GR=[["camisetas",["vermelha","azul","verde","branca"],"bermudas",["jeans","preta","bege","cinza"]],["sabores de sorvete",["uva","coco","limão","manga"],"coberturas",["chocolate","caramelo","morango","menta"]],["pães",["francês","de forma","integral","de leite"],"recheios",["queijo","frango","ovo","atum"]]];
  const arvore=()=>{const [ua,la,ub,lb]=umDe(GR),na=rnd(2,3),nb=rnd(2,4),A=la.slice(0,na),B=lb.slice(0,nb);
    return{enunciado:`A árvore mostra ${na} ${ua} e ${nb} ${ub}. Quantas combinações diferentes (1 de cada) dá para formar?`,lac:`Pela árvore, com ${na} ${ua} e ${nb} ${ub}, dá para formar ___ combinações.`,resposta:na*nb,calc:`${na}*${nb}`,visual:{tipo:"arvore5",a:A,b:B},dica,sim:[na+nb,na*nb+1,na*nb-1,nb],erro:`Cada galho de ${ua} abre ${nb} galhos: ${na} × ${nb} = ${na*nb}.`}};
  const combos=()=>{const [ua,,ub]=umDe(GR),na=rnd(3,6),nb=rnd(3,7);
    return{enunciado:`Com ${na} ${ua} e ${nb} ${ub}, de quantos jeitos diferentes dá para escolher 1 de cada?`,lac:`Com ${na} ${ua} e ${nb} ${ub}, dá para escolher 1 de cada de ___ jeitos.`,resposta:na*nb,calc:`${na}*${nb}`,dica,sim:[na+nb,na*nb+1,na*nb-1,na*nb*2],erro:`Cada um dos ${na} combina com os ${nb}: ${na} × ${nb} = ${na*nb}.`}};
  const quadro=()=>{const l=rnd(3,5),c=rnd(3,5),cs=["uva","coco","kiwi","limão","manga"].slice(0,c),ls=["casquinha","copinho","cascão","palito","pote"].slice(0,l);
    return{enunciado:`No quadro, cada linha é um tipo de sorvete (${l} tipos) e cada coluna é um sabor (${c} sabores). Quantas casinhas (combinações) tem o quadro?`,lac:`O quadro com ${l} linhas e ${c} colunas tem ___ casinhas.`,resposta:l*c,calc:`${l}*${c}`,visual:{tipo:"tabela",titulo:"Quadro de possibilidades",cols:["",...cs],linhas:ls.map(x=>[x,...cs.map(()=>"✔")])},dica,sim:[l+c,l*c+l,l*c-c,l*c+1],erro:`Linhas vezes colunas: ${l} × ${c} = ${l*c}.`}};
  const tres=()=>{const a=rnd(2,4),b=rnd(2,4),c=rnd(2,3);
    return{enunciado:`Para se vestir, Léo escolhe 1 de ${a} camisetas, 1 de ${b} bermudas e 1 de ${c} bonés. Quantas combinações diferentes ele pode fazer?`,lac:`Com ${a} camisetas, ${b} bermudas e ${c} bonés, dá para fazer ___ combinações.`,resposta:a*b*c,calc:`${a}*${b}*${c}`,dica,sim:[a+b+c,a*b,a*b*c+1,a*b+c],erro:`Multiplique as três escolhas: ${a} × ${b} × ${c} = ${a*b*c}.`}};
  const senha=()=>{const ds=embaralhar([1,2,3,4,5,6,7,8,9]).slice(0,rnd(3,4)).sort((x,y)=>x-y),n=ds.length,rep=Math.random()<.5,r=rep?n*n:n*(n-1);
    return{enunciado:`Quantos números de 2 algarismos dá para formar com os algarismos ${virgulaE(ds)}, ${rep?"podendo repetir":"sem repetir"}?`,lac:`Com ${virgulaE(ds)}, ${rep?"podendo repetir":"sem repetir"}, dá para formar ___ números de 2 algarismos.`,resposta:r,calc:rep?`${n}*${n}`:`${n}*(${n}-1)`,dica,sim:[n*n,n*(n-1),n+n,n].filter(x=>x!==r),erro:rep?`${n} escolhas para a dezena e ${n} para a unidade: ${n} × ${n} = ${r}.`:`${n} escolhas para a dezena e só ${n-1} para a unidade (não repete): ${n} × ${n-1} = ${r}.`}};
  const dados=()=>{const [t,a,b]=umDe([["dois dados",6,6],["uma moeda e um dado",2,6],["três moedas",2,4],["uma roleta de 4 cores e um dado",4,6],["uma roleta de 3 cores e uma moeda",3,2]]),r=t==="três moedas"?8:a*b;
    return{enunciado:`Jogando ${t} juntos, quantos resultados diferentes podem sair?`,lac:`Jogando ${t} juntos, podem sair ___ resultados diferentes.`,resposta:r,calc:t==="três moedas"?"2*2*2":`${a}*${b}`,dica,sim:[t==="três moedas"?6:a+b,r+1,r*2,r-2].filter(x=>x>0&&x!==r),erro:t==="três moedas"?"Cada moeda tem 2 lados: 2 × 2 × 2 = 8.":`${a} × ${b} = ${r} resultados.`}};
  const umEm=()=>{const qual=rnd(0,2);
    if(qual===0){const n=rnd(1,6);return{enunciado:`Jogando um dado comum, a chance de sair o número ${n} é de 1 em quantos?`,lac:`Jogando um dado comum, a chance de sair o ${n} é de 1 em ___.`,resposta:6,calc:"6",visual:{tipo:"dado"},dica,sim:[1,2,3,12,5],erro:`O dado tem 6 faces e só uma é o ${n}: 1 em 6.`}}
    if(qual===1){const [c1,c2]=embaralhar(COR5).slice(0,2),a=rnd(1,6),b=rnd(2,7),t=a+b;return{enunciado:`A urna tem ${a} bolinha${a>1?"s":""} ${a>1?PLC5[c1]:c1} e ${b} ${PLC5[c2]}. Tirando uma sem olhar, a chance de sair ${c1} é de ${a} em quantas?`,lac:`Com ${a} ${a>1?PLC5[c1]:c1} e ${b} ${PLC5[c2]}, a chance de sair ${c1} é de ${a} em ___.`,resposta:t,calc:`${a}+${b}`,visual:{tipo:"urna",bolas:[{cor:c1,n:a},{cor:c2,n:b}]},dica,sim:[b,a,t+1,t-1].filter(x=>x>0&&x!==t),erro:`São ${t} bolinhas ao todo (${a} + ${b}): ${a} em ${t}.`}}
    const par=Math.random()<.5;return{enunciado:`Jogando um dado comum, quantos números ${par?"pares":"ímpares"} podem sair?`,lac:`Jogando um dado, a chance de sair um número ${par?"par":"ímpar"} é de ___ em 6.`,resposta:3,calc:"3",visual:{tipo:"dado"},dica,sim:[2,4,6,1],erro:par?"Os pares do dado são 2, 4 e 6: 3 em 6.":"Os ímpares do dado são 1, 3 e 5: 3 em 6."}};
  const prov=()=>{const [c1,c2,c3]=embaralhar(COR5).slice(0,3),a=rnd(5,9),b=rnd(1,3),bolas=[{cor:c1,n:a},{cor:c2,n:b}],qual=rnd(0,3);
    const [pede,r]=qual===0?[c1,"mais provável"]:qual===1?[c2,"menos provável"]:qual===2?[c3,"impossível"]:[null,"certo"];
    const bolasF=qual===3?[{cor:c1,n:a}]:bolas,ped=qual===3?c1:pede;
    return fechaNome4({enunciado:`Tirando uma bolinha sem olhar desta urna, sair uma bolinha ${ped} é…`,visual:{tipo:"urna",bolas:bolasF},dica,
      erro:r==="certo"?`Só há bolinhas ${PLC5[ped]}: é certo.`:r==="impossível"?`Não há nenhuma bolinha ${ped}: é impossível.`:r==="mais provável"?`Há mais bolinhas ${PLC5[ped]} (${a}) do que da outra cor (${b}): é mais provável.`:`Há menos bolinhas ${b>1?PLC5[ped]:ped} (${b}) do que da outra cor (${a}): é menos provável.`},["mais provável","menos provável","certo","impossível"],r)};
  const roleta=()=>{const [c1,c2]=embaralhar(COR5).slice(0,2),a=rnd(2,5),b=rnd(1,a-1),qual=Math.random()<.5,pede=qual?c1:c2;
    return fechaNome4({enunciado:`Uma roleta tem ${a+b} partes iguais: ${a} ${PLC5[c1]} e ${b} ${b>1?PLC5[c2]:c2}. Girando a roleta, sair ${pede} é…`,dica,erro:qual?`${a} partes ${PLC5[c1]} contra ${b}: ${c1} é mais provável.`:`Só ${b} parte${b>1?"s":""} ${b>1?PLC5[c2]:c2} contra ${a}: ${c2} é menos provável.`},["mais provável","menos provável","certo","impossível"],qual?"mais provável":"menos provável")};
  if(tipo==="relacionar"){const base=embaralhar([{e:"2 camisetas e 3 bermudas",d:"6 combinações"},{e:"3 sabores e 4 coberturas",d:"12 combinações"},{e:"uma moeda e um dado",d:"12 resultados"},{e:"dois dados",d:"36 resultados"},{e:"4 camisetas e 5 bonés",d:"20 combinações"},{e:"três moedas",d:"8 resultados"},{e:"2 pães e 4 recheios",d:"8 combinações"},{e:"5 sucos e 2 lanches",d:"10 combinações"}]);
    const pares=[],vd=new Set();for(const p of base){if(vd.has(p.d))continue;vd.add(p.d);pares.push(p);if(pares.length===4)break}
    return relac4("Ligue cada situação ao número de possibilidades.",pares,"p5",dica)}
  let pool;
  if(nivel==="bronze")pool=[arvore,arvore,combos];
  else if(nivel==="prata")pool=[quadro,tres,senha,dados];
  else pool=tipo==="escolha"?[prov,roleta,prov,umEm]:[umEm,umEm,senha];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fecha4(tipo,q);
}

/* ---------- 9. Dividir ---------- */
function montarDividir5(d,tipo,nivel){
  const dica="Monte a chave e comece pelos algarismos da esquerda; se não dá, junte mais um algarismo. Use a tabuadinha do divisor para ver quantas vezes cabe. A sobra é sempre menor que o divisor. Confira multiplicando e somando o resto.";
  const exata=(q,b)=>{const a=q*b;return{enunciado:`Quanto é ${f5(a)} ÷ ${b}?`,lac:`Complete: ${f5(a)} ÷ ${b} = ___`,resposta:q,calc:`${a}/${b}`,dica,sim:[q+1,q-1,q*10,Math.floor(q/10),q+10].filter(x=>x>0&&x!==q),erro:`Na chave, casa por casa: ${f5(a)} ÷ ${b} = ${q}. Confira: ${q} × ${b} = ${f5(a)}.`}};
  const comResto=(a,b,pede)=>{const q=Math.floor(a/b),r=a%b;
    return pede==="resto"?{enunciado:`Na divisão de ${f5(a)} por ${b}, quanto sobra (qual é o resto)?`,lac:`Complete: ${f5(a)} ÷ ${b} dá ${q} e sobra ___`,resposta:r,calc:`${a}%${b}`,dica,sim:[r+1,b,q,r+b].filter(x=>x>=0&&x!==r),erro:`${q} × ${b} = ${f5(q*b)}; ${f5(a)} − ${f5(q*b)} = ${r}. A sobra (${r}) é menor que ${b}.`}
      :{enunciado:`Na divisão de ${f5(a)} por ${b}, qual é o quociente? (Sobra um resto.)`,lac:`Complete: ${f5(a)} ÷ ${b} = ___ e sobra ${r}`,resposta:q,calc:`Math.floor(${a}/${b})`,dica,sim:[q+1,q-1,q*10,r].filter(x=>x>0&&x!==q),erro:`${q} × ${b} = ${f5(q*b)} e sobra ${r}: o quociente é ${q}.`}};
  const d31=()=>exata(rnd(112,249),rnd(3,4));
  const d31b=()=>{const b=rnd(2,9);return exata(rnd(Math.ceil(100/1),Math.floor(999/b)),b)};
  const r31=()=>{const b=rnd(3,9);let a;do{a=rnd(101,999)}while(a%b===0||Math.floor(a/b)<100);return comResto(a,b,Math.random()<.5?"resto":"q")};
  const d32=()=>{const b=rnd(12,48);return exata(rnd(11,Math.floor(999/b)),b)};
  const r32=()=>{const b=rnd(12,45);let a;do{a=rnd(200,999)}while(a%b===0);return comResto(a,b,Math.random()<.5?"resto":"q")};
  const d42=()=>{const b=rnd(12,48),qmax=Math.floor(9999/b);return exata(rnd(101,Math.min(qmax,450)),b)};
  const prop=()=>{const b=rnd(6,24)*2,q=rnd(11,40),a=b*q;return{enunciado:`Complete: ${f5(a)} ÷ ${b} = ${f5(a/2)} ÷ ___ (o quociente é o mesmo)`,resposta:b/2,calc:`${b}/2`,dica:"Se você dividir o dividendo e o divisor pelo mesmo número, o quociente não muda.",sim:[b,b*2,b/2+1,q].filter(x=>x!==b/2),erro:`${f5(a)} virou a metade (${f5(a/2)}), então o divisor também vira a metade: ${b/2}.`}};
  const grupos=()=>{const [t,g,u,qq,org]=umDe([["alunos","turmas de","turmas","Quantas","organizados"],["figurinhas","pacotes de","pacotes","Quantos","organizadas"],["livros","caixas de","caixas","Quantas","organizados"],["passageiros","ônibus com","ônibus","Quantos","organizados"]]),b=rnd(18,48),q=rnd(12,99),a=b*q;
    return{enunciado:`São ${f5(a)} ${t}, ${org} em ${g} ${b}. ${qq} ${u} são?`,u,resposta:q,calc:`${a}/${b}`,dica,sim:[q+1,q-1,q*10,b].filter(x=>x>0&&x!==q),erro:`Quantas vezes o ${b} cabe em ${f5(a)}: ${f5(a)} ÷ ${b} = ${q}.`}};
  const sobra=()=>{const b=rnd(12,36);let a;do{a=rnd(30,99)*10+rnd(0,9)}while(a%b===0);const q=Math.floor(a/b),r=a%b;
    return{enunciado:`Há ${f5(a)} figurinhas para pôr em pacotes de ${b}. Quantas figurinhas sobram fora dos pacotes?`,u:"figurinhas",resposta:r,calc:`${a}%${b}`,dica,sim:[r+1,b-r,q,b].filter(x=>x>=0&&x!==r),erro:`${f5(a)} ÷ ${b} = ${q} pacotes e sobram ${r}.`}};
  const prova=()=>{const b=rnd(12,48),q=rnd(101,Math.floor(9999/b)),a=b*q;return{enunciado:`Se ${f5(a)} ÷ ${b} = ${q}, quanto é ${q} × ${b}?`,lac:`Para conferir ${f5(a)} ÷ ${b} = ${q}, complete: ${q} × ${b} = ___`,resposta:a,calc:`${q}*${b}`,dica:"Multiplicação e divisão são operações inversas: o quociente vezes o divisor volta ao dividendo.",sim:[a+b,a-b,a+10,q+b],erro:`A prova real: ${q} × ${b} volta ao dividendo, ${f5(a)}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const b=umDe([rnd(2,9),rnd(12,25)]),q=rnd(12,99),a=b*q;if(vd.has(q)||a>9999)continue;vd.add(q);pares.push({e:`${f5(a)} ÷ ${b}`,d:String(q)})}
    return relac4("Ligue cada divisão ao seu quociente.",pares,"d5",dica)}
  let pool;
  if(nivel==="bronze")pool=[d31,d31b,r31,d31b];
  else if(nivel==="prata")pool=[d32,r32,d32,grupos];
  else pool=tipo==="lacuna"?[d42,prop,prova,d42]:[d42,grupos,sobra,prova,d42];
  return esc5(fecha4(tipo,umDe(pool)()));
}

/* ---------- 10. Expressões com × e ÷ ---------- */
function montarExprx5(d,tipo,nivel){
  const dica="Primeiro o que está dentro dos parênteses. Depois as multiplicações e divisões, na ordem em que aparecem. Por último, as adições e subtrações, da esquerda para a direita.";
  const Q=(txt,calc,r,sim,erro)=>({enunciado:`Calcule: ${txt}`,lac:`Complete: ${txt} = ___`,resposta:r,calc,dica,sim:sim.filter(x=>Number.isInteger(x)&&x>=0&&x!==r),erro});
  const maisVezes=()=>{const a=rnd(5,60),b=rnd(2,9),c=rnd(3,12),r=a+b*c;return Q(`${a} + ${b} × ${c}`,`${a}+${b}*${c}`,r,[(a+b)*c,r+1,r-b,a*b+c],`Primeiro a multiplicação: ${b} × ${c} = ${b*c}; depois ${a} + ${b*c} = ${r}.`)};
  const menosDiv=()=>{const c=rnd(2,9),q=rnd(3,12),b=c*q,a=rnd(b+5,b+90),r=a-q;return Q(`${a} − ${b} ÷ ${c}`,`${a}-${b}/${c}`,r,[Math.floor((a-b)/c),r+1,r-1,a-b],`Primeiro a divisão: ${b} ÷ ${c} = ${q}; depois ${a} − ${q} = ${r}.`)};
  const ordem=()=>{const b=rnd(2,6),q=rnd(2,9),a=b*q,c=rnd(2,5),r=q*c;if(a%(b*c)===0&&a/(b*c)===r)return ordem();return Q(`${a} ÷ ${b} × ${c}`,`${a}/${b}*${c}`,r,[Math.floor(a/(b*c)),r+1,a,q],`× e ÷ na ordem em que aparecem: ${a} ÷ ${b} = ${q}; ${q} × ${c} = ${r}.`)};
  const vezesMenos=()=>{const a=rnd(3,12),b=rnd(3,12),c=rnd(2,a*b-1),r=a*b-c;return Q(`${a} × ${b} − ${c}`,`${a}*${b}-${c}`,r,[a*(b-c),r+1,r-1,a+b-c],`Primeiro ${a} × ${b} = ${a*b}; depois ${a*b} − ${c} = ${r}.`)};
  const parMais=()=>{const a=rnd(5,30),b=rnd(2,20),c=rnd(2,9),r=(a+b)*c;return Q(`(${a} + ${b}) × ${c}`,`(${a}+${b})*${c}`,r,[a+b*c,r+c,r-1,a*c+b],`Primeiro os parênteses: ${a} + ${b} = ${a+b}; depois ${a+b} × ${c} = ${r}.`)};
  const parMenosDiv=()=>{const c=rnd(2,9),q=rnd(3,15),b=rnd(2,30),a=c*q+b,r=q;return Q(`(${a} − ${b}) ÷ ${c}`,`(${a}-${b})/${c}`,r,[a-Math.floor(b/c),r+1,r-1,c].filter(x=>x>=0),`Primeiro os parênteses: ${a} − ${b} = ${a-b}; depois ${a-b} ÷ ${c} = ${r}.`)};
  const vezesPar=()=>{const a=rnd(2,9),b=rnd(10,40),c=rnd(2,b-2),r=a*(b-c);return Q(`${a} × (${b} − ${c})`,`${a}*(${b}-${c})`,r,[a*b-c,r+a,r-1,a+b-c],`Primeiro os parênteses: ${b} − ${c} = ${b-c}; depois ${a} × ${b-c} = ${r}.`)};
  const dois=()=>{const a=rnd(3,12),b=rnd(3,12),c=rnd(2,9),d2=rnd(2,9),r=a*b+c*d2;return Q(`${a} × ${b} + ${c} × ${d2}`,`${a}*${b}+${c}*${d2}`,r,[(a*b+c)*d2,r+1,r-10,a*(b+c)*d2],`As duas multiplicações primeiro: ${a*b} + ${c*d2} = ${r}.`)};
  const grande=()=>{const a=rnd(2,9),b=rnd(5,30),c=rnd(2,20),e=rnd(2,6),q=rnd(2,9),dd=e*q,r=(b+c)*a-q;if(r<0)return grande();return Q(`(${b} + ${c}) × ${a} − ${dd} ÷ ${e}`,`(${b}+${c})*${a}-${dd}/${e}`,r,[b+c*a-q,r+q,((b+c)*a-dd)/e,r+1],`Parênteses: ${b+c}; depois ${b+c} × ${a} = ${(b+c)*a} e ${dd} ÷ ${e} = ${q}; por último ${(b+c)*a} − ${q} = ${r}.`)};
  const tecla=()=>{const b=rnd(12,48),k=rnd(3,9),t=b*k;return{enunciado:`Na calculadora, Lia apertou ${b} × ☐ = e apareceu ${t} no visor. Que número ela apertou no ☐?`,lac:`Complete: ${b} × ___ = ${t}`,resposta:k,calc:`${t}/${b}`,visual:{tipo:"calc",visor:String(t)},dica:"Para achar o número que falta numa multiplicação, use a operação inversa: divida o resultado pelo outro fator.",sim:[k+1,k-1,t-b,b].filter(x=>x>0&&x!==k),erro:`A inversa: ${t} ÷ ${b} = ${k}.`}};
  const visor=()=>{const a=rnd(105,989),b=rnd(12,98);return{enunciado:`Na calculadora, Rui digitou ${a} × ${b} e apertou =. Que número apareceu no visor?`,lac:`Complete: ${a} × ${b} = ___ (resultado no visor)`,resposta:a*b,calc:`${a}*${b}`,dica:"Antes de olhar o visor, estime arredondando os fatores: assim você percebe se apertou alguma tecla errada.",sim:[a*b+10,a*b-100,a+b,a*b*10].filter(x=>x>0&&x<=99999&&x!==a*b),erro:`${a} × ${b} = ${f5(a*b)}.`}};
  const confere=()=>{const b=rnd(12,48),q=rnd(101,Math.floor(9999/b)),a=b*q;return{enunciado:`Para conferir ${f5(a)} ÷ ${b} = ${q} na calculadora, Lia digitou ${q} × ☐. Que número ela digitou no ☐ para voltar a ${f5(a)}?`,lac:`Para conferir ${f5(a)} ÷ ${b} = ${q}: ${q} × ___ = ${f5(a)}`,resposta:b,calc:`${a}/${q}`,dica:"A divisão se confere com a multiplicação: o quociente vezes o divisor dá o dividendo.",sim:[b+1,b-1,q,b*2],erro:`${q} × ${b} = ${f5(a)}: ela digitou ${b}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const a=rnd(2,9),b=rnd(2,9),c=rnd(2,9),par=Math.random()<.5,r=par?(a+b)*c:a+b*c;if(vd.has(r))continue;vd.add(r);pares.push({e:par?`(${a} + ${b}) × ${c}`:`${a} + ${b} × ${c}`,d:String(r)})}
    return relac4("Ligue cada expressão ao seu valor.",pares,"x5",dica)}
  let pool;
  if(nivel==="bronze")pool=[maisVezes,menosDiv,ordem,vezesMenos];
  else if(nivel==="prata")pool=[parMais,parMenosDiv,vezesPar,parMais];
  else pool=tipo==="lacuna"?[dois,grande,tecla,confere]:[dois,grande,tecla,visor,confere];
  return esc5(fecha4(tipo,umDe(pool)()));
}
Object.assign(GER,{
  multiplicar5:(d,tipo,nivel)=>montarMultiplicar5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  possib5:(d,tipo,nivel)=>montarPossib5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  dividir5:(d,tipo,nivel)=>montarDividir5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  exprx5:(d,tipo,nivel)=>montarExprx5(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
