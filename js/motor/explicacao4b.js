/* Explicações animadas do 4º ano — Lote B. Estendem o ROT (mesmos auxiliares do Lote A: P, criar, voarVarios, e o material dourado de dourado4.js).
   - perimarea4(w, h): malha de quadradinhos; o contorno acende (perímetro, soma dos lados) e depois os de dentro (área).
   - multN(a, b): material dourado: decompõe a em peças, faz b grupos iguais, multiplica parte por parte e troca 10 por 1 até o resultado.
   - propmult4(a, b): retângulo de cubinhos (fileiras × colunas): comutativa (gira), ×1, ×0, associativa (10 cubinhos viram barra) e distributiva (corta em 10 + resto).
   A fase de Medidas de comprimento reaproveita ROT.comprimento (quadro de ordem km…mm). Cada passo dura de 3 a 5 s, com uma ação por vez. */
/* ---------- figuras: fita (barra de partes e todo), caixa de áreas e fileiras de maçãs ---------- */
const FITA_X=20,FITA_W=260,FITA_H=40;
/* partes: [{n, c:"a|b|c|m|q", t?}] — largura proporcional ao valor; devolve {els,xs,ws} */
function fita(R,partes,tot,y,instante){
  const sc=FITA_W/tot,xs=[],ws=[],els=[];let x=FITA_X;
  partes.forEach(p=>{const w=Math.max(20,Math.round(p.n*sc)),e=criar(R.box,p.t||String(p.n),"pm-seg pm-sg"+p.c+(instante?"":" pm-pop"),x,y,w,FITA_H);xs.push(x);ws.push(w);els.push(e);x+=w});
  return{els,xs,ws};
}
/* chave embaixo das partes i..j, com o total escrito */
function chaveFita(R,f,i,j,txt,y){
  const x=f.xs[i],w=f.xs[j]+f.ws[j]-x,c=document.createElement("div");c.className="pm-chave pm-pop";c.style.cssText=`left:${x}px;top:${y-6}px;width:${w}px`;R.box.append(c);
  const t=criar(R.box,txt,"pm-txt pm-pop",x,y+4,w,24);return[c,t];
}
const MAP=15;   /* passo das maçãs na fileira */
const apX=n=>(300-n*MAP)/2;
function macas(R,lin,col,de,x0,y0){
  const els=[],lista=[];x0=x0==null?apX(col):x0;y0=y0==null?14:y0;
  for(let i=0;i<lin;i++)for(let j=0;j<col;j++){const x=x0+j*MAP,y=y0+i*MAP,e=criar(R.box,"🍎","pm-fr",x,de?-40:y,14,14);els.push(e);lista.push([e,x,y])}
  return{els,lista};
}

Object.assign(ROT,{
  /* ---------- 6 × 4: perímetro (contorno) e área (quadradinhos) ---------- */
  perimarea4(w,h){
    const z=Math.min(30,Math.floor(250/w),Math.floor(110/h)),X0=(300-w*z)/2,Y0=28,H=Y0+h*z+86,yres=Y0+h*z+34,per=2*(w+h),area=w*h,passos=[],PS=Math.min(36,z+6);
    const pos=i=>({x:X0+(i%w)*z,y:Y0+Math.floor(i/w)*z}),borda=i=>{const r=Math.floor(i/w),c=i%w;return r===0||c===0||r===h-1||c===w-1};
    /* vértice k do contorno (0 = canto de saída, em cima à esquerda; sentido horário) */
    const vert=k=>{k=((k%per)+per)%per;if(k<w)return[X0+k*z,Y0];if(k<w+h)return[X0+w*z,Y0+(k-w)*z];if(k<2*w+h)return[X0+w*z-(k-w-h)*z,Y0+h*z];return[X0,Y0+h*z-(k-2*w-h)*z]};
    /* célula vizinha do trecho k (do vértice k ao k+1) */
    const cel=k=>{if(k<w)return k;if(k<w+h)return(k-w)*w+w-1;if(k<2*w+h)return(h-1)*w+(w-1-(k-w-h));return(h-1-(k-2*w-h))*w};
    const irPara=(ctx,py,cx,cy,t)=>{py.dataset.n=String((+py.dataset.n||0)+1);py.dataset.t=String(t||110);return voarVarios(ctx,[[py,cx-PS/2,cy-PS/2]],t||110,0)};
    passos.push(P(`Esta figura é um retângulo de ${w} por ${h}. Cada quadradinho mede 1 cm de lado. O Pyri vai nos ajudar!`,4500,async(ctx,R)=>{
      R.cel=Array.from({length:w*h},(_,i)=>criar(R.box,"","pm-quad",pos(i).x,-70,z,z));
      await voarVarios(ctx,R.cel.map((e,i)=>[e,pos(i).x,pos(i).y]),1100,40);
      R.py=criar(R.box,"","pm-pyri pm-pop",X0-PS/2,Y0-PS/2,PS,PS);R.py.innerHTML=`<img src="${IMG(PYRI_ID)}" alt="">`;
      dizer(ctx,`${w} × ${h} quadradinhos`);await esperar(ctx,800)}));
    /* um lado por passo: o Pyri anda devagar, 1 cm de cada vez, e depois o lado ganha o seu número */
    const lados=[[0,w,"Primeiro lado, em cima: o Pyri anda devagar e conta.",X0+w*z/2-10,Y0-26],[w,h,"Segundo lado, à direita: de novo bem devagar.",X0+w*z+10,Y0+h*z/2-9],[w+h,w,"Terceiro lado, embaixo: segue contando.",X0+w*z/2-10,Y0+h*z+8],[2*w+h,h,"Quarto lado, à esquerda: falta só este.",X0-30,Y0+h*z/2-9]];
    lados.forEach(([k0,len,intro,lx,ly],si)=>passos.push(P(`${intro} Esse lado tem ${len} cm.`,5000,async(ctx,R)=>{
      const t=Math.min(450,Math.floor(3300/len));
      for(let k=k0;k<k0+len;k++){const [x1,y1]=vert(k+1),[x0,y0]=vert(k),hor=y0===y1;
        criar(R.box,"","pm-lado",Math.min(x0,x1)-(hor?0:3),Math.min(y0,y1)-(hor?3:0),hor?z:6,hor?6:z);
        R.cel[cel(k)].classList.add("pm-borda");await irPara(ctx,R.py,x1,y1,t);dizer(ctx,`${k-k0+1} cm`)}
      criar(R.box,`${len}`,"pm-txt pm-lbl pm-pop",lx,ly,20,18);dizer(ctx,`esse lado tem ${len} cm`);await esperar(ctx,600)},si===0?{"perímetro":"o contorno da figura: a soma de todos os lados"}:undefined)));
    passos.push(P(`Somando os lados: ${w} + ${h} + ${w} + ${h} = ${per}. O perímetro é ${per} cm.`,4500,async(ctx,R)=>{
      await esperar(ctx,500);resSub(R,`${w} + ${h} + ${w} + ${h} = ${per} cm`,5,yres,290);glowRes(R);dizer(ctx,`${w} + ${h} + ${w} + ${h} = ${per} cm`);await esperar(ctx,2400)}));
    for(let r=0;r<h;r++)passos.push(P(r===0?`Agora a área: o Pyri anda por dentro, devagar. Fileira 1: ${w} quadradinhos. São ${h} fileiras de ${w}.`:`Fileira ${r+1}: mais ${w} quadradinhos, já são ${w*(r+1)}.`,5000,async(ctx,R)=>{
      if(r===0){R.box.querySelectorAll(".pm-res,.pm-lado,.pm-lbl").forEach(e=>e.remove());R.cel.forEach(e=>e.classList.remove("pm-borda"))}
      const t=Math.min(450,Math.floor(3300/w));
      for(let q=0;q<w;q++){const c=r%2?w-1-q:q,i=r*w+c,p=pos(i);
        await irPara(ctx,R.py,p.x+z/2,p.y+z/2,t);R.cel[i].classList.add("pm-dentro");dizer(ctx,`${r*w+q+1}`)}
      dizer(ctx,`${w*(r+1)} quadradinhos`);await esperar(ctx,500)},r===0?{"área":"o espaço de dentro da figura: quantos quadradinhos cabem nela"}:undefined));
    passos.push(P(`${h} × ${w} = ${area}. A área é ${area} quadradinhos!`,4000,async(ctx,R)=>{
      resSub(R,`${h} × ${w} = ${area}: área = ${area} quadradinhos`,5,yres,290);glowRes(R);dizer(ctx,`área = ${area} quadradinhos`);await esperar(ctx,2200)}));
    passos.push(P("Perímetro mede o contorno, em centímetros. Área conta os quadradinhos de dentro. Não confunda!",4500,async(ctx,R)=>{
      R.cel.forEach((e,i)=>{if(borda(i))e.classList.add("pm-borda")});
      resSub(R,`${per} cm e ${area} quadradinhos`,5,yres,290);glowRes(R);dizer(ctx,"contorno × dentro");await esperar(ctx,2400)}));
    return{montar:ctx=>{const box=novaCena(ctx,300,H);semLegenda(ctx);return{box}},passos};
  },
  /* ---------- 236 × 4: caixa de áreas — cada parte vezes 4 e depois a soma ---------- */
  multN(a,b){
    const s=String(a),n=s.length,partes=[...s].map((d,i)=>({p:+d*Math.pow(10,n-1-i),k:n-1-i})).filter(q=>q.p>0),prod=partes.map(q=>q.p*b),tot=a*b,passos=[],W=300;
    const nomes=["unidades","dezenas","centenas","unidades de milhar"],cores=["cu","cd","cc","cm"];
    const LW=[110,80,56,50],CX=[],cw=partes.map((q,i)=>LW[Math.min(i,3)]);let xx=44;cw.forEach(w=>{CX.push(xx);xx+=w});
    const caixa=(R,ate)=>{R.hd=[];R.cel=[];
      criar(R.box,`× ${b}`,"pm-d cn pm-mini pm-pop",0,56,42,36);
      partes.forEach((q,i)=>{R.hd.push(criar(R.box,String(q.p),"pm-d pm-mini "+cores[q.k]+" pm-pop",CX[i]+2,8,cw[i]-4,36));
        const c=criar(R.box,i<ate?String(prod[i]):"","pm-celula pm-pop",CX[i]+2,50,cw[i]-4,48);if(i<ate)c.classList.add("pm-cheia");R.cel.push(c)})};
    passos.push(P(`Para calcular ${a} × ${b}, separamos ${a} em ${partes.map(q=>q.p).join(" + ").replace(/ \+ ([^+]+)$/," + $1")}: é mais fácil multiplicar partes pequenas.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=criar(R.box,String(a),"pm-d cn pm-pop",(W-110)/2,14,110,56);await esperar(ctx,900);
      const cs=partes.map(q=>criar(R.box,String(q.p),"pm-d "+cores[q.k]+" pm-pop",(W-110)/2+27,14,56,56));g.classList.add("pm-sumir");
      const n2=partes.length,ww=Math.min(90,(W-20)/n2);await voarVarios(ctx,cs.map((e,i)=>[e,(W-n2*ww)/2+i*ww+(ww-56)/2,100]),1300,150);
      resSub(R,`${a} = ${partes.map(q=>q.p).join(" + ")}`,5,170,290);glowRes(R);dizer(ctx,`${a} = ${partes.map(q=>q.p).join(" + ")}`);await esperar(ctx,900)},{"decompor":"separar o número em partes: centenas, dezenas e unidades"}));
    passos.push(P(`Montamos uma caixa: cada parte de ${a} fica numa coluna e será multiplicada por ${b}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";caixa(R,0);await esperar(ctx,1200);resSub(R,`${a} × ${b}`,5,128,290);dizer(ctx,`${a} × ${b}`);await esperar(ctx,1500)}));
    partes.forEach((q,i)=>{passos.push(P(`${q.p/Math.pow(10,q.k)} ${nomes[q.k]} × ${b} = ${q.p/Math.pow(10,q.k)*b} ${nomes[q.k]}, ou seja, ${q.p} × ${b} = ${q.p*b}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";caixa(R,i);await esperar(ctx,500);const c=R.cel[i];c.textContent=String(prod[i]);c.classList.add("pm-cheia","pm-pop");
      resSub(R,`${q.p} × ${b} = ${q.p*b}`,5,128,290);glowRes(R);dizer(ctx,`${q.p} × ${b} = ${q.p*b}`);await esperar(ctx,2200)}))});
    passos.push(P(`Agora juntamos os resultados das partes: ${prod.join(" + ")} = ${tot}. Somamos porque ${a} é a soma das partes.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";caixa(R,partes.length);await esperar(ctx,500);R.cel.forEach(e=>e.classList.add("pm-hl2"));await esperar(ctx,900);
      resSub(R,`${prod.join(" + ")} = ${tot}`,5,128,290);glowRes(R);dizer(ctx,`${prod.join(" + ")} = ${tot}`);await esperar(ctx,1800)}));
    passos.push(P(`Conferindo: ${tot} ÷ ${b} = ${a}. Voltamos ao número de partida: dividir desfaz multiplicar!`,4500,async(ctx,R)=>{
      R.box.innerHTML="";criar(R.box,`${a} × ${b} = ${tot}`,"pm-d cn pm-mini pm-pop",5,20,290,40);await esperar(ctx,900);
      resSub(R,`${tot} ÷ ${b} = ${a}`,5,90,290);glowRes(R);dizer(ctx,`${tot} ÷ ${b} = ${a}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,200);semLegenda(ctx);return{box}},passos};
  },
  /* ---------- 7 × 12: fileiras de maçãs; comutativa gira, distributiva corta ---------- */
  propmult4(a,b){
    const r=a*b,t=10,u=b-10,passos=[],W=300,Y0=14;
    const fim=(R,txt,y)=>{resSub(R,txt,5,y,290);glowRes(R)};
    passos.push(P(`Em ${a} fileiras de ${b} maçãs, há ${a} × ${b} = ${r} maçãs.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=macas(R,a,b,true);await voarVarios(ctx,g.lista,1300,10);fim(R,`${a} × ${b} = ${r}`,Y0+a*MAP+14);dizer(ctx,`${a} × ${b} = ${r}`);await esperar(ctx,900)}));
    passos.push(P(`Girando as maçãs, são ${b} fileiras de ${a}: ${b} × ${a} = ${r}. São as mesmas maçãs, só contadas de outro jeito.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=macas(R,a,b,false);await esperar(ctx,600);
      const novos=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)novos.push([g.els[i*b+j],apX(a)+i*MAP,Y0+j*MAP]);
      await voarVarios(ctx,novos,1500,6);fim(R,`${b} × ${a} = ${r}`,Y0+b*MAP+14);dizer(ctx,`${b} × ${a} = ${r}`);await esperar(ctx,800)},{"propriedade comutativa":"trocar a ordem dos fatores não muda o produto"}));
    passos.push(P(`Uma fileira só de ${a} maçãs: ${a} × 1 = ${a}. Um grupo só não muda a quantidade.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=macas(R,1,a,true);await voarVarios(ctx,g.lista,1200,60);fim(R,`${a} × 1 = ${a}`,Y0+MAP+30);dizer(ctx,`${a} × 1 = ${a}`);await esperar(ctx,1000)},{"elemento neutro":"o número que não muda o resultado: na multiplicação é o 1"}));
    passos.push(P(`Nenhuma fileira de maçãs: ${a} × 0 = 0. Sem grupos, não há nada para contar.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";criar(R.box,"nenhuma fileira","pm-txt pm-pop pm-vazio",apX(8),Y0,120,50);fim(R,`${a} × 0 = 0`,Y0+70);dizer(ctx,`${a} × 0 = 0`);await esperar(ctx,1200)}));
    passos.push(P(`Com três fatores, agrupamos como quisermos: (2 × 5) × ${a} = 10 × ${a} = ${10*a}. Agrupar 2 × 5 = 10 facilita!`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const lin=(y,A,B,C,tx)=>{const e=[criar(R.box,A,"pm-txt pm-pill pm-pop",8,y,104,32),criar(R.box,B,"pm-txt pm-pill pm-pop",126,y,84,32),criar(R.box,C,"pm-txt pm-pill pm-pop cn2",224,y,68,32)];return e};
      const l1=lin(14,`(2 × 5) × ${a}`,`10 × ${a}`,String(10*a));l1[1].style.opacity="0";l1[2].style.opacity="0";await esperar(ctx,900);l1[1].style.opacity="";await esperar(ctx,700);l1[2].style.opacity="";
      await esperar(ctx,500);const l2=lin(60,`2 × (5 × ${a})`,`2 × ${5*a}`,String(10*a));await esperar(ctx,1000);
      fim(R,`2 × 5 × ${a} = ${10*a}`,106);dizer(ctx,`2 × 5 × ${a} = ${10*a}`);await esperar(ctx,700)},{"propriedade associativa":"o agrupamento dos fatores não muda o produto"}));
    passos.push(P(`Distributiva: ${b} = ${t} + ${u}, então ${a} × ${b} = ${a} × ${t} + ${a} × ${u} = ${a*t} + ${a*u} = ${r}.`,5000,async(ctx,R)=>{
      R.box.innerHTML="";const g=macas(R,a,b,false);await esperar(ctx,600);const x0=apX(b);
      const corte=document.createElement("i");corte.className="pm-corte pm-pop";corte.style.cssText=`left:${x0+t*MAP-1}px;top:${Y0-6}px;height:${a*MAP+8}px`;R.box.append(corte);await esperar(ctx,600);
      const dir=[];for(let i=0;i<a;i++)for(let j=t;j<b;j++)dir.push([g.els[i*b+j],x0+j*MAP+16,Y0+i*MAP]);await voarVarios(ctx,[...dir,[corte,x0+t*MAP+6,Y0-6]],800,0);
      criar(R.box,`${a} × ${t} = ${a*t}`,"pm-txt pm-pop",x0-6,Y0+a*MAP+4,t*MAP+12,24);criar(R.box,`${a} × ${u} = ${a*u}`,"pm-txt pm-pop",x0+t*MAP+8,Y0+a*MAP+4,76,24);
      fim(R,`${a} × ${t} + ${a} × ${u} = ${a*t} + ${a*u} = ${r}`,Y0+a*MAP+36);dizer(ctx,`${a*t} + ${a*u} = ${r}`);await esperar(ctx,700)},{"propriedade distributiva":"multiplicar uma soma é multiplicar cada parcela e somar os resultados"}));
    passos.push(P(`E se faltar um fator? ☐ × ${a} = ${r}: ${r} maçãs em ${a} fileiras iguais. Dividir: ${r} ÷ ${a} = ${b}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const g=macas(R,a,b,true);await voarVarios(ctx,g.lista,1300,10);
      criar(R.box,"☐ = "+b,"pm-txt pm-pop",apX(b)+b*MAP+2,Y0+a*MAP/2-12,62,24);
      fim(R,`☐ × ${a} = ${r} → ☐ = ${b}`,Y0+a*MAP+14);dizer(ctx,`☐ = ${r} ÷ ${a} = ${b}`);await esperar(ctx,900)},{"valor desconhecido":"o número que falta, descoberto com a operação inversa"}));
    return{montar:ctx=>{const box=novaCena(ctx,W,Y0+b*MAP+60);semLegenda(ctx);return{box}},passos};
  }
});
