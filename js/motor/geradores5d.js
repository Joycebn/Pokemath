/* Geradores do 5º ano — Lote D (fases 11 a 14; livro A Conquista Matemática 5, U5 Números e medidas):
   Comprimento · Área e perímetro · Volume · Capacidade, massa, tempo e temperatura.
   Mesmo formato dos Lotes A a C (fecha4, relac4, fechaNome4, esc5, f5). As dicas nunca trazem números.
   Decisões da Joyce (plano do Lote D):
   - só números inteiros nas medidas (a vírgula entra nas fases 21 a 23);
   - volume no Ouro como comprimento × largura × altura, explicado como "camada × camadas";
   - temperatura só acima de zero. */

/* bloco de cubinhos em perspectiva: c (comprimento) × l (largura) × a (altura); cada cubinho é um <g data-cubo data-k="camada"> */
function svgCubos5(v){
  const c=v.c,l=v.l,a=v.a,s=Math.min(26,Math.floor(230/(c+l)),Math.floor(150/(a+ (c+l)*.5))),cx=s*.866,cy=s*.5;
  const W=Math.round((c+l)*cx+8),H=Math.round((c+l)*cy+a*s+8),ox=l*cx+4,oy=a*s+4;
  const P=(i,j,k)=>[ox+(i-j)*cx,oy+(i+j)*cy-k*s];
  const pts=a=>a.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ");
  const ord=[];for(let k=0;k<a;k++)for(let j=0;j<l;j++)for(let i=0;i<c;i++)ord.push([i,j,k]);
  ord.sort((p,q)=>(p[2]-q[2])||((p[0]+p[1])-(q[0]+q[1])));
  let s2=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="bloco de ${c*l*a} cubinhos" data-cubos="${c}x${l}x${a}">`;
  for(const [i,j,k] of ord){const t=[P(i,j,k+1),P(i+1,j,k+1),P(i+1,j+1,k+1),P(i,j+1,k+1)],e=[P(i,j+1,k+1),P(i+1,j+1,k+1),P(i+1,j+1,k),P(i,j+1,k)],d=[P(i+1,j,k+1),P(i+1,j+1,k+1),P(i+1,j+1,k),P(i+1,j,k)];
    s2+=`<g data-cubo data-k="${k}"><polygon points="${pts(t)}" fill="#ffe27a"/><polygon points="${pts(e)}" fill="#f2b632"/><polygon points="${pts(d)}" fill="#d18e12"/><g fill="none" stroke="#5a3d00" stroke-width="1.2" stroke-linejoin="round"><polygon points="${pts(t)}"/><polygon points="${pts(e)}"/><polygon points="${pts(d)}"/></g></g>`}
  return s2+"</svg>";
}

/* ---------- 11. Comprimento ---------- */
function montarComprimento5(d,tipo,nivel){
  const dica="Use o quadro km, hm, dam, m, dm, cm, mm: cada casa para a direita multiplica por dez, e cada casa para a esquerda divide por dez. Para somar ou comparar, deixe tudo na mesma unidade.";
  const conv=(n,de,para,f)=>({enunciado:`Quantos ${para} há em ${f5(n)} ${de}?`,lac:`Complete: ${f5(n)} ${de} = ___ ${para}`,u:para,resposta:n*f,calc:`${n}*${f}`,dica,sim:[n*f*10,n*f/10,n*10,n+f].filter(x=>Number.isInteger(x)&&x>0&&x!==n*f),erro:`De ${de} para ${para} são ${String(f).length-1} casa${f>10?"s":""} para a direita: × ${f5(f)}. ${f5(n)} ${de} = ${f5(n*f)} ${para}.`});
  const volta=(n,de,para,f)=>({enunciado:`Quantos ${para} há em ${f5(n*f)} ${de}?`,lac:`Complete: ${f5(n*f)} ${de} = ___ ${para}`,u:para,resposta:n,calc:`${n*f}/${f}`,dica,sim:[n*10,n*f,n+1,n*100].filter(x=>x!==n),erro:`De ${de} para ${para} são ${String(f).length-1} casa${f>10?"s":""} para a esquerda: ÷ ${f5(f)}. ${f5(n*f)} ${de} = ${n} ${para}.`});
  const OBJ=[["a distância entre duas cidades","km"],["a altura de uma porta","m"],["o comprimento de uma piscina","m"],["o comprimento de um lápis","cm"],["a largura de um caderno","cm"],["a espessura de uma moeda","mm"],["o comprimento de uma formiga","mm"],["a distância de uma maratona","km"]];
  const unidade=()=>{const [o,u]=umDe(OBJ);return fechaNome4({enunciado:`Qual unidade é a melhor para medir ${o}?`,dica,erro:`Para ${o}, a unidade mais adequada é o ${u}.`},["km","m","cm","mm"],u)};
  const mcm=()=>conv(rnd(2,99),"metros","centímetros",100),cmmm=()=>conv(rnd(2,99),"centímetros","milímetros",10),cmm=()=>volta(rnd(2,99),"centímetros","metros",100);
  const kmm=()=>conv(rnd(2,99),"quilômetros","metros",1000),mmm=()=>conv(rnd(2,30),"metros","milímetros",1000),mkm=()=>volta(rnd(2,99),"metros","quilômetros",1000);
  const compara=()=>{const m=rnd(2,9),c=m*100-rnd(1,9)*10;return{enunciado:`Quantos centímetros ${m} m tem a mais do que ${c} cm?`,lac:`${m} m tem ___ cm a mais do que ${c} cm.`,u:"cm",resposta:m*100-c,calc:`${m}*100-${c}`,dica,sim:[m-c+1000,c-m,m*100,m*100-c+10].filter(x=>x>0&&x!==m*100-c),erro:`Primeiro na mesma unidade: ${m} m = ${m*100} cm; ${m*100} − ${c} = ${m*100-c} cm.`}};
  const misto=()=>{const [g,p,f]=umDe([["km","m",1000],["m","cm",100]]),a=rnd(2,9),b=rnd(11,f-1);return{enunciado:`Quantos ${p==="m"?"metros":"centímetros"} são ${a} ${g} e ${b} ${p}?`,lac:`Complete: ${a} ${g} e ${b} ${p} = ___ ${p}`,u:p,resposta:a*f+b,calc:`${a}*${f}+${b}`,dica,sim:[a+b,a*f,a*10+b,a*f+b*10].filter(x=>x>0&&x!==a*f+b),erro:`${a} ${g} = ${f5(a*f)} ${p}; ${f5(a*f)} + ${b} = ${f5(a*f+b)} ${p}.`}};
  const trechos=()=>{const k=rnd(1,3),m1=rnd(1,9)*100,m2=rnd(150,950),t=k*1000+m1+m2;return{enunciado:`Ana correu ${k} km e ${m1} m de manhã e mais ${m2} m à tarde. Quantos metros ela correu ao todo?`,u:"metros",resposta:t,calc:`${k}*1000+${m1}+${m2}`,dica,sim:[k+m1+m2,t-1000,t+100,m1+m2].filter(x=>x>0&&x!==t),erro:`${k} km = ${f5(k*1000)} m; ${f5(k*1000)} + ${m1} + ${m2} = ${f5(t)} m.`}};
  const falta=()=>{const T=rnd(3,9),k=rnd(1,T-1),m=rnd(1,9)*100,r=T*1000-k*1000-m;return{enunciado:`Uma corrida tem ${T} km. Lia já correu ${k} km e ${m} m. Quantos metros faltam?`,u:"metros",resposta:r,calc:`${T}*1000-${k}*1000-${m}`,dica,sim:[T-k,r+m,r-100,T*1000-m].filter(x=>x>0&&x!==r),erro:`${T} km = ${f5(T*1000)} m e ${k} km e ${m} m = ${f5(k*1000+m)} m; ${f5(T*1000)} − ${f5(k*1000+m)} = ${f5(r)} m.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const [de,pa,f]=umDe([["m","cm",100],["cm","mm",10],["km","m",1000]]),n=rnd(2,15),d2=`${f5(n*f)} ${pa}`;if(vd.has(d2))continue;vd.add(d2);pares.push({e:`${n} ${de}`,d:d2})}
    return relac4("Ligue as medidas iguais.",pares,"c5",dica)}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[unidade,mcm,cmmm,unidade]:[mcm,cmmm,cmm];
  else if(nivel==="prata")pool=[kmm,mmm,mkm,compara];
  else pool=tipo==="lacuna"?[misto,misto,compara]:[misto,trechos,falta];
  const q=umDe(pool)();return q.tipo==="escolha"?q:esc5(fecha4(tipo,q));
}

/* ---------- 12. Área e perímetro ---------- */
function montarArea5(d,tipo,nivel){
  const dica="Perímetro é o contorno: some todos os lados. Área é o espaço de dentro: conte os quadradinhos, ou faça linhas vezes colunas. Figura em L: corte em retângulos e some as áreas.";
  const MALHA="Cada quadradinho da malha mede 1 cm de lado.";
  const areaM=()=>{const w=rnd(3,7),h=rnd(2,5);return{enunciado:`${MALHA} Qual é a área da figura, em cm²?`,lac:`${MALHA} A área da figura é ___ cm².`,u:"cm²",resposta:w*h,calc:`${w}*${h}`,visual:{tipo:"malha",cel:celRet(w,h)},dica,sim:[2*(w+h),w*h+w,w+h,w*h-h].filter(x=>x>0&&x!==w*h),erro:`São ${h} fileiras de ${w} quadradinhos: ${h} × ${w} = ${w*h} cm².`}};
  const perM=()=>{const w=rnd(3,7),h=rnd(2,5);return{enunciado:`${MALHA} Qual é o perímetro da figura, em cm?`,lac:`${MALHA} O perímetro da figura é ___ cm.`,u:"cm",resposta:2*(w+h),calc:`2*(${w}+${h})`,visual:{tipo:"malha",cel:celRet(w,h)},dica,sim:[w*h,w+h,2*(w+h)+2,2*w+h].filter(x=>x>0&&x!==2*(w+h)),erro:`Contorno: ${w} + ${h} + ${w} + ${h} = ${2*(w+h)} cm.`}};
  const areaLM=()=>{const w1=rnd(4,7),h1=rnd(1,3),w2=rnd(2,w1-1),h2=rnd(1,3),r=w1*h1+w2*h2;return{enunciado:`${MALHA} Qual é a área da figura em L, em cm²?`,lac:`${MALHA} A área da figura em L é ___ cm².`,u:"cm²",resposta:r,calc:`${w1}*${h1}+${w2}*${h2}`,visual:{tipo:"malha",cel:celL(w1,h1,w2,h2)},dica,sim:[w1*(h1+h2),r+w2,r-1,w1*h1].filter(x=>x>0&&x!==r),erro:`Corte em 2 retângulos: ${w1} × ${h1} = ${w1*h1} e ${w2} × ${h2} = ${w2*h2}; ${w1*h1} + ${w2*h2} = ${r} cm².`}};
  const ladosP=()=>{const L=Array.from({length:rnd(3,5)},()=>rnd(3,19)),nm={3:"triângulo",4:"quadrilátero",5:"pentágono"}[L.length],s=L.reduce((a,b)=>a+b,0);
    return{enunciado:`Um ${nm} tem lados de ${virgulaE(L.map(x=>x+" cm"))}. Qual é o perímetro?`,lac:`Os lados medem ${virgulaE(L.map(x=>x+" cm"))}: o perímetro é ___ cm.`,u:"cm",resposta:s,calc:L.join("+"),dica,sim:[s+1,s-1,s+L[0],L.length*L[0]].filter(x=>x>0&&x!==s),erro:`Some todos os lados: ${L.join(" + ")} = ${s} cm.`}};
  const ret=()=>{const [u,u2,lug]=umDe([["cm","cm²","um cartão"],["m","m²","uma sala"],["m","m²","um terreno"]]),w=rnd(4,25),h=rnd(3,w);return{enunciado:`${lug[0].toUpperCase()+lug.slice(1)} retangular mede ${w} ${u} por ${h} ${u}. Qual é a área, em ${u2}?`,lac:`Um retângulo de ${w} ${u} por ${h} ${u} tem área de ___ ${u2}.`,u:u2,resposta:w*h,calc:`${w}*${h}`,dica,sim:[2*(w+h),w+h,w*h+10,w*(h+1)].filter(x=>x>0&&x!==w*h),erro:`Linhas × colunas: ${w} × ${h} = ${w*h} ${u2}.`}};
  const quad=()=>{const l=rnd(3,15),per=Math.random()<.5;return per?{enunciado:`Um quadrado tem lado de ${l} cm. Qual é o perímetro?`,lac:`Um quadrado de lado ${l} cm tem perímetro de ___ cm.`,u:"cm",resposta:4*l,calc:`4*${l}`,dica,sim:[l*l,2*l,4*l+4,l+4].filter(x=>x!==4*l),erro:`Os 4 lados são iguais: 4 × ${l} = ${4*l} cm.`}
    :{enunciado:`Um quadrado tem lado de ${l} cm. Qual é a área, em cm²?`,lac:`Um quadrado de lado ${l} cm tem área de ___ cm².`,u:"cm²",resposta:l*l,calc:`${l}*${l}`,dica,sim:[4*l,2*l,l*l+l,l*l-1].filter(x=>x!==l*l),erro:`${l} × ${l} = ${l*l} cm².`}};
  const piso=()=>{const w=rnd(3,9),h=rnd(3,8),p=rnd(25,60);return{enunciado:`Uma sala de ${w} m por ${h} m vai ganhar piso novo. Cada m² custa R$ ${p}. Quanto vai custar o piso?`,u:"reais",resposta:w*h*p,calc:`${w}*${h}*${p}`,dica,sim:[w*h,2*(w+h)*p,w*h*p+p,(w+h)*p].filter(x=>x>0&&x!==w*h*p),erro:`Área: ${w} × ${h} = ${w*h} m²; ${w*h} × ${p} = ${f5(w*h*p)} reais.`}};
  const L2=()=>{const w1=rnd(6,12),h1=rnd(2,5),w2=rnd(2,w1-2),h2=rnd(2,6),r=w1*h1+w2*h2;return{enunciado:`Uma figura em L é formada por um retângulo de ${w1} cm por ${h1} cm e outro de ${w2} cm por ${h2} cm. Qual é a área da figura, em cm²?`,lac:`Retângulos de ${w1} por ${h1} e de ${w2} por ${h2} formam um L de ___ cm².`,u:"cm²",resposta:r,calc:`${w1}*${h1}+${w2}*${h2}`,dica,sim:[w1*h1,(w1+w2)*(h1+h2),r+10,w1+h1+w2+h2].filter(x=>x>0&&x!==r),erro:`Some as duas partes: ${w1*h1} + ${w2*h2} = ${r} cm².`}};
  const falta=()=>{const a=rnd(3,12),b=rnd(3,15),areaQ=Math.random()<.5;return areaQ?{enunciado:`Um retângulo tem ${a*b} m² de área e um dos lados mede ${a} m. Quanto mede o outro lado?`,lac:`Área de ${a*b} m² e um lado de ${a} m: o outro lado mede ___ m.`,u:"m",resposta:b,calc:`${a*b}/${a}`,dica,sim:[a*b-a,b+1,a,b*2].filter(x=>x>0&&x!==b),erro:`Lado × lado = área, então ${a*b} ÷ ${a} = ${b} m.`}
    :{enunciado:`Um retângulo tem ${2*(a+b)} cm de perímetro e um dos lados mede ${a} cm. Quanto mede o outro lado?`,lac:`Perímetro de ${2*(a+b)} cm e um lado de ${a} cm: o outro lado mede ___ cm.`,u:"cm",resposta:b,calc:`(${2*(a+b)}-2*${a})/2`,dica,sim:[2*(a+b)-a,b+a,b-1,2*b].filter(x=>x>0&&x!==b),erro:`Os dois lados de ${a} somam ${2*a}; sobram ${2*(a+b)-2*a} para os outros dois: ${2*b} ÷ 2 = ${b} cm.`}};
  const mesma=()=>{const a=rnd(2,6),b=rnd(a+2,12),A=a*b,divs=[];for(let x=2;x<=A;x++)if(A%x===0&&x!==a&&x!==b&&A/x>1)divs.push(x);if(!divs.length)return mesma();const c=umDe(divs),dd=A/c;
    return{enunciado:`Um retângulo de ${a} cm por ${b} cm e outro com um lado de ${c} cm têm a mesma área. Quanto mede o outro lado do segundo retângulo?`,lac:`${a} × ${b} = ${c} × ___`,u:"cm",resposta:dd,calc:`${a}*${b}/${c}`,dica,sim:[dd+1,A-c,b,a].filter(x=>x>0&&x!==dd),erro:`A área é ${a} × ${b} = ${A}; ${A} ÷ ${c} = ${dd} cm. Mesma área, mas o perímetro muda.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const w=rnd(2,9),h=rnd(2,9),per=Math.random()<.5,r=per?`perímetro ${2*(w+h)} cm`:`área ${w*h} cm²`;if(vd.has(r)||vd.has(w+"x"+h))continue;vd.add(r);vd.add(w+"x"+h);vd.add(h+"x"+w);pares.push({e:`${per?"contorno":"dentro"} do retângulo ${w} cm × ${h} cm`,d:r})}
    return relac4("Ligue cada retângulo à sua medida.",pares,"a5",dica)}
  let pool;
  if(nivel==="bronze")pool=[areaM,perM,ladosP,areaLM];
  else if(nivel==="prata")pool=tipo==="lacuna"?[ret,quad,ret]:[ret,quad,piso,ret];
  else pool=[L2,falta,mesma,L2];
  return esc5(fecha4(tipo,umDe(pool)()));
}

/* ---------- 13. Volume ---------- */
function montarVolume5(d,tipo,nivel){
  const dica="O volume é quanto espaço o bloco ocupa, contado em cubinhos. Conte os cubinhos de uma camada e multiplique pelo número de camadas: comprimento vezes largura vezes altura.";
  const BLOCO="Cada cubinho tem 1 cm³.";
  const camadaUnica=()=>{const c=rnd(2,6),l=rnd(2,4);return{enunciado:`${BLOCO} Quantos cubinhos tem esta camada?`,lac:`${BLOCO} A camada tem ___ cubinhos.`,u:"cubinhos",resposta:c*l,calc:`${c}*${l}`,visual:{tipo:"cubos5",c,l,a:1},dica,sim:[c+l,c*l+c,2*(c+l),c*l-1].filter(x=>x>0&&x!==c*l),erro:`${l} fileiras de ${c}: ${l} × ${c} = ${c*l} cubinhos.`}};
  const parede=()=>{const c=rnd(2,6),a=rnd(2,5);return{enunciado:`${BLOCO} Quantos cubinhos tem esta parede (só 1 cubinho de largura)?`,lac:`${BLOCO} A parede tem ___ cubinhos.`,u:"cubinhos",resposta:c*a,calc:`${c}*${a}`,visual:{tipo:"cubos5",c,l:1,a},dica,sim:[c+a,c*a+a,c*a-1,2*(c+a)].filter(x=>x>0&&x!==c*a),erro:`${a} andares de ${c}: ${a} × ${c} = ${c*a} cubinhos.`}};
  const bloco=()=>{const c=rnd(2,5),l=rnd(2,4),a=rnd(2,4),v=c*l*a;return{enunciado:`${BLOCO} O bloco está completo, sem buracos. Qual é o volume, em cm³?`,lac:`${BLOCO} Uma camada tem ${c*l} cubinhos e são ${a} camadas: o volume é ___ cm³.`,u:"cm³",resposta:v,calc:`${c}*${l}*${a}`,visual:{tipo:"cubos5",c,l,a},dica,sim:[c*l,c+l+a,v+c*l,v-a].filter(x=>x>0&&x!==v),erro:`Camada: ${c} × ${l} = ${c*l}; ${a} camadas: ${c*l} × ${a} = ${v} cm³.`}};
  const umaCamada=()=>{const c=rnd(2,5),l=rnd(2,4),a=rnd(2,4);return{enunciado:`${BLOCO} Quantos cubinhos tem UMA camada deste bloco?`,lac:`${BLOCO} Cada camada do bloco tem ___ cubinhos.`,u:"cubinhos",resposta:c*l,calc:`${c}*${l}`,visual:{tipo:"cubos5",c,l,a},dica,sim:[c*l*a,c+l,c*a,l*a].filter(x=>x>0&&x!==c*l),erro:`A camada de cima tem ${l} fileiras de ${c}: ${c*l} cubinhos.`}};
  const caixa=()=>{const c=rnd(3,15),l=rnd(2,10),a=rnd(2,10),v=c*l*a;return{enunciado:`Uma caixa mede ${c} cm de comprimento, ${l} cm de largura e ${a} cm de altura. Quantos cubinhos de 1 cm³ cabem nela?`,lac:`Caixa de ${c} cm × ${l} cm × ${a} cm: volume de ___ cm³.`,u:"cm³",resposta:v,calc:`${c}*${l}*${a}`,dica,sim:[c+l+a,c*l,v+c*l,2*(c+l)*a].filter(x=>x>0&&x!==v),erro:`Camada: ${c} × ${l} = ${c*l}; vezes ${a} camadas = ${v} cm³.`}};
  const altura=()=>{const c=rnd(3,8),l=rnd(2,6),a=rnd(2,9),v=c*l*a;return{enunciado:`Uma caixa tem ${v} cm³ de volume. O fundo mede ${c} cm por ${l} cm. Qual é a altura da caixa?`,lac:`Volume ${v} cm³ e fundo de ${c} cm × ${l} cm: altura de ___ cm.`,u:"cm",resposta:a,calc:`${v}/(${c}*${l})`,dica,sim:[a+1,c*l,v/c,a*2].filter(x=>Number.isInteger(x)&&x>0&&x!==a),erro:`Uma camada tem ${c} × ${l} = ${c*l} cubinhos; ${v} ÷ ${c*l} = ${a} camadas: ${a} cm.`}};
  const compara=()=>{let A,B,vA,vB;do{A=[rnd(2,6),rnd(2,6),rnd(2,6)];B=[rnd(2,6),rnd(2,6),rnd(2,6)];vA=A[0]*A[1]*A[2];vB=B[0]*B[1]*B[2]}while(vA===vB);const [M,m]=vA>vB?["A","B"]:["B","A"],r=Math.abs(vA-vB);
    return{enunciado:`A caixa A mede ${A.join(" cm × ")} cm e a caixa B mede ${B.join(" cm × ")} cm. Quantos cm³ a caixa ${M} tem a mais que a caixa ${m}?`,lac:`A (${A.join(" × ")}) e B (${B.join(" × ")}): a diferença de volume é ___ cm³.`,u:"cm³",resposta:r,calc:`Math.abs(${A.join("*")}-${B.join("*")})`,dica,sim:[r+1,vA,vB,r*2].filter(x=>x>0&&x!==r),erro:`A: ${A.join(" × ")} = ${vA}; B: ${B.join(" × ")} = ${vB}; diferença ${r} cm³.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<300){const c=rnd(2,6),l=rnd(2,5),a=rnd(2,5),v=c*l*a;if(vd.has(v))continue;vd.add(v);pares.push({e:`caixa ${c} × ${l} × ${a} cm`,d:`${v} cm³`})}
    return relac4("Ligue cada caixa ao seu volume.",pares,"v5",dica)}
  let pool;
  if(nivel==="bronze")pool=[camadaUnica,parede,camadaUnica];
  else if(nivel==="prata")pool=[bloco,umaCamada,bloco];
  else pool=[caixa,altura,compara,caixa];
  return esc5(fecha4(tipo,umDe(pool)()));
}

/* ---------- 14. Capacidade, massa, tempo e temperatura ---------- */
const hm5=(h,m)=>m?`${h} h ${m} min`:`${h} h`;
function montarMedidas5(d,tipo,nivel){
  const dica="Quilo quer dizer mil: um quilograma tem mil gramas e um litro tem mil mililitros; uma tonelada tem mil quilogramas. No tempo é de sessenta em sessenta: sessenta minutos viram uma hora. No termômetro, subiu é somar e desceu é subtrair.";
  const conv=(n,de,para,f,nome)=>({enunciado:`Quantos ${para} há em ${f5(n)} ${de}?`,lac:`Complete: ${f5(n)} ${de} = ___ ${para}`,u:para,resposta:n*f,calc:`${n}*${f}`,dica,sim:[n*f/10,n*f*10,n+f,n*100].filter(x=>Number.isInteger(x)&&x>0&&x!==n*f),erro:`${nome}: ${f5(n)} × ${f5(f)} = ${f5(n*f)} ${para}.`});
  const volta=(n,de,para,f,nome)=>({enunciado:`Quantos ${para} há em ${f5(n*f)} ${de}?`,lac:`Complete: ${f5(n*f)} ${de} = ___ ${para}`,u:para,resposta:n,calc:`${n*f}/${f}`,dica,sim:[n*10,n*f,n+1,n*100].filter(x=>x!==n),erro:`${nome}: ${f5(n*f)} ÷ ${f5(f)} = ${n} ${para}.`});
  const Lml=()=>conv(rnd(2,9),"litros","mililitros",1000,"1 L = 1 000 mL"),mlL=()=>volta(rnd(2,9),"mililitros","litros",1000,"1 L = 1 000 mL");
  const kgg=()=>conv(rnd(2,9),"quilogramas","gramas",1000,"1 kg = 1 000 g"),gkg=()=>volta(rnd(2,9),"gramas","quilogramas",1000,"1 kg = 1 000 g");
  const hmin=()=>conv(rnd(2,9),"horas","minutos",60,"1 h = 60 min"),minh=()=>volta(rnd(2,9),"minutos","horas",60,"1 h = 60 min");
  const tkg=()=>conv(rnd(2,30),"toneladas","quilogramas",1000,"1 t = 1 000 kg"),kgt=()=>volta(rnd(2,30),"quilogramas","toneladas",1000,"1 t = 1 000 kg");
  const mins=()=>conv(rnd(2,15),"minutos","segundos",60,"1 min = 60 s");
  const durou=()=>{const h1=rnd(7,18),m1=rnd(1,5)*10,dur=rnd(40,150),fim=h1*60+m1+dur,h2=Math.floor(fim/60),m2=fim%60;
    return{enunciado:`Um passeio começou às ${hm5(h1,m1)} e terminou às ${hm5(h2,m2)}. Quantos minutos durou?`,lac:`Das ${hm5(h1,m1)} às ${hm5(h2,m2)} passam ___ minutos.`,u:"minutos",resposta:dur,calc:`(${h2}*60+${m2})-(${h1}*60+${m1})`,dica,sim:[dur+10,dur-10,(h2-h1)*100+m2-m1,dur+60].filter(x=>x>0&&x!==dur),erro:`Das ${hm5(h1,m1)} às ${hm5(h2,m2)}: ${dur} minutos (${hm5(Math.floor(dur/60),dur%60)}).`}};
  const termo=()=>{const t=rnd(1,8)*5;return{enunciado:"Quantos graus Celsius o termômetro está marcando?",lac:"Olhe o termômetro: ele marca ___ °C.",u:"°C",resposta:t,calc:`${t}`,visual:{tipo:"termometro",t},dica,sim:[t+5,t-5,t+10,t+1].filter(x=>x>0&&x!==t),erro:`O líquido vermelho para no ${t}: ${t} °C.`}};
  const misto=()=>{const [g,p,nm]=umDe([["kg","g","1 kg = 1 000 g"],["L","mL","1 L = 1 000 mL"],["t","kg","1 t = 1 000 kg"]]),a=rnd(1,9),b=rnd(11,999);return{enunciado:`Quantos ${p} são ${a} ${g} e ${b} ${p}?`,lac:`Complete: ${a} ${g} e ${b} ${p} = ___ ${p}`,u:p,resposta:a*1000+b,calc:`${a}*1000+${b}`,dica,sim:[a+b,a*100+b,a*1000,a*1000+b*10].filter(x=>x>0&&x!==a*1000+b),erro:`${nm}: ${f5(a*1000)} + ${b} = ${f5(a*1000+b)} ${p}.`}};
  const garrafas=()=>{const n=rnd(2,6),l=rnd(1,2),ml=rnd(1,9)*50,t=n*(l*1000+ml);return{enunciado:`Comprei ${n} garrafas de suco com ${l} L e ${ml} mL cada uma. Quantos mL de suco comprei?`,u:"mL",resposta:t,calc:`${n}*(${l}*1000+${ml})`,dica,sim:[n*(l+ml),t+ml,n*l*1000,t-1000].filter(x=>x>0&&x!==t),erro:`Cada garrafa: ${f5(l*1000+ml)} mL; ${n} × ${f5(l*1000+ml)} = ${f5(t)} mL.`}};
  const terminou=()=>{const h1=rnd(8,19),m1=rnd(3,5)*10+rnd(0,9),dh=1,dm=rnd(Math.max(25,61-m1),55),tot=m1+dm,h2=h1+dh+Math.floor(tot/60),m2=tot%60;
    return{enunciado:`Um filme começou às ${h1} h ${m1} min e durou ${dh} h ${dm} min. Ele terminou às ${h2} h e quantos minutos?`,lac:`Começou às ${h1} h ${m1} min e durou ${dh} h ${dm} min: terminou às ${h2} h ___ min.`,u:"min",resposta:m2,calc:`(${m1}+${dm})-60`,dica,sim:[tot,m2+10,m1,dm].filter(x=>x>=0&&x!==m2&&x<100),erro:`${m1} + ${dm} = ${tot} min = 1 h ${m2} min (60 minutos viram 1 hora): ${h1} h + ${dh} h + 1 h = ${h2} h ${m2} min.`}};
  const variou=()=>{const a=rnd(12,25),b=rnd(a+3,38),sobe=Math.random()<.5;return sobe?{enunciado:`De manhã o termômetro marcava ${a} °C. À tarde marcava ${b} °C. Quantos graus a temperatura subiu?`,lac:`De ${a} °C para ${b} °C a temperatura subiu ___ graus.`,u:"graus",resposta:b-a,calc:`${b}-${a}`,dica,sim:[a+b,b-a+1,b-a-1,b].filter(x=>x>0&&x!==b-a),erro:`Subiu de ${a} para ${b}: ${b} − ${a} = ${b-a} graus.`}
    :{enunciado:`À tarde o termômetro marcava ${b} °C. À noite a temperatura desceu ${b-a} graus. Quantos graus passou a marcar?`,lac:`${b} °C e desceu ${b-a} graus: passou a marcar ___ °C.`,u:"°C",resposta:a,calc:`${b}-${b-a}`,dica,sim:[b+(b-a),a+1,a-1,b].filter(x=>x>0&&x!==a),erro:`Desceu é subtrair: ${b} − ${b-a} = ${a} °C.`}};
  if(tipo==="relacionar"){const base=embaralhar([{e:"1 kg",d:"1 000 g"},{e:"1 L",d:"1 000 mL"},{e:"1 h",d:"60 min"},{e:"1 min",d:"60 s"},{e:"1 t",d:"1 000 kg"},{e:"2 h",d:"120 min"},{e:"3 L",d:"3 000 mL"},{e:"meia hora",d:"30 min"},{e:"2 kg",d:"2 000 g"}]);
    const pares=[],vd=new Set();for(const p of base){if(vd.has(p.d))continue;vd.add(p.d);pares.push(p);if(pares.length===4)break}
    return relac4("Ligue as medidas iguais.",pares,"md5",dica)}
  let pool;
  if(nivel==="bronze")pool=[Lml,mlL,kgg,gkg,hmin,minh];
  else if(nivel==="prata")pool=[tkg,kgt,mins,durou,termo];
  else pool=[misto,garrafas,terminou,variou,misto];
  return esc5(fecha4(tipo,umDe(pool)()));
}
Object.assign(GER,{
  comprimento5:(d,tipo,nivel)=>montarComprimento5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  area5:(d,tipo,nivel)=>montarArea5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  volume5:(d,tipo,nivel)=>montarVolume5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  medidas5:(d,tipo,nivel)=>montarMedidas5(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
