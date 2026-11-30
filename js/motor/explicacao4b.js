/* Explicações animadas do 4º ano — Lote B. Estendem o ROT (mesmos auxiliares do Lote A: P, criar, voarVarios, filaCartoes…).
   - perimarea4(w, h): malha de quadradinhos; o contorno acende (perímetro, soma dos lados) e depois os de dentro (área).
   - multN(a, b): multiplicação por decomposição: cada parte de a vezes b, e a soma das partes.
   - propmult4(a, b): cartões com comutativa, ×1, ×0, associativa (agrupar para 10) e distributiva.
   A fase de Medidas de comprimento reaproveita ROT.comprimento (quadro de ordem km…mm). Cada passo dura de 3 a 5 s, com uma ação por vez. */
const cenaCartoes4=(tokens,txt,fala,dur,termos,extra)=>P(fala,dur,async(ctx,R)=>{
  R.box.innerHTML="";const L=filaCartoes(R,tokens,60);await voarVarios(ctx,L,1500,150);
  if(extra)await extra(ctx,R,L);
  resSub(R,txt,5,150,290);glowRes(R);dizer(ctx,txt);await esperar(ctx,900)},termos);
Object.assign(ROT,{
  /* ---------- 6 × 4: perímetro (contorno) e área (quadradinhos) ---------- */
  perimarea4(w,h){
    const z=Math.min(30,Math.floor(250/w),Math.floor(120/h)),X0=(300-w*z)/2,Y0=10,H=Y0+h*z+80,yres=Y0+h*z+16,per=2*(w+h),area=w*h,passos=[];
    const pos=i=>({x:X0+(i%w)*z,y:Y0+Math.floor(i/w)*z}),borda=i=>{const r=Math.floor(i/w),c=i%w;return r===0||c===0||r===h-1||c===w-1};
    passos.push(P(`Esta figura é um retângulo de ${w} por ${h}. Cada quadradinho mede 1 cm de lado.`,4500,async(ctx,R)=>{
      R.cel=Array.from({length:w*h},(_,i)=>criar(R.box,"","pm-quad",pos(i).x,-70,z,z));
      await voarVarios(ctx,R.cel.map((e,i)=>[e,pos(i).x,pos(i).y]),1100,40);dizer(ctx,`${w} × ${h} quadradinhos`);await esperar(ctx,600)}));
    passos.push(P("O perímetro é o contorno da figura: vamos andar em volta, pelos quadradinhos da borda.",4500,async(ctx,R)=>{
      for(let i=0;i<w*h;i++)if(borda(i)){R.cel[i].classList.add("pm-borda");await esperar(ctx,50)}
      dizer(ctx,"o contorno, em volta da figura");await esperar(ctx,800)},{"perímetro":"o contorno da figura: a soma de todos os lados"}));
    passos.push(P(`Somando os lados: ${w} + ${h} + ${w} + ${h} = ${per}. O perímetro é ${per} cm.`,4500,async(ctx,R)=>{
      resSub(R,`${w} + ${h} + ${w} + ${h} = ${per} cm`,5,yres,290);glowRes(R);dizer(ctx,`${w} + ${h} + ${w} + ${h} = ${per} cm`);await esperar(ctx,2200)}));
    passos.push(P(`Agora a área: quantos quadradinhos cabem dentro? São ${h} fileiras de ${w} quadradinhos.`,5000,async(ctx,R)=>{
      R.box.querySelectorAll(".pm-res").forEach(e=>e.remove());R.cel.forEach(e=>e.classList.remove("pm-borda"));
      for(let r=0;r<h;r++){for(let c=0;c<w;c++)R.cel[r*w+c].classList.add("pm-dentro");dizer(ctx,`${r+1} ${r?"fileiras":"fileira"} de ${w}`);await esperar(ctx,650)}
      await esperar(ctx,400)},{"área":"o espaço de dentro da figura: quantos quadradinhos cabem nela"}));
    passos.push(P(`${h} × ${w} = ${area}. A área é ${area} quadradinhos!`,4000,async(ctx,R)=>{
      resSub(R,`${h} × ${w} = ${area}: área = ${area} quadradinhos`,5,yres,290);glowRes(R);dizer(ctx,`área = ${area} quadradinhos`);await esperar(ctx,2200)}));
    passos.push(P("Perímetro mede o contorno, em centímetros. Área conta os quadradinhos de dentro. Não confunda!",4500,async(ctx,R)=>{
      R.cel.forEach((e,i)=>{if(borda(i))e.classList.add("pm-borda")});
      resSub(R,`${per} cm e ${area} quadradinhos`,5,yres,290);glowRes(R);dizer(ctx,"contorno × dentro");await esperar(ctx,2400)}));
    return{montar:ctx=>{const box=novaCena(ctx,300,H);semLegenda(ctx);return{box}},passos};
  },
  /* ---------- 236 × 4: decomposição ---------- */
  multN(a,b){
    const s=String(a),partes=[...s].map((d,i)=>+d*Math.pow(10,s.length-1-i)).filter(v=>v>0),prod=partes.map(p=>p*b),tot=a*b,passos=[];
    passos.push(cenaCartoes4([a,"=",...partes.flatMap((p,i)=>i?["+",p]:[p])],`${a} = ${partes.join(" + ")}`,`Para calcular ${a} × ${b}, primeiro decomponha ${a}: ${partes.join(" + ")}.`,4500,{"decompor":"separar o número em partes: centenas, dezenas e unidades"}));
    partes.forEach((p,i)=>passos.push(cenaCartoes4([p,"×",b,"=",p*b],`${p} × ${b} = ${p*b}`,i===0?`Multiplicamos cada parte por ${b}. Começando: ${p} × ${b} = ${p*b}.`:`Agora a próxima parte: ${p} × ${b} = ${p*b}.`,4000)));
    passos.push(cenaCartoes4([...prod.flatMap((p,i)=>i?["+",p]:[p]),"=",tot],`${prod.join(" + ")} = ${tot}`,`Por fim, somamos os resultados: ${prod.join(" + ")} = ${tot}. Então ${a} × ${b} = ${tot}!`,4500));
    return{montar:ctx=>{const box=novaCena(ctx,300,230);semLegenda(ctx);return{box}},passos};
  },
  /* ---------- 7 × 12: propriedades da multiplicação ---------- */
  propmult4(a,b){
    const r=a*b,t=10,u=b-10,passos=[];
    passos.push(cenaCartoes4([a,"×",b,"=",r],`${a} × ${b} = ${r}`,`Vamos começar com ${a} × ${b} = ${r}.`,4000));
    passos.push(cenaCartoes4([b,"×",a,"=",r],`${b} × ${a} = ${r}`,`A ordem dos fatores não muda o produto: ${b} × ${a} = ${r}.`,4000,{"propriedade comutativa":"trocar a ordem dos fatores não muda o produto"}));
    passos.push(cenaCartoes4([a,"×",1,"=",a],`${a} × 1 = ${a}`,`Multiplicar por 1 não muda o número: ${a} × 1 = ${a}.`,4000,{"elemento neutro":"o número que não muda o resultado: na multiplicação é o 1"}));
    passos.push(cenaCartoes4([a,"×",0,"=",0],`${a} × 0 = 0`,`Multiplicar por zero dá zero: ${a} × 0 = 0. Nenhum grupo, nada para contar.`,4000));
    passos.push(cenaCartoes4([2,"×",a,"×",5],`2 × 5 = 10`,`Com três fatores, agrupamos os que dão número redondo: 2 × 5 = 10, e 10 × ${a} = ${10*a}.`,4500,{"propriedade associativa":"o agrupamento dos fatores não muda o produto"},async(ctx,R,L)=>{L[0][0].classList.add("pm-dest");L[4][0].classList.add("pm-dest");await esperar(ctx,600)}));
    passos.push(cenaCartoes4([a,"×",t,"+",a,"×",u],`${a} × ${t} + ${a} × ${u} = ${a*t} + ${a*u} = ${r}`,`Distributiva: ${b} = ${t} + ${u}, então ${a} × ${b} = ${a} × ${t} + ${a} × ${u} = ${a*t} + ${a*u} = ${r}.`,5000,{"propriedade distributiva":"multiplicar uma soma é multiplicar cada parcela e somar os resultados"}));
    passos.push(cenaCartoes4(["☐","×",a,"=",r],`☐ × ${a} = ${r} → ☐ = ${b}`,`E se faltar um fator? ☐ × ${a} = ${r}. A divisão desfaz a multiplicação: ${r} ÷ ${a} = ${b}.`,4500,{"valor desconhecido":"o número que falta, descoberto com a operação inversa"}));
    return{montar:ctx=>{const box=novaCena(ctx,300,230);semLegenda(ctx);return{box}},passos};
  }
});
