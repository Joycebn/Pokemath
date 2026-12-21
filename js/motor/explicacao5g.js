/* Explicações do 5º ano — Lote G (v50; livro A Conquista Matemática 5, U8, U9 e Estatística). Usam F4C, montar4c, CEL4, LB4, VS4 e linhaX5.
   - decimais5(): o inteiro em 10 (0,3), em 100 (0,45) e em 1 000 (0,125); o quadro de ordens U , d c m (2,345); o valor do 4 (0,04);
     comparar 0,5 e 0,45 igualando as casas; zeros no fim não mudam o valor.
   - armDec5(a, b, op): conta armada com vírgula embaixo de vírgula (a e b em milésimos), completando com zeros e indo coluna por coluna,
     com o "sobe 1" na soma e o empréstimo (que passa pelos zeros) na subtração; a vírgula desce no resultado.
     Na fase 22 vem em dupla: 2,75 + 1,48 = 4,23 e 5 − 2,75 = 2,25.
   - multdec5(): a vírgula anda (× 10, × 100, × 1 000 e ÷); 2,35 × 3 = 7,05 (faz sem a vírgula e conta as casas); 7,5 ÷ 3 = 2,5;
     medidas (2,5 m = 250 cm; 1 250 g = 1,25 kg); 10% de 45 = 4,5; partilha desigual (R$ 30, um recebe o dobro).
   - graficos5(): título, eixos e legenda no gráfico de colunas; o pictograma com legenda; a tabela de dupla entrada; o gráfico de linhas
     (sobe e desce); quanto mudou; a média.
   Cores da Joyce: vermelho = da vez, azul = recém-escrito, cinza = já usado. O Pyri anda devagar a cada passo. */
const dec5=(m,nd)=>{const i=Math.floor(m/1000),f=String(m%1000).padStart(3,"0").slice(0,nd);return fmt5(i)+(nd?","+f:"")};
Object.assign(ROT,{
  /* ---------- decimais até milésimos ---------- */
  decimais5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],CAB=["U",",","d","c","m"],X=i=>40+i*46;
    const quadro=(R,ds,cor)=>{CAB.forEach((c,i)=>CEL4(R,c,X(i),4,42,26,"cab"));return ds.map((d,i)=>{const e=CEL4(R,d,X(i),34,42,38,(cor&&cor[i])||"");if(d!==",")e.dataset.dig=CAB[i]+d;return e})};
    passos.push(P("Dividindo o inteiro em 10 partes iguais, cada parte é um décimo. 3 partes pintadas: 3/10 = 0,3 (zero vírgula três).",4500,async(ctx,R)=>{
      F.regra(R,"Décimo: o inteiro em 10 partes");R.box.innerHTML="";F.pyri(R,40);const b=VS4(R,svgBarraFr(10,3),20,0,260,80);b.dataset.partes="10";await F.ir(ctx,R,80,700);await F.ir(ctx,R,200,700);F.fim(R,"3/10 = 0,3",100);dizer(ctx,"0,3");await esperar(ctx,300)},{"décimo":"uma das 10 partes iguais do inteiro (0,1)"}));
    passos.push(P("Em 100 partes, cada uma é um centésimo. 45 quadradinhos pintados: 45/100 = 0,45, duas casas depois da vírgula.",4500,async(ctx,R)=>{
      F.regra(R,"Centésimo: o inteiro em 100 partes");R.box.innerHTML="";const c=VS4(R,svgCent4(45),10,0,150,150);c.dataset.cent="45";await F.ir(ctx,R,80,700);LB4(R,"45/100",170,40,120,"vm");LB4(R,"= 0,45",170,76,120,"az");await F.ir(ctx,R,230,700);dizer(ctx,"0,45");await esperar(ctx,300)},{"centésimo":"uma das 100 partes iguais do inteiro (0,01)"}));
    passos.push(P("Em 1 000 partes, cada uma é um milésimo: três casas depois da vírgula. 125/1000 = 0,125.",4500,async(ctx,R)=>{
      F.regra(R,"Milésimo: o inteiro em 1 000 partes");R.box.innerHTML="";linhaX5(R,[["125/1000","vm"],[" = ",""],["0,125","az"]],20,1);await F.ir(ctx,R,100,700);
      LB4(R,"1 casa: décimos · 2: centésimos · 3: milésimos",0,80,300,"");await F.ir(ctx,R,220,700);F.fim(R,"125 milésimos = 0,125",120);dizer(ctx,"0,125");await esperar(ctx,300)},{"milésimo":"uma das 1 000 partes iguais do inteiro (0,001)"}));
    passos.push(P("No quadro de ordens, 2,345 fica assim: 2 unidades, 3 décimos, 4 centésimos e 5 milésimos.",4500,async(ctx,R)=>{
      F.regra(R,"Quadro de ordens U , d c m");R.box.innerHTML="";quadro(R,["2",",","3","4","5"],["az","","az","az","az"]);await F.ir(ctx,R,X(0)+21,700);await F.ir(ctx,R,X(4)+21,800);F.fim(R,"2,345",90);dizer(ctx,"dois inteiros e trezentos e quarenta e cinco milésimos");await esperar(ctx,200)}));
    passos.push(P("Cada algarismo vale pela sua casa: em 2,345, o 4 está nos centésimos e vale 0,04; o 5 vale 0,005.",4500,async(ctx,R)=>{
      F.regra(R,"O valor depende da casa");R.box.innerHTML="";quadro(R,["2",",","3","4","5"],["cz","","cz","vm","cz"]);await F.ir(ctx,R,X(3)+21,700);LB4(R,"o 4 vale 0,04",0,84,300,"vm");await F.ir(ctx,R,X(4)+21,700);dizer(ctx,"0,04");await esperar(ctx,300)}));
    passos.push(P("Macete: iguale as casas com zeros. Qual é maior, 0,5 ou 0,45? 0,5 = 0,50. Como 50 > 45, 0,5 é maior.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: iguale as casas com zeros");R.box.innerHTML="";linhaX5(R,[["0,5","vm"],[" ou ",""],["0,45",""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["0,50","az"],[" > ",""],["0,45","cz"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"0,5 é maior",110);dizer(ctx,"0,5 > 0,45");await esperar(ctx,300)}));
    passos.push(P("Zeros no fim, depois da vírgula, não mudam o valor: 0,5 = 0,50 = 0,500. Mas um zero logo depois da vírgula muda: 0,05 é bem menor.",5000,async(ctx,R)=>{
      F.regra(R,"Zero no fim não muda o valor");R.box.innerHTML="";linhaX5(R,[["0,5","az"],[" = ",""],["0,50","az"],[" = ",""],["0,500","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["0,05","vm"],[" < ",""],["0,5","cz"]],58,2);await F.ir(ctx,R,220,700);dizer(ctx,"zero no fim não muda");await esperar(ctx,300)}));
    passos.push(P("Guarde: décimos, centésimos e milésimos são 1, 2 e 3 casas depois da vírgula; para comparar, iguale as casas com zeros.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["1 casa: décimos · 2: centésimos · 3: milésimos","Cada algarismo vale pela sua casa (U , d c m)","Para comparar, iguale as casas com zeros"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- conta armada com decimais ---------- */
  armDec5(a,b,op){
    a=a||2750;b=b||1480;op=op||"+";const W=300,PS=30,PYY=38,H=240,F=F4C(PYY,PS),passos=[],soma=op==="+";
    const nd=Math.max(...[a,b].map(m=>{const f=m%1000;return f===0?0:f%100===0?1:f%10===0?2:3}),1),res=soma?a+b:a-b;
    const dig=(m,n)=>{const i=Math.floor(m/1000),f=String(m%1000).padStart(3,"0").slice(0,nd);return (String(i)+f).padStart(n,"0").split("").reverse().map(Number)};   /* casas da direita para a esquerda */
    const NI=Math.max(...[a,b,res].map(m=>String(Math.floor(m/1000)).length)),N=NI+nd,CW=32,XR=250,cx=k=>XR-(k+1)*CW-(k>=nd?14:0),VX=XR-nd*CW-14;
    const A0=dig(a,N),B0=dig(b,N),R0=dig(res,N);
    /* estados coluna por coluna */
    const est=[];let top=A0.slice(),vai=0,riscos=[];
    for(let k=0;k<N;k++){
      if(soma){const t=top[k]+B0[k]+vai;est.push({k,top:top.slice(),vaiIn:vai,t,esc:t%10,vai:t>9?1:0,risc:riscos.slice()});vai=t>9?1:0}
      else{let emp=null;if(top[k]<B0[k]){let j=k+1;while(top[j]===0)j++;emp={de:j,ate:k};top[j]--;for(let m=j-1;m>k;m--)top[m]=9;top[k]+=10;for(let m=j;m>k;m--)riscos.push(m);riscos.push(k)}
        est.push({k,top:top.slice(),emp,t:top[k]-B0[k],esc:top[k]-B0[k],risc:riscos.slice()})}}
    const strA=dec5(a,nd),strB=dec5(b,nd),strR=dec5(res,nd);
    const desenha=(R,ate,zeros)=>{R.box.innerHTML="";const Y0=10,YB=52,YL=92,YR=100;const e=ate>=0?est[ate]:null,topD=e?e.top:A0;
      const cel=(t,k,y,c)=>{const x=k==="v"?VX:cx(k);const el=CEL4(R,t,x,y,k==="v"?14:CW,34,c||"");el.style.fontSize="1.15rem";return el};
      const ndOf=m=>{const f=m%1000;return f===0?0:f%100===0?1:f%10===0?2:3};
      const mostra=(D,m,y,cor,tag)=>{const ni=String(Math.floor(m/1000)).length,nz=nd-ndOf(m),zz=zeros||ate>=0;for(let k=0;k<nd+ni;k++){if(k<nz&&!zz)continue;const el=cel(String(D[k]),k,y,cor(k)||(k<nz?"az":""));el.dataset[tag]=String(k);if(k<nz)el.dataset.zero="1"}cel(",","v",y,"")};
      mostra(topD,a,Y0,k=>e&&e.risc&&e.risc.includes(k)?"vm":ate>=0&&k<ate?"cz":ate>=0&&k===est[ate].k?"vm":"","a");
      mostra(B0,b,YB,k=>ate>=0&&k<est[ate].k?"cz":ate>=0&&k===est[ate].k?"vm":"","b");
      CEL4(R,soma?"+":"−",cx(N-1)-CW,YB,CW,34,"");criar(R.box,"","pm-ln pm-pop",cx(N-1)-CW,YL,XR-cx(N-1)+CW,3);
      if(ate>=0){for(let k=0;k<=ate;k++){const el=cel(String(est[k].esc),est[k].k,YR,k===ate?"az":"cz");el.dataset.res=String(k)}
        if(soma&&e.vai&&e.k+1<N){const v=cel("1",e.k+1,Y0-14,"az");v.style.fontSize=".7rem";v.style.height="16px";v.dataset.vai="1"}}
      return e};
    const NOMES=["milésimos","centésimos","décimos"],nomeCol=k=>k<nd?NOMES[3-nd+k]:k===nd?"unidades":"dezenas";
    passos.push(P(`Macete: vírgula embaixo de vírgula. Montamos ${strA} ${soma?"+":"−"} ${strB} com cada casa na sua coluna.`,4500,async(ctx,R)=>{
      F.regra(R,"Macete: vírgula embaixo de vírgula");F.pyri(R,40);desenha(R,-1);await F.ir(ctx,R,VX,700);await F.ir(ctx,R,cx(0)+16,700);dizer(ctx,"vírgula embaixo de vírgula");await esperar(ctx,300)},{"vírgula":"separa a parte inteira (antes) da parte decimal (depois)"}));
    passos.push(P(`As duas ficam com ${nd} ${nd>1?"casas":"casa"} depois da vírgula, completando com zeros se faltar: ${strA} e ${strB}.`,4000,async(ctx,R)=>{
      F.regra(R,"Complete com zeros");desenha(R,-1,true);await F.ir(ctx,R,cx(nd-1)+16,700);await F.ir(ctx,R,cx(0)+16,700);dizer(ctx,`${strA} e ${strB}`);await esperar(ctx,300)}));
    est.forEach((e,i)=>{const fala=soma?`${nomeCol(e.k)[0].toUpperCase()+nomeCol(e.k).slice(1)}: ${A0[e.k]} + ${B0[e.k]}${e.vaiIn?" + 1 que subiu":""} = ${e.t}. ${e.vai?`Escreve ${e.esc} e sobe 1.`:`Escreve ${e.esc}.`}`
        :`${nomeCol(e.k)[0].toUpperCase()+nomeCol(e.k).slice(1)}: ${e.emp?(e.emp.de-e.emp.ate>1?"não dá; o empréstimo passa pelos zeros (cada 0 vira 9). ":"não dá; pede 1 emprestado à casa da esquerda. "):""}${e.top[e.k]} − ${B0[e.k]} = ${e.esc}.`;
      passos.push(P(fala,4500,async(ctx,R)=>{F.regra(R,soma?"Coluna por coluna, da direita":"Coluna por coluna; não dá? peça emprestado");desenha(R,i);await F.ir(ctx,R,cx(e.k)+16,700);await esperar(ctx,400);dizer(ctx,String(e.esc));await esperar(ctx,300)}))});
    passos.push(P(`A vírgula desce no mesmo lugar: ${strA} ${soma?"+":"−"} ${strB} = ${strR}. Confira pela inversa: ${soma?`${strR} − ${strB} = ${strA}`:`${strR} + ${strB} = ${strA}`}.`,5000,async(ctx,R)=>{
      F.regra(R,"A vírgula desce no mesmo lugar");desenha(R,N-1);const v=CEL4(R,",",VX,100,14,34,"az");v.dataset.virgula="1";await F.ir(ctx,R,VX,700);F.fim(R,`${strA} ${soma?"+":"−"} ${strB} = ${strR}`,150);dizer(ctx,strR);await esperar(ctx,400)}));
    passos.push(P("Guarde: vírgula embaixo de vírgula; complete com zeros; faça como com números inteiros e desça a vírgula.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Vírgula embaixo de vírgula","Complete com zeros: mesmo número de casas","Conta como inteiros; a vírgula desce no lugar"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- multiplicar e dividir decimais ---------- */
  multdec5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const fila=(R,txt,y,vpos,cor)=>[...txt].map((c,i)=>{const e=CEL4(R,c,40+i*34,y,32,36,c===","?(cor||"vm"):"");if(c===",")e.dataset.virgula=String(vpos);return e});
    passos.push(P("Macete: a vírgula anda. Vezes 10, ela anda 1 casa para a direita: 2,35 × 10 = 23,5.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: × 10, a vírgula anda 1 casa →");R.box.innerHTML="";F.pyri(R,40);fila(R,"2,35",10,1,"cz");await F.ir(ctx,R,90,700);fila(R,"23,5",60,2,"vm");await F.ir(ctx,R,160,700);F.fim(R,"2,35 × 10 = 23,5",112);dizer(ctx,"23,5");await esperar(ctx,300)}));
    passos.push(P("Vezes 100, anda 2 casas: 2,35 × 100 = 235. Vezes 1 000, anda 3 e completa com zero: 2,35 × 1 000 = 2 350.",4500,async(ctx,R)=>{
      F.regra(R,"× 100: 2 casas · × 1 000: 3 casas");R.box.innerHTML="";linhaX5(R,[["2,35 × 100","cz"],[" = ",""],["235","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["2,35 × 1 000","cz"],[" = ",""],["2 350","az"]],58,2);await F.ir(ctx,R,220,700);dizer(ctx,"2 350");await esperar(ctx,300)}));
    passos.push(P("Dividir é o contrário: a vírgula anda para a esquerda. 45,6 ÷ 10 = 4,56 e 45,6 ÷ 100 = 0,456.",4500,async(ctx,R)=>{
      F.regra(R,"÷ 10, 100, 1 000: a vírgula anda ←");R.box.innerHTML="";linhaX5(R,[["45,6 ÷ 10","cz"],[" = ",""],["4,56","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["45,6 ÷ 100","cz"],[" = ",""],["0,456","az"]],58,2);await F.ir(ctx,R,220,700);dizer(ctx,"0,456");await esperar(ctx,300)}));
    passos.push(P("2,35 × 3: faça sem a vírgula, 235 × 3 = 705. O 2,35 tem 2 casas depois da vírgula, então a resposta também: 7,05.",5000,async(ctx,R)=>{
      F.regra(R,"Faça sem a vírgula e conte as casas");R.box.innerHTML="";linhaX5(R,[["235 × 3","vm"],[" = ",""],["705","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["2 casas","vm"],[" → ",""],["7,05","az"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"2,35 × 3 = 7,05",110);dizer(ctx,"7,05");await esperar(ctx,300)}));
    passos.push(P("7,5 ÷ 3: pense em décimos. 7,5 são 75 décimos; 75 ÷ 3 = 25 décimos = 2,5. Na chave, a vírgula sobe para o quociente.",5000,async(ctx,R)=>{
      F.regra(R,"Decimal ÷ número natural");R.box.innerHTML="";linhaX5(R,[["7,5","vm"],[" = 75 décimos",""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["75 ÷ 3","vm"],[" = ",""],["25 décimos","az"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"7,5 ÷ 3 = 2,5",110);dizer(ctx,"2,5");await esperar(ctx,300)}));
    passos.push(P("Medidas: 2,5 m em cm é × 100: 250 cm. E 1 250 g em kg é ÷ 1 000: 1,25 kg.",4500,async(ctx,R)=>{
      F.regra(R,"Transformar medidas: a vírgula anda");R.box.innerHTML="";linhaX5(R,[["2,5 m × 100","cz"],[" = ",""],["250 cm","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["1 250 g ÷ 1 000","cz"],[" = ",""],["1,25 kg","az"]],58,2);await F.ir(ctx,R,220,700);dizer(ctx,"250 cm e 1,25 kg");await esperar(ctx,300)}));
    passos.push(P("10% de 45 é 45 ÷ 10 = 4,5. Partilha desigual: R$ 30 para dois, um recebe o dobro: são 3 partes de R$ 10 (R$ 10 e R$ 20).",5000,async(ctx,R)=>{
      F.regra(R,"Porcentagem e partilha");R.box.innerHTML="";linhaX5(R,[["45 ÷ 10","vm"],[" = ",""],["4,5","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["30 ÷ 3","vm"],[" = ",""],["10","az"],[" e ",""],["20","az"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"10% de 45 = 4,5 · R$ 10 e R$ 20",110);dizer(ctx,"4,5 · 10 e 20");await esperar(ctx,300)},{"partilha":"dividir uma quantidade entre pessoas"}));
    passos.push(P("Guarde: × 10, 100, 1 000 a vírgula anda para a direita, ÷ para a esquerda; multiplique sem a vírgula e conte as casas.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["× 10, 100, 1 000: a vírgula anda → · ÷: anda ←","Decimal × natural: sem a vírgula e conte as casas","Decimal ÷ natural: a vírgula sobe ao quociente"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- tabelas e gráficos ---------- */
  graficos5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const it=PKS.slice(0,4).map((p,i)=>({nome:p.nome,cor:p.cor,n:[15,25,10,20][i]}));
    passos.push(P("Macete: título, eixos, legenda. Antes de responder, leia o título (do que fala), os eixos (o que e quanto) e a legenda.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: título, eixos, legenda");R.box.innerHTML="";F.pyri(R,40);const g=VS4(R,svgColunas({tipo:"colunas",titulo:"Pokémon capturados",passo:5,max:30,itens:it}),10,0,280,210);g.dataset.graf="colunas";
      await F.ir(ctx,R,150,700);await F.ir(ctx,R,40,700);dizer(ctx,"título, eixos, legenda");await esperar(ctx,300)},{"eixo":"a linha com os números ou os nomes do gráfico","legenda":"a explicação do que cada cor ou figura quer dizer"}));
    passos.push(P(`No gráfico de colunas, a coluna do ${it[1].nome} chega no 25 e a do ${it[2].nome} no 10: ${it[1].nome} tem 25 − 10 = 15 a mais.`,5000,async(ctx,R)=>{
      F.regra(R,"Compare as alturas");R.box.innerHTML="";const g=VS4(R,svgColunas({tipo:"colunas",titulo:"Pokémon capturados",passo:5,max:30,itens:it}),10,0,280,210);g.dataset.graf="colunas";
      await F.ir(ctx,R,120,700);await F.ir(ctx,R,190,700);F.fim(R,"25 − 10 = 15",212);dizer(ctx,"15 a mais");await esperar(ctx,300)}));
    passos.push(P("No pictograma, olhe a legenda: cada ícone vale 2. Três ícones valem 3 × 2 = 6.",4500,async(ctx,R)=>{
      F.regra(R,"Pictograma: veja quanto vale cada ícone");R.box.innerHTML="";const g=VS4(R,svgPictograma({tipo:"pictograma",titulo:"Pokémon capturados",vale:2,itens:it.map((x,i)=>({...x,n:[3,5,2,4][i]}))}),10,0,280,190);g.dataset.graf="pictograma";
      await F.ir(ctx,R,80,700);await F.ir(ctx,R,180,700);F.fim(R,"3 ícones × 2 = 6",200);dizer(ctx,"6");await esperar(ctx,300)},{"pictograma":"gráfico feito com figuras; a legenda diz quanto vale cada uma"}));
    passos.push(P("Na tabela de dupla entrada, ache a linha do Pokémon e a coluna do dia: o número fica no encontro das duas.",4500,async(ctx,R)=>{
      F.regra(R,"Dupla entrada: linha × coluna");R.box.innerHTML="";const g=VS4(R,svgTabela({tipo:"tabela",titulo:"Pokémon capturados em cada dia",cols:["Pokémon","segunda","terça"],linhas:it.slice(0,3).map((x,i)=>[x.nome,[4,7,5][i],[6,3,8][i]])}),10,0,280,170);g.dataset.graf="tabela";
      await F.ir(ctx,R,120,700);await F.ir(ctx,R,230,700);dizer(ctx,"linha e coluna");await esperar(ctx,300)},{"tabela de dupla entrada":"tabela com informação nas linhas e nas colunas"}));
    passos.push(P("O gráfico de linhas mostra como algo muda: a temperatura subiu de 22 °C na quarta para 28 °C na quinta (6 graus).",5000,async(ctx,R)=>{
      F.regra(R,"Gráfico de linhas: sobe e desce");R.box.innerHTML="";const g=VS4(R,svgLinhas5({titulo:"Temperatura ao meio-dia (°C)",rot:["seg","ter","qua","qui","sex"],vals:[20,24,22,28,26],max:32,passo:4}),10,0,280,175);g.dataset.graf="linhas";
      await F.ir(ctx,R,150,700);await F.ir(ctx,R,195,700);F.fim(R,"28 − 22 = 6 graus",190);dizer(ctx,"subiu 6");await esperar(ctx,300)}));
    passos.push(P("Média: some todos os valores e divida pela quantidade. Lia fez 6, 8 e 10 pontos: 6 + 8 + 10 = 24; 24 ÷ 3 = 8.",4500,async(ctx,R)=>{
      F.regra(R,"Média: some e divida");R.box.innerHTML="";linhaX5(R,[["6 + 8 + 10","vm"],[" = ",""],["24","az"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["24 ÷ 3","vm"],[" = ",""],["8","az"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"média = 8 pontos",110);dizer(ctx,"8");await esperar(ctx,300)},{"média":"o valor que cada um teria se tudo fosse dividido igualmente"}));
    passos.push(P("Guarde: leia título, eixos e legenda; na dupla entrada, linha e coluna; média é somar e dividir pela quantidade.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Título, eixos, legenda: leia antes","Dupla entrada: linha × coluna; linhas: sobe e desce","Média: some tudo e divida pela quantidade"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
