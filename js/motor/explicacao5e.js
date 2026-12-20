/* Explicações do 5º ano — Lote E (v48; livro A Conquista Matemática 5, U6 Frações). Usam F4C, montar4c, CEL4, LB4, VS4 e as pizzas/barras do 4º ano.
   - fracideia5(): "o de baixo divide, o de cima pega" (3/4 na pizza); leitura (três quartos, cinco doze avos); comparar com o inteiro;
     própria × imprópria × aparente; 7/3 = 2 inteiros e 1/3 nas pizzas; de volta (2 × 3 + 1 = 7); 3/4 de 20; comparar frações.
   - equiv5(): barras 1/2 = 2/4 = 4/8 com a mesma parte pintada; "o que faz em cima, faz embaixo"; 2/3 = ?/12; simplificar 12/18 (÷ 2, ÷ 3)
     linha por linha; irredutível; comparar 2/3 e 3/4 com o mesmo denominador.
   - porcent5(): chance no dado (1/6) e na urna (3/8); 3/6 = 1/2; quadro de 100 (25%); macetes 50% metade, 25% metade da metade,
     10% ÷ 10; 25% e 75% de 80; desconto de 10%.
   Cores da Joyce: vermelho = da vez, azul = recém-escrito, cinza = já usado. O Pyri anda devagar a cada passo. */
/* célula com a fração em pé (fracHtml); dataset.txt guarda o texto para os testes */
function frCel5(R,txt,x,y,w,h,cls){const e=criar(R.box,"","pm-txt pm-pop pm-tc4"+(cls?" "+cls:""),x,y,w,h||40);e.innerHTML=fracHtml(txt);e.dataset.txt=txt;e.style.fontSize="1.05rem";return e}
/* linha de pedaços com frações em pé, centralizada: segs = [[texto, cor], ...] */
function linhaFr5(R,segs,y,lin){const larg=t=>Math.max(34,String(t).replace(/\d+\/\d+/g,"00").length*11+14),tot=segs.reduce((s,[t])=>s+larg(t),0);let x=Math.max(2,Math.round((300-tot)/2));
  return segs.map(([t,c])=>{const e=frCel5(R,t,x,y,larg(t),42,c);e.dataset.linha=String(lin);x+=larg(t);return e})}
Object.assign(ROT,{
  /* ---------- ideias de fração ---------- */
  fracideia5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const pz=(R,d,n,x,y,s)=>{const e=VS4(R,svgPizza(d,n,{r:60}),x,y,s||120,s||120);e.dataset.pizza=`${n}/${d}`;return e};
    passos.push(P("Macete: o de baixo divide, o de cima pega. A pizza foi dividida em 4 partes iguais e pegamos 3: três quartos, 3/4.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: o de baixo divide, o de cima pega");R.box.innerHTML="";F.pyri(R,60);pz(R,4,3,20,10);await F.ir(ctx,R,80,700);
      frCel5(R,"3/4",180,30,70,70,"vm");LB4(R,"pegamos 3",160,108,130,"vm");LB4(R,"de 4 partes",160,134,130,"az");await F.ir(ctx,R,215,700);dizer(ctx,"três quartos");await esperar(ctx,300)},{"numerador":"o número de cima: quantas partes pegamos","denominador":"o número de baixo: em quantas partes o inteiro foi dividido"}));
    passos.push(P("Para ler: o de cima é o número e o de baixo dá o nome. 3/4 = três quartos. De 11 em diante, usamos avos: 5/12 = cinco doze avos.",5000,async(ctx,R)=>{
      F.regra(R,"Como se lê uma fração");R.box.innerHTML="";frCel5(R,"3/4",20,10,70,60,"vm");LB4(R,"três quartos",100,28,190,"az");await F.ir(ctx,R,80,700);
      frCel5(R,"5/12",20,90,70,60,"vm");LB4(R,"cinco doze avos",100,108,190,"az");await F.ir(ctx,R,200,700);dizer(ctx,"avos");await esperar(ctx,300)},{"avos":"o nome da parte quando o inteiro é dividido em 11 ou mais partes"}));
    passos.push(P("Compare com o inteiro: 3/4 é menor que 1; 4/4 é igual a 1 inteiro; 5/4 é maior que 1, passou de uma pizza.",5000,async(ctx,R)=>{
      F.regra(R,"Menor, igual ou maior que 1 inteiro");R.box.innerHTML="";pz(R,4,3,0,0,90);LB4(R,"3/4 < 1",0,94,96,"az");await F.ir(ctx,R,45,600);pz(R,4,4,100,0,90);LB4(R,"4/4 = 1",100,94,96,"az");await F.ir(ctx,R,145,600);
      const e1=VS4(R,svgPizza(4,4,{r:60}),198,20,50,50),e2=VS4(R,svgPizza(4,1,{r:60}),250,20,50,50);e1.dataset.pizza="5/4";LB4(R,"5/4 > 1",200,94,96,"vm");await F.ir(ctx,R,245,600);dizer(ctx,"menor, igual, maior");await esperar(ctx,300)}));
    passos.push(P("Fração própria tem o de cima menor (3/4). Imprópria tem o de cima maior (7/4). Aparente vale um número inteiro (8/4 = 2).",5000,async(ctx,R)=>{
      F.regra(R,"Própria, imprópria e aparente");R.box.innerHTML="";frCel5(R,"3/4",20,10,70,60,"az");LB4(R,"própria",0,76,110,"az");await F.ir(ctx,R,55,700);
      frCel5(R,"7/4",115,10,70,60,"vm");LB4(R,"imprópria",95,76,110,"vm");await F.ir(ctx,R,150,700);frCel5(R,"8/4",210,10,70,60,"cz");LB4(R,"aparente: 2",190,76,110,"");await F.ir(ctx,R,245,700);dizer(ctx,"própria, imprópria, aparente");await esperar(ctx,300)},{"fração imprópria":"o de cima é maior que o de baixo: passa de 1 inteiro","fração aparente":"vale um número inteiro, como 8/4 = 2"}));
    passos.push(P("7/3 nas pizzas: cada pizza tem 3 partes. 7 ÷ 3 = 2 e sobra 1. São 2 pizzas inteiras e mais 1/3: o número misto 2 1/3.",5000,async(ctx,R)=>{
      F.regra(R,"Imprópria → número misto");R.box.innerHTML="";const e=VS4(R,svgPizzas5(3,7),0,0,300,110);e.dataset.pizza="7/3";await F.ir(ctx,R,80,700);
      linhaFr5(R,[["7 ÷ 3","vm"],[" = 2, sobra 1",""]],120,1);await F.ir(ctx,R,220,700);F.fim(R,"7/3 = 2 inteiros e 1/3",172);dizer(ctx,"2 1/3");await esperar(ctx,300)},{"número misto":"um número inteiro junto com uma fração, como 2 inteiros e 1/3"}));
    passos.push(P("De volta: 2 inteiros e 1/3. Inteiros vezes o de baixo, mais o de cima: 2 × 3 + 1 = 7. O de baixo continua 3: 7/3.",5000,async(ctx,R)=>{
      F.regra(R,"Número misto → imprópria");R.box.innerHTML="";linhaFr5(R,[["2 inteiros e 1/3","vm"]],10,1);await F.ir(ctx,R,100,700);
      linhaFr5(R,[["2 × 3 + 1","vm"],[" = ",""],["7","az"]],62,2);await F.ir(ctx,R,200,700);linhaFr5(R,[["7/3","az"]],114,3);F.fim(R,"2 inteiros e 1/3 = 7/3",168);dizer(ctx,"7/3");await esperar(ctx,300)}));
    passos.push(P("Fração de uma quantidade: 3/4 de 20. Divida pelo de baixo: 20 ÷ 4 = 5. Multiplique pelo de cima: 5 × 3 = 15.",4500,async(ctx,R)=>{
      F.regra(R,"Fração de uma quantidade");R.box.innerHTML="";linhaFr5(R,[["3/4 de 20","vm"]],10,1);await F.ir(ctx,R,100,700);
      linhaFr5(R,[["20 ÷ 4","vm"],[" = ",""],["5","az"]],62,2);await F.ir(ctx,R,200,700);linhaFr5(R,[["5 × 3","vm"],[" = ",""],["15","az"]],114,3);F.fim(R,"3/4 de 20 = 15",168);dizer(ctx,"15");await esperar(ctx,300)}));
    passos.push(P("Comparar: com o mesmo de baixo, ganha o maior em cima (5/8 > 3/8). Com o mesmo de cima, ganha o menor embaixo (1/3 > 1/5).",5000,async(ctx,R)=>{
      F.regra(R,"Comparar frações");R.box.innerHTML="";linhaFr5(R,[["5/8","az"],[" > ",""],["3/8","cz"]],10,1);await F.ir(ctx,R,100,700);
      linhaFr5(R,[["1/3","az"],[" > ",""],["1/5","cz"]],70,2);await F.ir(ctx,R,200,700);F.fim(R,"pedaço maior quando divide em menos partes",130);dizer(ctx,"5/8 > 3/8 · 1/3 > 1/5");await esperar(ctx,300)}));
    passos.push(P("Guarde: o de baixo divide e o de cima pega; imprópria passa de 1 inteiro e vira número misto; para a quantidade, divida e multiplique.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["O de baixo divide, o de cima pega","Imprópria ↔ misto: 7/3 = 2 inteiros e 1/3","3/4 de 20: 20 ÷ 4 = 5; 5 × 3 = 15"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- frações equivalentes ---------- */
  equiv5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const barras=(R,lin,y)=>{const e=VS4(R,svgBarras5(lin),50,y||0,200,lin.length*64);return e};
    passos.push(P("As três barras têm o mesmo tamanho. Cortadas em 2, 4 e 8 partes, a parte pintada é igual: 1/2 = 2/4 = 4/8.",5000,async(ctx,R)=>{
      F.regra(R,"Equivalentes: valem o mesmo");R.box.innerHTML="";F.pyri(R,40);barras(R,[[2,1],[4,2],[8,4]]);await F.ir(ctx,R,90,700);await F.ir(ctx,R,150,700);F.fim(R,"1/2 = 2/4 = 4/8",200);dizer(ctx,"mesma parte");await esperar(ctx,300)},{"frações equivalentes":"frações que valem o mesmo, como 1/2 e 2/4"}));
    passos.push(P("Macete: o que faz em cima, faz embaixo. 1/2 com × 2 nos dois vira 2/4; com × 2 de novo, 4/8.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: o que faz em cima, faz embaixo");R.box.innerHTML="";linhaFr5(R,[["1/2","cz"],[" × 2 → ",""],["2/4","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaFr5(R,[["2/4","cz"],[" × 2 → ",""],["4/8","az"]],64,2);await F.ir(ctx,R,200,700);F.fim(R,"× 2 em cima e × 2 embaixo",120);dizer(ctx,"em cima e embaixo");await esperar(ctx,300)}));
    passos.push(P("2/3 = ?/12. Embaixo, 3 virou 12: × 4. Então em cima também × 4: 2 × 4 = 8. Resposta: 8/12.",4500,async(ctx,R)=>{
      F.regra(R,"Achar a equivalente");R.box.innerHTML="";linhaFr5(R,[["2/3","cz"],[" = ",""],["?/12","vm"]],10,1);await F.ir(ctx,R,100,700);
      linhaFr5(R,[["3 × 4 = 12","vm"],[" → ",""],["2 × 4 = 8","az"]],64,2);await F.ir(ctx,R,200,700);linhaFr5(R,[["2/3","cz"],[" = ",""],["8/12","az"]],118,3);F.fim(R,"2/3 = 8/12",172);dizer(ctx,"8/12");await esperar(ctx,300)}));
    passos.push(P("Simplificar é dividir os dois pelo mesmo número. 12/18: ÷ 2 dá 6/9; ÷ 3 dá 2/3. Agora não dá mais.",4500,async(ctx,R)=>{
      F.regra(R,"Simplificar: divida em cima e embaixo");R.box.innerHTML="";linhaFr5(R,[["12/18","vm"],[" ÷ 2",""]],10,1);await F.ir(ctx,R,80,650);
      linhaFr5(R,[["6/9","vm"],[" ÷ 3",""]],62,2);await F.ir(ctx,R,160,650);linhaFr5(R,[["2/3","az"]],114,3);await F.ir(ctx,R,240,650);F.fim(R,"12/18 = 6/9 = 2/3",168);dizer(ctx,"2/3");await esperar(ctx,200)},{"simplificar":"dividir em cima e embaixo pelo mesmo número"}));
    passos.push(P("2/3 é irredutível: nenhum número (além do 1) divide o 2 e o 3 ao mesmo tempo. Já 6/9 ainda dá: ÷ 3.",4500,async(ctx,R)=>{
      F.regra(R,"Irredutível: não simplifica mais");R.box.innerHTML="";frCel5(R,"2/3",40,10,80,70,"az");LB4(R,"irredutível",10,88,140,"az");await F.ir(ctx,R,80,700);
      frCel5(R,"6/9",180,10,80,70,"vm");LB4(R,"ainda dá: ÷ 3",150,88,140,"vm");await F.ir(ctx,R,220,700);dizer(ctx,"irredutível");await esperar(ctx,300)},{"irredutível":"a fração que não dá mais para simplificar"}));
    passos.push(P("Qual é maior: 2/3 ou 3/4? Deixe com o mesmo de baixo: 2/3 = 8/12 e 3/4 = 9/12. Como 9 > 8, 3/4 é maior.",5000,async(ctx,R)=>{
      F.regra(R,"Comparar: mesmo número de baixo");R.box.innerHTML="";linhaFr5(R,[["2/3","cz"],[" ou ",""],["3/4","cz"]],10,1);await F.ir(ctx,R,100,700);
      linhaFr5(R,[["8/12","vm"],[" < ",""],["9/12","az"]],64,2);await F.ir(ctx,R,200,700);F.fim(R,"3/4 é maior",120);dizer(ctx,"3/4");await esperar(ctx,300)}));
    passos.push(P("Guarde: equivalentes valem o mesmo; o que faz em cima, faz embaixo; simplifique até a irredutível.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Equivalentes valem o mesmo: 1/2 = 2/4 = 4/8","O que faz em cima, faz embaixo (× ou ÷)","Simplifique até a irredutível: 12/18 = 2/3"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- probabilidade e porcentagem ---------- */
  porcent5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    passos.push(P("Chance em fração: em cima os casos que queremos, embaixo todos os casos. No dado, sair o 5 é 1 caso em 6: 1/6.",4500,async(ctx,R)=>{
      F.regra(R,"Chance: casos bons sobre todos os casos");R.box.innerHTML="";F.pyri(R,40);const d=VS4(R,svgDadoTodos(),10,0,170,110);d.dataset.dado="6";await F.ir(ctx,R,90,700);
      frCel5(R,"1/6",200,20,80,70,"vm");await F.ir(ctx,R,240,700);F.fim(R,"sair o 5: 1/6",130);dizer(ctx,"1/6");await esperar(ctx,300)},{"probabilidade":"a chance de algo acontecer"}));
    passos.push(P("Na urna há 3 bolinhas azuis e 5 vermelhas: 8 ao todo. A chance de tirar azul é 3/8; vermelha, 5/8.",4500,async(ctx,R)=>{
      F.regra(R,"Embaixo: o total de bolinhas");R.box.innerHTML="";const u=VS4(R,svgUrna([{cor:"azul",n:3},{cor:"vermelha",n:5}]),10,0,140,110);u.dataset.urna="3-5";await F.ir(ctx,R,80,700);
      frCel5(R,"3/8",170,10,60,60,"az");frCel5(R,"5/8",235,10,60,60,"vm");LB4(R,"azul",160,76,80,"az");LB4(R,"vermelha",225,76,80,"vm");await F.ir(ctx,R,230,700);dizer(ctx,"3/8 e 5/8");await esperar(ctx,300)}));
    passos.push(P("Sair número par no dado: 2, 4 e 6, são 3 casos em 6: 3/6. Simplificando (÷ 3), 3/6 = 1/2: metade da chance.",4500,async(ctx,R)=>{
      F.regra(R,"A chance também simplifica");R.box.innerHTML="";linhaFr5(R,[["3/6","vm"],[" ÷ 3 → ",""],["1/2","az"]],20,1);await F.ir(ctx,R,100,700);await F.ir(ctx,R,220,700);F.fim(R,"3/6 = 1/2",90);dizer(ctx,"1/2");await esperar(ctx,300)}));
    passos.push(P("Porcentagem é parte de 100: por cento. No quadro de 100 quadradinhos, 25 pintados são 25%, ou 25/100.",4500,async(ctx,R)=>{
      F.regra(R,"Por cento: parte de 100");R.box.innerHTML="";const c=VS4(R,svgCent4(25),10,0,150,150);c.dataset.cent="25";await F.ir(ctx,R,80,700);
      LB4(R,"25 de 100",170,30,130,"vm");LB4(R,"= 25%",170,64,130,"az");await F.ir(ctx,R,230,700);dizer(ctx,"25%");await esperar(ctx,300)},{"porcentagem":"uma parte de cem: 25% é 25 de cada 100"}));
    passos.push(P("Macetes: 100% é tudo; 50% é a metade; 25% é a metade da metade; 10% é dividir por 10; 75% é 50% + 25%.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: metade, metade da metade, ÷ 10");R.box.innerHTML="";const L=[["100% = tudo","cz"],["50% = metade (÷ 2)","vm"],["25% = metade da metade","az"],["10% = ÷ 10","vm"],["75% = 50% + 25%","az"]];
      for(let i=0;i<L.length;i++){const e=CEL4(R,L[i][0],20,4+i*36,260,32,L[i][1]);e.dataset.macete=String(i);if(i%2)await F.ir(ctx,R,60+i*50,600)}await F.ir(ctx,R,260,600);dizer(ctx,"metade, metade da metade");await esperar(ctx,200)}));
    passos.push(P("25% de 80: metade da metade. 80 ÷ 2 = 40; 40 ÷ 2 = 20. Então 25% de 80 = 20.",4500,async(ctx,R)=>{
      F.regra(R,"25%: metade da metade");R.box.innerHTML="";linhaX5(R,[["80 ÷ 2","vm"],[" = ",""],["40","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["40 ÷ 2","vm"],[" = ",""],["20","az"]],58,2);await F.ir(ctx,R,200,700);F.fim(R,"25% de 80 = 20",110);dizer(ctx,"20");await esperar(ctx,300)}));
    passos.push(P("75% de 80 = 50% + 25%: a metade (40) mais a metade da metade (20). 40 + 20 = 60.",4500,async(ctx,R)=>{
      F.regra(R,"75% = 50% + 25%");R.box.innerHTML="";linhaX5(R,[["50% de 80","cz"],[" = ",""],["40","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["40","az"],[" + ",""],["20","az"],[" = ",""],["60","vm"]],58,2);await F.ir(ctx,R,200,700);F.fim(R,"75% de 80 = 60",110);dizer(ctx,"60");await esperar(ctx,300)}));
    passos.push(P("Desconto de 10% num brinquedo de R$ 120: 10% é 120 ÷ 10 = 12. Preço novo: 120 − 12 = R$ 108.",4500,async(ctx,R)=>{
      F.regra(R,"Desconto: tire a porcentagem do preço");R.box.innerHTML="";linhaX5(R,[["120 ÷ 10","vm"],[" = ",""],["12","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["120 − 12","vm"],[" = ",""],["108","az"]],58,2);await F.ir(ctx,R,200,700);F.fim(R,"vai custar R$ 108",110);dizer(ctx,"R$ 108");await esperar(ctx,300)},{"desconto":"o valor que sai do preço"}));
    passos.push(P("Guarde: chance é casos bons sobre todos os casos; porcentagem é parte de 100; 50% metade, 25% metade da metade, 10% ÷ 10.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Chance: casos bons / todos os casos (1/6)","Por cento é parte de 100: 25% = 25/100","50% metade · 25% metade da metade · 10% ÷ 10"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
