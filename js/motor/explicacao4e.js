/* Explicações animadas do 4º ano — Lote E (v40): geometria. Estendem o ROT (auxiliares do Lote C: F4C, montar4c; desenhos svgGeo4 de geradores4e.js).
   Formato da Joyce: um passo por ideia, o porquê na fala, cores (vermelho = da vez, azul = novo), macetes e o Pyri andando devagar.
   - retas4: ponto, segmento, reta, semirreta; paralelas × perpendiculares; ângulo como giro (reto = canto do caderno, agudo, obtuso); quartos de volta.
   - figuras4: polígono (fechado, lados retos); o Pyri conta lados e vértices; nomes (tri, quadri, penta, hexa, octo); triângulos e quadriláteros.
   - solidos4: rola × não rola; faces, arestas e vértices do cubo; prisma × pirâmide; planificação.
   - local4: malha (letra e número), trajeto contando casas, giro, simetria (dobra e espelho). */
const GV4=(R,v,x,y,w,h,cls)=>{const e=criar(R.box,"","pm-pz pm-pop"+(cls?" "+cls:""),x,y,w,h);e.innerHTML=svgGeo4(v);return e};
const LB4=(R,t,x,y,w,cor)=>{const e=criar(R.box,t,"pm-txt pm-pop pm-lb4"+(cor?" "+cor:""),x,y,w,22);return e};
Object.assign(ROT,{
  retas4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    passos.push(P("Um ponto marca um lugar. Ligando o ponto A ao ponto B com uma linha reta, temos um segmento: ele tem duas pontas.",5000,async(ctx,R)=>{
      F.regra(R,"Segmento: começa e termina");R.box.innerHTML="";F.pyri(R,76);GV4(R,{k:"linha",nome:"segmento"},40,20,220,80);
      await F.ir(ctx,R,76,600);await F.ir(ctx,R,203,1400);F.fim(R,"segmento AB: duas pontas",130);dizer(ctx,"de A até B");await esperar(ctx,400)},{"segmento":"pedaço de reta que começa num ponto e termina em outro"}));
    passos.push(P("Se a linha continua sem fim para os dois lados, é uma reta (as setas mostram que não acaba). Com uma ponta só, é uma semirreta.",5000,async(ctx,R)=>{
      F.regra(R,"Reta não acaba · semirreta: uma ponta");R.box.innerHTML="";GV4(R,{k:"linha",nome:"reta"},40,4,220,80);LB4(R,"reta",4,34,40,"az");GV4(R,{k:"linha",nome:"semirreta"},40,90,220,80);LB4(R,"semir.",2,120,44,"vm");
      await F.ir(ctx,R,60,700);await F.ir(ctx,R,250,1200);dizer(ctx,"reta: sem fim · semirreta: uma ponta");await esperar(ctx,600)},{"reta":"linha reta sem começo nem fim","semirreta":"começa num ponto e segue sem fim para um lado"}));
    passos.push(P("Linhas também podem ser curvas. Se a linha não se cruza, é simples; se ela se cruza, é não simples. Fechada volta ao ponto de partida.",5000,async(ctx,R)=>{
      F.regra(R,"Simples não se cruza · fechada volta ao início");R.box.innerHTML="";
      GV4(R,{k:"curva",nome:"simples aberta"},0,4,98,62);GV4(R,{k:"curva",nome:"simples fechada"},101,4,98,62);GV4(R,{k:"curva",nome:"não simples"},202,4,98,62);
      LB4(R,"simples aberta",0,70,98,"az");LB4(R,"simples fechada",101,70,98,"az");LB4(R,"não simples",202,70,98,"vm");
      await F.ir(ctx,R,50,600);await F.ir(ctx,R,150,700);await F.ir(ctx,R,251,700);F.fim(R,"a não simples se cruza no meio",120);dizer(ctx,"se cruza? não simples");await esperar(ctx,300)},{"linha simples":"linha que não se cruza","linha fechada":"linha que começa e termina no mesmo ponto"}));
    passos.push(P("Duas retas que nunca se encontram, como os trilhos do trem, são paralelas. Podem crescer à vontade: nunca se tocam.",4500,async(ctx,R)=>{
      F.regra(R,"Paralelas: nunca se encontram");R.box.innerHTML="";GV4(R,{k:"par",nome:"paralelas"},50,10,200,140);
      await F.ir(ctx,R,70,700);await F.ir(ctx,R,230,1400);F.fim(R,"como os trilhos do trem",170);dizer(ctx,"paralelas");await esperar(ctx,400)},{"paralelas":"retas que nunca se encontram"}));
    passos.push(P("Se elas se cruzam formando um canto igual ao do caderno, são perpendiculares. O quadradinho vermelho marca esse canto.",4500,async(ctx,R)=>{
      F.regra(R,"Perpendiculares: canto reto");R.box.innerHTML="";GV4(R,{k:"par",nome:"perpendiculares"},50,10,200,140);
      await F.ir(ctx,R,150,700);await F.ir(ctx,R,165,700);F.fim(R,"cruzam formando um canto reto",170);dizer(ctx,"perpendiculares");await esperar(ctx,500)},{"perpendiculares":"retas que se cruzam formando ângulo reto"}));
    passos.push(P("Ângulo é um giro. O Pyri gira um quarto de volta e forma um ângulo reto. Macete: o ângulo reto é o canto do caderno!",5000,async(ctx,R)=>{
      F.regra(R,"Macete: reto = canto do caderno");R.box.innerHTML="";GV4(R,{k:"angulo",ab:90},50,10,200,150);
      const c=criar(R.box,"📒","pm-txt pm-pop",60,108,40,40);c.style.fontSize="1.8rem";await F.ir(ctx,R,100,700);await F.ir(ctx,R,240,800);F.fim(R,"um quarto de volta = ângulo reto",180);dizer(ctx,"canto do caderno");await esperar(ctx,500)},{"ângulo":"a abertura entre duas linhas que saem do mesmo ponto; mostra um giro"}));
    passos.push(P("Mais fechado que o canto do caderno é um ângulo agudo (pontudo). Mais aberto que o canto do caderno é um ângulo obtuso.",5000,async(ctx,R)=>{
      F.regra(R,"Agudo fecha · obtuso abre");R.box.innerHTML="";GV4(R,{k:"angulo",ab:45},0,20,150,112);GV4(R,{k:"angulo",ab:135},150,20,150,112);
      LB4(R,"agudo",30,140,90,"az");LB4(R,"obtuso",180,140,90,"vm");await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);dizer(ctx,"agudo < reto < obtuso");await esperar(ctx,800)},{"agudo":"ângulo menor que o reto","obtuso":"ângulo maior que o reto"}));
    passos.push(P("Meia volta são dois quartos de volta; a volta inteira são quatro quartos: o Pyri volta a olhar para o mesmo lado.",4500,async(ctx,R)=>{
      F.regra(R,"Quartos de volta");R.box.innerHTML="";[["¼ de volta","= ângulo reto"],["½ volta","= 2 quartos"],["¾ de volta","= 3 quartos"],["1 volta inteira","= 4 quartos"]].forEach(([a,b],i)=>{F.pil(R,`${a} ${b}`,20,8+i*44,260,36)});
      for(const x of[60,120,180,240])await F.ir(ctx,R,x,600);dizer(ctx,"4 quartos = 1 volta");await esperar(ctx,300)}));
    passos.push(P("Guarde: segmento tem duas pontas e a reta não acaba; paralelas nunca se encontram; o canto do caderno é o ângulo reto.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Segmento: duas pontas · reta: sem fim","Paralelas nunca se encontram · perpendiculares: canto reto","Reto = canto do caderno · agudo menor · obtuso maior"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  figuras4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],FX=50,vx=vertsG4("pentagono").map(([x,y])=>[FX+x,y]);
    passos.push(P("Polígono é uma figura fechada só com lados retos. O círculo (tem curva) e a figura aberta não são polígonos.",5000,async(ctx,R)=>{
      F.regra(R,"Polígono: fechado, lados retos");R.box.innerHTML="";F.pyri(R,50);GV4(R,{k:"fig",nome:"pentagono"},0,10,100,80);GV4(R,{k:"fig",nome:"circulo"},100,10,100,80);GV4(R,{k:"fig",nome:"aberta"},200,10,100,80);
      LB4(R,"✔ polígono",0,96,100,"az");LB4(R,"✗ curva",100,96,100,"vm");LB4(R,"✗ aberta",200,96,100,"vm");
      for(const x of[50,150,250])await F.ir(ctx,R,x,700);dizer(ctx,"fechado e lados retos");await esperar(ctx,500)},{"polígono":"figura plana fechada formada só por lados retos"}));
    passos.push(P("O Pyri anda pelos lados do pentágono contando: 1, 2, 3, 4, 5. São 5 lados.",5000,async(ctx,R)=>{
      F.regra(R,"Conte os lados um por um");R.box.innerHTML="";GV4(R,{k:"fig",nome:"pentagono"},FX,0,200,160);
      for(let i=0;i<5;i++){await F.ir(ctx,R,(vx[i][0]+vx[(i+1)%5][0])/2,600);LB4(R,String(i+1),(vx[i][0]+vx[(i+1)%5][0])/2-11,(vx[i][1]+vx[(i+1)%5][1])/2-11,22,"vm")}
      F.fim(R,"5 lados",180);dizer(ctx,"5 lados");await esperar(ctx,300)}));
    passos.push(P("Onde dois lados se encontram fica um vértice (o cantinho). O pentágono tem 5 vértices: lados e vértices são sempre o mesmo número.",5000,async(ctx,R)=>{
      F.regra(R,"Vértice: onde os lados se encontram");R.box.innerHTML="";GV4(R,{k:"fig",nome:"pentagono",vert:true},FX,0,200,160);
      await F.ir(ctx,R,vx[0][0],700);await F.ir(ctx,R,vx[2][0],700);F.fim(R,"5 lados e 5 vértices",180);dizer(ctx,"5 vértices");await esperar(ctx,600)},{"vértice":"o ponto onde dois lados se encontram"}));
    passos.push(P("O nome vem do número de lados. Macete: tri = 3 (triciclo), quadri = 4, penta = 5, hexa = 6 (favo de mel), octo = 8 (o polvo tem 8 braços).",5000,async(ctx,R)=>{
      F.regra(R,"Macete: o nome conta os lados");R.box.innerHTML="";[["3 · triângulo","🚲 tri"],["4 · quadrilátero","▢ quadri"],["5 · pentágono","⚽ penta"],["6 · hexágono","🐝 hexa"],["8 · octógono","🐙 octo"]].forEach(([a,b],i)=>{const e=F.pil(R,`${a}   ${b}`,20,4+i*38,260,32);e.style.fontSize=".85rem"});
      for(const x of[80,150,220])await F.ir(ctx,R,x,600);dizer(ctx,"tri, quadri, penta, hexa, octo");await esperar(ctx,500)}));
    passos.push(P("Nos triângulos, as marquinhas mostram os lados iguais: 3 iguais é equilátero; 2 iguais, isósceles; todos diferentes, escaleno.",5000,async(ctx,R)=>{
      F.regra(R,"Triângulos: veja os lados iguais");R.box.innerHTML="";["equilatero","isosceles","escaleno"].forEach((t,i)=>GV4(R,{k:"fig",nome:t,marcas:true},i*100,10,100,80));
      LB4(R,"equilátero",0,96,100,"az");LB4(R,"isósceles",100,96,100,"az");LB4(R,"escaleno",200,96,100,"az");for(const x of[50,150,250])await F.ir(ctx,R,x,700);dizer(ctx,"3, 2 ou nenhum lado igual");await esperar(ctx,500)},{"equilátero":"triângulo com os 3 lados iguais","isósceles":"triângulo com 2 lados iguais","escaleno":"triângulo com os 3 lados diferentes"}));
    passos.push(P("Quadriláteros: o quadrado tem 4 lados iguais e 4 ângulos retos; o retângulo tem 4 ângulos retos e os lados opostos iguais.",5000,async(ctx,R)=>{
      F.regra(R,"Quadrado e retângulo: 4 cantos retos");R.box.innerHTML="";GV4(R,{k:"fig",nome:"quadrado",marcas:true},10,10,130,104);GV4(R,{k:"fig",nome:"retangulo",marcas:true},150,10,140,112);
      LB4(R,"quadrado",25,124,100,"az");LB4(R,"retângulo",170,124,100,"az");await F.ir(ctx,R,75,700);await F.ir(ctx,R,220,700);dizer(ctx,"4 cantos retos");await esperar(ctx,500)}));
    passos.push(P("O losango tem 4 lados iguais, mas os cantos não são retos. O trapézio tem só um par de lados paralelos.",5000,async(ctx,R)=>{
      F.regra(R,"Losango e trapézio");R.box.innerHTML="";GV4(R,{k:"fig",nome:"losango",marcas:true},10,10,130,104);GV4(R,{k:"fig",nome:"trapezio"},150,10,140,112);
      LB4(R,"losango",25,124,100,"az");LB4(R,"trapézio",170,124,100,"az");await F.ir(ctx,R,75,700);await F.ir(ctx,R,220,700);dizer(ctx,"lados iguais × lados paralelos");await esperar(ctx,500)},{"losango":"quadrilátero com 4 lados iguais e cantos não retos","trapézio":"quadrilátero com só um par de lados paralelos"}));
    passos.push(P("Guarde: polígono é fechado e tem lados retos; o nome conta os lados; lados e vértices são o mesmo número.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Polígono: fechado, lados retos","O nome conta os lados: tri, quadri, penta, hexa","Lados = vértices · as marquinhas mostram lados iguais"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  solidos4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],v=fav4("cubo");
    passos.push(P("Sólidos ocupam espaço, como uma caixa ou uma bola. Os que só têm partes planas não rolam; os que têm parte redonda rolam.",5000,async(ctx,R)=>{
      F.regra(R,"Rola ou não rola?");R.box.innerHTML="";F.pyri(R,50);GV4(R,{k:"sol",nome:"cubo"},0,10,100,80);GV4(R,{k:"sol",nome:"cilindro"},100,10,100,80);GV4(R,{k:"sol",nome:"esfera"},200,10,100,80);
      LB4(R,"não rola",0,96,100,"vm");LB4(R,"rola",100,96,100,"az");LB4(R,"rola",200,96,100,"az");for(const x of[50,150,250])await F.ir(ctx,R,x,700);dizer(ctx,"planos × redondos");await esperar(ctx,500)},{"sólido":"figura que ocupa espaço, como uma caixa","corpo redondo":"sólido com parte arredondada, que rola"}));
    passos.push(P(`Na caixa (o cubo), as partes planas são as faces. O Pyri conta: frente, trás, cima, baixo e os dois lados. São ${v.f} faces.`,5000,async(ctx,R)=>{
      F.regra(R,"Faces: as partes planas");R.box.innerHTML="";GV4(R,{k:"sol",nome:"cubo"},50,0,200,160);for(const x of[110,150,200])await F.ir(ctx,R,x,600);F.fim(R,`${v.f} faces`,176);dizer(ctx,`${v.f} faces`);await esperar(ctx,500)},{"face":"cada parte plana do sólido"}));
    passos.push(P(`Onde duas faces se encontram há uma aresta (a "dobra" da caixa). O cubo tem ${v.a} arestas: 4 em cima, 4 embaixo e 4 em pé.`,5000,async(ctx,R)=>{
      F.regra(R,"Arestas: as dobras");R.box.innerHTML="";GV4(R,{k:"sol",nome:"cubo"},50,0,200,160);for(const x of[100,170,230])await F.ir(ctx,R,x,600);F.fim(R,`4 + 4 + 4 = ${v.a} arestas`,176);dizer(ctx,`${v.a} arestas`);await esperar(ctx,500)},{"aresta":"a linha onde duas faces se encontram"}));
    passos.push(P(`As pontas são os vértices. O cubo tem ${v.v}: 4 em cima e 4 embaixo.`,4500,async(ctx,R)=>{
      F.regra(R,"Vértices: as pontas");R.box.innerHTML="";GV4(R,{k:"sol",nome:"cubo"},50,0,200,160);await F.ir(ctx,R,95,700);await F.ir(ctx,R,210,700);F.fim(R,`${v.f} faces · ${v.a} arestas · ${v.v} vértices`,176);dizer(ctx,`${v.v} vértices`);await esperar(ctx,500)}));
    passos.push(P("O prisma tem duas bases iguais, uma em cima e outra embaixo. Macete: a pirâmide termina numa ponta só!",5000,async(ctx,R)=>{
      F.regra(R,"Macete: pirâmide termina em ponta");R.box.innerHTML="";GV4(R,{k:"sol",nome:"prisma3"},10,10,130,104);GV4(R,{k:"sol",nome:"pir4"},160,10,130,104);
      LB4(R,"prisma",25,124,100,"az");LB4(R,"pirâmide",175,124,100,"vm");await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);dizer(ctx,"duas bases × uma ponta");await esperar(ctx,500)},{"prisma":"sólido com duas bases iguais e faces laterais retangulares","pirâmide":"sólido com uma base e faces triangulares que terminam numa ponta"}));
    passos.push(P("Abrindo a caixa, aparece o molde: a planificação. Cada pedaço vira uma face. O cubo abre em 6 quadrados.",5000,async(ctx,R)=>{
      F.regra(R,"Planificação: o sólido aberto");R.box.innerHTML="";GV4(R,{k:"sol",nome:"cubo"},0,20,110,88);LB4(R,"→",108,50,30);GV4(R,{k:"plan",nome:"cubo"},130,0,170,136);
      await F.ir(ctx,R,55,700);await F.ir(ctx,R,215,900);F.fim(R,"6 quadrados = 6 faces",176);dizer(ctx,"o molde do cubo");await esperar(ctx,500)},{"planificação":"o molde do sólido aberto e esticado no plano"}));
    passos.push(P("A pirâmide de base quadrada abre em 1 quadrado e 4 triângulos: 5 faces. Dobrando os triângulos, eles se encontram na ponta.",5000,async(ctx,R)=>{
      F.regra(R,"Cada pedaço do molde é uma face");R.box.innerHTML="";GV4(R,{k:"sol",nome:"pir4"},0,20,110,88);LB4(R,"→",108,50,30);GV4(R,{k:"plan",nome:"pir4"},130,0,170,136);
      await F.ir(ctx,R,55,700);await F.ir(ctx,R,215,900);F.fim(R,"1 quadrado + 4 triângulos = 5 faces",176);dizer(ctx,"5 faces");await esperar(ctx,500)}));
    passos.push(P("Guarde: faces são planas, arestas são as dobras e vértices são as pontas; prisma tem duas bases e a pirâmide termina em ponta.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Faces planas · arestas: dobras · vértices: pontas","Prisma: duas bases iguais · pirâmide: termina em ponta","Planificação: cada pedaço é uma face"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  local4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],MX=32,cxC=c=>MX+26+c*34+17;
    const mal=(R,v)=>{R.box.querySelectorAll(".pm-mal").forEach(e=>e.remove());return GV4(R,{k:"malha",...v},MX,0,236,202,"pm-mal")};
    passos.push(P("A malha tem letras embaixo (as colunas) e números do lado (as linhas). Cada casa tem um nome: uma letra e um número.",5000,async(ctx,R)=>{
      F.regra(R,"Cada casa: uma letra e um número");R.box.innerHTML="";F.pyri(R,cxC(0));mal(R,{});for(const c of[0,2,5])await F.ir(ctx,R,cxC(c),700);dizer(ctx,"colunas A até F · linhas 1 até 5");await esperar(ctx,400)},{"malha":"quadriculado com letras e números para localizar casas"}));
    passos.push(P("Macete: primeiro a letra (anda para o lado), depois o número (sobe). A estrela está na coluna C, linha 4: casa C4.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: letra primeiro, depois número");R.box.innerHTML="";mal(R,{itens:[[34,"⭐"]]});await F.ir(ctx,R,cxC(0),600);await F.ir(ctx,R,cxC(2),900);
      F.fim(R,"C (para o lado) e 4 (para cima) = C4",206);dizer(ctx,"C4");await esperar(ctx,500)}));
    passos.push(P("O Pyri sai de B2 e anda 3 casas para a direita, contando uma por uma: C2, D2, E2.",5000,async(ctx,R)=>{
      F.regra(R,"Conte as casas uma por uma");R.box.innerHTML="";mal(R,{itens:[[22,"🔥"]]});await F.ir(ctx,R,cxC(1),600);
      for(let c=2;c<=4;c++){await F.ir(ctx,R,cxC(c),650);mal(R,{itens:[[(c+1)*10+2,"🔥"]],pint:Array.from({length:c-2},(_,k)=>(k+3)*10+2).concat([22])})}
      F.fim(R,"B2 → 3 casas para a direita → E2",206);dizer(ctx,"E2");await esperar(ctx,300)}));
    passos.push(P("Depois ele sobe 2 casas: E3, E4. Ao todo ele andou 3 + 2 = 5 casas e chegou em E4.",5000,async(ctx,R)=>{
      F.regra(R,"Some as casas do caminho");R.box.innerHTML="";mal(R,{itens:[[54,"🔥"]],pint:[22,32,42,52,53]});await F.ir(ctx,R,cxC(4),800);
      F.fim(R,"3 + 2 = 5 casas · chegou em E4",206);dizer(ctx,"3 + 2 = 5");await esperar(ctx,800)}));
    passos.push(P("Virar um quarto de volta para a direita: quem olhava para cima passa a olhar para a direita. Para a esquerda, olharia para a esquerda.",5000,async(ctx,R)=>{
      F.regra(R,"Giros: um quarto de volta");R.box.innerHTML="";GV4(R,{k:"giro",de:"cima"},0,10,150,120);GV4(R,{k:"giro",de:"direita"},150,10,150,120);
      LB4(R,"antes",30,136,90,"vm");LB4(R,"¼ de volta à direita",150,136,150,"az");await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);dizer(ctx,"cima → direita");await esperar(ctx,500)}));
    passos.push(P("Simetria: dobrando a figura na linha vermelha (o eixo), as duas metades se encaixam certinho, como num espelho.",5000,async(ctx,R)=>{
      F.regra(R,"Simetria: dobra e encaixa");R.box.innerHTML="";mal(R,{eixo:true,pint:[23,33,32,43,44,53,42,34]});await F.ir(ctx,R,MX+26+3*34,800);
      F.fim(R,"as duas metades são iguais, espelhadas",206);dizer(ctx,"eixo de simetria");await esperar(ctx,600)},{"eixo de simetria":"a linha que divide a figura em duas metades que se encaixam quando dobramos"}));
    passos.push(P("Para completar o outro lado: cada casa pintada tem uma gêmea à mesma distância do eixo, na mesma linha. B3 tem a gêmea E3.",5000,async(ctx,R)=>{
      F.regra(R,"Mesma distância do eixo");R.box.innerHTML="";mal(R,{eixo:true,pint:[23,33]});await F.ir(ctx,R,cxC(1),700);
      mal(R,{eixo:true,pint:[23,33,53,43]});await F.ir(ctx,R,cxC(4),900);F.fim(R,"B3 ↔ E3 · C3 ↔ D3",206);dizer(ctx,"espelho");await esperar(ctx,400)}));
    passos.push(P("Guarde: primeiro a letra, depois o número; conte as casas do caminho; na simetria, a gêmea fica à mesma distância do eixo.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Primeiro a letra (lado), depois o número (sobe)","Trajeto: conte as casas e some","Simetria: a gêmea fica à mesma distância do eixo"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
