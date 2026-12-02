/* Material dourado nas explicações do 4º ano. Ajudantes (colunas de peças por casa, trocas 10 → 1 e 1 → 10, grupos de peças).
   cubinho = unidade (azul) · barra = dezena (verde) · placa = centena (laranja) · cubo = milhar (roxo) · bloco grande “10 cubos” = dezena de milhar (vermelho).
   As peças nascem dos algarismos e se trocam à vista da criança; os números e as contas continuam aparecendo (as imagens NUNCA substituem os números). */
const DCW=56,DSZ=[[12,12],[40,5],[19,19],[19,19],[20,20]],DCLS=["pm-cubo","pm-barra","pm-placa","pm-milhar","pm-dm"],DCOR=["cu","cd","cc","cm","cdm"];
const DN1=["cubinho","barra","placa","cubo","bloco grande"],DNP=["cubinhos","barras","placas","cubos","blocos grandes"];
const dNome=(k,n)=>n===1?DN1[k]:DNP[k];
const dQtd=(k,n)=>`${n} ${dNome(k,n)}`;
const dX=(L,k)=>(300-L*DCW)/2+(L-1-k)*DCW;
/* tamanho da peça da casa k; na linha “compacta” (comparar) placas, cubos e blocos grandes ficam menores, para caber 9 em 3 fileiras */
const dSz=(row,k)=>row.compacto&&k>=2?[[13,13],[13,13],[14,14]][k-2]:DSZ[k];
/* posição da i-ésima peça da casa k numa linha de colunas: cubinhos 3 por fila, barras empilhadas, os demais 2 por fila (3 na linha compacta) */
function dPos(row,k,i){
  const x0=dX(row.L,k),[w,h]=dSz(row,k);
  if(k===0)return{x:x0+(DCW-40)/2+(i%3)*14,y:row.top+Math.floor(i/3)*14};
  if(k===1)return{x:x0+(DCW-w)/2,y:row.top+i*7};
  const n=row.compacto?3:2;
  return{x:x0+(DCW-n*(w+1)+1)/2+(i%n)*(w+1),y:row.top+Math.floor(i/n)*(h+1)};
}
const dLinha=(L,top,compacto)=>({L,top,compacto:!!compacto,pc:Array.from({length:L},()=>[])});
const dLegenda=ctx=>{semLegenda(ctx);ctx.stage.insertAdjacentHTML("beforeend",`<div class="pm-legenda pm-leg-d"><span><i class="pm-cubo"></i>cubinho = unidade</span><span><i class="pm-barra"></i>barra = dezena</span><span><i class="pm-placa"></i>placa = centena</span><span><i class="pm-milhar"></i>cubo = milhar</span><span><i class="pm-dm"></i>bloco grande = dez milhares</span></div>`)};
const dPeca=(R,k,x,y,w,h)=>{const e=criar(R.box,"","pm-pc "+DCLS[k],x,y,w||DSZ[k][0],h||DSZ[k][1]);e._k=k;return e};
const dP=(R,row,k,x,y)=>{const[w,h]=dSz(row,k);return dPeca(R,k,x,y,w,h)};
/* as casas (caixas coloridas) da linha; y e h da caixa */
function dCasas(R,row,y,h,abrev){
  row.casas=[];for(let k=0;k<row.L;k++){const c=document.createElement("div");c.className="pm-casa pm-pop "+DCOR[k];c.style.cssText=`left:${dX(row.L,k)+3}px;top:${y}px;width:${DCW-6}px;height:${h}px`;
    c.innerHTML=`<small>${abrev?abrev[k]:AB4[k]}</small>`;R.box.append(c);row.casas.push(c)}
  return row.casas;
}
/* cria n peças da casa k lá em cima (ou em de={x,y}) e devolve [peça, destino] — quem chama faz voarVarios */
function dNasceLista(R,row,cont,de){
  const lista=[];cont.forEach((n,k)=>{for(let i=0;i<(n||0);i++){const j=row.pc[k].length,p=dPos(row,k,j),e=dP(R,row,k,de?de.x:dX(row.L,k)+DCW/2-6,de?de.y:-60);row.pc[k].push(e);lista.push([e,p.x,p.y])}});
  return lista;
}
/* 10 peças da casa k viajam juntas e viram 1 da casa seguinte */
async function dAgrupa(ctx,R,row,k,ms,cauda){
  const arr=row.pc[k],lote=arr.splice(arr.length-10,10),p=dPos(row,k+1,row.pc[k+1].length),dx=(dSz(row,k+1)[0]-dSz(row,k)[0])/2;
  await voarVarios(ctx,lote.map(e=>[e,p.x+dx,p.y]),ms||1000,40);lote.forEach(e=>e.remove());
  const n=dP(R,row,k+1,p.x,p.y);n.classList.add("pm-pop");row.pc[k+1].push(n);await esperar(ctx,cauda||500);return n;
}
/* 1 peça da casa k se parte em 10 da casa de baixo (empréstimo) */
async function dParte(ctx,R,row,k,ms){
  const e=row.pc[k].pop();e.classList.add("pm-hl");await esperar(ctx,200);
  const base=row.pc[k-1].length,novas=Array.from({length:10},()=>dP(R,row,k-1,e._x,e._y));
  e.remove();novas.forEach(x=>row.pc[k-1].push(x));
  await voarVarios(ctx,novas.map((x,i)=>{const p=dPos(row,k-1,base+i);return[x,p.x,p.y]}),ms||700,30);
}
/* tira n peças da casa k (somem) */
async function dTira(ctx,R,row,k,n){
  const fora=row.pc[k].splice(row.pc[k].length-n,n);fora.forEach(e=>e.classList.add("pm-sumir"));await esperar(ctx,600);fora.forEach(e=>e.remove());
}
const dDigito=(R,row,k,txt,y)=>criar(R.box,String(txt),"pm-d pm-res pm-pop "+DCOR[k],dX(row.L,k)+(DCW-54)/2,y);
const dRealce=(row,k,on)=>row.casas[k].classList[on?"add":"remove"]("pm-dest");

/* ---------- grupos soltos de peças (para as propriedades e a multiplicação): n = placas, barras e cubinhos lado a lado ---------- */
const GSZ=[[9,9],[7,38],[20,20],[20,20],[22,22]];
function dGrupoPos(n,x,y){
  const c=Math.floor(n/100)%10,d=Math.floor(n/10)%10,u=n%10,lista=[];let cx=x;
  for(let i=0;i<c;i++){lista.push({k:2,x:cx,y:y+8});cx+=22}if(c)cx+=6;
  for(let i=0;i<d;i++){lista.push({k:1,x:cx,y:y+14});cx+=9}if(d)cx+=6;
  for(let i=0;i<u;i++)lista.push({k:0,x:cx+(i%2)*11,y:y+18+Math.floor(i/2)*11});
  if(u)cx+=22;
  return{lista,w:cx-x-((u||d||c)?0:0),h:Math.max(c?20:0,d?52:0,u?18+Math.ceil(u/2)*11:0)};
}
const dGrupoLarg=n=>dGrupoPos(n,0,0).w;
function dGrupoCria(R,n,x,y,de){
  const g=dGrupoPos(n,x,y),els=g.lista.map(p=>{const e=dPeca(R,p.k,de?de.x:p.x,de?de.y:-60,GSZ[p.k][0],GSZ[p.k][1]);e._alvo=[p.x,p.y];return e});
  return{els,w:g.w,h:g.h,lista:els.map(e=>[e,e._alvo[0],e._alvo[1]])};
}
/* “2 barras e 5 cubinhos”: lê o número em peças */
function dFala(n){
  const c=Math.floor(n/100)%10,d=Math.floor(n/10)%10,u=n%10,p=[];
  if(c)p.push(dQtd(2,c));if(d)p.push(dQtd(1,d));if(u)p.push(dQtd(0,u));
  return p.length?p.join(", ").replace(/, ([^,]+)$/," e $1"):"nenhuma peça";
}

/* ---------- conta armada em números, alinhada às colunas das peças (soma e subtração) ---------- */
const CY={vum:0,a:22,b:54,linha:87,res:93},CASA_Y=130,CASA_H=196,CASA_TOP=136;
function dContaBase(R,row,a,b,op){
  const L=row.L,sa=String(a),sb=String(b);R.ca=[];R.cb=[];
  [[sa,R.ca,CY.a],[sb,R.cb,CY.b]].forEach(([t,arr,y])=>{for(let i=0;i<t.length;i++){const k=t.length-1-i;arr[k]=criar(R.box,t[i],"pm-d pm-cd pm-pop "+DCOR[k],dX(L,k)+3,y,DCW-6,30)}});
  const sinal=criar(R.box,op,"pm-txt pm-cd-op pm-pop",Math.max(0,dX(L,L-1)-8),CY.b,16,30);
  const lin=document.createElement("div");lin.className="pm-linha pm-pop";lin.style.cssText=`left:${dX(L,L-1)+4}px;top:${CY.linha}px;width:${L*DCW-8}px`;R.box.append(lin);
  return sinal;
}
const dVum=(R,row,k,txt)=>criar(R.box,String(txt),"pm-vum pm-pop",dX(row.L,k)+3,CY.vum,DCW-6,20);
const dDigC=(R,row,k,txt)=>criar(R.box,String(txt),"pm-d pm-cd pm-res pm-pop "+DCOR[k],dX(row.L,k)+3,CY.res,DCW-6,32);
const dContaRealce=(R,k,on)=>[R.ca&&R.ca[k],R.cb&&R.cb[k]].forEach(e=>{if(e)e.classList[on?"add":"remove"]("pm-dest")});
