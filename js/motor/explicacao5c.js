/* Explicações do 5º ano — Lote C (v46; livro A Conquista Matemática 5, U4 Multiplicação e divisão). Usam F4C, montar4c, CEL4, PIN4 e VS4.
   - zeros5(n): "zero passeia para o fim" no quadro de ordens (× 10, × 100, × 1 000) e as dezenas redondas (30 × 40: esconda os zeros).
     Na fase Multiplicar vem junto (ROT.dupla) com multN2(125, 32), a conta armada de duas linhas do 4º ano.
   - possib5(): árvore de possibilidades galho por galho, "galhos multiplicam", quadro de dupla entrada que se enche,
     três escolhas (3 × 4 × 2), chance no dado (1 em 6) e na urna (mais provável, menos provável, impossível).
   - exprx5(): a pirâmide das operações e as expressões reescritas linha por linha, com a conta da vez em vermelho e o resultado em azul;
     × e ÷ na ordem em que aparecem (48 ÷ 6 × 2 = 16); parênteses primeiro; calculadora pela operação inversa (24 × ☐ = 96).
   A fase Dividir usa ROT.dupla com divN(936, 4) e divN(3648, 24), a chave com a tabuadinha do divisor do 4º ano.
   Cores da Joyce: vermelho = da vez, azul = recém-escrito, cinza = já usado. O Pyri anda devagar a cada passo. */
const fmt5=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
/* uma linha de expressão em pedaços coloridos, centralizada: segs = [[texto, cor], ...] */
function linhaX5(R,segs,y,lin){
  const larg=t=>Math.max(34,String(t).length*11+12),tot=segs.reduce((s,[t])=>s+larg(t),0);let x=Math.max(2,Math.round((300-tot)/2));
  return segs.map(([t,c])=>{const e=CEL4(R,t,x,y,larg(t),34,c||"");e.style.fontSize="1rem";e.dataset.linha=String(lin);x+=larg(t);return e});
}
Object.assign(ROT,{
  /* ---------- zero passeia para o fim (× 10, × 100, × 1 000) ---------- */
  zeros5(n){
    n=n||37;const W=300,PS=30,PYY=38,H=230,F=F4C(PYY,PS),passos=[],CAB=["DM","UM","C","D","U"],X=k=>250-k*52,s=String(n);
    const quadro=(R,q,cor)=>{                       // linha de cima: n; linha de baixo: n × q, com os algarismos andando para a esquerda
      CAB.forEach((c,i)=>CEL4(R,c,X(4-i),6,48,26,"cab"));const z=String(q).length-1,dig=[],zer=[];
      [...s].forEach((d,i)=>{const k=s.length-1-i;const e=CEL4(R,d,X(k),36,48,36,"cz");e.dataset.dig=d;e.dataset.casa=CAB[4-k]});
      [...s].forEach((d,i)=>{const k=s.length-1-i;const e=CEL4(R,d,X(k),84,48,36,cor);e.dataset.novo=d;e.dataset.casa=CAB[4-(k+z)];dig.push([e,X(k+z),84])});
      for(let j=0;j<z;j++){const e=CEL4(R,"0",X(j),84,48,36,"az");e.dataset.zero="1";e.style.opacity="0";zer.push(e)}
      return{dig,zer}};
    const passo=(q,dur)=>P(`Multiplicar por ${fmt5(q)}: cada algarismo anda ${String(q).length-1===1?"uma casa":String(q).length-1+" casas"} para a esquerda e ${String(q).length-1===1?"o zero guarda":"os zeros guardam"} as casas vazias: ${n} × ${fmt5(q)} = ${fmt5(n*q)}.`,dur,async(ctx,R)=>{
      F.regra(R,`Macete: ${q===10?"o zero passeia":"os zeros passeiam"} para o fim`);R.box.innerHTML="";if(q===10)F.pyri(R,40);
      const {dig,zer}=quadro(R,q,"vm");await F.ir(ctx,R,150,700);await voarVarios(ctx,dig,800,60);zer.forEach(e=>e.style.opacity="1");
      await F.ir(ctx,R,250,600);F.fim(R,`${n} × ${fmt5(q)} = ${fmt5(n*q)}`,134);dizer(ctx,fmt5(n*q));await esperar(ctx,300)},q===10?{"casa":"o lugar do algarismo no número (unidade, dezena, centena…)"}:undefined);
    passos.push(passo(10,4500),passo(100,4500),passo(1000,4500));
    passos.push(P("Dezenas redondas: em 30 × 40, esconda os zeros e faça 3 × 4 = 12. Depois devolva os dois zeros: 1 200.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: esconda os zeros e devolva no fim");R.box.innerHTML="";
      linhaX5(R,[["3",""],["0","cz"],[" × ",""],["4",""],["0","cz"]],10,1);await F.ir(ctx,R,90,700);
      linhaX5(R,[["3 × 4","vm"],[" = ",""],["12","az"]],56,2);await F.ir(ctx,R,200,700);
      linhaX5(R,[["12","cz"],["00","az"],["  →  1 200","az"]],102,3);F.fim(R,"30 × 40 = 1 200",150);dizer(ctx,"1 200");await esperar(ctx,400)}));
    passos.push(P(`Guarde: por 10, 100 ou 1 000 os zeros passeiam para o fim; com dezenas redondas, esconda os zeros e devolva no fim.`,4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["× 10: um zero no fim; × 100: dois; × 1 000: três","Cada algarismo anda para a esquerda; o zero guarda a casa","Dezenas redondas: esconda os zeros, multiplique, devolva"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- possibilidades e chance ---------- */
  possib5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],A=["vermelha","azul"],B=["jeans","preta","bege"];
    const arv=(R,folhas)=>{const e=VS4(R,svgArvore5({a:A,b:B}),0,0,300,150);
      e.querySelectorAll("[data-galho-a]").forEach(t=>t.setAttribute("fill","#c0392b"));
      e.querySelectorAll("line").forEach((l,i)=>{if(l.getAttribute("stroke")==="#2f6fd6")l.style.opacity=folhas?"1":"0"});
      e.querySelectorAll("[data-folha]").forEach(t=>{t.style.opacity=folhas?"1":"0";t.dataset.acesa=folhas?"1":"0"});return e};
    passos.push(P("Léo tem 2 camisetas (vermelha e azul) e 3 bermudas. Primeiro a árvore abre um galho para cada camiseta.",4500,async(ctx,R)=>{
      F.regra(R,"Árvore de possibilidades: 1ª escolha");R.box.innerHTML="";F.pyri(R,40);arv(R,false);
      await F.ir(ctx,R,90,800);await F.ir(ctx,R,140,700);dizer(ctx,"2 camisetas");await esperar(ctx,500)},{"possibilidade":"cada jeito diferente que pode acontecer"}));
    passos.push(P("Agora cada camiseta abre 3 galhos, um para cada bermuda: jeans, preta e bege. Cada galho final é uma combinação.",5000,async(ctx,R)=>{
      F.regra(R,"Cada galho abre todos os da próxima escolha");R.box.innerHTML="";arv(R,true);
      await F.ir(ctx,R,180,800);await F.ir(ctx,R,260,800);dizer(ctx,"6 galhos");await esperar(ctx,400)}));
    passos.push(P("Macete: galhos multiplicam! 2 camisetas, cada uma com 3 bermudas: 2 × 3 = 6 combinações, sem contar uma por uma.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: galhos multiplicam");R.box.innerHTML="";const e=arv(R,true);e.querySelectorAll("[data-folha]").forEach(t=>t.setAttribute("fill","#1d4f9c"));
      await F.ir(ctx,R,120,700);await F.ir(ctx,R,220,700);F.fim(R,"2 × 3 = 6 combinações",158);dizer(ctx,"2 × 3 = 6");await esperar(ctx,400)}));
    passos.push(P("No quadro de dupla entrada, cada linha é um sabor e cada coluna uma cobertura. 3 linhas e 4 colunas: 3 × 4 = 12 casinhas.",5000,async(ctx,R)=>{
      F.regra(R,"Quadro: linhas × colunas");R.box.innerHTML="";const L=["uva","coco","limão"],C=["choc.","caram.","moran.","menta"];
      C.forEach((c,j)=>CEL4(R,c,78+j*55,4,53,26,"cab"));L.forEach((l,i)=>CEL4(R,l,4,34+i*34,72,30,"cab"));
      const cel=[];L.forEach((l,i)=>C.forEach((c,j)=>{const e=CEL4(R,"✔",78+j*55,34+i*34,53,30,"az");e.dataset.casinha="1";e.style.opacity="0";cel.push(e)}));
      await F.ir(ctx,R,100,700);for(let k=0;k<cel.length;k++){cel[k].style.opacity="1";if(k%4===3)await esperar(ctx,180)}
      await F.ir(ctx,R,240,700);F.fim(R,"3 × 4 = 12 combinações",142);dizer(ctx,"12");await esperar(ctx,300)},{"quadro de dupla entrada":"tabela com linhas e colunas; cada casinha junta uma linha e uma coluna"}));
    passos.push(P("Com três escolhas, multiplique as três: 3 camisetas, 4 bermudas e 2 bonés dão 3 × 4 × 2 = 24 combinações.",4500,async(ctx,R)=>{
      F.regra(R,"Princípio multiplicativo: multiplique as escolhas");R.box.innerHTML="";
      const p=[CEL4(R,"3 camisetas",4,20,94,36,"vm"),CEL4(R,"4 bermudas",103,20,94,36,"vm"),CEL4(R,"2 bonés",202,20,94,36,"vm")];
      await F.ir(ctx,R,50,600);await F.ir(ctx,R,150,600);await F.ir(ctx,R,250,600);linhaX5(R,[["3 × 4","cz"],[" = 12",""],["  →  12 × 2","vm"],[" = 24","az"]],72,1);
      F.fim(R,"3 × 4 × 2 = 24 combinações",126);dizer(ctx,"24");await esperar(ctx,300)}));
    passos.push(P("Chance: o dado tem 6 faces e só uma é o 4. A chance de sair o 4 é de 1 em 6. Sair um número par (2, 4 ou 6) é 3 em 6.",5000,async(ctx,R)=>{
      F.regra(R,"Chance: casos bons em todos os casos");R.box.innerHTML="";const d=VS4(R,svgDadoTodos(),40,0,220,120);d.dataset.dado="6";
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);LB4(R,"sair o 4: 1 em 6",0,124,300,"vm");F.fim(R,"par: 3 em 6",160);dizer(ctx,"1 em 6");await esperar(ctx,300)},{"chance":"o quanto é fácil ou difícil algo acontecer"}));
    passos.push(P("Na urna há 5 bolinhas azuis e 1 vermelha. Azul é mais provável, vermelha é menos provável e verde é impossível.",5000,async(ctx,R)=>{
      F.regra(R,"Mais bolinhas, mais chance");R.box.innerHTML="";const u=VS4(R,svgUrna([{cor:"azul",n:5},{cor:"vermelha",n:1}]),70,0,160,110);u.dataset.urna="5-1";
      await F.ir(ctx,R,150,700);LB4(R,"azul: mais provável",0,114,150,"az");LB4(R,"vermelha: menos provável",150,114,150,"vm");await F.ir(ctx,R,250,700);
      LB4(R,"verde: impossível",0,150,300,"cz");dizer(ctx,"mais provável");await esperar(ctx,400)},{"provável":"que tem chance de acontecer","impossível":"que nunca acontece"}));
    passos.push(P("Guarde: galhos multiplicam; no quadro, linhas vezes colunas; a chance compara os casos bons com todos os casos.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Árvore: galhos multiplicam (2 × 3 = 6)","Quadro: linhas × colunas; três escolhas: multiplique as três","Chance: casos bons em todos os casos (1 em 6)"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- expressões com × e ÷: pirâmide das operações, linha por linha ---------- */
  exprx5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    /* cada exemplo: linhas reescritas; em cada linha, a conta da vez em vermelho; na linha seguinte, o resultado dela em azul */
    const passoExpr=(regra,fala,linhas,fim,dur,termos)=>P(fala,dur||5000,async(ctx,R)=>{
      F.regra(R,regra);R.box.innerHTML="";
      for(let i=0;i<linhas.length;i++){linhaX5(R,linhas[i],8+i*46,i+1);await F.ir(ctx,R,60+i*65,650);if(i<linhas.length-1)await esperar(ctx,250)}
      F.fim(R,fim,8+linhas.length*46);dizer(ctx,fim);await esperar(ctx,300)},termos);
    passos.push(P("Pirâmide das operações: no topo os parênteses, no meio × e ÷, embaixo + e −. Resolva de cima para baixo.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: a pirâmide das operações");R.box.innerHTML="";F.pyri(R,40);
      const a=CEL4(R,"1º  ( )",105,6,90,40,"vm"),b=CEL4(R,"2º  ×  ÷",70,52,160,40,"az"),c=CEL4(R,"3º  +  −",30,98,240,40,"");[a,b,c].forEach((e,i)=>e.dataset.andar=String(i+1));
      await F.ir(ctx,R,150,800);await F.ir(ctx,R,260,700);dizer(ctx,"de cima para baixo");await esperar(ctx,400)},{"expressão":"uma conta com várias operações juntas"}));
    passos.push(passoExpr("Primeiro a multiplicação, depois a soma","Em 5 + 3 × 4, a multiplicação vem antes: 3 × 4 = 12. Depois 5 + 12 = 17 (e não 8 × 4!).",
      [[["5 + ",""],["3 × 4","vm"]],[["5 + 12","vm"]],[["17","az"]]],"5 + 3 × 4 = 17"));
    passos.push(passoExpr("× e ÷ na ordem em que aparecem","Em 48 ÷ 6 × 2, × e ÷ vão na ordem em que aparecem: primeiro 48 ÷ 6 = 8, depois 8 × 2 = 16.",
      [[["48 ÷ 6","vm"],[" × 2",""]],[["8","az"],[" × 2","vm"]],[["16","az"]]],"48 ÷ 6 × 2 = 16"));
    passos.push(passoExpr("Primeiro ÷, depois + e − da esquerda para a direita","100 − 36 ÷ 4 + 5: primeiro a divisão, 36 ÷ 4 = 9. Depois da esquerda para a direita: 100 − 9 = 91 e 91 + 5 = 96.",
      [[["100 − ",""],["36 ÷ 4","vm"],[" + 5",""]],[["100 − 9","vm"],[" + 5",""]],[["91 + 5","vm"]],[["96","az"]]],"100 − 36 ÷ 4 + 5 = 96"));
    passos.push(passoExpr("Parênteses primeiro","Em (20 − 8) × 3, os parênteses vêm antes de tudo: 20 − 8 = 12. Depois 12 × 3 = 36.",
      [[["(20 − 8)","vm"],[" × 3",""]],[["12","az"],[" × 3","vm"]],[["36","az"]]],"(20 − 8) × 3 = 36",5000,{"parênteses":"os sinais ( ) que mostram o que fazer primeiro"}));
    passos.push(passoExpr("Reescreva uma linha por vez","2 × (15 + 5) − 30 ÷ 6: parênteses, 15 + 5 = 20; depois 2 × 20 = 40 e 30 ÷ 6 = 5; por último 40 − 5 = 35.",
      [[["2 × ",""],["(15 + 5)","vm"],[" − 30 ÷ 6",""]],[["2 × 20","vm"],[" − ",""],["30 ÷ 6","vm"]],[["40","az"],[" − ",""],["5","az"]],[["35","az"]]],"2 × (15 + 5) − 30 ÷ 6 = 35"));
    passos.push(P("Na calculadora, Lia fez 24 × ☐ = 96. Qual tecla falta? Use a operação inversa: 96 ÷ 24 = 4. Confira: 24 × 4 = 96.",5000,async(ctx,R)=>{
      F.regra(R,"Tecla que falta: operação inversa");R.box.innerHTML="";const c=VS4(R,svgCalc({visor:"96"}),0,0,150,170);c.dataset.calc="96";
      await F.ir(ctx,R,75,700);linhaX5(R,[["24 × ☐ = 96",""]],10,1).forEach(e=>e.style.left=(parseFloat(e.style.left)+70)+"px");
      linhaX5(R,[["96 ÷ 24","vm"],[" = ",""],["4","az"]],60,2).forEach(e=>e.style.left=(parseFloat(e.style.left)+70)+"px");await F.ir(ctx,R,230,700);
      F.fim(R,"24 × 4 = 96 ✔",176);dizer(ctx,"☐ = 4");await esperar(ctx,300)},{"operação inversa":"a conta que desfaz a outra: a divisão desfaz a multiplicação"}));
    passos.push(P("Guarde: parênteses primeiro; depois × e ÷ na ordem em que aparecem; por último + e −. Reescreva uma linha por vez.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Pirâmide: ( ) → × e ÷ → + e −","× e ÷ na ordem em que aparecem (48 ÷ 6 × 2 = 16)","Tecla que falta: use a operação inversa"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
