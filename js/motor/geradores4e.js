/* Geradores do 4º ano — Lote E (fases 16 a 19): Retas e ângulos, Figuras planas, Sólidos geométricos, Localização e simetria.
   Mesmo formato dos outros lotes: cada função recebe (dificuldade, tipo, nível) e devolve uma questão.
   Respostas que são NOMES (agudo, prisma, B3, direita…) só aparecem em "escolher" e "ligar": a resposta é um código pequeno e os rótulos mostram o nome.
   "Digitar" e "completar" ficam para números (lados, vértices, faces, casas, ângulos retos). Ângulos sem graus (decisão da Joyce).
   Os desenhos ficam aqui também (svgGeo4), e o visEstatico de trilha.js os chama com {tipo:"geo", k:…}. As dicas não trazem números. */

/* ---------- desenhos ---------- */
const COR_G4={linha:"#16224a",fig:"#ffd23f",bord:"#16224a",mark:"#d62839",az:"#1e63d6"};
const pt4=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="5" fill="${COR_G4.mark}" stroke="#fff" stroke-width="2"/>${l?`<text x="${x}" y="${y-10}" text-anchor="middle" font-size="15" font-weight="800" fill="#16224a">${l}</text>`:""}`;
const seta4=(x,y,ang)=>{const a=ang*Math.PI/180,p=(dx,dy)=>`${(x+dx*Math.cos(a)-dy*Math.sin(a)).toFixed(1)},${(y+dx*Math.sin(a)+dy*Math.cos(a)).toFixed(1)}`;return `<polygon points="${p(8,0)} ${p(-6,-7)} ${p(-6,7)}" fill="${COR_G4.linha}"/>`};
/* vértices de cada figura plana (centro 100,80) */
function vertsG4(nome){
  const reg=(n,r,rot)=>Array.from({length:n},(_,i)=>{const a=(rot||-90)*Math.PI/180+i*2*Math.PI/n;return[100+r*Math.cos(a),82+r*Math.sin(a)]});
  return({triangulo:reg(3,66),equilatero:reg(3,66),isosceles:[[100,18],[150,140],[50,140]],escaleno:[[40,140],[165,140],[70,40]],retangulotri:[[45,30],[45,140],[160,140]],
    quadrado:[[45,25],[155,25],[155,135],[45,135]],retangulo:[[25,45],[175,45],[175,120],[25,120]],losango:[[100,15],[160,82],[100,149],[40,82]],
    trapezio:[[65,40],[135,40],[175,125],[25,125]],trapret:[[40,40],[120,40],[170,125],[40,125]],paralelogramo:[[55,40],[180,40],[145,125],[20,125]],
    pentagono:reg(5,66),hexagono:reg(6,66,0),octogono:reg(8,66,22.5),quadrilatero:[[40,40],[150,30],[170,130],[60,120]]})[nome];
}
const LADOS_IG4={equilatero:[0,0,0],isosceles:[1,0,1],escaleno:[1,2,3],quadrado:[1,1,1,1],losango:[1,1,1,1],retangulo:[1,2,1,2],paralelogramo:[1,2,1,2]};
const RETOS_G4={quadrado:4,retangulo:4,retangulotri:1,trapret:2,losango:0,paralelogramo:0,trapezio:0,equilatero:0,isosceles:0,escaleno:0,triangulo:0,pentagono:0,hexagono:0};
function figG4(v){
  if(v.nome==="circulo")return `<circle cx="100" cy="82" r="62" fill="${COR_G4.fig}" stroke="${COR_G4.bord}" stroke-width="5"/>`;
  if(v.nome==="aberta")return `<polyline points="40,130 60,30 150,40 165,130" fill="none" stroke="${COR_G4.bord}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  if(v.nome==="curva")return `<path d="M40 130 L40 40 L150 40 Q190 85 150 130 Z" fill="${COR_G4.fig}" stroke="${COR_G4.bord}" stroke-width="5" stroke-linejoin="round"/>`;
  const p=vertsG4(v.nome),n=p.length,ig=v.marcas&&LADOS_IG4[v.nome];
  let s=`<polygon data-lados="${n}" points="${p.map(q=>q.map(x=>x.toFixed(1)).join(",")).join(" ")}" fill="${COR_G4.fig}" stroke="${COR_G4.bord}" stroke-width="5" stroke-linejoin="round"/>`;
  if(ig)p.forEach((a,i)=>{const b=p[(i+1)%n],k=ig[i];if(!k&&v.nome!=="equilatero")return;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L*7,ny=dx/L*7,q=v.nome==="equilatero"?1:k;
    for(let t=0;t<q;t++){const o=(t-(q-1)/2)*6,ox=dx/L*o,oy=dy/L*o;s+=`<line data-marca="${i}" x1="${(mx+ox-nx).toFixed(1)}" y1="${(my+oy-ny).toFixed(1)}" x2="${(mx+ox+nx).toFixed(1)}" y2="${(my+oy+ny).toFixed(1)}" stroke="${COR_G4.mark}" stroke-width="3"/>`}});
  if(v.vert)s+=p.map(q=>`<circle data-vertice cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="6" fill="#e64a8d" stroke="#fff" stroke-width="2"/>`).join("");
  return s;
}
/* sólidos em perspectiva: prisma e pirâmide de base com n lados, cilindro, cone e esfera */
const SOL4={cubo:{n:4,t:"prisma",nome:"cubo"},prisma3:{n:3,t:"prisma",nome:"prisma de base triangular"},prisma4:{n:4,t:"prisma",nome:"prisma de base quadrada (bloco)"},prisma5:{n:5,t:"prisma",nome:"prisma de base pentagonal"},prisma6:{n:6,t:"prisma",nome:"prisma de base hexagonal"},
  pir3:{n:3,t:"piramide",nome:"pirâmide de base triangular"},pir4:{n:4,t:"piramide",nome:"pirâmide de base quadrada"},pir5:{n:5,t:"piramide",nome:"pirâmide de base pentagonal"},pir6:{n:6,t:"piramide",nome:"pirâmide de base hexagonal"},
  cilindro:{t:"redondo",nome:"cilindro"},cone:{t:"redondo",nome:"cone"},esfera:{t:"redondo",nome:"esfera"}};
const fav4=s=>{const x=SOL4[s];return x.t==="prisma"?{f:x.n+2,a:3*x.n,v:2*x.n}:x.t==="piramide"?{f:x.n+1,a:2*x.n,v:x.n+1}:null};
function solG4(s){
  const x=SOL4[s],st=`stroke="${COR_G4.bord}" stroke-width="3.5" stroke-linejoin="round"`;
  if(s==="cubo")return `<polygon points="45,65 125,65 125,145 45,145" fill="#ffd23f" ${st}/><polygon points="45,65 80,35 160,35 125,65" fill="#ffe680" ${st}/><polygon points="125,65 160,35 160,115 125,145" fill="#e0b400" ${st}/><line x1="45" y1="145" x2="80" y2="115" stroke="#16224a" stroke-width="2" stroke-dasharray="5 5"/><line x1="80" y1="115" x2="160" y2="115" stroke="#16224a" stroke-width="2" stroke-dasharray="5 5"/><line x1="80" y1="35" x2="80" y2="115" stroke="#16224a" stroke-width="2" stroke-dasharray="5 5"/>`;
  if(s==="cilindro")return `<path d="M50 45 L50 130 A50 16 0 0 0 150 130 L150 45" fill="#7fd1ff" ${st}/><ellipse cx="100" cy="45" rx="50" ry="16" fill="#bfe9ff" ${st}/>`;
  if(s==="cone")return `<path d="M100 20 L50 130 A50 16 0 0 0 150 130 Z" fill="#ff9fb3" ${st}/>`;
  if(s==="esfera")return `<circle cx="100" cy="85" r="62" fill="#b6f0a6" ${st}/><ellipse cx="100" cy="85" rx="62" ry="18" fill="none" stroke="#16224a" stroke-width="2" stroke-dasharray="5 5"/>`;
  const n=x.n,b=Array.from({length:n},(_,i)=>{const a=Math.PI/2+i*2*Math.PI/n+(n===4?Math.PI/4:0);return[100+62*Math.cos(a),130+20*Math.sin(a)]}),fr=p=>p.map(q=>q.map(v=>v.toFixed(1)).join(",")).join(" ");
  const tras=i=>b[i][1]<130-2,fill=["#ffd23f","#ffe680","#e0b400","#ffcf33","#f5c400","#ffe066"];
  if(x.t==="prisma"){const t=b.map(([px,py])=>[px,py-78]);let out=`<polygon points="${fr(b)}" fill="#e0b400" ${st}/>`;
    b.forEach((_,i)=>{const j=(i+1)%n;out+=`<polygon points="${fr([b[i],b[j],t[j],t[i]])}" fill="${fill[i%6]}" ${st}${tras(i)&&tras(j)?' stroke-dasharray="5 5" fill-opacity=".35"':""}/>`});
    return out+`<polygon points="${fr(t)}" fill="#fff1a8" ${st}/>`}
  const ap=[100,22];let out=`<polygon points="${fr(b)}" fill="#e0b400" ${st}/>`;b.forEach((_,i)=>{const j=(i+1)%n;out+=`<polygon points="${fr([b[i],b[j],ap])}" fill="${fill[i%6]}" ${st}${tras(i)&&tras(j)?' fill-opacity=".35" stroke-dasharray="5 5"':""}/>`});return out;
}
/* planificações (moldes) */
function planG4(s){
  const st=`stroke="${COR_G4.bord}" stroke-width="3" stroke-linejoin="round"`,q=(x,y,w,h,c)=>`<rect data-face x="${x}" y="${y}" width="${w}" height="${h}" fill="${c||"#ffd23f"}" ${st}/>`,tri=(p,c)=>`<polygon data-face points="${p}" fill="${c||"#ffe680"}" ${st}/>`;
  if(s==="cubo")return q(70,6,36,36)+q(34,42,36,36)+q(70,42,36,36)+q(106,42,36,36)+q(142,42,36,36)+q(70,78,36,36);
  if(s==="pir4")return q(80,52,44,44)+tri("80,52 124,52 102,10")+tri("124,52 124,96 166,74")+tri("80,96 124,96 102,138")+tri("80,52 80,96 38,74");
  if(s==="prisma3")return q(30,50,46,50)+q(76,50,46,50)+q(122,50,46,50)+tri("76,50 122,50 99,10")+tri("76,100 122,100 99,140");
  if(s==="pir3")return tri("100,14 46,108 154,108")+tri("46,108 154,108 100,150","#ffd23f")+tri("100,14 46,108 22,30","#ffd23f")+tri("100,14 154,108 178,30","#ffd23f");
  if(s==="cilindro")return `<rect data-face x="40" y="44" width="120" height="66" fill="#7fd1ff" ${st}/><circle data-face cx="100" cy="24" r="20" fill="#bfe9ff" ${st}/><circle data-face cx="100" cy="130" r="20" fill="#bfe9ff" ${st}/>`;
  if(s==="cone")return `<path data-face d="M100 12 L40 110 A70 70 0 0 0 160 110 Z" fill="#ff9fb3" ${st}/><circle data-face cx="100" cy="138" r="14" fill="#ffd0da" ${st}/>`;
  return "";
}
/* malha com letras (colunas A–F) e números (linhas 1–5, de baixo para cima) */
const COL4="ABCDEF",celTxt4=c=>COL4[Math.floor(c/10)-1]+(c%10),celCod4=(col,lin)=>(col+1)*10+lin;
function malG4(v){
  const z=34,X0=26,Y0=6,NC=6,NL=5,cx=c=>X0+c*z,ly=l=>Y0+(NL-l)*z;let s="";
  for(let c=0;c<NC;c++)for(let l=1;l<=NL;l++)s+=`<rect data-casa="${COL4[c]}${l}" x="${cx(c)}" y="${ly(l)}" width="${z}" height="${z}" fill="${(v.pint||[]).includes(celCod4(c,l))?"#ffd23f":"#fff"}" stroke="#9aa3b5" stroke-width="1.5"/>`;
  for(let c=0;c<NC;c++)s+=`<text x="${cx(c)+z/2}" y="${Y0+NL*z+18}" text-anchor="middle" font-size="15" font-weight="800" fill="#16224a">${COL4[c]}</text>`;
  for(let l=1;l<=NL;l++)s+=`<text x="${X0-12}" y="${ly(l)+z/2+5}" text-anchor="middle" font-size="15" font-weight="800" fill="#16224a">${l}</text>`;
  if(v.eixo)s+=`<line data-eixo x1="${cx(3)}" y1="${Y0-4}" x2="${cx(3)}" y2="${Y0+NL*z+4}" stroke="${COR_G4.mark}" stroke-width="4" stroke-dasharray="8 6"/>`;
  (v.itens||[]).forEach(([cod,em])=>{const c=Math.floor(cod/10)-1,l=cod%10;s+=`<text data-item="${celTxt4(cod)}" x="${cx(c)+z/2}" y="${ly(l)+z/2+8}" text-anchor="middle" font-size="22">${em}</text>`});
  return `<svg viewBox="0 0 ${X0+NC*z+6} ${Y0+NL*z+26}" role="img" aria-label="malha com colunas de A a F e linhas de 1 a 5">${s}</svg>`;
}
function svgGeo4(v){
  const L=COR_G4.linha;let s="",vb="0 0 200 160";
  if(v.k==="linha"){vb="0 0 220 80";const a=[40,45],b=[180,45];
    s=`<line data-linha="${v.nome}" x1="${v.nome==="segmento"?a[0]:v.nome==="semirreta"?a[0]:12}" y1="45" x2="${v.nome==="segmento"?b[0]:208}" y2="45" stroke="${L}" stroke-width="4"/>`;
    if(v.nome!=="segmento")s+=seta4(208,45,0);if(v.nome==="reta")s+=seta4(12,45,180);s+=pt4(a[0],45,"A")+pt4(b[0],45,"B")}
  else if(v.k==="curva"){vb="0 0 220 130";   /* linhas do livro (U8 p. 196): simples aberta, simples fechada, não simples (se cruza) */
    const P={"simples aberta":"M18 100 C50 20 90 20 110 70 S170 120 204 30","simples fechada":"M110 14 C175 10 210 60 180 100 C150 130 70 125 40 100 C10 75 40 18 110 14 Z","não simples":"M30 65 C30 10 110 10 110 65 C110 120 190 120 190 65 C190 10 110 10 110 65 C110 120 30 120 30 65 Z","não simples aberta":"M20 110 C60 0 150 0 120 60 C90 120 40 40 110 30 S200 40 205 110"}[v.nome];
    s=`<path data-curva="${v.nome}" d="${P}" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`}
  else if(v.k==="par"){vb="0 0 200 140";
    if(v.nome==="paralelas")s=`<line x1="20" y1="45" x2="180" y2="45" stroke="${L}" stroke-width="4"/><line x1="20" y1="95" x2="180" y2="95" stroke="${L}" stroke-width="4"/>`;
    else if(v.nome==="perpendiculares")s=`<line x1="20" y1="70" x2="180" y2="70" stroke="${L}" stroke-width="4"/><line x1="100" y1="10" x2="100" y2="130" stroke="${L}" stroke-width="4"/><rect x="100" y="52" width="18" height="18" fill="none" stroke="${COR_G4.mark}" stroke-width="3"/>`;
    else s=`<line x1="20" y1="110" x2="180" y2="30" stroke="${L}" stroke-width="4"/><line x1="30" y1="40" x2="170" y2="110" stroke="${L}" stroke-width="4"/>`;
    s=`<g data-par="${v.nome}">${s}</g>`}
  else if(v.k==="angulo"){vb="0 0 200 150";const a=v.ab*Math.PI/180,O=[50,125],P=[O[0]+130,O[1]],Q=[O[0]+130*Math.cos(a),O[1]-130*Math.sin(a)];
    const ra=36,A1=[O[0]+ra,O[1]],A2=[O[0]+ra*Math.cos(a),O[1]-ra*Math.sin(a)];
    s=`<g data-angulo="${v.ab}"><line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${L}" stroke-width="5" stroke-linecap="round"/><line x1="${O[0]}" y1="${O[1]}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M${A1[0]} ${A1[1]} A${ra} ${ra} 0 0 0 ${A2[0].toFixed(1)} ${A2[1].toFixed(1)}" fill="none" stroke="${COR_G4.az}" stroke-width="4"/></g>`}
  else if(v.k==="giro"){vb="0 0 200 160";const ang={cima:-90,direita:0,baixo:90,esquerda:180}[v.de],a=ang*Math.PI/180,C=[100,82],T=[C[0]+50*Math.cos(a),C[1]+50*Math.sin(a)];
    s=`<circle cx="100" cy="82" r="62" fill="none" stroke="#c9cfdc" stroke-width="2" stroke-dasharray="6 6"/><line data-de="${v.de}" x1="100" y1="82" x2="${T[0].toFixed(1)}" y2="${T[1].toFixed(1)}" stroke="${COR_G4.az}" stroke-width="6" stroke-linecap="round"/>${seta4(T[0],T[1],ang)}<text x="100" y="155" text-anchor="middle" font-size="13" font-weight="800" fill="#16224a">virado para ${v.de}</text>`}
  else if(v.k==="fig")s=figG4(v);
  else if(v.k==="sol")s=`<g data-solido="${v.nome}">${solG4(v.nome)}</g>`;
  else if(v.k==="plan")s=`<g data-plan="${v.nome}">${planG4(v.nome)}</g>`;
  else if(v.k==="malha")return malG4(v);
  return `<svg viewBox="${vb}" role="img" aria-label="${v.k} ${v.nome||v.de||""}">${s}</svg>`;
}

/* ---------- ajudantes ---------- */
/* questão de NOME: escolher entre 4 nomes (código = posição + 1 na lista), ou ligar */
function fechaNome4(sp,nomes,certo,extra){
  const outros=embaralhar(nomes.filter(n=>n!==certo)).slice(0,3),op=embaralhar([certo,...outros]),cod=n=>nomes.indexOf(n)+1;
  return{...sp,tipo:"escolha",resposta:cod(certo),calc:`${cod(certo)}`,opcoes:op.map(cod),rotulos:Object.fromEntries(op.map(n=>[cod(n),n])),respTxt:certo,sim:[],chave:sp.enunciado+JSON.stringify(sp.visual||"")+certo,...(extra||{})};
}
const fechaNum4=(tipo,sp)=>fecha4(tipo,sp);

/* ---------- 16. Retas e ângulos ---------- */
const DIR4=["cima","direita","baixo","esquerda"];
function montarRetas4(d,tipo,nivel){
  const dica="Segmento tem duas pontas; reta não acaba nunca; semirreta tem uma ponta só. Paralelas nunca se encontram; perpendiculares se cruzam formando um canto igual ao do caderno.";
  const dicaA="Compare com o canto do caderno: igual é reto; mais fechado (pontudo) é agudo; mais aberto é obtuso. Um quarto de volta forma um ângulo reto.";
  const ab=t=>t==="reto"?90:t==="agudo"?rnd(25,65):rnd(115,155);
  const nomeLinha=()=>{const n=umDe(["segmento","reta","semirreta"]);return fechaNome4({enunciado:"Como se chama esta linha?",visual:{tipo:"geo",k:"linha",nome:n},dica,erro:`É ${n==="reta"?"uma reta: tem setas nas duas pontas porque não acaba nunca":n==="segmento"?"um segmento: começa num ponto e termina no outro":"uma semirreta: começa num ponto e continua sem fim para um lado só"}.`},["segmento","reta","semirreta","ponto"],n)};
  const par=()=>{const n=umDe(["paralelas","perpendiculares","concorrentes"]);return fechaNome4({enunciado:"Como são estas duas retas?",visual:{tipo:"geo",k:"par",nome:n},dica,erro:n==="paralelas"?"São paralelas: andam lado a lado e nunca se encontram, como os trilhos do trem.":n==="perpendiculares"?"São perpendiculares: se cruzam formando um canto reto, igual ao do caderno.":"Elas se cruzam, mas sem formar canto reto: são concorrentes (não perpendiculares)."},["paralelas","perpendiculares","concorrentes","iguais"],n)};
  const dicaL="Linha simples não se cruza; linha não simples se cruza (passa por um ponto mais de uma vez). Fechada começa e termina no mesmo ponto; aberta tem duas pontas soltas.";
  const CURVAS4=["simples aberta","simples fechada","não simples","não simples aberta"];
  const linhaS=()=>{const n=umDe(CURVAS4),simp=!n.startsWith("não");return fechaNome4({enunciado:"Esta linha é simples ou não simples?",visual:{tipo:"geo",k:"curva",nome:n},dica:dicaL,erro:simp?"É simples: em nenhum lugar ela se cruza.":"É não simples: ela se cruza, passando duas vezes pelo mesmo ponto."},["simples","não simples","reta","segmento"],simp?"simples":"não simples",{chave:"ls"+n})};
  const linhaF=()=>{const n=umDe(CURVAS4),fech=n==="simples fechada"||n==="não simples";return fechaNome4({enunciado:"Esta linha é aberta ou fechada?",visual:{tipo:"geo",k:"curva",nome:n},dica:dicaL,erro:fech?"É fechada: começa e termina no mesmo ponto, sem pontas soltas.":"É aberta: tem duas pontas soltas, não volta ao ponto de partida."},["aberta","fechada","paralela","perpendicular"],fech?"fechada":"aberta",{chave:"lf"+n})};
  const linhaN=()=>{const n=umDe(CURVAS4);return fechaNome4({enunciado:"Qual é o nome desta linha?",visual:{tipo:"geo",k:"curva",nome:n},dica:dicaL,erro:`É uma linha ${n}${n==="não simples"?" fechada":""}.`},["simples aberta","simples fechada","não simples fechada","não simples aberta"],n==="não simples"?"não simples fechada":n,{chave:"ln"+n})};
  const pontasL=()=>{const [n,k]=umDe([["simples aberta",2],["simples fechada",0],["não simples aberta",2],["não simples",0]]);return{enunciado:"Quantas pontas soltas tem esta linha?",lac:"Complete: a linha tem ___ pontas soltas.",resposta:k,calc:`${k}`,visual:{tipo:"geo",k:"curva",nome:n},dica:dicaL,sim:[0,1,2,3].filter(x=>x!==k),erro:k?"Linha aberta tem duas pontas soltas.":"Linha fechada não tem ponta solta: começa e termina no mesmo ponto."}};
  const pontas=()=>{const [n,k]=umDe([["um segmento",2],["uma semirreta",1],["uma reta",0]]);return{enunciado:`Quantas pontas (onde a linha termina) tem ${n}?`,lac:`Complete: ${n} tem ___ pontas.`,resposta:k,calc:`${k}`,dica,sim:[0,1,2,3].filter(x=>x!==k),erro:`${n[0].toUpperCase()+n.slice(1)} tem ${k} ${k===1?"ponta":"pontas"}: ${k===2?"começa e termina":k===1?"começa num ponto e segue sem fim":"não começa nem termina, segue sem fim para os dois lados"}.`}};
  const ladosSeg=()=>{const [nm,n]=umDe([["triângulo",3],["quadrado",4],["pentágono",5],["hexágono",6]]);return{enunciado:`Quantos segmentos formam o contorno de um ${nm}?`,lac:`Complete: o ${nm} tem ___ segmentos no contorno.`,resposta:n,calc:`${n}`,visual:{tipo:"geo",k:"fig",nome:{"triângulo":"equilatero","quadrado":"quadrado","pentágono":"pentagono","hexágono":"hexagono"}[nm],vert:true},dica,sim:[n+1,n-1,n*2],erro:`Cada lado é um segmento (vai de um vértice a outro): o ${nm} tem ${n}.`}};
  const tipoAng=()=>{const t=umDe(["reto","agudo","obtuso"]);return fechaNome4({enunciado:"Que tipo de ângulo é este?",visual:{tipo:"geo",k:"angulo",ab:ab(t)},dica:dicaA,erro:`É ${t}: ${t==="reto"?"igual ao canto do caderno (um quarto de volta)":t==="agudo"?"mais fechado que o canto do caderno":"mais aberto que o canto do caderno"}.`},["reto","agudo","obtuso","raso"],t)};
  const giro=(dois)=>{const de=umDe(DIR4),lado=umDe(["direita","esquerda"]),q=dois?rnd(1,2):umDe([1,2,3]),q2=dois?umDe([1,2]):0,sg=lado==="direita"?1:-1,fim=DIR4[((DIR4.indexOf(de)+sg*(q+q2))%4+4)%4],fr=k=>k===1?"um quarto de volta":k===2?"meia volta":"três quartos de volta";
    return fechaNome4({enunciado:`O Pyri está virado para ${de==="direita"||de==="esquerda"?"a "+de:de}. Ele gira ${fr(q)} para a ${lado}${dois?` e depois mais ${fr(q2)} para a ${lado}`:""}. Para onde ele fica virado?`,visual:{tipo:"geo",k:"giro",de},dica:dicaA,erro:`Cada quarto de volta para a ${lado} muda uma direção: ${q+q2} ${q+q2===1?"quarto":"quartos"} de volta a partir de ${de} → ${fim}.`},DIR4,fim)};
  const quartos=()=>{const [t,k]=umDe([["meia volta",2],["uma volta inteira",4],["três quartos de volta",3]]);return{enunciado:`Quantos quartos de volta são precisos para dar ${t}?`,lac:`Complete: ${t} = ___ quartos de volta.`,resposta:k,calc:`${k}`,dica:dicaA,sim:[1,2,3,4,5].filter(x=>x!==k),erro:`Um quarto de volta é um ângulo reto. ${t[0].toUpperCase()+t.slice(1)} são ${k} quartos.`}};
  const retosFig=()=>{const nm=umDe(["quadrado","retangulo","retangulotri","trapret","losango","paralelogramo"]),k=RETOS_G4[nm];
    return{enunciado:"Quantos ângulos retos (iguais ao canto do caderno) tem esta figura?",lac:"Complete: a figura tem ___ ângulos retos.",resposta:k,calc:`${k}`,visual:{tipo:"geo",k:"fig",nome:nm},dica:dicaA,sim:[0,1,2,3,4].filter(x=>x!==k),erro:`Encostando o canto do caderno em cada canto da figura: ${k} ${k===1?"é reto":"são retos"}.`}};
  const somaGiro=()=>{const a=rnd(1,2),b=rnd(1,2);return{enunciado:`O Pyri girou ${a===1?"um quarto de volta":"meia volta"} e depois ${b===1?"um quarto de volta":"meia volta"}, sempre para o mesmo lado. Quantos quartos de volta ele girou ao todo?`,lac:"Complete: ele girou ___ quartos de volta.",resposta:a+b,calc:`${a}+${b}`,dica:dicaA,sim:[a,b,a*b+1,4].filter(x=>x!==a+b),erro:`Meia volta são dois quartos. Juntando: ${a} + ${b} = ${a+b} quartos de volta.`}};
  if(tipo==="relacionar"){const pares=embaralhar([{e:"nunca se encontram",d:"paralelas"},{e:"cruzam formando canto reto",d:"perpendiculares"},{e:"duas pontas",d:"segmento"},{e:"não acaba nunca",d:"reta"},{e:"linha que se cruza",d:"não simples"},{e:"começa e termina no mesmo ponto",d:"linha fechada"},{e:"igual ao canto do caderno",d:"ângulo reto"},{e:"mais fechado que o reto",d:"ângulo agudo"},{e:"mais aberto que o reto",d:"ângulo obtuso"}]).slice(0,4);
    return relac4("Ligue cada descrição ao seu nome.",pares,"r16",dica)}
  const num=tipo==="digitar"||tipo==="lacuna";
  let pool;
  if(nivel==="bronze")pool=num?[pontas,ladosSeg,pontasL]:[nomeLinha,par,linhaS,linhaF];
  else if(nivel==="prata"&&!num&&Math.random()<.25)pool=[linhaN];
  else if(nivel==="prata"&&!pool)pool=num?[quartos,()=>{const q=quartos();return q},retosFig]:[tipoAng,tipoAng,()=>giro(false)];
  else pool=num?[retosFig,somaGiro]:[()=>giro(true),()=>giro(true),tipoAng];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fechaNum4(tipo,q);
}

/* ---------- 17. Figuras planas ---------- */
const NLADOS4={3:"triângulo",4:"quadrilátero",5:"pentágono",6:"hexágono",8:"octógono"},FIGN4={3:"equilatero",4:"quadrilatero",5:"pentagono",6:"hexagono",8:"octogono"};
function montarFiguras4(d,tipo,nivel){
  const dica="Polígono é uma figura fechada só com lados retos. O nome vem do número de lados: tri, quadri, penta, hexa, octo. Vértice é o canto onde dois lados se encontram.";
  const ePoli=()=>{const nm=umDe(["circulo","aberta","curva","pentagono","quadrado","escaleno"]),sim=["pentagono","quadrado","escaleno"].includes(nm);
    return fechaNome4({enunciado:"Esta figura é um polígono?",visual:{tipo:"geo",k:"fig",nome:nm},dica,erro:sim?"Sim: é fechada e todos os lados são retos.":nm==="aberta"?"Não: a figura não é fechada.":"Não: tem uma parte curva; polígono só tem lados retos."},["sim, é polígono","não é polígono","é um sólido","é uma reta"],sim?"sim, é polígono":"não é polígono")};
  const contar=(o)=>{const n=umDe([3,4,5,6,8]);return{enunciado:`Quantos ${o} tem esta figura?`,lac:`Complete: a figura tem ___ ${o}.`,resposta:n,calc:`${n}`,visual:{tipo:"geo",k:"fig",nome:FIGN4[n],vert:o==="vértices"},dica,sim:[n+1,n-1,n+2],erro:`Contando um por um: ${n} ${o}. Num polígono, o número de lados é igual ao de vértices.`}};
  const nomeL=()=>{const n=umDe([3,4,5,6,8]);return fechaNome4({enunciado:"Qual é o nome desta figura, pelo número de lados?",visual:{tipo:"geo",k:"fig",nome:FIGN4[n],vert:true},dica,erro:`Ela tem ${n} lados: é um ${NLADOS4[n]}.`},Object.values(NLADOS4),NLADOS4[n])};
  const triT=()=>{const t=umDe(["equilatero","isosceles","escaleno"]),nm={equilatero:"equilátero (3 lados iguais)",isosceles:"isósceles (2 lados iguais)",escaleno:"escaleno (lados diferentes)"};
    return fechaNome4({enunciado:"As marquinhas mostram os lados iguais. Que triângulo é este?",visual:{tipo:"geo",k:"fig",nome:t,marcas:true},dica:"Lados com a mesma marquinha têm o mesmo tamanho. Três iguais, dois iguais ou nenhum igual.",erro:`É ${nm[t]}.`},[...Object.values(nm),"quadrilátero (4 lados)"],nm[t])};
  const quadT=()=>{const t=umDe(["quadrado","retangulo","losango","trapezio","paralelogramo"]),nm={quadrado:"quadrado",retangulo:"retângulo",losango:"losango",trapezio:"trapézio",paralelogramo:"paralelogramo"};
    return fechaNome4({enunciado:"Que quadrilátero é este?",visual:{tipo:"geo",k:"fig",nome:t,marcas:true},dica:"Veja se os lados são iguais e se os cantos são retos. O trapézio tem só um par de lados paralelos.",erro:{quadrado:"Quadrado: 4 lados iguais e 4 ângulos retos.",retangulo:"Retângulo: 4 ângulos retos e lados opostos iguais.",losango:"Losango: 4 lados iguais, mas sem ângulos retos.",trapezio:"Trapézio: só um par de lados paralelos.",paralelogramo:"Paralelogramo: dois pares de lados paralelos, sem ângulos retos."}[t]},Object.values(nm),nm[t])};
  const pistas=()=>{const [p,c]=umDe([["4 lados iguais e 4 ângulos retos","quadrado"],["4 ângulos retos, mas só os lados opostos iguais","retângulo"],["4 lados iguais e nenhum ângulo reto","losango"],["3 lados, todos iguais","triângulo equilátero"],["só um par de lados paralelos","trapézio"],["6 lados","hexágono"]]);
    return fechaNome4({enunciado:`Sou um polígono com ${p}. Quem sou eu?`,dica,erro:`Com ${p}, é o ${c}.`},["quadrado","retângulo","losango","triângulo equilátero","trapézio","hexágono"],c)};
  const juntar=()=>{const a=rnd(1,3),b=rnd(1,3),c=rnd(0,2),t=a*3+b*4+c*5;return{enunciado:`Quantos lados há ao todo em ${a} ${a>1?"triângulos":"triângulo"}${c?`, ${b} ${b>1?"quadrados":"quadrado"} e ${c} ${c>1?"pentágonos":"pentágono"}`:` e ${b} ${b>1?"quadrados":"quadrado"}`}?`,lac:"Complete: ao todo são ___ lados.",resposta:t,calc:`${a}*3+${b}*4+${c}*5`,dica,sim:[t+1,t-1,a+b+c,t+3],erro:`Triângulo tem 3, quadrado 4 e pentágono 5: ${a} × 3 + ${b} × 4${c?` + ${c} × 5`:""} = ${t}.`}};
  const retos=()=>{const nm=umDe(["quadrado","retangulo","losango","trapret"]),k=RETOS_G4[nm];return{enunciado:"Quantos ângulos retos tem este quadrilátero?",lac:"Complete: ele tem ___ ângulos retos.",resposta:k,calc:`${k}`,visual:{tipo:"geo",k:"fig",nome:nm},dica:"Encoste o canto do caderno em cada canto da figura.",sim:[0,1,2,4].filter(x=>x!==k),erro:`Conferindo canto por canto: ${k} ${k===1?"ângulo reto":"ângulos retos"}.`}};
  if(tipo==="relacionar"){const ns=embaralhar([3,4,5,6,8]).slice(0,4);return relac4("Ligue cada número de lados ao nome do polígono.",ns.map(n=>({e:`${n} lados`,d:NLADOS4[n]})),"f17",dica)}
  const num=tipo==="digitar"||tipo==="lacuna";let pool;
  if(nivel==="bronze")pool=num?[()=>contar("lados"),()=>contar("vértices")]:[ePoli,nomeL,nomeL];
  else if(nivel==="prata")pool=num?[retos,()=>contar("vértices")]:[triT,quadT,quadT];
  else pool=num?[juntar,retos]:[pistas,pistas,quadT];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fechaNum4(tipo,q);
}

/* ---------- 18. Sólidos geométricos ---------- */
function montarSolidos4(d,tipo,nivel){
  const dica="Faces são as partes planas; arestas são as linhas onde duas faces se encontram; vértices são as pontas. Prisma tem duas bases iguais; pirâmide termina numa ponta.";
  const ROL=["cilindro","cone","esfera"],POL=["cubo","prisma3","pir4","pir3","prisma6"];
  const rola=()=>{const s=umDe([...ROL,...POL]),r=ROL.includes(s);return fechaNome4({enunciado:"Este sólido rola com facilidade?",visual:{tipo:"geo",k:"sol",nome:s},dica:"Os sólidos com parte arredondada rolam (corpos redondos). Os que só têm faces planas não rolam (poliedros).",erro:r?`Sim: o ${SOL4[s].nome} tem parte arredondada, por isso rola.`:`Não: só tem faces planas, é um poliedro.`},["sim, rola","não rola","só rola de lado","vira reta"],r?"sim, rola":"não rola")};
  const nomeS=()=>{const s=umDe(["cubo","cilindro","cone","esfera","prisma3","pir4"]),nm={cubo:"cubo",cilindro:"cilindro",cone:"cone",esfera:"esfera",prisma3:"prisma",pir4:"pirâmide"};
    return fechaNome4({enunciado:"Qual é o nome deste sólido?",visual:{tipo:"geo",k:"sol",nome:s},dica,erro:`É ${s==="esfera"?"uma":"um"} ${SOL4[s].nome}.`},Object.values(nm),nm[s])};
  const conta=()=>{const s=umDe(["cubo","prisma3","pir4","pir3","prisma5","pir5","prisma6","pir6"]),o=umDe(["faces","arestas","vértices"]),v=fav4(s),k=o==="faces"?v.f:o==="arestas"?v.a:v.v;
    return{enunciado:`${o==="vértices"?"Quantos":"Quantas"} ${o} tem ${s==="cubo"?"o cubo":"este sólido ("+SOL4[s].nome+")"}?`,lac:`Complete: ${s==="cubo"?"o cubo":"o sólido"} tem ___ ${o}.`,resposta:k,calc:`${k}`,visual:{tipo:"geo",k:"sol",nome:s},dica,sim:[v.f,v.a,v.v,k+1,k-1].filter(x=>x!==k&&x>0),
      erro:`${SOL4[s].nome[0].toUpperCase()+SOL4[s].nome.slice(1)}: ${v.f} faces, ${v.a} arestas e ${v.v} vértices.`}};
  const prisPir=()=>{const s=umDe(["prisma3","prisma5","prisma6","pir3","pir5","pir6","cubo"]),p=SOL4[s].t==="prisma";return fechaNome4({enunciado:"Este sólido é um prisma ou uma pirâmide?",visual:{tipo:"geo",k:"sol",nome:s},dica,erro:p?"Prisma: tem duas bases iguais, uma em cima e outra embaixo.":"Pirâmide: tem uma base e as faces terminam numa ponta só."},["prisma","pirâmide","corpo redondo","polígono"],p?"prisma":"pirâmide")};
  const plan=()=>{const s=umDe(["cubo","pir4","prisma3","pir3","cilindro","cone"]),nm={cubo:"cubo",pir4:"pirâmide de base quadrada",prisma3:"prisma de base triangular",pir3:"pirâmide de base triangular",cilindro:"cilindro",cone:"cone"};
    return fechaNome4({enunciado:"Dobrando este molde (planificação), que sólido se monta?",visual:{tipo:"geo",k:"plan",nome:s},dica:"Conte as faces do molde e veja as formas: quadrados, triângulos, retângulos ou círculos.",erro:`Este molde monta ${s==="pir4"||s==="pir3"?"a":"o"} ${nm[s]}.`},Object.values(nm),nm[s])};
  const pistas=()=>{const [p,c]=umDe([["5 faces: 1 quadrada e 4 triangulares","pirâmide de base quadrada"],["6 faces quadradas iguais","cubo"],["2 bases triangulares e 3 faces retangulares","prisma de base triangular"],["4 faces, todas triangulares","pirâmide de base triangular"],["uma base redonda e uma ponta","cone"],["duas bases redondas e rola","cilindro"]]);
    return fechaNome4({enunciado:`Tenho ${p}. Quem sou eu?`,dica,erro:`Com ${p}, é ${/pirâmide/.test(c)?"a":"o"} ${c}.`},["pirâmide de base quadrada","cubo","prisma de base triangular","pirâmide de base triangular","cone","cilindro"],c)};
  const faceMolde=()=>{const s=umDe(["cubo","pir4","prisma3","pir3"]),k=fav4(s).f;return{enunciado:"Quantas faces tem este molde (planificação)?",lac:"Complete: o molde tem ___ faces.",resposta:k,calc:`${k}`,visual:{tipo:"geo",k:"plan",nome:s},dica:"Cada pedaço do molde vira uma face do sólido.",sim:[k+1,k-1,k+2],erro:`Contando os pedaços: ${k} faces.`}};
  if(tipo==="relacionar"){const pares=embaralhar([{e:"6 faces, 12 arestas",d:"cubo"},{e:"termina numa ponta",d:"pirâmide"},{e:"duas bases iguais",d:"prisma"},{e:"rola, sem faces planas",d:"esfera"},{e:"base redonda e ponta",d:"cone"}]).slice(0,4);return relac4("Ligue cada pista ao sólido.",pares,"s18",dica)}
  const num=tipo==="digitar"||tipo==="lacuna";let pool;
  if(nivel==="bronze")pool=num?[()=>{const q=conta();return q},faceMolde]:[rola,nomeS,nomeS];
  else if(nivel==="prata")pool=num?[conta,conta]:[prisPir,prisPir,nomeS];
  else pool=num?[conta,faceMolde]:[plan,plan,pistas];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fechaNum4(tipo,q);
}

/* ---------- 19. Localização e simetria ---------- */
function montarLocal4(d,tipo,nivel){
  const dica="Na malha, primeiro a letra (anda para o lado) e depois o número (sobe). Na simetria, a figura dobra no eixo e as duas metades se encaixam como num espelho.";
  const EM=["⭐","🍎","⚽","🍬","🎁"];
  const onde=()=>{const c=rnd(0,5),l=rnd(1,5),cod=celCod4(c,l),em=umDe(EM),outros=[celCod4(Math.min(5,c+1),l),celCod4(c,Math.max(1,Math.min(5,l===5?4:l+1))),celCod4(l-1<6?l-1:0,c+1<=5?c+1:1)].filter(x=>x!==cod);
    const ops=[...new Set([cod,...outros,celCod4((c+3)%6,((l+1)%5)+1)])].slice(0,4);while(ops.length<4){const x=celCod4(rnd(0,5),rnd(1,5));if(!ops.includes(x))ops.push(x)}
    const op=embaralhar(ops);return{enunciado:`Em que casa está o ${em}?`,tipo:"escolha",resposta:cod,calc:`${cod}`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,celTxt4(o)])),respTxt:celTxt4(cod),visual:{tipo:"geo",k:"malha",itens:[[cod,em]]},dica,sim:[],chave:"onde"+cod+em,erro:`Primeiro a letra da coluna (${COL4[c]}), depois o número da linha (${l}): ${celTxt4(cod)}.`}};
  const passos=()=>{for(;;){const c=rnd(0,5),l=rnd(1,5),dx=rnd(-3,3),dy=rnd(-3,3);if(!dx&&!dy)continue;const c2=c+dx,l2=l+dy;if(c2<0||c2>5||l2<1||l2>5)continue;
      const tx=[dx?`${Math.abs(dx)} ${Math.abs(dx)>1?"casas":"casa"} para a ${dx>0?"direita":"esquerda"}`:"",dy?`${Math.abs(dy)} ${Math.abs(dy)>1?"casas":"casa"} para ${dy>0?"cima":"baixo"}`:""].filter(Boolean).join(" e depois ");return{c,l,c2,l2,dx,dy,tx}}};
  const traj=()=>{const t=passos(),cod=celCod4(t.c2,t.l2),ini=celCod4(t.c,t.l),cand=[cod,celCod4(t.c2,t.l),celCod4(t.c,t.l2),celCod4(Math.max(0,Math.min(5,t.c-t.dx)),Math.max(1,Math.min(5,t.l-t.dy)))];
    const ops=[...new Set(cand)];while(ops.length<4){const x=celCod4(rnd(0,5),rnd(1,5));if(!ops.includes(x))ops.push(x)}const op=embaralhar(ops.slice(0,4));
    return{enunciado:`O Pyri está na casa ${celTxt4(ini)}. Ele anda ${t.tx}. Em que casa ele chega?`,tipo:"escolha",resposta:cod,calc:`${cod}`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,celTxt4(o)])),respTxt:celTxt4(cod),visual:{tipo:"geo",k:"malha",itens:[[ini,"🔥"]]},dica,sim:[],chave:"traj"+ini+t.tx,erro:`De ${celTxt4(ini)}, ${t.tx}: chega em ${celTxt4(cod)}.`}};
  const casasAndou=()=>{const t=passos(),k=Math.abs(t.dx)+Math.abs(t.dy),ini=celCod4(t.c,t.l);return{enunciado:`O Pyri sai da casa ${celTxt4(ini)} e anda ${t.tx}. Quantas casas ele andou ao todo?`,lac:"Complete: ele andou ___ casas.",resposta:k,calc:`${Math.abs(t.dx)}+${Math.abs(t.dy)}`,visual:{tipo:"geo",k:"malha",itens:[[ini,"🔥"]]},dica,sim:[k+1,k-1,Math.abs(t.dx)],erro:`${Math.abs(t.dx)} + ${Math.abs(t.dy)} = ${k} casas.`}};
  const giroLado=()=>{const de=umDe(DIR4),lado=umDe(["direita","esquerda"]),fim=DIR4[((DIR4.indexOf(de)+(lado==="direita"?1:-1))%4+4)%4];return fechaNome4({enunciado:`O Pyri olha para ${de==="direita"||de==="esquerda"?"a "+de:de} na malha e vira um quarto de volta para a ${lado}. Para onde ele fica olhando?`,visual:{tipo:"geo",k:"giro",de},dica,erro:`Um quarto de volta para a ${lado}, saindo de ${de}: ${fim}.`},DIR4,fim)};
  const formaSim=()=>{const metade=[];const n=rnd(2,4);for(;metade.length<n;){const c=rnd(0,2),l=rnd(1,5),x=celCod4(c,l);if(!metade.includes(x))metade.push(x)}return metade};
  const espelho=c=>celCod4(5-(Math.floor(c/10)-1),c%10);
  const completar=()=>{const m=formaSim(),k=m.length*2;return{enunciado:"A linha vermelha é o eixo de simetria. Completando o outro lado igual a um espelho, quantos quadradinhos pintados a figura inteira terá?",lac:"Complete: a figura inteira terá ___ quadradinhos.",resposta:k,calc:`${m.length}*2`,visual:{tipo:"geo",k:"malha",eixo:true,pint:m},dica,sim:[m.length,k+1,k-1,k+2],erro:`Do outro lado do eixo aparece uma cópia espelhada: ${m.length} + ${m.length} = ${k}.`}};
  const casaEsp=()=>{const m=formaSim(),a=umDe(m),r=espelho(a),cand=[r,celCod4(Math.floor(r/10)-1,Math.min(5,(r%10)+1)),a,celCod4(Math.max(0,Math.floor(r/10)-2),r%10)];const ops=[...new Set(cand)];while(ops.length<4){const x=celCod4(rnd(3,5),rnd(1,5));if(!ops.includes(x))ops.push(x)}const op=embaralhar(ops.slice(0,4));
    return{enunciado:`O eixo de simetria é a linha vermelha. A casa ${celTxt4(a)} está pintada. Qual casa fica pintada do outro lado, como num espelho?`,tipo:"escolha",resposta:r,calc:`${r}`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,celTxt4(o)])),respTxt:celTxt4(r),visual:{tipo:"geo",k:"malha",eixo:true,pint:m},dica,sim:[],chave:"esp"+m.join()+a,erro:`A mesma distância do eixo, do outro lado, na mesma linha: ${celTxt4(a)} ↔ ${celTxt4(r)}.`}};
  const eixos=()=>{const [nm,k,f]=umDe([["quadrado",4,"quadrado"],["retângulo",2,"retangulo"],["triângulo equilátero",3,"equilatero"],["losango",2,"losango"]]);return{enunciado:`Quantos eixos de simetria tem o ${nm}?`,lac:`Complete: o ${nm} tem ___ eixos de simetria.`,resposta:k,calc:`${k}`,visual:{tipo:"geo",k:"fig",nome:f},dica:"Um eixo de simetria divide a figura em duas metades que se encaixam quando dobramos.",sim:[1,2,3,4,0].filter(x=>x!==k),erro:`O ${nm} tem ${k} eixos: são as dobras que encaixam as duas metades.`}};
  const volta=()=>{const t=passos(),cod=celCod4(t.c,t.l),fim=celCod4(t.c2,t.l2);const ops=[...new Set([cod,fim,celCod4(t.c2,t.l),celCod4(t.c,t.l2)])];while(ops.length<4){const x=celCod4(rnd(0,5),rnd(1,5));if(!ops.includes(x))ops.push(x)}const op=embaralhar(ops.slice(0,4));
    return{enunciado:`O Pyri chegou na casa ${celTxt4(fim)} depois de andar ${t.tx}. De que casa ele saiu?`,tipo:"escolha",resposta:cod,calc:`${cod}`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,celTxt4(o)])),respTxt:celTxt4(cod),visual:{tipo:"geo",k:"malha",itens:[[fim,"🔥"]]},dica,sim:[],chave:"volta"+fim+t.tx,erro:`Fazendo o caminho de volta (ao contrário), ele saiu de ${celTxt4(cod)}.`}};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const c=rnd(0,5),l=rnd(1,5),t=`${COL4[c]}${l}`,e=`coluna ${COL4[c]}, linha ${l}`;if(vd.has(t))continue;vd.add(t);pares.push({e,d:t})}return relac4("Ligue cada descrição à casa da malha.",pares,"l19",dica)}
  const num=tipo==="digitar"||tipo==="lacuna";let pool;
  if(nivel==="bronze")pool=num?[casasAndou]:[onde,onde,onde];
  else if(nivel==="prata")pool=num?[casasAndou,completar]:[traj,traj,giroLado];
  else pool=num?[completar,eixos]:[casaEsp,casaEsp,volta];
  const q=umDe(pool)();return q.tipo==="escolha"?q:fechaNum4(tipo,q);
}
Object.assign(GER,{retas4:montarRetas4,figuras4:montarFiguras4,solidos4:montarSolidos4,local4:montarLocal4});
