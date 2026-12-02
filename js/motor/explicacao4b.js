/* Explicações animadas do 4º ano — Lote B. Estendem o ROT (mesmos auxiliares do Lote A: P, criar, voarVarios, e o material dourado de dourado4.js).
   - perimarea4(w, h): malha de quadradinhos; o contorno acende (perímetro, soma dos lados) e depois os de dentro (área).
   - multN(a, b): material dourado: decompõe a em peças, faz b grupos iguais, multiplica parte por parte e troca 10 por 1 até o resultado.
   - propmult4(a, b): retângulo de cubinhos (fileiras × colunas): comutativa (gira), ×1, ×0, associativa (10 cubinhos viram barra) e distributiva (corta em 10 + resto).
   A fase de Medidas de comprimento reaproveita ROT.comprimento (quadro de ordem km…mm). Cada passo dura de 3 a 5 s, com uma ação por vez. */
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
  /* ---------- 236 × 4: grupos iguais de peças, parte por parte, e as trocas até o resultado ---------- */
  multN(a,b){
    const s=String(a),partes=[...s].map((d,i)=>+d*Math.pow(10,s.length-1-i)).filter(v=>v>0),prod=partes.map(p=>p*b),tot=a*b,passos=[],W=300;
    const dig=[a%10,Math.floor(a/10)%10,Math.floor(a/100)%10],tt=dig.map(d=>d*b),gw=dGrupoLarg(a),porLinha=b<=2?b:2,gh=dGrupoPos(a,0,0).h;
    const grupoXY=i=>({x:(W-(porLinha*gw+(porLinha-1)*20))/2+(i%porLinha)*(gw+20),y:8+Math.floor(i/porLinha)*(gh+12)});
    const montaGrupos=(R,de)=>{R.pcs=[];for(let i=0;i<b;i++){const q=grupoXY(i),g=dGrupoCria(R,a,q.x,q.y,de);R.pcs.push(...g.els);R.lista=(R.lista||[]).concat(g.lista)}};
    passos.push(P(`Para calcular ${a} × ${b}, primeiro decomponha ${a}: ${dFala(a)}.`,4500,async(ctx,R)=>{
      const g=dGrupoCria(R,a,(W-gw)/2,40);R.pcs=g.els;await voarVarios(ctx,g.lista,1400,40);
      resSub(R,`${a} = ${partes.join(" + ")}`,5,150,290);glowRes(R);dizer(ctx,`${a} = ${partes.join(" + ")}`);await esperar(ctx,1000)},{"decompor":"separar o número em partes: centenas, dezenas e unidades"}));
    const lista=[[0,"cubinhos"],[1,"barras"],[2,"placas"]].filter(([k])=>tt[k]>0).reverse().map(([k])=>dQtd(k,tt[k])).join(", ").replace(/, ([^,]+)$/," e $1");
    passos.push(P(`Multiplicar por ${b} é fazer ${b} grupos iguais de ${a}. No total: ${lista}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";R.lista=[];montaGrupos(R,null);await voarVarios(ctx,R.lista,1300,12);
      resSub(R,`${b} grupos de ${a}`,5,150,290);dizer(ctx,`${b} grupos de ${a}`);await esperar(ctx,800)}));
        partes.forEach((p,pi)=>{const kp=Math.floor(Math.log10(p)+1e-9),dg=p/Math.pow(10,kp);passos.push(P(`${dQtd(kp,dg)} em cada grupo: ${dg} × ${b} = ${dg*b} ${DNP[kp]}. Então ${p} × ${b} = ${p*b}.`,4500,async(ctx,R)=>{
      (R.pcs||[]).forEach(e=>e.classList.remove("pm-hl"));await esperar(ctx,300);(R.pcs||[]).filter(e=>e._k===kp).forEach(e=>e.classList.add("pm-hl"));
      resSub(R,`${p} × ${b} = ${p*b}`,5,150,290);glowRes(R);dizer(ctx,`${p} × ${b} = ${p*b}`);await esperar(ctx,2200)}))});
    passos.push(P(`Juntamos todas as peças, casa por casa: ${lista}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";R.row=dLinha(3,6);dCasas(R,R.row,0,172);await esperar(ctx,500);
      await voarVarios(ctx,dNasceLista(R,R.row,tt,null),1200,20);dizer(ctx,lista);await esperar(ctx,500)}));
    passos.push(P(`Trocamos 10 por 1 da casa seguinte. Então ${prod.join(" + ")} = ${tot}, e ${a} × ${b} = ${tot}!`,5000,async(ctx,R)=>{
      for(let k=0;k<2;k++)while(R.row.pc[k].length>=10)await dAgrupa(ctx,R,R.row,k,650,250);
      resSub(R,`${prod.join(" + ")} = ${tot}`,5,182,290);glowRes(R);dizer(ctx,`${prod.join(" + ")} = ${tot}`);await esperar(ctx,600)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,226);dLegenda(ctx);return{box}},passos};
  },
  /* ---------- 7 × 12: retângulo de cubinhos (fileiras × colunas) e as propriedades ---------- */
  propmult4(a,b){
    const r=a*b,t=10,u=b-10,passos=[],W=300,X=(n)=>(W-n*10)/2,Y0=14;
    const retang=(R,lin,col,de)=>{const l=[],els=[];for(let i=0;i<lin;i++)for(let j=0;j<col;j++){const x=X(col)+j*10,y=Y0+i*10,e=dPeca(R,0,x,de?-60:y,9,9);els.push(e);l.push([e,x,y])}return{els,lista:l}};
    const fim=(R,txt,y)=>{resSub(R,txt,5,y,290);glowRes(R)};
    passos.push(P(`São ${a} fileiras de ${b} cubinhos: ${a} × ${b} = ${r}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=retang(R,a,b,true);R.cub=g.els;await voarVarios(ctx,g.lista,1300,12);fim(R,`${a} × ${b} = ${r}`,Y0+a*10+12);dizer(ctx,`${a} × ${b} = ${r}`);await esperar(ctx,900)}));
    passos.push(P(`Girando o retângulo, são ${b} fileiras de ${a} cubinhos: ${b} × ${a} = ${r}. A ordem não muda o produto.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=retang(R,a,b,false);R.cub=g.els;await esperar(ctx,500);
      const novos=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)novos.push([g.els[i*b+j],X(a)+i*10,Y0+j*10]);
      await voarVarios(ctx,novos,1500,6);fim(R,`${b} × ${a} = ${r}`,Y0+12*10+8);dizer(ctx,`${b} × ${a} = ${r}`);await esperar(ctx,800)},{"propriedade comutativa":"trocar a ordem dos fatores não muda o produto"}));
    passos.push(P(`Multiplicar por 1 não muda o número: ${a} × 1 = ${a}. É 1 fileira de ${a} cubinhos.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=retang(R,1,a,true);await voarVarios(ctx,g.lista,1200,60);fim(R,`${a} × 1 = ${a}`,Y0+40);dizer(ctx,`${a} × 1 = ${a}`);await esperar(ctx,1000)},{"elemento neutro":"o número que não muda o resultado: na multiplicação é o 1"}));
    passos.push(P(`Multiplicar por zero dá zero: ${a} × 0 = 0. Nenhuma fileira, nenhum cubinho.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const v=criar(R.box,"nenhuma fileira","pm-txt pm-pop pm-vazio",X(12),Y0,120,50);fim(R,`${a} × 0 = 0`,Y0+70);dizer(ctx,`${a} × 0 = 0`);await esperar(ctx,1200)}));
    passos.push(P(`Agrupamos 2 × 5 = 10: dez cubinhos viram 1 barra. Com ${a} grupos, 10 × ${a} = ${10*a}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=retang(R,a,10,true),bx=X(10);await voarVarios(ctx,g.lista,1200,10);
      criar(R.box,"2 × 5 = 10","pm-txt pm-pop",5,Y0+a*10+4,290,24);await esperar(ctx,300);
      const lin=[];for(let i=0;i<a;i++){const row=g.els.slice(i*10,i*10+10);lin.push(...row.map(e=>[e,bx,Y0+i*10]))}
      await voarVarios(ctx,lin,700,0);g.els.forEach(e=>e.remove());
      for(let i=0;i<a;i++){const barra=dPeca(R,1,bx,Y0+i*10,98,9);barra.classList.add("pm-pop")}
      fim(R,`2 × 5 = 10 e 10 × ${a} = ${10*a}`,Y0+a*10+32);dizer(ctx,`10 × ${a} = ${10*a}`);await esperar(ctx,700)},{"propriedade associativa":"o agrupamento dos fatores não muda o produto"}));
    passos.push(P(`Distributiva: ${b} = ${t} + ${u}, então ${a} × ${b} = ${a} × ${t} + ${a} × ${u} = ${a*t} + ${a*u} = ${r}.`,5000,async(ctx,R)=>{
      R.box.innerHTML="";const x0=X(12),cub=[],bar=[],l=[];
      for(let i=0;i<a;i++){const bb=dPeca(R,1,x0,-60,98,9);bar.push(bb);l.push([bb,x0,Y0+i*10]);for(let j=0;j<u;j++){const e=dPeca(R,0,x0+(10+j)*10+2,-60,9,9);cub.push(e);l.push([e,x0+(10+j)*10+2,Y0+i*10])}}
      await voarVarios(ctx,l,1200,25);
      const corte=document.createElement("i");corte.className="pm-corte pm-pop";corte.style.cssText=`left:${x0+100}px;top:${Y0-6}px;height:${a*10+10}px`;R.box.append(corte);await esperar(ctx,500);
      await voarVarios(ctx,cub.map(e=>[e,e._x+14,e._y]),700,0);
      criar(R.box,`${a} × ${t} = ${a*t}`,"pm-txt pm-pop",x0-10,Y0+a*10+4,110,24);criar(R.box,`${a} × ${u} = ${a*u}`,"pm-txt pm-pop",x0+104,Y0+a*10+4,90,24);
      fim(R,`${a} × ${t} + ${a} × ${u} = ${a*t} + ${a*u} = ${r}`,Y0+a*10+34);dizer(ctx,`${a*t} + ${a*u} = ${r}`);await esperar(ctx,700)},{"propriedade distributiva":"multiplicar uma soma é multiplicar cada parcela e somar os resultados"}));
    passos.push(P(`E se faltar um fator? ☐ × ${a} = ${r}. A divisão desfaz a multiplicação: ${r} ÷ ${a} = ${b}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=retang(R,a,b,true);await voarVarios(ctx,g.lista,1300,12);
      criar(R.box,"☐ = "+b,"pm-txt pm-pop",X(b)+b*10+4,Y0+a*5-12,70,24);
      fim(R,`☐ × ${a} = ${r} → ☐ = ${b}`,Y0+a*10+12);dizer(ctx,`☐ = ${r} ÷ ${a} = ${b}`);await esperar(ctx,900)},{"valor desconhecido":"o número que falta, descoberto com a operação inversa"}));
    return{montar:ctx=>{const box=novaCena(ctx,W,Y0+12*10+60);semLegenda(ctx);return{box}},passos};
  }
});
