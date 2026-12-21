/* Explicações do 5º ano — Lote F (v49; livro A Conquista Matemática 5, U7 Mais sobre Geometria). Usam F4C, montar4c, CEL4, LB4, VS4 e linhaX5.
   - angulos5(): o canto do caderno (reto, 90°); agudo × obtuso; raso (180°); o transferidor (zero na linha, 50° e 120°);
     triângulos retângulo, obtusângulo e acutângulo; quanto falta para o reto (35° + 55° = 90°).
   - ampl5(): o retângulo 3 × 2 na malha; o dobro (6 × 4) com os lados × 2; os cantos continuam retos; esticar só um lado NÃO é ampliação;
     a redução à metade; o perímetro dobra (10 → 20); a área fica 4 vezes maior (6 → 24 quadradinhos).
   - plano5(): os eixos x (no chão) e y (subindo); (3, 2) andando primeiro no chão e depois subindo; (2, 3) é outro ponto;
     trajeto com setas de (1, 1) até (4, 3); passos na mesma linha; o vértice que falta do retângulo.
   Cores da Joyce: vermelho = da vez, azul = recém-escrito, cinza = já usado. O Pyri anda devagar a cada passo. */
Object.assign(ROT,{
  /* ---------- ângulos ---------- */
  angulos5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const ang=(R,ab,x,y,w,h)=>{const e=VS4(R,svgAng5(ab),x,y,w||150,h||90);e.dataset.angulo=String(ab);return e};
    passos.push(P("O canto do caderno é um ângulo reto: 90 graus (90°). Ele tem o quadradinho no canto. Ele é a régua para comparar os outros.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: o canto do caderno decide");R.box.innerHTML="";F.pyri(R,40);ang(R,90,40,0,220,130);await F.ir(ctx,R,110,700);await F.ir(ctx,R,200,700);F.fim(R,"reto = 90°",150);dizer(ctx,"90°");await esperar(ctx,300)},{"ângulo":"a abertura entre duas linhas que saem do mesmo ponto","grau":"a unidade que mede o ângulo (°)"}));
    passos.push(P("Mais fechado que o canto é agudo (menos de 90°). Mais aberto que o canto é obtuso (mais de 90° e menos de 180°).",5000,async(ctx,R)=>{
      F.regra(R,"Agudo: fechado · obtuso: aberto");R.box.innerHTML="";ang(R,40,0,0,150,90);LB4(R,"agudo: 40°",0,94,150,"az");await F.ir(ctx,R,75,700);
      ang(R,130,150,0,150,90);LB4(R,"obtuso: 130°",150,94,150,"vm");await F.ir(ctx,R,225,700);dizer(ctx,"agudo e obtuso");await esperar(ctx,300)},{"agudo":"ângulo menor que 90°","obtuso":"ângulo maior que 90° e menor que 180°"}));
    passos.push(P("Quando as duas linhas ficam retas, uma de cada lado, o ângulo é raso: 180°, dois cantos retos juntos (90° + 90°).",4500,async(ctx,R)=>{
      F.regra(R,"Raso: a linha reta, 180°");R.box.innerHTML="";ang(R,180,40,0,220,130);await F.ir(ctx,R,80,700);await F.ir(ctx,R,220,700);F.fim(R,"90° + 90° = 180°",150);dizer(ctx,"180°");await esperar(ctx,300)},{"raso":"ângulo de 180°: uma linha reta"}));
    passos.push(P("No transferidor, encoste o centro no vértice e uma linha no zero. Leia a escala que começa no zero: este ângulo mede 50°.",5000,async(ctx,R)=>{
      F.regra(R,"Transferidor: comece no zero");R.box.innerHTML="";const t=VS4(R,svgTransf5(50),20,0,260,143);t.dataset.transf="50";await F.ir(ctx,R,260,700);await F.ir(ctx,R,170,700);F.fim(R,"50°: agudo",160);dizer(ctx,"50°");await esperar(ctx,300)},{"transferidor":"a régua de meia-volta que mede ângulos em graus"}));
    passos.push(P("Outro: contando de 10 em 10 desde o zero, chegamos a 120°. Passou do 90, então é obtuso.",4500,async(ctx,R)=>{
      F.regra(R,"De 10 em 10 desde o zero");R.box.innerHTML="";const t=VS4(R,svgTransf5(120),20,0,260,143);t.dataset.transf="120";await F.ir(ctx,R,260,700);await F.ir(ctx,R,90,800);F.fim(R,"120°: obtuso",160);dizer(ctx,"120°");await esperar(ctx,300)}));
    passos.push(P("Triângulos pelos ângulos: com um reto é retângulo; com um obtuso é obtusângulo; com os três agudos é acutângulo.",5000,async(ctx,R)=>{
      F.regra(R,"Triângulos pelos ângulos");R.box.innerHTML="";const L=[["90°, 50°, 40° → retângulo","vm"],["120°, 40°, 20° → obtusângulo","az"],["70°, 60°, 50° → acutângulo","cz"]];
      for(let i=0;i<3;i++){const e=CEL4(R,L[i][0],10,8+i*46,280,38,L[i][1]);e.dataset.tri=String(i);await F.ir(ctx,R,60+i*90,600)}dizer(ctx,"retângulo, obtusângulo, acutângulo");await esperar(ctx,300)},{"triângulo retângulo":"triângulo com um ângulo reto"}));
    passos.push(P("Quanto falta para um ângulo reto? 35° + ? = 90°. Faça 90 − 35 = 55°. Para o raso, é 180 menos o ângulo.",4500,async(ctx,R)=>{
      F.regra(R,"Falta para 90°: tire de 90");R.box.innerHTML="";linhaX5(R,[["35° + ","" ],["?","vm"],[" = 90°",""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["90 − 35","vm"],[" = ",""],["55°","az"]],58,2);await F.ir(ctx,R,210,700);F.fim(R,"faltam 55°",110);dizer(ctx,"55°");await esperar(ctx,300)}));
    passos.push(P("Guarde: reto é o canto (90°), agudo é mais fechado, obtuso mais aberto, raso é a linha reta (180°); no transferidor, comece no zero.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Reto 90° · agudo < 90° · obtuso > 90° · raso 180°","Transferidor: centro no vértice, leia desde o zero","Triângulo com um reto é retângulo"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- ampliar e reduzir ---------- */
  ampl5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],A=celRet(3,2);
    const figs=(R,lst,z,x,y,w,h)=>{const e=VS4(R,svgFigs5({z,figs:lst}),x,y,w,h);return e};
    passos.push(P("Este retângulo na malha tem 3 quadradinhos de comprimento e 2 de altura: 3 × 2. Vamos ampliar no dobro.",4500,async(ctx,R)=>{
      F.regra(R,"A figura original");R.box.innerHTML="";F.pyri(R,40);figs(R,[{rot:"3 × 2",cel:A}],20,60,10,180,90);await F.ir(ctx,R,110,700);await F.ir(ctx,R,190,700);dizer(ctx,"3 × 2");await esperar(ctx,300)}));
    passos.push(P("No dobro, todos os lados × 2: 3 vira 6 e 2 vira 4. A nova figura é 6 × 4, com a mesma forma.",4500,async(ctx,R)=>{
      F.regra(R,"Ampliar: todos os lados × 2");R.box.innerHTML="";figs(R,[{rot:"3 × 2",cel:A},{rot:"6 × 4",cel:ampliar5(A,2)}],22,10,10,280,120);await F.ir(ctx,R,70,700);await F.ir(ctx,R,210,700);
      LB4(R,"3 → 6 · 2 → 4",0,140,300,"az");dizer(ctx,"6 × 4");await esperar(ctx,300)},{"ampliar":"aumentar a figura sem mudar a forma"}));
    passos.push(P("Macete: todos os lados vezes o mesmo número. E os cantos continuam iguais: o canto reto continua com 90°.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: todos os lados × o mesmo número");R.box.innerHTML="";figs(R,[{rot:"3 × 2",cel:A},{rot:"6 × 4",cel:ampliar5(A,2)}],22,10,10,280,120);await F.ir(ctx,R,90,700);
      LB4(R,"lados × 2",0,140,150,"vm");LB4(R,"ângulos: iguais (90°)",150,140,150,"az");await F.ir(ctx,R,220,700);dizer(ctx,"os cantos não mudam");await esperar(ctx,300)}));
    passos.push(P("Se só um lado muda, por exemplo 6 × 2, a figura fica esticada: a forma mudou, então NÃO é ampliação.",4500,async(ctx,R)=>{
      F.regra(R,"Esticar só um lado não é ampliar");R.box.innerHTML="";figs(R,[{rot:"3 × 2",cel:A},{rot:"6 × 2: não",cel:esticar5(A,2,1)}],22,10,10,280,120);await F.ir(ctx,R,90,700);await F.ir(ctx,R,220,700);
      LB4(R,"só o comprimento dobrou: forma diferente",0,140,300,"vm");dizer(ctx,"não é ampliação");await esperar(ctx,300)}));
    passos.push(P("Reduzir à metade é o contrário: todos os lados ÷ 2. O 6 × 4 volta a ser 3 × 2.",4000,async(ctx,R)=>{
      F.regra(R,"Reduzir: todos os lados ÷ 2");R.box.innerHTML="";figs(R,[{rot:"6 × 4",cel:ampliar5(A,2)},{rot:"3 × 2",cel:A}],22,10,10,280,120);await F.ir(ctx,R,90,700);await F.ir(ctx,R,220,700);
      LB4(R,"6 → 3 · 4 → 2",0,140,300,"az");dizer(ctx,"metade");await esperar(ctx,300)},{"reduzir":"diminuir a figura sem mudar a forma"}));
    passos.push(P("O perímetro também dobra: 3 + 2 + 3 + 2 = 10 virou 6 + 4 + 6 + 4 = 20.",4500,async(ctx,R)=>{
      F.regra(R,"O perímetro fica × 2");R.box.innerHTML="";linhaX5(R,[["3 + 2 + 3 + 2","cz"],[" = 10",""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["6 + 4 + 6 + 4","vm"],[" = ",""],["20","az"]],58,2);await F.ir(ctx,R,210,700);F.fim(R,"10 × 2 = 20",110);dizer(ctx,"20");await esperar(ctx,300)}));
    passos.push(P("E a área? Cada quadradinho virou 2 × 2 = 4 quadradinhos. 6 quadradinhos viram 6 × 4 = 24: a área fica 4 vezes maior.",5000,async(ctx,R)=>{
      F.regra(R,"A área fica 4 vezes maior");R.box.innerHTML="";figs(R,[{rot:"6",cel:A},{rot:"24",cel:ampliar5(A,2)}],22,10,10,280,120);await F.ir(ctx,R,70,700);await F.ir(ctx,R,210,700);
      F.fim(R,"6 × 4 = 24 quadradinhos",150);dizer(ctx,"24");await esperar(ctx,300)}));
    passos.push(P("Guarde: ampliar e reduzir é multiplicar ou dividir todos os lados pelo mesmo número; os ângulos não mudam; no dobro, a área fica 4 vezes.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Todos os lados × (ou ÷) o mesmo número","Os ângulos não mudam; esticar um lado só não vale","No dobro: perímetro × 2 e área × 4"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- plano cartesiano ---------- */
  plano5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const plano=(R,v)=>{const e=VS4(R,svgPlano5({max:6,...v}),60,0,190,190);return e};
    passos.push(P("O plano cartesiano tem dois eixos: o x, deitado no chão, e o y, em pé. Eles começam no (0, 0), a origem.",4500,async(ctx,R)=>{
      F.regra(R,"Eixo x no chão · eixo y em pé");R.box.innerHTML="";F.pyri(R,60);plano(R,{pts:[{x:0,y:0}]});await F.ir(ctx,R,150,700);await F.ir(ctx,R,250,700);dizer(ctx,"origem (0, 0)");await esperar(ctx,300)},{"plano cartesiano":"dois eixos numerados para localizar pontos","origem":"o ponto (0, 0), onde os eixos se encontram"}));
    passos.push(P("Macete: primeiro no chão, depois sobe. Para (3, 2): ande 3 no eixo x e depois suba 2. Chegamos ao ⭐.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: primeiro no chão, depois sobe");R.box.innerHTML="";plano(R,{cam:[[0,0],[3,0]]});await F.ir(ctx,R,120,700);R.box.innerHTML="";
      plano(R,{cam:[[0,0],[3,0],[3,2]],pts:[{x:3,y:2,t:"⭐"}]});await F.ir(ctx,R,200,700);F.fim(R,"⭐ = (3, 2)",200);dizer(ctx,"(3, 2)");await esperar(ctx,300)},{"par ordenado":"dois números entre parênteses: (x, y)"}));
    passos.push(P("A ordem importa! (2, 3) é outro ponto: anda 2 no chão e sobe 3. O ⭐ está em (3, 2) e o 🍎 em (2, 3).",4500,async(ctx,R)=>{
      F.regra(R,"(3, 2) é diferente de (2, 3)");R.box.innerHTML="";plano(R,{pts:[{x:3,y:2,t:"⭐"},{x:2,y:3,t:"🍎"}]});await F.ir(ctx,R,130,700);await F.ir(ctx,R,220,700);F.fim(R,"⭐ (3, 2) · 🍎 (2, 3)",200);dizer(ctx,"a ordem importa");await esperar(ctx,300)}));
    passos.push(P("Trajeto com setas: saindo de (1, 1), → 3 para a direita e ↑ 2 para cima. O x vira 1 + 3 = 4 e o y vira 1 + 2 = 3: (4, 3).",5000,async(ctx,R)=>{
      F.regra(R,"Trajeto: some cada seta");R.box.innerHTML="";plano(R,{pts:[{x:1,y:1,t:"🔥"}],cam:[[1,1],[4,1]]});await F.ir(ctx,R,140,700);R.box.innerHTML="";
      plano(R,{pts:[{x:1,y:1,t:"🔥"},{x:4,y:3,t:"🎁"}],cam:[[1,1],[4,1],[4,3]]});await F.ir(ctx,R,230,700);F.fim(R,"(1, 1) → (4, 3)",200);dizer(ctx,"(4, 3)");await esperar(ctx,300)}));
    passos.push(P("Na mesma linha, só muda o x: de (1, 4) até (5, 4) são 5 − 1 = 4 passos.",4000,async(ctx,R)=>{
      F.regra(R,"Mesma linha: subtraia os x");R.box.innerHTML="";plano(R,{pts:[{x:1,y:4},{x:5,y:4}],cam:[[1,4],[5,4]]});await F.ir(ctx,R,120,700);await F.ir(ctx,R,240,700);F.fim(R,"5 − 1 = 4 passos",200);dizer(ctx,"4 passos");await esperar(ctx,300)}));
    passos.push(P("Retângulo com vértices (1, 1), (5, 1) e (5, 3). O quarto fica em cima do (1, 1), na altura 3: (1, 3).",4500,async(ctx,R)=>{
      F.regra(R,"O vértice que falta");R.box.innerHTML="";plano(R,{pts:[{x:1,y:1},{x:5,y:1},{x:5,y:3},{x:1,y:3,t:"❓"}],cam:[[1,1],[5,1],[5,3],[1,3],[1,1]]});await F.ir(ctx,R,120,700);await F.ir(ctx,R,230,700);
      F.fim(R,"o quarto vértice é (1, 3)",200);dizer(ctx,"(1, 3)");await esperar(ctx,300)},{"vértice":"o canto da figura"}));
    passos.push(P("Guarde: primeiro no chão (x), depois sobe (y); a ordem do par importa; nos trajetos, some cada seta no x ou no y.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Primeiro no chão (x), depois sobe (y)","(3, 2) é diferente de (2, 3)","Trajeto: → soma no x, ↑ soma no y"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
