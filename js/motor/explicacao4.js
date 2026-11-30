/* Explicações animadas do 4º ano — Lote A. Estendem o ROT de js/motor/explicacao.js (mesmos auxiliares: P, criar, voarVarios, armada…).
   - posicional4(n): números até 99999 (U, D, C, UM, DM) — cada algarismo viaja até o seu valor.
   - somaN(a, b): conta armada com “vai um” (os 1 ficam anotados acima das colunas).
   - subN(a, b): conta armada com empréstimo, inclusive pelos zeros (os números novos ficam acima e os antigos riscados).
   - propriedades4(a, b, c): cartões com inversa, comutativa, associativa (agrupar para formar número redondo) e valor desconhecido.
   Fases de comparar usam o ROT.comparar já existente, com números de 5 algarismos. Cada passo dura de 3 a 5 s, com uma ação por vez. */
const NM4=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar"],AB4=["U","D","C","UM","DM"];
/* uma linha de cartões (números e sinais) que viajam até o lugar; devolve [elemento, x, y] de cada um */
function filaCartoes(R,tokens,y){
  const ehOp=t=>/^[+−×=→]$/.test(t),larg=t=>ehOp(t)?32:Math.max(44,String(t).length*21+10),total=tokens.reduce((s,t)=>s+larg(t)+4,-4),f=Math.min(1,288/total);
  let x=(300-total*f)/2;const lista=[];
  tokens.forEach(t=>{const w=larg(t)*f,e=criar(R.box,String(t),"pm-d "+(ehOp(t)?"pm-op":"cn"),x,-70,w,48);if(f<1)e.style.fontSize=(2.1*f).toFixed(2)+"rem";lista.push([e,x,y]);x+=w+4*f});
  return lista;
}
Object.assign(ROT,{
  /* ---------- 47382: cada algarismo vira o seu valor ---------- */
  posicional4(n){
    const s=String(n),L=s.length,W=300,H=300,sw=Math.min(88,Math.floor(288/L)),cx=i=>(W-L*sw)/2+i*sw,kk=i=>L-1-i,vals=[...s].map((d,i)=>d+"0".repeat(kk(i)));
    const passos=[P(`Cada algarismo mora numa casa: ${NM4.slice(0,L).join(", ").replace(/, ([^,]+)$/," e $1")}.`,5000,async(ctx,R)=>{
      R.casas=[...s].map((_,i)=>{const c=document.createElement("div");c.className="pm-casa pm-pop "+clsPos(kk(i));c.style.cssText=`left:${cx(i)+2}px;top:20px;width:${sw-6}px;height:100px`;c.innerHTML=`<small>${AB4[kk(i)]}</small>`;R.box.append(c);return c});
      await esperar(ctx,600);await voarVarios(ctx,R.dig.map((e,i)=>[e,cx(i)+(sw-54)/2,40]),1500,200)},
      {"unidade de milhar":"mil unidades (1000)","dezena de milhar":"dez milhares (10000)"})];
    [...s].forEach((d,i)=>passos.push(P(`O ${d} está na casa das ${NM4[kk(i)]}. Ele vale ${vals[i]}${+d===0?": não há "+NM4[kk(i)]+"":""}.`,4500,async(ctx,R)=>{
      const e=R.dig[i];e.classList.add("pm-dest");await esperar(ctx,600);
      const cl=criar(R.box,d,"pm-d "+clsPos(kk(i)),e._x,e._y);await voarVarios(ctx,[[cl,cx(i)+(sw-54)/2,170]],1500);
      cl.textContent=vals[i];cl.style.width=sw+"px";cl.className="pm-cel pm-txt pm-res pm-pop";e.classList.remove("pm-dest");dizer(ctx,`${d} ${NM4[kk(i)]} = ${vals[i]}`);await esperar(ctx,800)})));
    const termos=vals.filter(v=>+v>0);
    passos.push(P(`Então ${n} = ${termos.join(" + ")}! Quanto mais à esquerda, maior o valor.`,4500,async(ctx,R)=>{
      criar(R.box,`${n} = ${termos.join(" + ")}`,"pm-txt pm-res pm-pop",5,225,290,40);glowRes(R);dizer(ctx,`${n} = ${termos.join(" + ")}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H),R={box,dig:[]};[...s].forEach((d,i)=>{const e=criar(box,d,"pm-d "+clsPos(kk(i)),cx(i)+(sw-54)/2,-70);R.dig.push(e)});return R},passos};
  },
  /* ---------- 4829 + 3476: conta armada com “vai um” ---------- */
  somaN(a,b){
    const res=a+b,sr=String(res),cols=Math.max(String(a).length,String(b).length,sr.length),info=[];let c=0;
    for(let k=0;k<cols;k++){const da=digitoDe(a,k),db=digitoDe(b,k),t=(da||0)+(db||0)+c;info.push({k,da,db,c,t,w:t%10,nc:t>9?1:0});c=t>9?1:0}
    const passos=[P(`Vamos somar ${a} + ${b}. Começamos pelas unidades, à direita, e vamos para a esquerda.`,4000,async(ctx,R)=>{await entradaOperandos(ctx,R)},{"vai um":"quando a coluna passa de 9, sobe 1 para a casa da esquerda"})];
    info.forEach(f=>{
      if(f.da==null&&f.db==null&&f.c===0)return;
      const fala=f.da==null&&f.db==null?`Sobrou o 1 que veio: ele desce para a casa das ${NM4[f.k]}.`:`${NM4[f.k][0].toUpperCase()+NM4[f.k].slice(1)}: ${f.da||0} + ${f.db||0}${f.c?" + 1 que veio":""} = ${f.t}.${f.nc?` Escreve ${f.w} e vai 1.`:""}`;
      passos.push(P(fala,4500,async(ctx,R)=>{
        const orig=[R.a[f.k],R.b[f.k]].filter(Boolean),d=R.dest(f.k);orig.forEach(e=>e.classList.add("pm-dest"));
        const mini=R.carry[f.k];if(mini)mini.classList.add("pm-dest");await esperar(ctx,700);
        const cl=orig.map(e=>criar(R.box,e.textContent,"pm-d "+clsPos(f.k),e._x,e._y));if(mini)cl.push(criar(R.box,"1","pm-d "+clsPos(f.k)+" pm-mini",mini._x,mini._y));
        await voarVarios(ctx,cl.map((e,i)=>[e,d.x+(i-(cl.length-1)/2)*16,d.y]),1700);cl.forEach(e=>e.remove());orig.forEach(e=>e.classList.remove("pm-dest"));if(mini)mini.classList.remove("pm-dest");
        criar(R.box,String(f.w),"pm-d pm-res pm-pop "+clsPos(f.k),d.x,d.y);
        if(f.nc){const x=R.X(cols-1-(f.k+1));R.carry[f.k+1]=criar(R.box,"1","pm-d "+clsPos(f.k+1)+" pm-mini pm-pop",x,R.Y(0)+6)}
        dizer(ctx,`${f.da||0} + ${f.db||0}${f.c?" + 1":""} = ${f.t}`);await esperar(ctx,900)}));
    });
    passos.push(P(`O resultado é ${res}! Confira: ${res} − ${b} tem que voltar a ${a}.`,4000,async(ctx,R)=>{glowRes(R);dizer(ctx,`${a} + ${b} = ${res}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const R=armada(ctx,"+",a,b);R.carry={};return R},passos};
  },
  /* ---------- 5003 − 1468: conta armada com empréstimo (inclusive pelos zeros) ---------- */
  subN(a,b){
    const res=a-b,sr=String(res),cols=Math.max(String(a).length,String(b).length),W=Array.from({length:cols},(_,k)=>digitoDe(a,k)||0),Bd=Array.from({length:cols},(_,k)=>digitoDe(b,k)||0),passos=[];
    const poeNovo=(R,col,val)=>{
      if(R.top[col]){R.top[col].textContent=String(val);R.top[col].classList.add("pm-pop");return}
      R.a[col].classList.add("pm-risc");R.top[col]=criar(R.box,String(val),"pm-d "+clsPos(col)+" pm-mini pm-pop",R.X(cols-1-col),R.Y(0)+6);
    };
    passos.push(P(`Vamos calcular ${a} − ${b}. Começamos pelas unidades, à direita, e vamos para a esquerda.`,4000,async(ctx,R)=>{await entradaOperandos(ctx,R)},{"empréstimo":"pegar 1 da casa da esquerda; ela vale 10 na casa da direita"}));
    for(let k=0;k<cols;k++){
      const w0=W[k],bk=Bd[k];
      if(w0<bk){
        let j=k+1;const meio=[];while(j<cols&&W[j]===0){meio.push(j);j++}
        const mud=[[j,W[j]-1],...meio.map(m=>[m,9]),[k,w0+10]];W[j]-=1;meio.forEach(m=>{W[m]=9});W[k]=w0+10;
        const fala=meio.length?`${w0} − ${bk}: não dá! O 0 não tem de onde emprestar. Vamos buscar nas ${NM4[j]}: o ${W[j]+1} vira ${W[j]}, os zeros viram 9 e fica ${W[k]}.`:`${w0} − ${bk}: não dá! Empreste 1 das ${NM4[j]}: ela vale 10 aqui e fica ${W[k]}.`;
        passos.push(P(fala,5000,async(ctx,R)=>{
          for(const [col,val] of mud){R.a[col].classList.add("pm-dest");await esperar(ctx,400);R.a[col].classList.remove("pm-dest");poeNovo(R,col,val);await esperar(ctx,400)}
          dizer(ctx,`${w0} → ${W[k]}`);await esperar(ctx,600)}));
      }
      const r=W[k]-bk,topo=W[k],somb=k>=sr.length;
      passos.push(P(`${NM4[k][0].toUpperCase()+NM4[k].slice(1)}: ${topo} − ${bk} = ${r}.${somb?" Zero à esquerda não se escreve.":""}`,4500,async(ctx,R)=>{
        const src=R.top[k]||R.a[k],bb=R.b[k],d=R.dest(k);src.classList.add("pm-dest");if(bb)bb.classList.add("pm-dest");await esperar(ctx,600);
        const cl=[criar(R.box,src.textContent,"pm-d "+clsPos(k),src._x,src._y)];if(bb)cl.push(criar(R.box,bb.textContent,"pm-d "+clsPos(k),bb._x,bb._y));
        await voarVarios(ctx,cl.map((e,i)=>[e,d.x+(i?12:-12),d.y]),1600);cl.forEach(e=>e.remove());src.classList.remove("pm-dest");if(bb)bb.classList.remove("pm-dest");
        if(!somb)criar(R.box,String(r),"pm-d pm-res pm-pop "+clsPos(k),d.x,d.y);dizer(ctx,`${topo} − ${bk} = ${r}`);await esperar(ctx,800)}));
    }
    passos.push(P(`O resultado é ${res}! Para conferir: ${res} + ${b} = ${a}.`,4000,async(ctx,R)=>{glowRes(R);dizer(ctx,`${a} − ${b} = ${res}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const R=armada(ctx,"-",a,b);R.top={};return R},passos};
  },
  /* ---------- 25, 38, 75: inversa, comutativa, associativa e valor desconhecido ---------- */
  propriedades4(a,b,c){
    const r=a+b,m=a+c,tot=a+b+c,passos=[],W=300,H=270;
    const cena=(tokens,txt,fala,dur,termos,extra)=>P(fala,dur,async(ctx,R)=>{
      R.box.innerHTML="";const L=filaCartoes(R,tokens,60);await voarVarios(ctx,L,1500,150);
      if(extra)await extra(ctx,R,L);
      resSub(R,txt,5,150,290);glowRes(R);dizer(ctx,txt);await esperar(ctx,900)},termos);
    passos.push(cena([a,"+",b,"=",r],`${a} + ${b} = ${r}`,`Vamos começar juntando ${a} + ${b} = ${r}.`,4000));
    passos.push(cena([r,"−",b,"=",a],`${r} − ${b} = ${a}`,`A subtração desfaz a adição: ${r} − ${b} = ${a}. São operações inversas!`,4500,{"operações inversas":"uma desfaz a outra: a + b = c e c − b = a"}));
    passos.push(cena([b,"+",a,"=",r],`${b} + ${a} = ${r}`,`A ordem das parcelas não muda a soma: ${b} + ${a} = ${r}.`,4000,{"propriedade comutativa":"trocar a ordem das parcelas não muda o resultado"}));
    passos.push(cena([a,"+",b,"+",c],`${a} + ${b} + ${c}`,`Com três parcelas, podemos agrupar como quisermos: ${a} + ${b} + ${c}.`,4000,{"propriedade associativa":"o agrupamento das parcelas não muda o total"}));
    passos.push(cena([a,"+",c,"+",b],`${a} + ${c} = ${m}`,`Juntando ${a} + ${c} dá ${m}, um número redondo e fácil de somar!`,4500,null,async(ctx,R,L)=>{
      const x0=L[0][1],x1=L[2][1]+(String(c).length*21+10);const cx=caixaG(R,x0-4,L[0][2]-4,x1-x0+8,56);cx.classList.add("pm-pop");await esperar(ctx,700)}));
    passos.push(cena([m,"+",b,"=",tot],`${m} + ${b} = ${tot}`,`Agora ${m} + ${b} = ${tot}. O total é o mesmo!`,4000));
    passos.push(P(`E se faltar um número? ☐ + ${b} = ${r}. Use a inversa: ☐ = ${r} − ${b} = ${a}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const L=filaCartoes(R,["☐","+",b,"=",r],60);await voarVarios(ctx,L,1500,150);
      resSub(R,`☐ + ${b} = ${r} → ☐ = ${a}`,5,150,290);glowRes(R);dizer(ctx,`☐ = ${r} − ${b} = ${a}`);await esperar(ctx,900)},{"valor desconhecido":"o número que falta, que descobrimos com a operação inversa"}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);semLegenda(ctx);return{box}},passos};
  }
});
