/* Explicações do 5º ano — Lote D (v47; livro A Conquista Matemática 5, U5 Números e medidas). Usam F4C, montar4c, CEL4, VS4 e linhaX5 (explicacao5c.js).
   - compr5(k,m): a frase (Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos), o quadro km … mm com o Pyri andando casa por casa
     (direita × 10, esquerda ÷ 10): m → cm, cm → mm, km → m, medidas misturadas, m → km e comparar.
   - area5(w,h): o contorno acende lado por lado (perímetro), as fileiras se pintam uma por uma (área = linhas × colunas),
     cm × cm², mesma área com perímetros diferentes, figura em L cortada em 2 e o lado que falta.
   - volume5(c,l,a): o cubinho de 1 cm³, a primeira camada, as camadas subindo, "camada × camadas" = comprimento × largura × altura
     e outra caixa com o mesmo volume.
   - tempo5(): de 60 em 60 (h, min, s), h → min, min → h, duração com "60 minutos viram 1 hora" e o termômetro.
     Na fase 14 vem junto (ROT.dupla) com massacap4(2, 300, sep), o quadro da massa e da capacidade do 4º ano com os números com espaço.
   Cores da Joyce: vermelho = da vez, azul = recém-escrito, cinza = já usado. O Pyri anda devagar a cada passo. */

/* malha de w × h quadradinhos (z px) com fileiras pintadas e lados do contorno acesos; cada fileira e cada lado têm data-* para os testes */
function svgRet5(w,h,z,o){
  o=o||{};const pint=o.fileiras||0,lados=o.lados||0,W=w*z+8,H=h*z+8,cor=o.cor||"#ffd23f";
  let s=`<svg viewBox="0 0 ${W} ${H}" data-ret="${w}x${h}">`;
  for(let r=0;r<h;r++){s+=`<g data-fileira="${r}" data-pintada="${r<pint?1:0}">`;for(let c=0;c<w;c++)s+=`<rect x="${4+c*z}" y="${4+r*z}" width="${z}" height="${z}" fill="${r<pint?cor:"#fff"}" stroke="#9aa7c7" stroke-width="1"/>`;s+="</g>"}
  const L=[[4,4,4+w*z,4],[4+w*z,4,4+w*z,4+h*z],[4+w*z,4+h*z,4,4+h*z],[4,4+h*z,4,4]];
  L.forEach((p,i)=>{s+=`<line data-lado="${i}" data-aceso="${i<lados?1:0}" x1="${p[0]}" y1="${p[1]}" x2="${p[2]}" y2="${p[3]}" stroke="${i<lados?"#d62839":"#16224a"}" stroke-width="${i<lados?5:2.5}" stroke-linecap="round"/>`});
  return s+"</svg>";
}
Object.assign(ROT,{
  /* ---------- comprimento: o quadro km … mm ---------- */
  compr5(k,m){
    k=k||2;m=m||350;const W=300,PS=30,PYY=38,H=240,F=F4C(PYY,PS),passos=[],FR=["K","H","DA","M","D","C","M"],UC=["km","hm","dam","m","dm","cm","mm"],xc=i=>4+i*42,cx=i=>xc(i)+20;
    const quadro=(R,setas)=>{R.box.innerHTML="";FR.forEach((t,i)=>CEL4(R,t,xc(i),4,40,22,"cab"));R.q=UC.map((t,i)=>{const e=CEL4(R,t,xc(i),30,40,34,i===3?"cz":"");e.dataset.unid=t;return e});
      if(setas){for(let i=0;i<6;i++){criar(R.box,"× 10 →","pm-txt pm-x10",xc(i)+22,68,40,14);criar(R.box,"← ÷ 10","pm-txt pm-x10",xc(i)+22,84,40,14)}}return R.q};
    const anda=async(ctx,R,de,ate)=>{const d=ate>de?1:-1;R.q[de].classList.add("vm");R.q[de].dataset.da="1";await F.ir(ctx,R,cx(de),600);
      for(let i=de;i!==ate;i+=d){await F.ir(ctx,R,cx(i+d),650);R.q[i+d].classList.add("az");R.q[i+d].dataset.passou="1"}};
    passos.push(P("A frase: Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos. Cada letra começa uma unidade: km, hm, dam, m, dm, cm, mm.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: a frase do quadro");quadro(R,false);F.pyri(R,cx(0));for(let i=1;i<7;i++)await F.ir(ctx,R,cx(i),600);dizer(ctx,"K H DA M D C M");await esperar(ctx,300)},{"quilômetro":"1 000 metros","milímetro":"a milésima parte do metro"}));
    passos.push(P("Cada casa para a direita é × 10, e cada casa para a esquerda é ÷ 10. É o quadro de transformação.",4500,async(ctx,R)=>{
      F.regra(R,"Macete: cada casa, × 10");quadro(R,true);await F.ir(ctx,R,cx(0),700);await F.ir(ctx,R,cx(6),1200);dizer(ctx,"direita × 10 · esquerda ÷ 10");await esperar(ctx,400)}));
    passos.push(P("De m para cm são 2 casas para a direita: × 10 × 10 = × 100. Então 3 m = 3 × 100 = 300 cm.",4500,async(ctx,R)=>{
      F.regra(R,"m → cm: 2 casas, × 100");quadro(R,false);await anda(ctx,R,3,5);F.fim(R,"3 m = 3 × 100 = 300 cm",112);dizer(ctx,"300 cm");await esperar(ctx,300)}));
    passos.push(P("De cm para mm é só 1 casa: × 10. Então 25 cm = 25 × 10 = 250 mm.",4000,async(ctx,R)=>{
      F.regra(R,"cm → mm: 1 casa, × 10");quadro(R,false);await anda(ctx,R,5,6);F.fim(R,"25 cm = 25 × 10 = 250 mm",112);dizer(ctx,"250 mm");await esperar(ctx,300)}));
    passos.push(P(`De km para m são 3 casas: × 10 × 10 × 10 = × 1 000. Então ${k} km = ${k} × 1 000 = ${fmt5(k*1000)} m.`,5000,async(ctx,R)=>{
      F.regra(R,"km → m: 3 casas, × 1 000");quadro(R,false);await anda(ctx,R,0,3);F.fim(R,`${k} km = ${k} × 1 000 = ${fmt5(k*1000)} m`,112);dizer(ctx,`${fmt5(k*1000)} m`);await esperar(ctx,300)}));
    passos.push(P(`Medidas misturadas: ${k} km e ${m} m. Passe tudo para metros e some: ${fmt5(k*1000)} + ${m} = ${fmt5(k*1000+m)} m.`,5000,async(ctx,R)=>{
      F.regra(R,"Some só na mesma unidade");R.box.innerHTML="";linhaX5(R,[[`${k} km`,"vm"],[" e ",""],[`${m} m`,""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[[`${fmt5(k*1000)} m`,"az"],[" + ",""],[`${m} m`,""]],58,2);await F.ir(ctx,R,200,700);linhaX5(R,[[`${fmt5(k*1000+m)} m`,"az"]],106,3);
      F.fim(R,`${k} km e ${m} m = ${fmt5(k*1000+m)} m`,154);dizer(ctx,`${fmt5(k*1000+m)} m`);await esperar(ctx,300)}));
    passos.push(P("Ao contrário, de m para km são 3 casas para a esquerda: ÷ 1 000. 4 500 m = 4 km e sobram 500 m.",5000,async(ctx,R)=>{
      F.regra(R,"m → km: 3 casas para a esquerda, ÷ 1 000");quadro(R,false);await anda(ctx,R,3,0);F.fim(R,"4 500 m = 4 km e 500 m",112);dizer(ctx,"4 km e 500 m");await esperar(ctx,300)}));
    passos.push(P("Qual é maior: 3 m ou 280 cm? Primeiro na mesma unidade: 3 m = 300 cm. Como 300 > 280, 3 m é maior.",4500,async(ctx,R)=>{
      F.regra(R,"Para comparar, mesma unidade");R.box.innerHTML="";linhaX5(R,[["3 m","vm"],[" ou ",""],["280 cm",""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["300 cm","az"],[" > ",""],["280 cm","cz"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"3 m é maior (20 cm a mais)",112);dizer(ctx,"3 m > 280 cm");await esperar(ctx,300)}));
    passos.push(P("Guarde: use a frase; cada casa para a direita é × 10 e para a esquerda ÷ 10; some e compare sempre na mesma unidade.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["A frase: km hm dam m dm cm mm","Direita × 10 · esquerda ÷ 10 (km → m: × 1 000)","Some e compare na mesma unidade"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- área e perímetro na malha ---------- */
  area5(w,h){
    w=w||6;h=h||4;const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],z=Math.min(34,Math.floor(240/w)),X=Math.round((300-(w*z+8))/2),per=2*(w+h),ar=w*h;
    const ret=(R,o)=>{const e=VS4(R,svgRet5(w,h,z,o),X,0,w*z+8,h*z+8);return e};
    passos.push(P(`Um retângulo de ${w} por ${h} na malha. Cada quadradinho tem 1 cm de lado: é 1 centímetro quadrado (1 cm²).`,4500,async(ctx,R)=>{
      F.regra(R,"Malha: cada quadradinho é 1 cm²");R.box.innerHTML="";F.pyri(R,X);ret(R,{});await F.ir(ctx,R,X+z/2,700);await F.ir(ctx,R,150,700);dizer(ctx,"1 cm²");await esperar(ctx,300)},{"centímetro quadrado":"um quadradinho de 1 cm de lado (cm²)"}));
    passos.push(P(`Perímetro é o contorno. O Pyri anda em volta: ${w} + ${h} + ${w} + ${h} = ${per} cm.`,5000,async(ctx,R)=>{
      F.regra(R,"Perímetro: o contorno");R.box.innerHTML="";for(let i=1;i<=4;i++){R.box.innerHTML="";ret(R,{lados:i});await F.ir(ctx,R,[X+w*z,X+w*z,X,X][i-1],600)}
      F.fim(R,`${w} + ${h} + ${w} + ${h} = ${per} cm`,h*z+16);dizer(ctx,`${per} cm`);await esperar(ctx,200)},{"perímetro":"a medida do contorno da figura"}));
    passos.push(P(`Área é o espaço de dentro. As fileiras se pintam: ${h} fileiras de ${w} quadradinhos. ${h} × ${w} = ${ar} cm².`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: linhas × colunas");for(let i=1;i<=h;i++){R.box.innerHTML="";ret(R,{fileiras:i});await F.ir(ctx,R,X+(i%2?w*z:0),600)}
      F.fim(R,`${h} × ${w} = ${ar} cm²`,h*z+16);dizer(ctx,`${ar} cm²`);await esperar(ctx,200)},{"área":"a medida da parte de dentro da figura"}));
    passos.push(P("Não confunda: o perímetro mede o contorno, em cm; a área conta os quadradinhos de dentro, em cm².",4500,async(ctx,R)=>{
      F.regra(R,"Perímetro × área");R.box.innerHTML="";ret(R,{fileiras:h,lados:4});await F.ir(ctx,R,80,700);
      LB4(R,`perímetro: ${per} cm`,0,h*z+14,150,"vm");LB4(R,`área: ${ar} cm²`,150,h*z+14,150,"az");await F.ir(ctx,R,220,700);dizer(ctx,"cm × cm²");await esperar(ctx,300)}));
    passos.push(P(`Mesma área, perímetro diferente: ${w} × ${h} e ${w*2} × ${h/2|0||1} têm ${ar} cm², mas os contornos são ${per} cm e ${2*(w*2+(h/2|0||1))} cm.`,5000,async(ctx,R)=>{
      F.regra(R,"Mesma área, contorno diferente");R.box.innerHTML="";const h2=h/2|0||1,w2=ar/h2,z2=Math.min(12,Math.floor(140/w2));
      VS4(R,svgRet5(w,h,12,{fileiras:h}),6,10,w*12+8,h*12+8);await F.ir(ctx,R,50,700);VS4(R,svgRet5(w2,h2,z2,{fileiras:h2,cor:"#9fd3ff"}),150,10,w2*z2+8,h2*z2+8);await F.ir(ctx,R,220,700);
      LB4(R,`${w} × ${h}: ${per} cm`,0,h*12+30,150,"vm");LB4(R,`${w2} × ${h2}: ${2*(w2+h2)} cm`,150,h*12+30,150,"vm");F.fim(R,`as duas: ${ar} cm²`,h*12+70);dizer(ctx,`${ar} cm² nas duas`);await esperar(ctx,200)}));
    passos.push(P("Figura em L: corte em 2 retângulos. Em cima 4 × 3 = 12; embaixo 2 × 2 = 4. Some: 12 + 4 = 16 cm².",5000,async(ctx,R)=>{
      F.regra(R,"Figura em L: corte e some");R.box.innerHTML="";const zz=26;const a1=VS4(R,svgRet5(4,3,zz,{fileiras:3}),70,0,4*zz+8,3*zz+8);a1.dataset.parte="12";await F.ir(ctx,R,120,700);
      const a2=VS4(R,svgRet5(2,2,zz,{fileiras:2,cor:"#9fd3ff"}),70,3*zz,2*zz+8,2*zz+8);a2.dataset.parte="4";await F.ir(ctx,R,90,700);
      LB4(R,"4 × 3 = 12",190,20,110,"vm");LB4(R,"2 × 2 = 4",190,90,110,"az");F.fim(R,"12 + 4 = 16 cm²",150);dizer(ctx,"16 cm²");await esperar(ctx,200)}));
    passos.push(P("Lado que falta: um retângulo tem 36 m² e um lado de 4 m. Lado × lado = área, então o outro lado é 36 ÷ 4 = 9 m.",5000,async(ctx,R)=>{
      F.regra(R,"Lado que falta: divida a área");R.box.innerHTML="";linhaX5(R,[["4 × ",""],["?","vm"],[" = 36 m²",""]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["36 ÷ 4","vm"],[" = ",""],["9","az"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"o outro lado mede 9 m",110);dizer(ctx,"9 m");await esperar(ctx,300)}));
    passos.push(P("Guarde: perímetro é o contorno (some os lados, em cm); área é linhas × colunas (em cm²); figura em L, corte e some.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Perímetro: some os lados do contorno (cm)","Área: linhas × colunas (cm² ou m²)","Figura em L: corte em retângulos e some"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- volume: camada × camadas ---------- */
  volume5(c,l,a){
    c=c||3;l=l||2;a=a||4;const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],cam=c*l,v=cam*a;
    const bloco=(R,ate,x,y,w,hh,cc,ll,aa)=>{const e=VS4(R,svgCubos5({c:cc||c,l:ll||l,a:aa||a}),x,y,w,hh);e.querySelectorAll("[data-cubo]").forEach(g=>{const on=+g.dataset.k<ate;g.style.opacity=on?"1":"0";g.dataset.visivel=on?"1":"0"});return e};
    passos.push(P("Volume é o espaço que um objeto ocupa. Vamos medir com um cubinho de 1 cm de cada lado: 1 centímetro cúbico (1 cm³).",4500,async(ctx,R)=>{
      F.regra(R,"A unidade: o cubinho de 1 cm³");R.box.innerHTML="";F.pyri(R,60);const e=VS4(R,svgCubos5({c:1,l:1,a:1}),110,10,80,80);e.dataset.um="1";
      await F.ir(ctx,R,150,800);await F.ir(ctx,R,200,600);dizer(ctx,"1 cm³");await esperar(ctx,300)},{"volume":"o espaço que um objeto ocupa","centímetro cúbico":"um cubinho de 1 cm de cada lado (cm³)"}));
    passos.push(P(`A primeira camada do bloco tem ${l} fileiras de ${c} cubinhos: ${c} × ${l} = ${cam} cubinhos.`,4500,async(ctx,R)=>{
      F.regra(R,"Primeiro, uma camada");R.box.innerHTML="";bloco(R,1,40,0,220,170);await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);F.fim(R,`1 camada: ${c} × ${l} = ${cam}`,176);dizer(ctx,`${cam} cubinhos`);await esperar(ctx,200)}));
    passos.push(P(`Agora as camadas sobem, uma em cima da outra: ${Array.from({length:a},(_,i)=>cam*(i+1)).join(", ")}. São ${a} camadas.`,5000,async(ctx,R)=>{
      F.regra(R,"As camadas sobem");for(let i=2;i<=a;i++){R.box.innerHTML="";bloco(R,i,40,0,220,170);await F.ir(ctx,R,60+i*40,600)}
      F.fim(R,`${a} camadas: ${v} cubinhos`,176);dizer(ctx,`${v}`);await esperar(ctx,200)}));
    passos.push(P(`Macete: camada × camadas. Uma camada tem ${cam} cubinhos e são ${a} camadas: ${cam} × ${a} = ${v} cm³.`,4500,async(ctx,R)=>{
      F.regra(R,"Macete: camada × camadas");R.box.innerHTML="";bloco(R,a,40,0,220,170);await F.ir(ctx,R,90,700);await F.ir(ctx,R,210,700);F.fim(R,`${cam} × ${a} = ${v} cm³`,176);dizer(ctx,`${v} cm³`);await esperar(ctx,200)}));
    passos.push(P(`É o mesmo que comprimento × largura × altura: ${c} × ${l} × ${a} = ${v} cm³. A camada é ${c} × ${l}; a altura diz quantas camadas.`,5000,async(ctx,R)=>{
      F.regra(R,"Comprimento × largura × altura");R.box.innerHTML="";const p=[CEL4(R,`${c} comprim.`,4,10,94,36,"vm"),CEL4(R,`${l} largura`,103,10,94,36,"vm"),CEL4(R,`${a} altura`,202,10,94,36,"vm")];
      await F.ir(ctx,R,50,600);await F.ir(ctx,R,150,600);await F.ir(ctx,R,250,600);linhaX5(R,[[`${c} × ${l}`,"cz"],[` = ${cam}`,""],[`  →  ${cam} × ${a}`,"vm"],[` = ${v}`,"az"]],62,1);
      F.fim(R,`${c} × ${l} × ${a} = ${v} cm³`,116);dizer(ctx,`${v} cm³`);await esperar(ctx,200)}));
    passos.push(P(`Caixas diferentes podem ter o mesmo volume: ${c} × ${l} × ${a} e ${a} × ${c} × ${l} dão ${v} cm³ as duas.`,4500,async(ctx,R)=>{
      F.regra(R,"Mesmo volume, formas diferentes");R.box.innerHTML="";bloco(R,a,0,0,140,130);await F.ir(ctx,R,70,700);bloco(R,l,150,20,150,110,a,c,l);await F.ir(ctx,R,220,700);
      LB4(R,`${c} × ${l} × ${a} = ${v}`,0,140,150,"az");LB4(R,`${a} × ${c} × ${l} = ${v}`,150,140,150,"az");F.fim(R,`as duas: ${v} cm³`,176);dizer(ctx,`${v} cm³`);await esperar(ctx,200)}));
    passos.push(P("Guarde: volume se mede em cubinhos (cm³); conte uma camada e multiplique pelas camadas; é comprimento × largura × altura.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Volume: cubinhos de 1 cm³","Camada × camadas","Comprimento × largura × altura"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },

  /* ---------- tempo e temperatura ---------- */
  tempo5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    passos.push(P("No tempo é de 60 em 60: 1 hora tem 60 minutos e 1 minuto tem 60 segundos.",4500,async(ctx,R)=>{
      F.regra(R,"Tempo: de 60 em 60");R.box.innerHTML="";F.pyri(R,40);const e=VS4(R,svgRelogio(3,0),20,0,130,130);e.dataset.relogio="1";await F.ir(ctx,R,90,700);
      LB4(R,"1 h = 60 min",150,20,150,"vm");LB4(R,"1 min = 60 s",150,70,150,"az");await F.ir(ctx,R,220,700);dizer(ctx,"60 em 60");await esperar(ctx,300)}));
    passos.push(P("Horas para minutos: multiplique por 60. 3 h = 3 × 60 = 180 min.",4000,async(ctx,R)=>{
      F.regra(R,"h → min: × 60");R.box.innerHTML="";linhaX5(R,[["3 h","vm"]],10,1);await F.ir(ctx,R,100,700);linhaX5(R,[["3 × 60","vm"],[" = ",""],["180 min","az"]],58,2);await F.ir(ctx,R,220,700);
      F.fim(R,"3 h = 180 min",110);dizer(ctx,"180 min");await esperar(ctx,300)}));
    passos.push(P("Minutos para horas: quantas vezes o 60 cabe? Em 150 min, cabe 2 vezes (120) e sobram 30: 2 h 30 min.",5000,async(ctx,R)=>{
      F.regra(R,"min → h: quantas vezes cabe 60?");R.box.innerHTML="";linhaX5(R,[["150 min","vm"]],10,1);await F.ir(ctx,R,100,700);
      linhaX5(R,[["60 + 60","az"],[" = 120",""],[" · sobram 30","vm"]],58,2);await F.ir(ctx,R,220,700);F.fim(R,"150 min = 2 h 30 min",110);dizer(ctx,"2 h 30 min");await esperar(ctx,300)}));
    passos.push(P("Começou às 14 h 20 min e durou 1 h 50 min. Some: 15 h 70 min. Macete: 60 minutos viram 1 hora, então termina às 16 h 10 min.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: 60 minutos viram 1 hora");R.box.innerHTML="";linhaX5(R,[["14 h 20 min",""],[" + ",""],["1 h 50 min","vm"]],8,1);await F.ir(ctx,R,90,650);
      linhaX5(R,[["15 h","az"],[" e ",""],["70 min","vm"]],54,2);await F.ir(ctx,R,170,650);linhaX5(R,[["70 min","cz"],[" = ",""],["1 h 10 min","az"]],100,3);await F.ir(ctx,R,250,650);
      F.fim(R,"termina às 16 h 10 min",148);dizer(ctx,"16 h 10 min");await esperar(ctx,200)},{"duração":"quanto tempo uma coisa dura, do começo ao fim"}));
    passos.push(P("No termômetro, o líquido sobe quando esquenta. De manhã 15 °C, à tarde 30 °C: subiu 30 − 15 = 15 graus.",4500,async(ctx,R)=>{
      F.regra(R,"Temperatura: subiu soma, desceu subtrai");R.box.innerHTML="";const t=VS4(R,svgTermometro(30),10,0,90,150);t.dataset.termo="30";await F.ir(ctx,R,60,700);
      LB4(R,"manhã: 15 °C",110,20,190,"cz");LB4(R,"tarde: 30 °C",110,60,190,"vm");await F.ir(ctx,R,200,700);F.fim(R,"30 − 15 = 15 graus",150);dizer(ctx,"subiu 15 graus");await esperar(ctx,300)},{"grau Celsius":"a unidade de temperatura (°C)"}));
    passos.push(P("Guarde: no tempo é de 60 em 60; 60 minutos viram 1 hora; no termômetro, subiu é somar e desceu é subtrair.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["1 h = 60 min · 1 min = 60 s","Passou de 60 minutos? Vira 1 hora","Termômetro: subiu soma, desceu subtrai"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
