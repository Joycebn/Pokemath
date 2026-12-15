/* Explicações animadas do 4º ano — Lote F (v41): o último lote do 4º ano. Estendem o ROT (auxiliares do Lote C: F4C, montar4c).
   Formato da Joyce: um passo por ideia, o porquê na fala, cores (vermelho = da vez, azul = recém-escrito, cinza = já usado), macetes e o Pyri andando devagar.
   - decimais4(a, b): décimos (barra de 10), a vírgula separa o inteiro das partes, centésimos (quadro de 100), centavo = centésimo do real,
     reta de 0 a 1, comparar completando com zero e a CONTA ARMADA de dinheiro (vírgula embaixo de vírgula, vai-um colorido). a e b em centavos.
   - padroes4: o Pyri pula 3, 7, 11, 15 (+4 aceso), próximo e termo que falta, par/ímpar pelo último algarismo, múltiplos = tabuada.
   - graficos4: título → linha e coluna → número (o Pyri anda pela linha e pela coluna até o encontro), pictograma com legenda, colunas, quantos a mais, total.
   - acaso4: certo, impossível, possível (urna), mais chance × menos chance, mesma chance e contar todos os casos (cara/coroa: 2 × 2 = 4). */
const VS4=(R,html,x,y,w,h)=>{const e=criar(R.box,"","pm-pz pm-pop",x,y,w,h);e.innerHTML=html;return e};
const CEL4=(R,t,x,y,w,h,c)=>criar(R.box,String(t),"pm-txt pm-pop pm-tc4"+(c?" "+c:""),x,y,w,h||28);
const PIN4=(els,c)=>els.forEach(e=>{if(!e)return;e.classList.remove("vm","az","cz");if(c)e.classList.add(c)});
Object.assign(ROT,{
  decimais4(a,b){
    a=a||235;b=b||180;const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],t=a+b;
    const dd=c=>{const s=String(c).padStart(3,"0");return[s.slice(0,-2),s.slice(-2,-1),s.slice(-1)]};
    /* conta armada de dinheiro: colunas reais | vírgula | décimos | centésimos; st = 0 montada, 1 centésimos, 2 décimos, 3 reais (pronta) */
    const da=dd(a),db=dd(b),dt=dd(t),c0=+da[2]+ +db[2],v1=c0>=10?1:0,c1=+da[1]+ +db[1]+v1,v2=c1>=10?1:0,CW=34,X0=96,YV=6,YA=34,YB=72,YL=108,YT=116;
    const colX=k=>X0+(k===0?0:k===1?CW+12:2*CW+12),VX=X0+CW;   /* k: 0 reais, 1 décimos, 2 centésimos */
    const conta=(R,st)=>{R.box.innerHTML="";const cel={};
      criar(R.box,"R$","pm-ca pq",X0-62,YA+6,30,30);criar(R.box,"R$","pm-ca pq",X0-62,YB+6,30,30);criar(R.box,"+","pm-ca",X0-30,YB,26,34);
      const linha=criar(R.box,"","pm-linhaC",X0-34,YL,3*CW+60,4);linha.style.borderTop="3px solid #16224a";
      [[da,YA,"a"],[db,YB,"b"]].forEach(([d,y,r])=>d.forEach((x,k)=>{cel[r+k]=criar(R.box,x,"pm-ca",colX(k),y,CW,34);cel[r+k].dataset.col=String(k)}));
      cel.va=criar(R.box,",","pm-ca vm",VX,YA,12,34);cel.vb=criar(R.box,",","pm-ca vm",VX,YB,12,34);
      if(st>=1){cel.t2=criar(R.box,dt[2],"pm-ca",colX(2),YT,CW,34);cel.t2.dataset.res="2"}
      if(st>=1&&v1){cel.u1=criar(R.box,"1","pm-ca pq",colX(1)+8,YV,CW,24);cel.u1.dataset.vai="1"}
      if(st>=2){cel.t1=criar(R.box,dt[1],"pm-ca",colX(1),YT,CW,34);cel.t1.dataset.res="1"}
      if(st>=2&&v2){cel.u0=criar(R.box,"1","pm-ca pq",colX(0)+8,YV,CW,24);cel.u0.dataset.vai="1"}
      if(st>=3){cel.t0=criar(R.box,dt[0],"pm-ca",colX(0),YT,CW,34);cel.t0.dataset.res="0";cel.vt=criar(R.box,",","pm-ca",VX,YT,12,34);cel.rs=criar(R.box,"R$","pm-ca pq",X0-62,YT+6,30,30)}
      PIN4(Object.values(cel),"cz");
      if(st===0)PIN4([cel.va,cel.vb],"vm");
      if(st===1){PIN4([cel.a2,cel.b2],"vm");PIN4([cel.t2,cel.u1],"az")}
      if(st===2){PIN4([cel.a1,cel.b1,cel.u1],"vm");PIN4([cel.t1,cel.u0],"az")}
      if(st===3){PIN4([cel.a0,cel.b0,cel.u0],"vm");PIN4([cel.t0,cel.vt,cel.rs],"az")}
      return cel};
    passos.push(P("O inteiro é a barra toda. Cortada em 10 partes iguais, cada parte é um décimo. Com 3 partes pintadas, temos 3/10 = 0,3.",5000,async(ctx,R)=>{
      F.regra(R,"Décimo: o inteiro cortado em 10");R.box.innerHTML="";F.pyri(R,40);VS4(R,svgBarraFr(10,3),20,10,260,70);
      for(const x of[45,95,150])await F.ir(ctx,R,x,600);F.fim(R,"3/10 = 0,3 (três décimos)",120);dizer(ctx,"três décimos");await esperar(ctx,300)},{"décimo":"uma das 10 partes iguais do inteiro"}));
    passos.push(P("Macete: a vírgula separa o inteiro das partes. Antes dela fica o inteiro (0 aqui); depois dela, os décimos (3).",4500,async(ctx,R)=>{
      F.regra(R,"Macete: a vírgula separa o inteiro das partes");R.box.innerHTML="";
      const e0=criar(R.box,"0","pm-ca az",100,30,34,34),ev=criar(R.box,",","pm-ca vm",134,30,14,34),e1=criar(R.box,"3","pm-ca az",148,30,34,34);ev.dataset.virg="1";
      LB4(R,"inteiro",70,76,90,"az");LB4(R,"décimos",140,76,90,"az");await F.ir(ctx,R,117,700);await F.ir(ctx,R,165,700);dizer(ctx,"inteiro , partes");await esperar(ctx,400)},{"vírgula":"separa a parte inteira (antes) das partes do inteiro (depois)"}));
    passos.push(P("Cortando o inteiro em 100 partes, cada uma é um centésimo. 25 quadradinhos pintados de 100: 25/100 = 0,25.",5000,async(ctx,R)=>{
      F.regra(R,"Centésimo: o inteiro cortado em 100");R.box.innerHTML="";VS4(R,svgCent4(25),80,0,140,140);
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);F.fim(R,"25/100 = 0,25 (vinte e cinco centésimos)",150);dizer(ctx,"0,25");await esperar(ctx,300)},{"centésimo":"uma das 100 partes iguais do inteiro"}));
    passos.push(P("Macete: o centavo é o centésimo do real! R$ 1 = 100 centavos, então R$ 0,25 são 25 centavos e R$ 2,35 são 2 reais e 35 centavos.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: centavo é o centésimo do real");R.box.innerHTML="";
      [["R$ 1,00","= 100 centavos"],["R$ 0,25","= 25 centavos"],["R$ 2,35","= 2 reais e 35 centavos"]].forEach(([x,y],i)=>F.pil(R,`${x}  ${y}`,20,10+i*46,260,38));
      for(const x of[80,150,220])await F.ir(ctx,R,x,600);dizer(ctx,"100 centavos = 1 real");await esperar(ctx,500)},{"centavo":"a centésima parte do real"}));
    passos.push(P("Maior que 1, no quadro de ordens: 1,74 é 1 inteiro (U), 7 décimos (d) e 4 centésimos (c): um inteiro e setenta e quatro centésimos.",5000,async(ctx,R)=>{
      F.regra(R,"Quadro de ordens: U , d c");R.box.innerHTML="";
      const cab=[["U",70],["d",150],["c",200]].map(([t,x])=>CEL4(R,t,x,8,46,30,"cab"));CEL4(R,",",122,44,24,40,"vm");
      const dg=[["1",70,"az"],["7",150,"az"],["4",200,"az"]].map(([t,x,c])=>{const e=CEL4(R,t,x,44,46,40,c);e.dataset.ordem=t;return e});
      LB4(R,"parte inteira",30,92,130,"az");LB4(R,"parte decimal",150,92,130,"az");
      await F.ir(ctx,R,93,700);await F.ir(ctx,R,173,700);await F.ir(ctx,R,223,600);F.fim(R,"1,74 = 1 inteiro e 74 centésimos (174 centésimos)",150);dizer(ctx,"1,74");await esperar(ctx,300)},{"parte inteira":"o que fica antes da vírgula","parte decimal":"o que fica depois da vírgula"}));
    passos.push(P("Na reta de 0 a 1 cortada em 10 partes, o Pyri anda 7 tracinhos: chega em 0,7, mais perto do 1 do que do 0.",4500,async(ctx,R)=>{
      F.regra(R,"Decimais na reta: de 0 até 1");R.box.innerHTML="";VS4(R,svgRetaFr(10,7),10,20,280,80);
      await F.ir(ctx,R,30,600);await F.ir(ctx,R,206,1400);F.fim(R,"o ponto está em 0,7",130);dizer(ctx,"0,7");await esperar(ctx,300)}));
    passos.push(P("Qual é maior: 0,5 ou 0,45? Macete: complete com zero! 0,5 = 0,50, e 50 centésimos é mais que 45. Então 0,5 é maior.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: complete com zero para comparar");R.box.innerHTML="";
      const a1=CEL4(R,"0,5",40,10,90,36),b1=CEL4(R,"0,45",170,10,90,36),a2=CEL4(R,"0,50",40,70,90,36,"az"),b2=CEL4(R,"0,45",170,70,90,36);CEL4(R,">",130,70,40,36,"vm");
      await F.ir(ctx,R,85,700);await F.ir(ctx,R,215,700);F.fim(R,"0,50 > 0,45, então 0,5 > 0,45",140);dizer(ctx,"0,5 é maior");await esperar(ctx,300)}));
    passos.push(P(`Agora a conta de dinheiro ${Rs(a)} + ${Rs(b)}. Macete: vírgula embaixo de vírgula! Centavos com centavos, reais com reais.`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: vírgula embaixo de vírgula");conta(R,0);await F.ir(ctx,R,VX+6,700);await F.ir(ctx,R,colX(2)+CW/2,700);dizer(ctx,"vírgula embaixo de vírgula");await esperar(ctx,500)}));
    passos.push(P(`Comece pela direita, nos centésimos: ${da[2]} + ${db[2]} = ${c0}. ${v1?`Escreve ${c0%10} e vai 1 para os décimos.`:`Escreve ${c0} embaixo.`}`,4500,async(ctx,R)=>{
      F.regra(R,"1º: os centésimos (a última casa)");conta(R,1);await F.ir(ctx,R,colX(2)+CW/2,700);dizer(ctx,`${da[2]} + ${db[2]} = ${c0}`);await esperar(ctx,600)}));
    passos.push(P(`Nos décimos: ${da[1]} + ${db[1]}${v1?" + 1 (o vai-um)":""} = ${c1}. ${v2?`Escreve ${c1%10} e vai 1: 10 décimos viram 1 real!`:`Escreve ${c1} embaixo.`}`,5000,async(ctx,R)=>{
      F.regra(R,"2º: os décimos");conta(R,2);await F.ir(ctx,R,colX(1)+CW/2,700);dizer(ctx,`${c1}${v2?": vai 1 real":""}`);await esperar(ctx,600)}));
    passos.push(P(`Nos reais: ${da[0]} + ${db[0]}${v2?" + 1":""} = ${dt[0]}. A vírgula desce no mesmo lugar: ${Rs(a)} + ${Rs(b)} = ${Rs(t)}.`,5000,async(ctx,R)=>{
      F.regra(R,"3º: os reais, e a vírgula desce");conta(R,3);await F.ir(ctx,R,colX(0)+CW/2,700);F.fim(R,`${Rs(a)} + ${Rs(b)} = ${Rs(t)}`,180);dizer(ctx,Rs(t));await esperar(ctx,300)}));
    passos.push(P("Guarde: a vírgula separa o inteiro das partes; o centavo é o centésimo do real; na conta, vírgula embaixo de vírgula.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Vírgula: inteiro antes, décimos e centésimos depois","Centavo é o centésimo do real · complete com zero para comparar","Conta de dinheiro: vírgula embaixo de vírgula"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  padroes4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],SQ=[3,7,11,15],XS=[38,98,158,218];
    const pedras=(R,ult)=>{SQ.forEach((n,i)=>{const e=CEL4(R,n,XS[i]-24,30,48,40,i===ult?"az":"");e.dataset.pedra=String(n)})};
    passos.push(P("O Pyri pula de pedra em pedra: 3, 7, 11, 15. Para descobrir a regra, olhe o que muda de um número para o próximo.",5000,async(ctx,R)=>{
      F.regra(R,"Sequência: olhe de um para o outro");R.box.innerHTML="";F.pyri(R,XS[0]);pedras(R,-1);
      for(const x of XS.slice(1))await F.ir(ctx,R,x,700);dizer(ctx,"3, 7, 11, 15…");await esperar(ctx,300)},{"sequência":"lista de números que segue uma regra"}));
    passos.push(P("De 3 para 7 soma 4; de 7 para 11 soma 4; de 11 para 15 soma 4. A regra é +4, sempre o mesmo!",4500,async(ctx,R)=>{
      F.regra(R,"A regra: +4 em cada pulo");R.box.innerHTML="";pedras(R,-1);
      for(let i=0;i<3;i++){const e=CEL4(R,"+4",XS[i]+6,86,50,28,"vm");e.dataset.salto="4";await F.ir(ctx,R,XS[i+1],600)}F.fim(R,"regra: +4",140);dizer(ctx,"+4");await esperar(ctx,300)},{"regra de formação":"o que se faz para ir de um número ao próximo"}));
    passos.push(P("O próximo número usa a mesma regra: 15 + 4 = 19. O Pyri pula para a nova pedra.",4000,async(ctx,R)=>{
      F.regra(R,"Próximo: use a regra mais uma vez");R.box.innerHTML="";pedras(R,-1);const e=CEL4(R,"19",254,30,44,40,"az");e.dataset.pedra="19";CEL4(R,"+4",222,86,50,28,"vm");
      await F.ir(ctx,R,XS[3],600);await F.ir(ctx,R,276,700);F.fim(R,"15 + 4 = 19",140);dizer(ctx,"19");await esperar(ctx,300)}));
    passos.push(P("E se faltar um no meio? 5, 10, ___, 20: a regra é +5, então o que falta é 10 + 5 = 15 (confira: 15 + 5 = 20).",5000,async(ctx,R)=>{
      F.regra(R,"Termo que falta: ache a regra");R.box.innerHTML="";[5,10,"___",20].forEach((n,i)=>CEL4(R,n,XS[i]-24,30,48,40,n==="___"?"vm":""));
      await F.ir(ctx,R,XS[1],600);const e=CEL4(R,"15",XS[2]-24,86,48,40,"az");e.dataset.falta="15";await F.ir(ctx,R,XS[2],700);F.fim(R,"10 + 5 = 15 e 15 + 5 = 20",150);dizer(ctx,"15");await esperar(ctx,300)}));
    passos.push(P("Macete do par e ímpar: só o último algarismo decide! 2 836 termina em 6, é par. 1 357 termina em 7, é ímpar.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: o último algarismo decide");R.box.innerHTML="";
      CEL4(R,"2 83",40,20,80,40);const u1=CEL4(R,"6",120,20,30,40,"vm");CEL4(R,"par",170,20,90,40,"az");CEL4(R,"1 35",40,80,80,40);const u2=CEL4(R,"7",120,80,30,40,"vm");CEL4(R,"ímpar",170,80,90,40,"az");
      F.pil(R,"par: 0 2 4 6 8 · ímpar: 1 3 5 7 9",10,140,280,36);await F.ir(ctx,R,135,700);await F.ir(ctx,R,215,700);dizer(ctx,"olhe o último");await esperar(ctx,500)},{"par":"número que termina em 0, 2, 4, 6 ou 8","ímpar":"número que termina em 1, 3, 5, 7 ou 9"}));
    passos.push(P("Os múltiplos de 3 são a tabuada do 3: o Pyri pula de 3 em 3 e cai em 3, 6, 9, 12, 15, 18.",4500,async(ctx,R)=>{
      F.regra(R,"Múltiplos = a tabuada do número");R.box.innerHTML="";[3,6,9,12,15,18].forEach((n,i)=>{const e=CEL4(R,n,8+i*48,30,42,38,"az");e.dataset.mult="3"});
      for(const x of[77,173,269])await F.ir(ctx,R,x,600);F.fim(R,"3 × 1, 3 × 2, 3 × 3… são múltiplos de 3",120);dizer(ctx,"tabuada do 3");await esperar(ctx,300)},{"múltiplo":"resultado da tabuada de um número"}));
    passos.push(P("Macetes dos múltiplos: de 2 são os pares; de 5 terminam em 0 ou 5; de 10 terminam em 0. Assim, 35 é múltiplo de 5!",5000,async(ctx,R)=>{
      F.regra(R,"Macete: olhe como o número termina");R.box.innerHTML="";[["de 2","são os pares"],["de 5","terminam em 0 ou 5"],["de 10","terminam em 0"]].forEach(([x,y],i)=>F.pil(R,`múltiplos ${x}: ${y}`,10,8+i*46,280,38));
      for(const x of[90,160,230])await F.ir(ctx,R,x,600);F.fim(R,"35 termina em 5: múltiplo de 5",160);dizer(ctx,"35 = 5 × 7");await esperar(ctx,300)}));
    passos.push(P("Guarde: a regra é o que muda de um número para o outro; o último algarismo diz se é par; múltiplos são a tabuada.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Regra: o que muda de um número para o próximo","Par ou ímpar: o último algarismo decide","Múltiplos = tabuada · de 5 terminam em 0 ou 5"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  graficos4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],COLS=["Pokémon","Segunda","Terça","Quarta"],LIN=[["Pikachu",4,7,5],["Eevee",6,3,8],["Squirtle",2,5,4]];
    const CWS=[84,70,70,70],cx0=c=>3+CWS.slice(0,c).reduce((s,x)=>s+x,0),RY=r=>34+r*32;
    const tabela=(R,lin,col)=>{const T={};const tt=CEL4(R,"Pokémon capturados em cada dia",3,0,294,30,lin==="t"?"vm":"");tt.dataset.titulo="1";
      COLS.forEach((c,j)=>{T["0_"+j]=CEL4(R,c,cx0(j),RY(0),CWS[j],30,"cab")});
      LIN.forEach((l,i)=>l.forEach((v,j)=>{const e=CEL4(R,v,cx0(j),RY(i+1),CWS[j],30);e.dataset.cel=`${i}_${j}`;T[(i+1)+"_"+j]=e}));
      if(typeof lin==="number")PIN4(LIN[0].map((_,j)=>T[(lin+1)+"_"+j]),"vm");
      if(typeof col==="number")PIN4([0,1,2,3].map(i=>T[i+"_"+col]),"vm");
      if(typeof lin==="number"&&typeof col==="number")PIN4([T[(lin+1)+"_"+col]],"az");return T};
    passos.push(P("Macete: título → linha e coluna → número. Primeiro leia o título: esta tabela conta os Pokémon capturados em cada dia.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: título → linha e coluna → número");R.box.innerHTML="";F.pyri(R,40);tabela(R,"t");
      await F.ir(ctx,R,150,800);await F.ir(ctx,R,260,700);dizer(ctx,"do que fala?");await esperar(ctx,500)},{"título":"diz do que a tabela ou o gráfico fala"}));
    passos.push(P("Quantos Pikachu na Terça? Ache a linha do Pikachu: o Pyri anda por ela, da esquerda para a direita.",4500,async(ctx,R)=>{
      F.regra(R,"Ache a linha (o nome)");R.box.innerHTML="";tabela(R,0);
      for(const x of[45,122,192])await F.ir(ctx,R,x,600);dizer(ctx,"linha do Pikachu");await esperar(ctx,300)},{"linha":"fila deitada da tabela"}));
    passos.push(P("Agora a coluna da Terça. No encontro da linha com a coluna está o número: 7 Pikachu na Terça.",4500,async(ctx,R)=>{
      F.regra(R,"Ache a coluna: o número fica no encontro");R.box.innerHTML="";tabela(R,0,2);
      await F.ir(ctx,R,192,700);await F.ir(ctx,R,195,600);F.fim(R,"Pikachu na Terça: 7",170);dizer(ctx,"7");await esperar(ctx,500)},{"coluna":"fila em pé da tabela"}));
    passos.push(P("No pictograma, olhe a legenda: se cada ícone vale 2, os 4 ícones do Pikachu valem 4 × 2 = 8.",5000,async(ctx,R)=>{
      F.regra(R,"Pictograma: veja quanto vale cada ícone");R.box.innerHTML="";VS4(R,svgPictograma({titulo:"Pokémon capturados",vale:2,itens:[{nome:"Pikachu",cor:"#f7d02c",n:4},{nome:"Eevee",cor:"#b0845a",n:2}]}),0,0,300,130);
      await F.ir(ctx,R,120,700);await F.ir(ctx,R,220,700);F.fim(R,"4 ícones × 2 = 8 Pikachu",165);dizer(ctx,"4 × 2 = 8");await esperar(ctx,300)},{"legenda":"diz quanto vale cada ícone"}));
    passos.push(P("No gráfico de colunas, suba até o topo da coluna e siga a linha até o número do lado: Eevee chegou em 30.",4500,async(ctx,R)=>{
      F.regra(R,"Colunas: do topo até o número");R.box.innerHTML="";VS4(R,svgColunas({titulo:"Pokémon capturados",max:40,passo:10,itens:[{nome:"Pikachu",cor:"#f7d02c",n:20},{nome:"Eevee",cor:"#b0845a",n:30},{nome:"Squirtle",cor:"#5aa0f0",n:10}]}),25,-6,250,190);
      await F.ir(ctx,R,150,700);await F.ir(ctx,R,60,800);F.fim(R,"Eevee: 30",175);dizer(ctx,"30");await esperar(ctx,300)}));
    passos.push(P("Quantos Eevee a mais que Squirtle? Quantos a mais é a diferença: o maior menos o menor, 30 − 10 = 20.",4500,async(ctx,R)=>{
      F.regra(R,"Quantos a mais: maior − menor");R.box.innerHTML="";CEL4(R,"Eevee 30",20,20,120,36);CEL4(R,"Squirtle 10",160,20,120,36);CEL4(R,"30 − 10 = 20",70,80,160,40,"az");
      await F.ir(ctx,R,80,700);await F.ir(ctx,R,220,700);F.fim(R,"20 a mais",150);dizer(ctx,"20 a mais");await esperar(ctx,300)}));
    passos.push(P("Quantos ao todo na Segunda? Desça pela coluna da Segunda e some tudo: 4 + 6 + 2 = 12.",4500,async(ctx,R)=>{
      F.regra(R,"Total: some a coluna inteira");R.box.innerHTML="";tabela(R,null,1);
      await F.ir(ctx,R,122,700);await F.ir(ctx,R,124,600);F.fim(R,"4 + 6 + 2 = 12",170);dizer(ctx,"12 ao todo");await esperar(ctx,300)}));
    passos.push(P("Guarde: leia o título; ache a linha e a coluna; no pictograma, veja a legenda. Quantos a mais é maior menos menor.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Título → linha e coluna → número","Pictograma: ícones × valor da legenda","Quantos a mais = maior − menor · total = somar tudo"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  acaso4(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const urna=(R,bolas,x)=>{const e=VS4(R,svgUrna(bolas),x==null?50:x,0,200,160);e.dataset.urna=bolas.map(b=>b.cor+b.n).join(",");return e};
    passos.push(P("Nesta urna só há bolinhas azuis. Tirando uma sem olhar, sair azul é CERTO: sempre acontece.",4500,async(ctx,R)=>{
      F.regra(R,"Certo: sempre acontece");R.box.innerHTML="";F.pyri(R,40);urna(R,[{cor:"azul",n:6}]);
      await F.ir(ctx,R,150,800);F.fim(R,"sair azul: certo",175);dizer(ctx,"certo!");await esperar(ctx,500)},{"certo":"acontece sempre"}));
    passos.push(P("E sair vermelha dessa mesma urna? Não há nenhuma vermelha: é IMPOSSÍVEL, nunca acontece.",4500,async(ctx,R)=>{
      F.regra(R,"Impossível: nunca acontece");R.box.innerHTML="";urna(R,[{cor:"azul",n:6}]);
      await F.ir(ctx,R,250,800);F.fim(R,"sair vermelha: impossível",175);dizer(ctx,"impossível");await esperar(ctx,500)},{"impossível":"não acontece nunca"}));
    passos.push(P("Com azuis e vermelhas juntas, sair vermelha é POSSÍVEL: pode acontecer ou não. Só tirando para saber!",4500,async(ctx,R)=>{
      F.regra(R,"Possível: pode ou não acontecer");R.box.innerHTML="";urna(R,[{cor:"azul",n:3},{cor:"vermelha",n:3}]);
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);F.fim(R,"sair vermelha: possível",175);dizer(ctx,"possível");await esperar(ctx,300)},{"possível":"pode acontecer ou não"}));
    passos.push(P("Com 5 azuis e 2 vermelhas, a azul tem MAIS chance: é muito provável. A vermelha é pouco provável. Quem tem mais bolinhas ganha!",5000,async(ctx,R)=>{
      F.regra(R,"Mais bolinhas = mais chance");R.box.innerHTML="";urna(R,[{cor:"azul",n:5},{cor:"vermelha",n:2}],0);CEL4(R,"azul: 5",205,30,90,32,"az");CEL4(R,"vermelha: 2",205,74,90,32,"vm");
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,250,700);F.fim(R,"azul: muito provável · vermelha: pouco provável",175);dizer(ctx,"5 é mais que 2");await esperar(ctx,300)},{"provável":"tem muita chance de acontecer"}));
    passos.push(P("Com 4 azuis e 4 vermelhas, as duas cores têm a MESMA chance. Nenhuma ganha da outra.",4000,async(ctx,R)=>{
      F.regra(R,"Quantidades iguais = mesma chance");R.box.innerHTML="";urna(R,[{cor:"azul",n:4},{cor:"vermelha",n:4}]);
      await F.ir(ctx,R,120,700);await F.ir(ctx,R,180,600);F.fim(R,"4 e 4: mesma chance",175);dizer(ctx,"empate");await esperar(ctx,500)}));
    passos.push(P("Macete: conte todos os casos! Uma moeda pode dar cara ou coroa: são 2 resultados possíveis.",4000,async(ctx,R)=>{
      F.regra(R,"Macete: conte todos os casos");R.box.innerHTML="";VS4(R,svgMoedaSorte(),20,0,260,126);
      await F.ir(ctx,R,85,700);await F.ir(ctx,R,215,700);F.fim(R,"1 moeda: 2 resultados",150);dizer(ctx,"cara ou coroa");await esperar(ctx,300)}));
    passos.push(P("Com duas moedas, para cada lado da 1ª há 2 da 2ª: cara-cara, cara-coroa, coroa-cara, coroa-coroa. São 2 × 2 = 4!",5000,async(ctx,R)=>{
      F.regra(R,"Duas moedas: 2 × 2 = 4 casos");R.box.innerHTML="";
      CEL4(R,"1ª \\ 2ª",20,10,84,32,"cab");CEL4(R,"cara",104,10,88,32,"cab");CEL4(R,"coroa",192,10,88,32,"cab");CEL4(R,"cara",20,42,84,32,"cab");CEL4(R,"coroa",20,74,84,32,"cab");
      const cs=[["cara-cara","cara-coroa"],["coroa-cara","coroa-coroa"]];cs.forEach((l,i)=>l.forEach((x,j)=>{const e=CEL4(R,x,104+j*88,42+i*32,88,32,"az");e.style.fontSize=".72rem";e.style.whiteSpace="nowrap";e.style.padding="0";e.dataset.caso=x}));
      for(const x of[160,240,160,240])await F.ir(ctx,R,x,600);F.fim(R,"2 × 2 = 4 resultados",150);dizer(ctx,"4 casos");await esperar(ctx,300)},{"resultado possível":"cada jeito diferente que pode sair"}));
    passos.push(P("Guarde: certo sempre acontece, impossível nunca; quem tem mais bolinhas tem mais chance; conte todos os casos.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Certo: sempre · possível: às vezes · impossível: nunca","Mais bolinhas = mais chance · iguais = mesma chance","Conte todos os casos: 2 moedas = 2 × 2 = 4"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
