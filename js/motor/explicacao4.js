/* Explicações animadas do 4º ano — Lote A, agora com MATERIAL DOURADO (veja js/motor/dourado4.js). Estendem o ROT de js/motor/explicacao.js (mesmos auxiliares: P, criar, voarVarios, …).
   - posicional4(n): números até 99999 — cada algarismo vira peças (bloco grande, cubo, placa, barra, cubinho) na sua casa; 10 peças de uma casa = 1 da casa seguinte.
   - comparar4(a, b): os dois números em peças, uma linha em cima da outra; as casas iguais são riscadas, da maior para a menor, até achar a diferente.
   - somaN(a, b): as peças dos dois números se juntam por casa; 10 peças viram 1 da casa seguinte (o “vai um”).
   - subN(a, b): monta o número em peças; quando falta, 1 peça da casa seguinte se parte em 10 (o “empréstimo”, inclusive pelos zeros); depois tira as peças.
   - propriedades4(a, b, c): cada conta aparece em grupos de peças (inversa, comutativa, associativa e valor desconhecido).
   Os números e as contas continuam aparecendo em cada passo. Cada passo dura de 3 a 5 s, com uma ação por vez. */
const NM4=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar"],AB4=["U","D","C","UM","DM"];
const cap4=s=>s[0].toUpperCase()+s.slice(1);
Object.assign(ROT,{
  /* ---------- 47382: cada algarismo vira peças do material dourado ---------- */
  posicional4(n){
    const s=String(n),L=s.length,W=300,H=296,kk=i=>L-1-i,cx=i=>dX(L,kk(i))+(DCW-54)/2,vals=[...s].map((d,i)=>String(+d*Math.pow(10,kk(i))));
    const passos=[P(`Cada algarismo mora numa casa: ${NM4.slice(0,L).join(", ").replace(/, ([^,]+)$/," e $1")}.`,5000,async(ctx,R)=>{
      dCasas(R,R.row,62,150);await esperar(ctx,600);await voarVarios(ctx,R.dig.map((e,i)=>[e,cx(i),0]),1500,200)},
      {"unidade de milhar":"mil unidades (1000)","dezena de milhar":"dez milhares (10000)"})];
    passos.push(P("Dez cubinhos formam 1 barra. Dez barras formam 1 placa. Cada casa vale 10 vezes a da direita.",5000,async(ctx,R)=>{
      const l=dNasceLista(R,R.row,[10],{x:dX(L,0)+DCW/2-6,y:-30});await voarVarios(ctx,l,1000,30);await esperar(ctx,300);
      await dAgrupa(ctx,R,R.row,0,1000,300);dizer(ctx,"10 cubinhos = 1 barra");await esperar(ctx,900)},
      {"cubinho":"a peça de 1: a unidade","barra":"10 cubinhos juntos: a dezena","placa":"10 barras juntas: a centena"}));
    [...s].forEach((d,i)=>{const k=kk(i),q=+d;passos.push(P(`O ${d} está na casa das ${NM4[k]}: ${q?dQtd(k,q):"nenhuma peça"}. Ele vale ${vals[i]}${q===0?": não há "+NM4[k]:""}.`,4500,async(ctx,R)=>{
      if(i===0){const t=R.row.pc.flat();t.forEach(x=>x.classList.add("pm-sumir"));await esperar(ctx,500);t.forEach(x=>x.remove());R.row.pc.forEach(a=>a.length=0)}
      const e=R.dig[i];e.classList.add("pm-dest");await esperar(ctx,400);
      const l=dNasceLista(R,R.row,Array.from({length:k+1},(_,j)=>j===k?q:0),{x:dX(L,k)+DCW/2-6,y:50});await voarVarios(ctx,l,1100,120);
      e.classList.remove("pm-dest");criar(R.box,vals[i],"pm-txt pm-res pm-pop",dX(L,k)+1,216,DCW-2,30);dizer(ctx,`${d} ${NM4[k]} = ${vals[i]}`);await esperar(ctx,600)}))});
    const termos=vals.filter(v=>+v>0);
    passos.push(P(`Então ${n} = ${termos.join(" + ")}! Quanto mais à esquerda, maior o valor.`,4500,async(ctx,R)=>{
      criar(R.box,`${n} = ${termos.join(" + ")}`,"pm-txt pm-res pm-pop",5,252,290,40);glowRes(R);dizer(ctx,`${n} = ${termos.join(" + ")}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H),R={box,dig:[],row:dLinha(L,68)};dLegenda(ctx);[...s].forEach((d,i)=>R.dig.push(criar(box,d,"pm-d "+DCOR[kk(i)],cx(i),-70)));return R},passos};
  },
  /* ---------- 35420 × 35240: comparar casa por casa, da maior para a menor, com as peças ---------- */
  comparar4(a,b){
    const sa=String(a),sb=String(b),L=Math.max(sa.length,sb.length),kk=i=>L-1-i,W=300,H=268,T1=8,T2=140,Y1=74,Y2=206,passos=[];
    const dg=(s,k)=>+(s[L-1-k]||0);let dif=0;while(dif<L-1&&sa[dif]===sb[dif])dif++;
    const sinal=a>b?">":a<b?"<":"=",maior=Math.max(a,b);
    const col=(R,k)=>[...R.A.pc[k],...R.B.pc[k],R.dA[k],R.dB[k]];
    passos.push(P(`Vamos comparar ${a} e ${b}. Cada número é feito de peças do material dourado.`,4500,async(ctx,R)=>{
      dCasas(R,R.A,0,262);R.B.casas=R.A.casas;await esperar(ctx,500);
      const l=[...dNasceLista(R,R.A,Array.from({length:L},(_,k)=>dg(sa,k)),null),...dNasceLista(R,R.B,Array.from({length:L},(_,k)=>dg(sb,k)),null)];
      await voarVarios(ctx,l,1200,25);
      for(let k=0;k<L;k++){R.dA[k]=criar(R.box,String(dg(sa,k)),"pm-d pm-mini "+DCOR[k]+" pm-pop",dX(L,k)+(DCW-54)/2,Y1);R.dB[k]=criar(R.box,String(dg(sb,k)),"pm-d pm-mini "+DCOR[k]+" pm-pop",dX(L,k)+(DCW-54)/2,Y2)}
      await esperar(ctx,500)},{comparar:"descobrir qual número é maior ou menor"}));
    for(let i=0;i<=dif;i++){const k=kk(i),x=dg(sa,k),y=dg(sb,k),igual=x===y,s=igual?"=":(x>y?">":"<");
      passos.push(P(igual?`Casa das ${NM4[k]}: ${dQtd(k,x)} e ${dQtd(k,y)}. São iguais! Riscamos e olhamos a próxima casa.`:`Casa das ${NM4[k]}: ${dQtd(k,x)} e ${dQtd(k,y)}. ${x} é ${x>y?"maior":"menor"} que ${y}. Já descobrimos!`,4500,async(ctx,R)=>{
        dRealce(R.A,k,true);await esperar(ctx,500);
        if(igual)col(R,k).forEach(e=>e.classList.add("pm-risc"));else col(R,k).forEach(e=>e.classList.add(e._k!=null?"pm-hl":"pm-glow"))
        const m=criar(R.box,s,"pm-op pm-pop",dX(L,k)+(DCW-54)/2,112,54,26);m.style.fontSize="1.6rem";R.sims.push(m);dizer(ctx,`${x} ${s} ${y}`);await esperar(ctx,igual?900:1400);dRealce(R.A,k,false)}))}
    passos.push(P(`Então ${a} ${sinal} ${b}. O maior número é ${maior}!`,4000,async(ctx,R)=>{
      R.box.innerHTML="";criar(R.box,`${a} ${sinal} ${b}`,"pm-d cn pm-res pm-pop",(W-220)/2,100,220,56);glowRes(R);dizer(ctx,`${a} ${sinal} ${b}`);await esperar(ctx,1500)}));
    passos.push(...ROT.comparar(a,b).passos.slice(-3));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);dLegenda(ctx);return{box,A:dLinha(L,T1,true),B:dLinha(L,T2,true),dA:[],dB:[],sims:[]}},passos};
  },
  /* ---------- 4829 + 3476: as peças se juntam e 10 viram 1 ---------- */
  somaN(a,b){
    const res=a+b,sr=String(res),cols=Math.max(String(a).length,String(b).length,sr.length),info=[];let c=0;
    for(let k=0;k<cols;k++){const da=digitoDe(a,k),db=digitoDe(b,k),t=(da||0)+(db||0)+c;info.push({k,da,db,c,t,w:t%10,nc:t>9?1:0});c=t>9?1:0}
    const passos=[P(`Vamos somar ${a} + ${b} com o material dourado: juntamos as peças, casa por casa.`,4500,async(ctx,R)=>{
      criar(R.box,`${a} + ${b}`,"pm-txt",0,2,300,24);dCasas(R,R.row,28,196);await esperar(ctx,500);
      await voarVarios(ctx,dNasceLista(R,R.row,info.map(f=>(f.da||0)+(f.db||0)),null),1200,25);await esperar(ctx,300)},{"vai um":"quando a coluna passa de 9, 10 peças viram 1 da casa da esquerda"})];
    info.forEach(f=>{
      if(f.da==null&&f.db==null&&f.c===0)return;
      const so=f.da==null&&f.db==null,fala=so?`Sobrou 1 ${DN1[f.k]} que veio: ele fica nas ${NM4[f.k]}. Escreve 1.`:`${cap4(NM4[f.k])}: ${f.da||0} + ${f.db||0}${f.c?" + 1 que veio":""} = ${f.t}.${f.nc?` Dez ${DNP[f.k]} formam 1 ${DN1[f.k+1]}: escreve ${f.w} e vai 1.`:` Escreve ${f.w}.`}`;
      passos.push(P(fala,4500,async(ctx,R)=>{
        dRealce(R.row,f.k,true);await esperar(ctx,500);
        if(f.nc)await dAgrupa(ctx,R,R.row,f.k,1000,400);
        dDigito(R,R.row,f.k,f.w,232);dizer(ctx,so?"1":`${f.da||0} + ${f.db||0}${f.c?" + 1":""} = ${f.t}`);await esperar(ctx,700);dRealce(R.row,f.k,false)}));
    });
    passos.push(P(`O resultado é ${res}! Confira: ${res} − ${b} tem que voltar a ${a}.`,4000,async(ctx,R)=>{glowRes(R);dizer(ctx,`${a} + ${b} = ${res}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,300,292);dLegenda(ctx);return{box,row:dLinha(cols,34)}},passos};
  },
  /* ---------- 5003 − 1468: 1 peça se parte em 10 (inclusive pelos zeros) ---------- */
  subN(a,b){
    const res=a-b,sr=String(res),cols=Math.max(String(a).length,String(b).length),W=Array.from({length:cols},(_,k)=>digitoDe(a,k)||0),Bd=Array.from({length:cols},(_,k)=>digitoDe(b,k)||0),passos=[],W0=W.slice();
    passos.push(P(`Vamos calcular ${a} − ${b}. Montamos ${a} com as peças e depois tiramos ${b}.`,4500,async(ctx,R)=>{
      criar(R.box,`${a} − ${b}`,"pm-txt",0,2,300,24);dCasas(R,R.row,28,196);await esperar(ctx,500);
      await voarVarios(ctx,dNasceLista(R,R.row,W0,null),1200,40);await esperar(ctx,300)},{"empréstimo":"quando falta, 1 peça da casa da esquerda se parte em 10 peças da casa da direita"}));
    for(let k=0;k<cols;k++){
      const w0=W[k],bk=Bd[k];
      if(w0<bk){
        let j=k+1;const meio=[];while(j<cols&&W[j]===0){meio.push(j);j++}
        W[j]-=1;meio.forEach(m=>{W[m]=9});W[k]=w0+10;
        const fala=meio.length?`${w0} − ${bk}: não dá! O 0 não tem de onde emprestar. Vamos buscar nas ${NM4[j]}: o ${W[j]+1} vira ${W[j]}, os zeros viram 9 e fica ${W[k]}.`:`${w0} − ${bk}: não dá! Empreste 1 das ${NM4[j]}: ela vale 10 aqui e fica ${W[k]}.`;
        passos.push(P(fala,5000,async(ctx,R)=>{
          dRealce(R.row,k,true);await esperar(ctx,300);
          for(let c=j;c>k;c--)await dParte(ctx,R,R.row,c,j-k>3?450:700);
          dizer(ctx,`${w0} → ${w0+10}`);await esperar(ctx,j-k>3?100:400);dRealce(R.row,k,false)}));
      }
      const r=W[k]-bk,topo=W[k],somb=k>=sr.length;
      passos.push(P(`${cap4(NM4[k])}: ${topo} − ${bk} = ${r}.${somb?" Zero à esquerda não se escreve.":""}`,4500,async(ctx,R)=>{
        dRealce(R.row,k,true);await esperar(ctx,400);if(bk>0)await dTira(ctx,R,R.row,k,bk);
        if(!somb)dDigito(R,R.row,k,r,232);dizer(ctx,`${topo} − ${bk} = ${r}`);await esperar(ctx,700);dRealce(R.row,k,false)}));
    }
    passos.push(P(`O resultado é ${res}! Para conferir: ${res} + ${b} = ${a}.`,4000,async(ctx,R)=>{glowRes(R);dizer(ctx,`${a} − ${b} = ${res}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,300,292);dLegenda(ctx);return{box,row:dLinha(cols,34)}},passos};
  },
  /* ---------- 25, 38, 75: inversa, comutativa, associativa e valor desconhecido, com grupos de peças ---------- */
  propriedades4(a,b,c){
    const r=a+b,m=a+c,tot=a+b+c,passos=[],W=300,H=235;
    /* itens: número (grupo de peças com o número embaixo), sinal, ou "☐"; o último grupo depois do "=" nasce das peças da esquerda */
    const cena=(itens,txt,fala,dur,termos,extra)=>P(fala,dur,async(ctx,R)=>{
      R.box.innerHTML="";const ehN=t=>typeof t==="number",gap=8,larg=t=>ehN(t)?Math.max(20,dGrupoLarg(t)):(t==="☐"?44:26),total=itens.reduce((s,t)=>s+larg(t)+gap,-gap);
      let x=(W-total)/2;const cl=[],pos=[];const y=22;
      itens.forEach(t=>{pos.push([t,x,larg(t)]);x+=larg(t)+gap});
      const igual=itens.indexOf("=");
      for(const [t,x0,w] of pos){
        if(ehN(t)){const lab=criar(R.box,String(t),"pm-d cn pm-mini pm-pop",x0+w/2-27,y+62,54,34);lab.style.opacity="0";R.lab=R.lab||[];R.lab.push(lab);const g=dGrupoCria(R,t,x0+(w-dGrupoLarg(t))/2,y);cl.push({t,x0,w,g,lab,depois:igual>=0&&pos.findIndex(p=>p[1]===x0)>igual})}
        else{const e=criar(R.box,t,t==="☐"?"pm-d cn":"pm-d pm-op",x0,y+8,w,t==="☐"?48:40);e.style.opacity="0";e.classList.add("pm-pop");cl.push({e,x0})}
      }
      const esq=cl.filter(o=>o.g&&!o.depois),dir=cl.filter(o=>o.g&&o.depois);
      await voarVarios(ctx,esq.flatMap(o=>o.g.lista),1300,15);
      cl.forEach(o=>{if(o.e)o.e.style.opacity="";if(o.lab)o.lab.style.opacity=""});
      if(dir.length){const cxm=esq.length?esq[0].x0+20:150;
        dir.forEach(o=>{o.g.els.forEach(e=>{e._x=cxm;e._y=y;posEl(e,cxm,y)})});
        await voarVarios(ctx,dir.flatMap(o=>o.g.lista),1000,15)}
      if(extra)await extra(ctx,R,cl,y);
      resSub(R,txt,5,y+104,290);glowRes(R);dizer(ctx,txt);await esperar(ctx,800)},termos);
    passos.push(cena([a,"+",b,"=",r],`${a} + ${b} = ${r}`,`Vamos juntar ${a} + ${b}: ${dFala(a)} mais ${dFala(b)} dão ${r}.`,4500));
    passos.push(cena([r,"−",b,"=",a],`${r} − ${b} = ${a}`,`A subtração desfaz a adição: ${r} − ${b} = ${a}. São operações inversas!`,4500,{"operações inversas":"uma desfaz a outra: a + b = c e c − b = a"}));
    passos.push(cena([b,"+",a,"=",r],`${b} + ${a} = ${r}`,`A ordem das parcelas não muda a soma: ${b} + ${a} = ${r}.`,4500,{"propriedade comutativa":"trocar a ordem das parcelas não muda o resultado"}));
    passos.push(cena([a,"+",b,"+",c],`${a} + ${b} + ${c}`,`Com três parcelas, podemos agrupar como quisermos: ${a} + ${b} + ${c}.`,4500,{"propriedade associativa":"o agrupamento das parcelas não muda o total"}));
    passos.push(cena([a,"+",c,"=",m],`${a} + ${c} = ${m}`,`Juntando ${a} + ${c} dá ${m}, um número redondo e fácil de somar!`,4500,null,async(ctx,R,cl,y)=>{
      const o=cl.filter(q=>q.g);const x0=o[0].x0-4,x1=o[1].x0+o[1].w+4;const cx=caixaG(R,x0,y-6,x1-x0,98);cx.classList.add("pm-pop");await esperar(ctx,500)}));
    passos.push(cena([m,"+",b,"=",tot],`${m} + ${b} = ${tot}`,`Agora ${m} + ${b} = ${tot}. O total é o mesmo!`,4500));
    passos.push(cena(["☐","+",b,"=",r],`☐ + ${b} = ${r} → ☐ = ${a}`,`E se faltar um número? ☐ + ${b} = ${r}. Use a inversa: ☐ = ${r} − ${b} = ${a}.`,4500,{"valor desconhecido":"o número que falta, que descobrimos com a operação inversa"},async(ctx,R,cl,y)=>{
      const q=cl.find(o=>o.e&&o.e.textContent==="☐"),res=cl.filter(o=>o.g).pop(),g=dGrupoCria(R,a,q.x0,y,{x:res.x0+20,y});await voarVarios(ctx,g.lista,1000,15);q.e.remove()}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);semLegenda(ctx);return{box}},passos};
  }
});
