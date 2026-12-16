/* Explicações do 5º ano — Lote B (v44; livro A Conquista Matemática 5, U3 Geometria). Usam F4C, montar4c, CEL4, LB4, PIN4 e GV4 (desenhos do 4º ano).
   - solidos5(): o cubo e a planificação com as 6 faces acendendo; arestas e vértices; poliedro × corpo redondo; prisma × pirâmide;
     "o nome vem da base"; o macete de contar (prisma: faces = lados + 2, arestas = 3 × lados, vértices = 2 × lados; pirâmide: + 1, 2 ×, + 1);
     planificações do cilindro e do cone.
   - poligonos5(): reta × segmento; régua ("comece no zero"); 1 cm = 10 mm; o que é polígono; nomes (tri, quadri, penta, hexa, octo);
     triângulos pelas marquinhas; a árvore dos quadriláteros (o quadrado é retângulo e losango).
   Cores da Joyce: vermelho = da vez, azul = recém-escrito/destaque, cinza = já usado. O Pyri anda devagar a cada passo. */
Object.assign(ROT,{
  solidos5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const facesPlan=(R,k,cor)=>{const fs=[...R.box.querySelectorAll("[data-plan] [data-face]")];fs.forEach((f,i)=>{f.setAttribute("fill",i<k?cor:"#fff5cc");f.setAttribute("data-acesa",i<k?"1":"0")});return fs.length};
    passos.push(P("Este é um cubo, um sólido geométrico. Vamos contar as partes dele: faces, arestas e vértices.",4500,async(ctx,R)=>{
      F.regra(R,"Sólido: tem comprimento, largura e altura");R.box.innerHTML="";F.pyri(R,40);GV4(R,{k:"sol",nome:"cubo"},60,0,180,150);
      await F.ir(ctx,R,150,800);await F.ir(ctx,R,240,700);dizer(ctx,"cubo");await esperar(ctx,500)},{"sólido geométrico":"figura que ocupa lugar no espaço, como uma caixa ou uma bola"}));
    passos.push(P("Faces são as partes planas. Abrindo o cubo (planificação), vemos as faces uma por uma: são 6 quadrados.",5000,async(ctx,R)=>{
      F.regra(R,"Faces: as partes planas");R.box.innerHTML="";GV4(R,{k:"sol",nome:"cubo"},0,10,120,110);GV4(R,{k:"plan",nome:"cubo"},120,0,180,140);facesPlan(R,6,"#7fb6ff");
      R.box.querySelectorAll("[data-plan] [data-face]").forEach(f=>f.setAttribute("fill","#7fb6ff"));await F.ir(ctx,R,60,700);await F.ir(ctx,R,210,800);F.fim(R,"6 faces",150);dizer(ctx,"6 faces");await esperar(ctx,300)},{"face":"cada parte plana de um sólido","planificação":"o sólido aberto e esticado no papel"}));
    passos.push(P("Arestas são as linhas onde duas faces se encontram: o cubo tem 12. Vértices são as pontas, onde as arestas se encontram: são 8.",5000,async(ctx,R)=>{
      F.regra(R,"Arestas: as linhas · vértices: as pontas");R.box.innerHTML="";GV4(R,{k:"sol",nome:"cubo"},60,0,180,150);
      F.pil(R,"6 faces",4,156,92,32);F.pil(R,"12 arestas",104,156,92,32);F.pil(R,"8 vértices",204,156,92,32);await F.ir(ctx,R,90,700);await F.ir(ctx,R,210,700);dizer(ctx,"12 e 8");await esperar(ctx,500)},{"aresta":"linha onde duas faces se encontram","vértice":"ponta, onde as arestas se encontram"}));
    passos.push(P("Poliedro só tem faces planas e não rola, como o prisma. Corpo redondo tem parte arredondada e rola, como o cilindro.",5000,async(ctx,R)=>{
      F.regra(R,"Rola? Corpo redondo · não rola? Poliedro");R.box.innerHTML="";GV4(R,{k:"sol",nome:"prisma5"},0,0,145,130);GV4(R,{k:"sol",nome:"cilindro"},155,0,145,130);
      LB4(R,"poliedro",0,134,145,"az");LB4(R,"corpo redondo",155,134,145,"vm");await F.ir(ctx,R,72,700);await F.ir(ctx,R,228,800);dizer(ctx,"rola ou não rola");await esperar(ctx,400)},{"poliedro":"sólido só com faces planas (não rola)","corpo redondo":"sólido com parte arredondada (rola)"}));
    passos.push(P("Prisma tem duas bases iguais e lados retangulares. Pirâmide tem uma base e os lados são triângulos que se encontram numa ponta.",5000,async(ctx,R)=>{
      F.regra(R,"Prisma: 2 bases · pirâmide: 1 base e uma ponta");R.box.innerHTML="";GV4(R,{k:"sol",nome:"prisma5"},0,0,145,130);GV4(R,{k:"sol",nome:"pir5"},155,0,145,130);
      LB4(R,"prisma",0,134,145,"az");LB4(R,"pirâmide",155,134,145,"az");await F.ir(ctx,R,72,700);await F.ir(ctx,R,228,800);dizer(ctx,"2 bases × 1 base");await esperar(ctx,400)},{"prisma":"poliedro com duas bases iguais","pirâmide":"poliedro com uma base e uma ponta"}));
    passos.push(P("Macete: o nome vem da base! Se a base é um hexágono, é pirâmide de base hexagonal; se é um triângulo, base triangular.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: o nome vem da base");R.box.innerHTML="";GV4(R,{k:"sol",nome:"pir6"},0,0,145,130);GV4(R,{k:"sol",nome:"prisma3"},155,0,145,130);
      LB4(R,"base hexagonal",0,134,145,"vm");LB4(R,"base triangular",155,134,145,"vm");await F.ir(ctx,R,72,700);await F.ir(ctx,R,228,800);dizer(ctx,"olhe a base");await esperar(ctx,400)}));
    passos.push(P("Macete para contar sem errar: no prisma, faces = lados da base + 2, arestas = 3 × lados, vértices = 2 × lados. Base hexagonal: 8, 18 e 12.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: conte pela base");R.box.innerHTML="";const cb=["","faces","arestas","vértices"],lin=[["prisma (6 lados)","6 + 2 = 8","3 × 6 = 18","2 × 6 = 12"],["pirâmide (6 lados)","6 + 1 = 7","2 × 6 = 12","6 + 1 = 7"]];
      cb.forEach((t,j)=>CEL4(R,t,[0,96,164,232][j],8,j?66:94,28,"cab"));lin.forEach((l,i)=>l.forEach((t,j)=>{const e=CEL4(R,t,[0,96,164,232][j],40+i*40,j?66:94,36,j?(i?"vm":"az"):"");e.style.fontSize=".72rem"}));
      await F.ir(ctx,R,130,700);await F.ir(ctx,R,265,800);F.fim(R,"pirâmide: lados + 1, 2 × lados, lados + 1",130);dizer(ctx,"conte pela base");await esperar(ctx,300)}));
    passos.push(P("Corpos redondos também têm planificação: o cilindro abre em um retângulo e dois círculos; o cone, em um setor e um círculo.",5000,async(ctx,R)=>{
      F.regra(R,"Planificações do cilindro e do cone");R.box.innerHTML="";GV4(R,{k:"plan",nome:"cilindro"},0,0,145,150);GV4(R,{k:"plan",nome:"cone"},155,0,145,150);
      LB4(R,"cilindro",0,152,145,"az");LB4(R,"cone",155,152,145,"az");await F.ir(ctx,R,72,700);await F.ir(ctx,R,228,800);dizer(ctx,"abriu!");await esperar(ctx,400)}));
    passos.push(P("Guarde: faces são planas, arestas são linhas e vértices são pontas; o nome vem da base; conte pela base com o macete.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Faces (planas), arestas (linhas), vértices (pontas)","Prisma: 2 bases · pirâmide: 1 base e ponta · o nome vem da base","Prisma: lados + 2 faces · pirâmide: lados + 1 faces"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  poligonos5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const regua=(R,ini,fim,y)=>{const e=criar(R.box,"","pm-pz pm-pop",0,y||0,300,106);e.innerHTML=svgRegua5({ini,fim});return e};
    const X=mm=>14*300/320+mm*2.9*300/320;
    passos.push(P("O segmento de reta tem duas pontas (A e B) e dá para medir. A reta não tem fim: as setas mostram que ela continua para sempre.",5000,async(ctx,R)=>{
      F.regra(R,"Segmento tem pontas · reta não tem fim");R.box.innerHTML="";F.pyri(R,40);GV4(R,{k:"linha",nome:"segmento"},0,0,145,60);GV4(R,{k:"linha",nome:"reta"},155,0,145,60);
      LB4(R,"segmento AB",0,64,145,"az");LB4(R,"reta",155,64,145,"vm");await F.ir(ctx,R,72,700);await F.ir(ctx,R,228,800);dizer(ctx,"pontas × sem fim");await esperar(ctx,400)},{"segmento de reta":"pedaço de reta com duas pontas","reta":"linha reta que não tem fim"}));
    passos.push(P("Para medir, encoste o zero da régua na ponta A. Este segmento vai do 0 até o 5: mede 5 cm.",4500,async(ctx,R)=>{
      F.regra(R,"Régua: encoste o zero na ponta");R.box.innerHTML="";regua(R,0,50,10);await F.ir(ctx,R,X(0),700);await F.ir(ctx,R,X(50),900);F.fim(R,"AB = 5 cm",130);dizer(ctx,"5 cm");await esperar(ctx,300)},{"centímetro":"cada número da régua; 1 cm tem 10 mm"}));
    passos.push(P("Macete: comece no zero, não na ponta da régua! Se o segmento vai do 2 ao 7, ele mede 7 − 2 = 5 cm, e não 7.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: comece no zero (ou tire o começo)");R.box.innerHTML="";regua(R,20,70,10);await F.ir(ctx,R,X(20),700);await F.ir(ctx,R,X(70),900);F.fim(R,"7 − 2 = 5 cm",130);dizer(ctx,"7 − 2 = 5");await esperar(ctx,300)}));
    passos.push(P("Entre um número e outro da régua há 10 tracinhos pequenos: os milímetros. 1 cm = 10 mm, então 4 cm e 5 mm = 45 mm.",5000,async(ctx,R)=>{
      F.regra(R,"1 cm = 10 mm");R.box.innerHTML="";regua(R,0,45,10);await F.ir(ctx,R,X(40),800);await F.ir(ctx,R,X(45),700);F.fim(R,"4 cm e 5 mm = 45 mm",130);dizer(ctx,"45 mm");await esperar(ctx,300)},{"milímetro":"cada tracinho pequeno da régua"}));
    passos.push(P("Polígono é uma figura fechada, sem cruzamentos, feita só de segmentos de reta. Figura com curva ou aberta não é polígono.",5000,async(ctx,R)=>{
      F.regra(R,"Polígono: fechado e só com segmentos");R.box.innerHTML="";GV4(R,{k:"fig",nome:"pentagono"},0,0,98,90);GV4(R,{k:"fig",nome:"circulo"},101,0,98,90);GV4(R,{k:"fig",nome:"aberta"},202,0,98,90);
      LB4(R,"é polígono",0,94,98,"az");LB4(R,"curva: não",101,94,98,"vm");LB4(R,"aberta: não",202,94,98,"vm");await F.ir(ctx,R,50,700);await F.ir(ctx,R,150,600);await F.ir(ctx,R,251,600);dizer(ctx,"fechado e reto");await esperar(ctx,300)},{"polígono":"figura plana fechada formada só por segmentos de reta"}));
    passos.push(P("Macete dos nomes: tri = 3, quadri = 4, penta = 5, hexa = 6 e octo = 8. O nome conta os lados (e os vértices)!",5000,async(ctx,R)=>{
      F.regra(R,"Macete: o nome conta os lados");R.box.innerHTML="";[["triângulo",3],["quadrilátero",4],["pentágono",5],["hexágono",6],["octógono",8]].forEach(([t,n],i)=>{const e=CEL4(R,`${t}: ${n}`,(i%2)*150,4+Math.floor(i/2)*42,146,36,i%2?"az":"vm");e.dataset.nomeLados=String(n)});
      await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);dizer(ctx,"tri, quadri, penta…");await esperar(ctx,400)}));
    passos.push(P("Nos triângulos, as marquinhas mostram os lados iguais: equilátero tem 3 iguais, isósceles tem 2 iguais e escaleno tem todos diferentes.",5000,async(ctx,R)=>{
      F.regra(R,"Triângulos pelos lados");R.box.innerHTML="";["equilatero","isosceles","escaleno"].forEach((t,i)=>GV4(R,{k:"fig",nome:t,marcas:true},i*101,0,98,90));
      LB4(R,"equilátero",0,94,98,"az");LB4(R,"isósceles",101,94,98,"az");LB4(R,"escaleno",202,94,98,"az");await F.ir(ctx,R,50,600);await F.ir(ctx,R,150,600);await F.ir(ctx,R,251,600);dizer(ctx,"3, 2 ou 0 iguais");await esperar(ctx,300)},{"equilátero":"triângulo com os três lados iguais","isósceles":"triângulo com dois lados iguais","escaleno":"triângulo com os três lados diferentes"}));
    passos.push(P("Trapézio: 1 par de lados paralelos; paralelogramo: 2 pares. Retângulo tem cantos retos; losango, lados iguais; o quadrado tem os dois!",5000,async(ctx,R)=>{
      F.regra(R,"Árvore dos quadriláteros");R.box.innerHTML="";
      const n=(t,x,y,c)=>{const e=CEL4(R,t,x,y,144,36,c);e.style.fontSize=".78rem";return e};
      n("trapézio: 1 par ∥",2,4,"cab");n("paralelogramo: 2 pares ∥",154,4,"cab");n("retângulo: cantos retos",2,50,"az");n("losango: lados iguais",154,50,"az");const q=n("quadrado: os dois",78,96,"vm");q.dataset.quadrado="1";
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,198,700);F.fim(R,"quadrado = retângulo + losango",150);dizer(ctx,"quadrado: os dois");await esperar(ctx,300)},{"lados paralelos":"lados que nunca se encontram, como os trilhos do trem","canto reto":"canto igual ao canto de um caderno"}));
    passos.push(P("Guarde: na régua, comece no zero; polígono é fechado e só tem segmentos; o nome conta os lados; o quadrado é retângulo e losango.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Régua: comece no zero · 1 cm = 10 mm","Polígono: fechado, só segmentos; o nome conta os lados","Quadrado: retângulo (cantos retos) e losango (lados iguais)"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
