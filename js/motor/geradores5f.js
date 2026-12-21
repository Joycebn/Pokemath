/* Geradores do 5º ano — Lote F (fases 18 a 20; livro A Conquista Matemática 5, U7 Mais sobre Geometria):
   Ângulos · Ampliar e reduzir · Plano cartesiano e trajetos.
   Mesmo formato dos Lotes anteriores (fecha4, relac4, fechaNome4). As dicas nunca trazem números.
   Decisões da Joyce (plano do Lote F):
   - transferidor de 10° em 10°;
   - par ordenado (3, 2) só em escolher (código = x × 10 + y, rótulo "(3, 2)"); ao digitar, uma coordenada por vez;
   - área da ampliação só no Ouro, contando os quadradinhos. */

/* transferidor (meia-volta, de 0° a 180°, escala de 10 em 10 começando pela direita) com o ângulo ab marcado */
function svgTransf5(ab){
  const C=[120,118],R=100,pt=(g,r)=>[C[0]+r*Math.cos(g*Math.PI/180),C[1]-r*Math.sin(g*Math.PI/180)];let s="";
  s+=`<path d="M${C[0]-R} ${C[1]} A${R} ${R} 0 0 1 ${C[0]+R} ${C[1]} Z" fill="#eaf3ff" stroke="#16224a" stroke-width="2.5"/>`;
  for(let g=0;g<=180;g+=10){const [x1,y1]=pt(g,R),[x2,y2]=pt(g,g%30?R-8:R-14);s+=`<line data-traco="${g}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#16224a" stroke-width="${g%30?1.5:2.5}"/>`;
    if(g%30===0){const [tx,ty]=pt(g,R-28);s+=`<text x="${tx.toFixed(1)}" y="${(ty+4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#16224a">${g}</text>`}}
  const [ax,ay]=pt(0,R+8),[bx,by]=pt(ab,R+8);
  s+=`<line x1="${C[0]}" y1="${C[1]}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#d62839" stroke-width="4" stroke-linecap="round"/><line x1="${C[0]}" y1="${C[1]}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#d62839" stroke-width="4" stroke-linecap="round"/><circle cx="${C[0]}" cy="${C[1]}" r="4" fill="#16224a"/>`;
  return `<svg viewBox="0 0 240 132" role="img" aria-label="transferidor com um ângulo marcado" data-transf="${ab}">${s}</svg>`;
}
/* ângulo com o vértice no meio (cabe também o raso, 180°); o reto ganha o quadradinho do canto */
function svgAng5(ab){
  const O=[110,112],L=90,a=ab*Math.PI/180,Q=[O[0]+L*Math.cos(a),O[1]-L*Math.sin(a)],ra=26,A2=[O[0]+ra*Math.cos(a),O[1]-ra*Math.sin(a)];
  const marca=ab===90?`<rect x="${O[0]}" y="${O[1]-18}" width="18" height="18" fill="none" stroke="#1e63d6" stroke-width="3"/>`:`<path d="M${O[0]+ra} ${O[1]} A${ra} ${ra} 0 0 0 ${A2[0].toFixed(1)} ${A2[1].toFixed(1)}" fill="none" stroke="#1e63d6" stroke-width="4"/>`;
  return `<svg viewBox="0 0 220 130" role="img" aria-label="ângulo" data-ang="${ab}"><line x1="${O[0]}" y1="${O[1]}" x2="${O[0]+L}" y2="${O[1]}" stroke="#16224a" stroke-width="5" stroke-linecap="round"/><line x1="${O[0]}" y1="${O[1]}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="#16224a" stroke-width="5" stroke-linecap="round"/>${marca}<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="#d62839"/></svg>`;
}
/* figuras na malha, todas no mesmo tamanho de quadradinho (z), lado a lado, com o nome embaixo */
function svgFig5(cel,z,rot){
  const R=Math.max(...cel.map(c=>c[0]))+1,C=Math.max(...cel.map(c=>c[1]))+1;
  return `<figure class="fig5" data-fig="${rot}" data-cel="${cel.length}" data-dim="${C}x${R}"><svg viewBox="0 0 ${C*z+4} ${R*z+4}" width="${C*z+4}" height="${R*z+4}">${cel.map(([r,c])=>`<rect x="${2+c*z}" y="${2+r*z}" width="${z}" height="${z}" fill="#ffd23f" stroke="#16224a" stroke-width="1.2"/>`).join("")}</svg><figcaption>${rot}</figcaption></figure>`;
}
const svgFigs5=v=>`<div class="figs5">${v.figs.map(f=>svgFig5(f.cel,v.z||12,f.rot)).join("")}</div>`;
/* ampliar: cada quadradinho vira k × k quadradinhos; esticar: só a largura (kx) e a altura (ky) */
const esticar5=(cel,kx,ky)=>{const o=[];for(const [r,c] of cel)for(let i=0;i<ky;i++)for(let j=0;j<kx;j++)o.push([r*ky+i,c*kx+j]);return o};
const ampliar5=(cel,k)=>esticar5(cel,k,k);
/* plano cartesiano (1º quadrante, de 0 a m) com pontos e, se houver, um caminho */
function svgPlano5(v){
  const m=v.max||6,u=Math.min(34,Math.floor(200/m)),X0=30,Y0=12,X=x=>X0+x*u,Y=y=>Y0+(m-y)*u;let s="";
  for(let i=0;i<=m;i++){s+=`<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(m)}" stroke="#c9d2e3" stroke-width="1"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(m)}" y2="${Y(i)}" stroke="#c9d2e3" stroke-width="1"/>`;
    s+=`<text x="${X(i)}" y="${Y(0)+16}" text-anchor="middle" font-size="12" font-weight="800" fill="#16224a">${i}</text>`;if(i)s+=`<text x="${X(0)-10}" y="${Y(i)+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#16224a">${i}</text>`}
  s+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(m)+10}" y2="${Y(0)}" stroke="#16224a" stroke-width="3"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(m)-10}" stroke="#16224a" stroke-width="3"/>`;
  s+=`<text x="${X(m)+14}" y="${Y(0)+4}" font-size="13" font-weight="800" fill="#d62839">x</text><text x="${X(0)-4}" y="${Y(m)-12}" font-size="13" font-weight="800" fill="#1e63d6">y</text>`;
  if(v.cam&&v.cam.length>1)s+=`<polyline data-caminho="${v.cam.map(p=>p.join(",")).join(" ")}" points="${v.cam.map(([x,y])=>X(x)+","+Y(y)).join(" ")}" fill="none" stroke="#d62839" stroke-width="3.5" stroke-dasharray="7 5"/>`;
  (v.pts||[]).forEach(p=>{s+=p.t?`<text data-ponto="${p.x},${p.y}" data-item="${p.t}" x="${X(p.x)}" y="${Y(p.y)+7}" text-anchor="middle" font-size="19">${p.t}</text>`:`<circle data-ponto="${p.x},${p.y}" cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="#d62839" stroke="#fff" stroke-width="2"/>`});
  return `<svg viewBox="0 0 ${X(m)+24} ${Y(0)+24}" role="img" aria-label="plano cartesiano de 0 a ${m}" data-plano="${m}">${s}</svg>`;
}
const parTxt5=c=>`(${Math.floor(c/10)}, ${c%10})`,parCod5=(x,y)=>x*10+y;
/* escolha de pares ordenados: 4 pares diferentes, a certa é (x, y); entra sempre o trocado (y, x) quando for diferente */
function escPar5(sp,x,y,mx){mx=mx||9;const c=parCod5(x,y),s=new Set([c]);if(x!==y)s.add(parCod5(y,x));const cand=[[x+1,y],[x,y+1],[x-1,y],[x,y-1],[x+1,y+1],[y,x+1]];
  for(const [a,b] of embaralhar(cand))if(s.size<4&&a>=0&&b>=0&&a<=mx&&b<=mx)s.add(parCod5(a,b));while(s.size<4)s.add(parCod5(rnd(0,mx),rnd(0,mx)));const op=embaralhar([...s].slice(0,4));
  return{...sp,tipo:"escolha",resposta:c,calc:`${x}*10+${y}`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,parTxt5(o)])),respTxt:parTxt5(c),sim:[],chave:sp.enunciado+JSON.stringify(sp.visual||"")+c}}

/* ---------- 18. Ângulos ---------- */
function montarAngulos5(d,tipo,nivel){
  const dica="Compare com o canto do caderno: igual ao canto é reto; mais fechado que o canto é agudo; mais aberto é obtuso; uma linha reta é raso. No transferidor, encoste o centro no vértice e leia a escala que começa no zero.";
  const NOMES=["agudo","reto","obtuso","raso"],nome=a=>a<90?"agudo":a===90?"reto":a<180?"obtuso":"raso";
  const qualNome=()=>{const ab=umDe([20,30,40,50,60,70,90,90,110,120,130,140,150,180]);return fechaNome4({enunciado:"Como se chama este ângulo?",visual:{tipo:"ang5",ab},dica,erro:`Comparando com o canto do caderno (90°): ${ab}° é ${nome(ab)}.`},NOMES,nome(ab))};
  const graus=()=>{const [t,g]=umDe([["o ângulo reto",90],["o ângulo raso",180],["uma volta inteira",360],["meia volta",180],["um quarto de volta",90]]);return fecha4(tipo,{enunciado:`Quantos graus tem ${t}?`,lac:`Complete: ${t} tem ___ graus.`,u:"graus",resposta:g,calc:`${g}`,dica,sim:[45,90,180,360,270].filter(x=>x!==g),erro:`${t[0].toUpperCase()+t.slice(1)} tem ${g}°.`})};
  const retos=()=>{const [f,k]=umDe([["um quadrado",4],["um retângulo",4],["um triângulo retângulo",1]]);return fecha4(tipo,{enunciado:`Quantos ângulos retos tem ${f}?`,lac:`Complete: ${f} tem ___ ${k>1?"ângulos retos":"ângulo reto"}.`,resposta:k,calc:`${k}`,dica,sim:[0,1,2,3,4].filter(x=>x!==k),erro:`${f[0].toUpperCase()+f.slice(1)} tem ${k} ${k>1?"cantos retos":"canto reto"}.`})};
  const transf=()=>{const ab=rnd(1,17)*10;return fecha4(tipo,{enunciado:"Quantos graus mede o ângulo marcado no transferidor?",lac:"Olhe o transferidor: o ângulo mede ___ graus.",u:"graus",resposta:ab,calc:`${ab}`,visual:{tipo:"transf5",ab},dica,sim:[180-ab,ab+10,ab-10,ab+20].filter(x=>x>0&&x<=180&&x!==ab),erro:`Lendo a escala que começa no zero (do lado da linha de baixo): ${ab}°.`})};
  const porGraus=()=>{const ab=umDe([25,35,45,60,75,90,100,120,135,150,165,180]);return fechaNome4({enunciado:`Um ângulo de ${ab}° é…`,dica,erro:ab<90?`${ab}° é menos que 90°: agudo.`:ab===90?"90°: reto.":ab<180?`${ab}° fica entre 90° e 180°: obtuso.`:"180°: raso (uma linha reta)."},NOMES,nome(ab))};
  const triang=()=>{const q=rnd(0,2);let a,b,c;if(q===0){a=90;b=rnd(2,8)*5;c=90-b}else if(q===1){a=rnd(19,28)*5;b=rnd(2,(180-a)/5-2)*5;c=180-a-b}else{do{a=rnd(13,17)*5;b=rnd(10,17)*5;c=180-a-b}while(c>=90||c<=0||(a===60&&b===60))}
    const r=q===0?"retângulo":q===1?"obtusângulo":"acutângulo",angs=embaralhar([a,b,c]);
    return fechaNome4({enunciado:`Um triângulo tem ângulos de ${angs[0]}°, ${angs[1]}° e ${angs[2]}°. Ele é…`,dica,erro:q===0?"Tem um ângulo reto (90°): triângulo retângulo.":q===1?`Tem um ângulo obtuso (${a}°): triângulo obtusângulo.`:"Os três ângulos são agudos (menores que 90°): acutângulo."},["retângulo","acutângulo","obtusângulo","raso"],r)};
  const falta=()=>{const ate=umDe([90,180]),a=rnd(1,ate/5-1)*5;return fecha4(tipo,{enunciado:`Quantos graus faltam a um ângulo de ${a}° para chegar a ${ate===90?"um ângulo reto (90°)":"um ângulo raso (180°)"}?`,lac:`Complete: ${a}° + ___° = ${ate}°`,u:"graus",resposta:ate-a,calc:`${ate}-${a}`,dica,sim:[a,ate-a+10,180-a,90-a].filter(x=>x>0&&x!==ate-a),erro:`${ate===90?"Reto":"Raso"} é ${ate}°: ${ate} − ${a} = ${ate-a}°.`})};
  const relogio=()=>{const h=rnd(1,6);return fecha4(tipo,{enunciado:`No relógio, cada hora vale 30°. Quantos graus o ponteiro das horas gira do 12 até o ${h}?`,lac:`Cada hora vale 30°: do 12 até o ${h}, o ponteiro gira ___ graus.`,u:"graus",resposta:h*30,calc:`${h}*30`,dica,sim:[h*10,h*60,h*30+30,90].filter(x=>x!==h*30),erro:`${h} horas × 30° = ${h*30}°.`})};
  if(tipo==="relacionar"){const pares=embaralhar([{e:"30°",d:"agudo"},{e:"90°",d:"reto"},{e:"120°",d:"obtuso"},{e:"180°",d:"raso"}]);return relac4("Ligue cada ângulo ao seu nome.",pares,"an18",dica)}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[qualNome,qualNome,graus]:[graus,retos];
  else if(nivel==="prata")pool=tipo==="escolha"?[porGraus,transf,porGraus]:[transf,transf,graus];
  else pool=tipo==="escolha"?[triang,triang,falta]:[falta,relogio,falta];
  return umDe(pool)();
}

/* ---------- 19. Ampliar e reduzir ---------- */
const BASES5=[[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]],[[0,0],[0,1],[1,0]],[[0,0],[1,0],[1,1],[1,2]],[[0,0],[0,1],[1,0],[1,1],[2,0]],[[0,0],[0,1],[0,2],[1,1]],[[0,0],[0,1]]];
function montarAmpl5(d,tipo,nivel){
  const dica="Ampliar ou reduzir é mudar o tamanho sem mudar a forma: todos os lados são multiplicados (ou divididos) pelo mesmo número e os ângulos continuam iguais. Se só um lado muda, a forma muda e não é ampliação.";
  const FIG=["figura B","figura C","figura D","figura E"];
  const qualDobro=()=>{const A=umDe(BASES5),cand=embaralhar([{t:"certa",cel:ampliar5(A,2)},{t:"larg",cel:esticar5(A,2,1)},{t:"alt",cel:esticar5(A,1,2)},{t:"tres",cel:ampliar5(A,3)}]);
    const figs=[{rot:"A",cel:A},...cand.map((c,i)=>({rot:FIG[i].split(" ")[1],cel:c.cel}))],r=FIG[cand.findIndex(c=>c.t==="certa")];
    return fechaNome4({enunciado:"Qual figura é a ampliação da figura A no dobro (todos os lados × 2)?",visual:{tipo:"figs5",z:12,figs},dica,erro:`Na ${r}, cada quadradinho da A virou 2 × 2: todos os lados dobraram e a forma é a mesma.`},FIG,r)};
  const qualMetade=()=>{const A0=umDe(BASES5),A=ampliar5(A0,2),cand=embaralhar([{t:"certa",cel:A0},{t:"larg",cel:esticar5(A0,2,1)},{t:"alt",cel:esticar5(A0,1,2)},{t:"igual",cel:A}]);
    const figs=[{rot:"A",cel:A},...cand.map((c,i)=>({rot:FIG[i].split(" ")[1],cel:c.cel}))],r=FIG[cand.findIndex(c=>c.t==="certa")];
    return fechaNome4({enunciado:"Qual figura é a redução da figura A à metade (todos os lados ÷ 2)?",visual:{tipo:"figs5",z:10,figs},dica,erro:`Na ${r}, todos os lados ficaram com a metade e a forma é a mesma.`},FIG,r)};
  const lado=()=>{const amp=Math.random()<.6,k=amp?umDe([2,3,4]):2,w=amp?rnd(2,9):rnd(2,9)*2,h=amp?rnd(2,w):rnd(1,w/2)*2,maior=Math.random()<.5,base=maior?w:h,r=amp?base*k:base/k;
    return fecha4(tipo,{enunciado:`Um retângulo de ${w} cm por ${h} cm foi ${amp?`ampliado ${k===2?"no dobro":k+" vezes"}`:"reduzido à metade"}. Quanto mede o lado ${maior?"maior":"menor"} da nova figura?`,lac:`${w} cm por ${h} cm ${amp?`× ${k}`:"÷ 2"}: o lado ${maior?"maior":"menor"} fica com ___ cm.`,u:"cm",resposta:r,calc:amp?`${base}*${k}`:`${base}/2`,dica,sim:[base,base+k,amp?base*k+1:base*2,(maior?h:w)*(amp?k:1)].filter(x=>Number.isInteger(x)&&x>0&&x!==r),erro:`Todos os lados ${amp?`× ${k}`:"÷ 2"}: ${base} ${amp?`× ${k}`:"÷ 2"} = ${r} cm.`})};
  const angulo=()=>{const [f,g]=umDe([["o ângulo reto de um retângulo",90],["um ângulo de 60° de um triângulo",60],["um ângulo de 120° de um hexágono",120],["um ângulo de 45° de um triângulo",45]]),k=umDe([2,3]);
    return fecha4(tipo,{enunciado:`Uma figura foi ampliada ${k===2?"no dobro":"3 vezes"}. Quantos graus passa a medir ${f}?`,lac:`Depois da ampliação, ${f} mede ___ graus.`,u:"graus",resposta:g,calc:`${g}`,dica,sim:[g*k,g/2,g+90,180].filter(x=>Number.isInteger(x)&&x!==g),erro:`Na ampliação os ângulos não mudam: continua ${g}°.`})};
  const perim=()=>{const w=rnd(2,9),h=rnd(2,w),k=umDe([2,3]);return fecha4(tipo,{enunciado:`Um retângulo de ${w} cm por ${h} cm foi ampliado ${k===2?"no dobro":"3 vezes"}. Qual é o perímetro da nova figura?`,lac:`${w} por ${h} cm, × ${k}: o perímetro novo é ___ cm.`,u:"cm",resposta:2*(w+h)*k,calc:`2*(${w}*${k}+${h}*${k})`,dica,sim:[2*(w+h),2*(w+h)+k,(w+h)*k,w*h*k].filter(x=>x>0&&x!==2*(w+h)*k),erro:`Lados novos ${w*k} e ${h*k}: ${w*k} + ${h*k} + ${w*k} + ${h*k} = ${2*(w+h)*k} cm (o perímetro também ficou × ${k}).`})};
  const area=()=>{const A=umDe(BASES5),n=A.length;return fecha4(tipo,{enunciado:"A figura da malha vai ser ampliada no dobro (todos os lados × 2). Quantos quadradinhos terá a ampliação?",lac:"Ampliando a figura no dobro, ela terá ___ quadradinhos.",u:"quadradinhos",resposta:4*n,calc:`4*${n}`,visual:{tipo:"malha",cel:A},dica:"Na ampliação no dobro, cada quadradinho vira um quadrado de dois por dois: conte quantos quadradinhos cada um vira.",sim:[2*n,n+4,3*n,n*n].filter(x=>x!==4*n),erro:`Cada um dos ${n} quadradinhos vira 2 × 2 = 4: ${n} × 4 = ${4*n} (a área fica 4 vezes maior).`})};
  const naoE=()=>{const A=umDe(BASES5.filter(b=>b.length<=4)),cand=embaralhar([{t:"a",cel:ampliar5(A,2)},{t:"a",cel:ampliar5(A,3)},{t:"a",cel:A.map(c=>c.slice())},{t:"nao",cel:umDe([esticar5(A,2,1),esticar5(A,1,2),esticar5(A,3,1)])}]);
    const figs=[{rot:"A",cel:A},...cand.map((c,i)=>({rot:FIG[i].split(" ")[1],cel:c.cel}))],r=FIG[cand.findIndex(c=>c.t==="nao")];
    return fechaNome4({enunciado:"Qual figura NÃO tem a mesma forma da figura A (não é ampliação nem cópia)?",visual:{tipo:"figs5",z:10,figs},dica,erro:`A ${r} foi esticada só para um lado: a forma mudou. As outras têm todos os lados multiplicados pelo mesmo número.`},FIG,r)};
  if(tipo==="relacionar"){const pares=embaralhar([{e:"lado de 4 cm, no dobro",d:"8 cm"},{e:"lado de 4 cm, à metade",d:"2 cm"},{e:"lado de 4 cm, 3 vezes",d:"12 cm"},{e:"ângulo de 90°, no dobro",d:"90°"},{e:"lado de 5 cm, no dobro",d:"10 cm"}]).slice(0,4);
    const vd=new Set(pares.map(p=>p.d));if(vd.size<4)return montarAmpl5(d,tipo,nivel);return relac4("Ligue cada mudança ao resultado.",pares,"am19",dica)}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[qualDobro,qualMetade]:[lado,lado];
  else if(nivel==="prata")pool=tipo==="escolha"?[lado,angulo,qualDobro]:[lado,angulo,lado];
  else pool=tipo==="escolha"?[naoE,perim,area]:[perim,area,perim];
  return umDe(pool)();
}

/* ---------- 20. Plano cartesiano e trajetos ---------- */
const OBJ5=["⭐","🍎","⚽","🎁","💎","🍬"];
function montarPlano5(d,tipo,nivel){
  const dica="No par ordenado, o primeiro número é o eixo x: ande no chão para a direita. O segundo é o eixo y: suba. Na malha, primeiro a letra e depois o número. Nos trajetos, conte as casas de cada seta.";
  const pts=k=>{const s=[],us=new Set();while(s.length<k){const x=rnd(1,6),y=rnd(1,6);if(us.has(x+","+y)||(x===y&&s.length===0&&Math.random()<.7))continue;us.add(x+","+y);s.push({x,y,t:OBJ5[s.length]})}return s};
  const casa=()=>{const c=rnd(0,5),l=rnd(1,5),cod=celCod4(c,l),em=umDe(OBJ5),ops=[cod];while(ops.length<4){const x=celCod4(Math.max(0,Math.min(5,c+rnd(-1,1))),Math.max(1,Math.min(5,l+rnd(-1,1))));if(!ops.includes(x))ops.push(x);else{const y=celCod4(rnd(0,5),rnd(1,5));if(!ops.includes(y))ops.push(y)}}const op=embaralhar(ops);
    return{enunciado:`Em que casa da malha está o ${em}?`,tipo:"escolha",resposta:cod,calc:`${cod}`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,celTxt4(o)])),respTxt:celTxt4(cod),visual:{tipo:"geo",k:"malha",itens:[[cod,em]]},dica,sim:[],chave:"casa"+cod+em,erro:`Primeiro a letra (coluna ${COL4[c]}), depois o número (linha ${l}): ${celTxt4(cod)}.`}};
  const setas=()=>{const dx=rnd(1,5),dy=rnd(1,5);return fecha4(tipo,{enunciado:`O Pyri anda ${dx} ${dx>1?"casas":"casa"} para a direita e depois ${dy} ${dy>1?"casas":"casa"} para cima. Quantas casas ele andou ao todo?`,lac:`${dx} para a direita e ${dy} para cima: ___ casas ao todo.`,u:"casas",resposta:dx+dy,calc:`${dx}+${dy}`,dica,sim:[dx*dy,dx,dy,dx+dy+1].filter(x=>x!==dx+dy),erro:`${dx} + ${dy} = ${dx+dy} casas.`})};
  const linha=()=>{const y=rnd(1,6),a=rnd(0,3),b=rnd(a+2,9);return fecha4(tipo,{enunciado:`No plano cartesiano, quantos passos há do ponto (${a}, ${y}) até o ponto (${b}, ${y}), andando em linha reta?`,lac:`De (${a}, ${y}) até (${b}, ${y}) são ___ passos.`,u:"passos",resposta:b-a,calc:`${b}-${a}`,dica,sim:[b,a+b,b-a+1,y].filter(x=>x!==b-a),erro:`O y é o mesmo (${y}): só muda o x, de ${a} para ${b}: ${b} − ${a} = ${b-a} passos.`})};
  const parDe=()=>{const P=pts(3),p=umDe(P);return escPar5({enunciado:`Qual é o par ordenado do ${p.t}?`,visual:{tipo:"plano5",max:6,pts:P},dica,erro:`Primeiro anda no chão até o ${p.x} (x), depois sobe até o ${p.y} (y): (${p.x}, ${p.y}).`},p.x,p.y,6)};
  const coordX=()=>{const P=pts(3),p=umDe(P),eixo=Math.random()<.5?"x":"y",r=eixo==="x"?p.x:p.y;return fecha4(tipo,{enunciado:`Qual é a coordenada ${eixo} do ${p.t} (${eixo==="x"?"o primeiro número do par":"o segundo número do par"})?`,lac:eixo==="x"?`O ${p.t} está no ponto (___, ${p.y}).`:`O ${p.t} está no ponto (${p.x}, ___).`,resposta:r,calc:`${r}`,visual:{tipo:"plano5",max:6,pts:P},dica,sim:[eixo==="x"?p.y:p.x,r+1,r-1,r+2].filter(x=>x>=0&&x!==r),erro:`O ${p.t} está em (${p.x}, ${p.y}): x = ${p.x} e y = ${p.y}.`})};
  const quem=()=>{const P=pts(4),p=umDe(P);return fechaNome4({enunciado:`Que objeto está no ponto (${p.x}, ${p.y})?`,visual:{tipo:"plano5",max:6,pts:P},dica,erro:`Anda ${p.x} no chão e sobe ${p.y}: lá está o ${p.t}.`},P.map(q=>q.t),p.t)};
  const chega=()=>{const x=rnd(0,3),y=rnd(0,3),dx=rnd(1,4),dy=rnd(1,4);return escPar5({enunciado:`O Pyri sai do ponto (${x}, ${y}), anda ${dx} para a direita e ${dy} para cima. Em que ponto ele chega?`,visual:{tipo:"plano5",max:7,pts:[{x,y,t:"🔥"}]},dica,erro:`x: ${x} + ${dx} = ${x+dx}; y: ${y} + ${dy} = ${y+dy}. Chega em (${x+dx}, ${y+dy}).`},x+dx,y+dy,7)};
  const vertice=()=>{const x1=rnd(0,3),y1=rnd(0,3),x2=rnd(x1+2,8),y2=rnd(y1+2,7),q=rnd(0,1);
    return fecha4(tipo,{enunciado:`Um retângulo tem vértices em (${x1}, ${y1}), (${x2}, ${y1}) e (${x2}, ${y2}). O quarto vértice é (${x1}, ?). Qual número falta?`,lac:`Os vértices são (${x1}, ${y1}), (${x2}, ${y1}), (${x2}, ${y2}) e (${x1}, ___).`,resposta:y2,calc:`${y2}`,dica,sim:[y1,x2,x1,y2+1].filter(x=>x!==y2),erro:`O lado de cima do retângulo fica no y = ${y2}: o quarto vértice é (${x1}, ${y2}).`})};
  const idaVolta=()=>{const x=rnd(2,6),y=rnd(2,6);return fecha4(tipo,{enunciado:`O Pyri vai do ponto (0, 0) até o ponto (${x}, ${y}) andando só pelas linhas (para a direita e para cima) e depois volta pelo mesmo caminho. Quantos passos ele dá ao todo?`,lac:`De (0, 0) até (${x}, ${y}) e de volta: ___ passos.`,u:"passos",resposta:2*(x+y),calc:`2*(${x}+${y})`,visual:{tipo:"plano5",max:6,pts:[{x:0,y:0,t:"🔥"},{x,y,t:"⭐"}],cam:[[0,0],[x,0],[x,y]]},dica,sim:[x+y,x*y,2*x*y,2*(x+y)+2].filter(v=>v!==2*(x+y)),erro:`Ida: ${x} + ${y} = ${x+y}; volta: mais ${x+y}; ao todo ${2*(x+y)} passos.`})};
  if(tipo==="relacionar"){const P=pts(4);return{...relac4("Ligue cada objeto ao seu ponto no plano.",P.map(p=>({e:p.t,d:`(${p.x}, ${p.y})`})),"pl20",dica),visual:{tipo:"plano5",max:6,pts:P}}}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[casa,casa,setas]:[setas,linha];
  else if(nivel==="prata")pool=tipo==="escolha"?[parDe,quem,parDe]:[coordX,coordX];
  else pool=tipo==="escolha"?[chega,chega,parDe]:[vertice,idaVolta,linha];
  return umDe(pool)();
}
Object.assign(GER,{
  angulos5:(d,tipo,nivel)=>montarAngulos5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  ampl5:(d,tipo,nivel)=>montarAmpl5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  plano5:(d,tipo,nivel)=>montarPlano5(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
