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
    const sa=String(a),sb=String(b),L=Math.max(sa.length,sb.length),kk=i=>L-1-i,W=300,H=296,T1=34,T2=166,Y1=100,Y2=232,passos=[];
    const dg=(s,k)=>+(s[L-1-k]||0);let dif=0;while(dif<L-1&&sa[dif]===sb[dif])dif++;
    const sinal=a>b?">":a<b?"<":"=",maior=Math.max(a,b);
    const col=(R,k)=>[...R.A.pc[k],...R.B.pc[k],R.dA[k],R.dB[k]];
    passos.push(P(`Vamos comparar ${a} e ${b}. Cada número é feito de peças do material dourado.`,4500,async(ctx,R)=>{
      criar(R.box,`${a}  e  ${b}`,"pm-txt",0,2,300,24);dCasas(R,R.A,26,262);R.B.casas=R.A.casas;await esperar(ctx,500);
      const l=[...dNasceLista(R,R.A,Array.from({length:L},(_,k)=>dg(sa,k)),null),...dNasceLista(R,R.B,Array.from({length:L},(_,k)=>dg(sb,k)),null)];
      await voarVarios(ctx,l,1200,25);
      for(let k=0;k<L;k++){R.dA[k]=criar(R.box,String(dg(sa,k)),"pm-d pm-mini "+DCOR[k]+" pm-pop",dX(L,k)+(DCW-54)/2,Y1);R.dB[k]=criar(R.box,String(dg(sb,k)),"pm-d pm-mini "+DCOR[k]+" pm-pop",dX(L,k)+(DCW-54)/2,Y2)}
      await esperar(ctx,500)},{comparar:"descobrir qual número é maior ou menor"}));
    for(let i=0;i<=dif;i++){const k=kk(i),x=dg(sa,k),y=dg(sb,k),igual=x===y,s=igual?"=":(x>y?">":"<");
      passos.push(P(igual?`Casa das ${NM4[k]}: ${dQtd(k,x)} e ${dQtd(k,y)}. São iguais! Riscamos e olhamos a próxima casa.`:`Casa das ${NM4[k]}: ${dQtd(k,x)} e ${dQtd(k,y)}. ${x} é ${x>y?"maior":"menor"} que ${y}. Já descobrimos!`,4500,async(ctx,R)=>{
        dRealce(R.A,k,true);await esperar(ctx,500);
        if(igual)col(R,k).forEach(e=>e.classList.add("pm-risc"));else col(R,k).forEach(e=>e.classList.add(e._k!=null?"pm-hl":"pm-glow"))
        const m=criar(R.box,s,"pm-op pm-pop",dX(L,k)+(DCW-54)/2,138,54,26);m.style.fontSize="1.6rem";R.sims.push(m);dizer(ctx,`${x} ${s} ${y}`);await esperar(ctx,igual?900:1400);dRealce(R.A,k,false)}))}
    passos.push(P(`Então ${a} ${sinal} ${b}. O maior número é ${maior}!`,4000,async(ctx,R)=>{
      R.box.innerHTML="";criar(R.box,`${a} ${sinal} ${b}`,"pm-d cn pm-res pm-pop",(W-220)/2,100,220,56);glowRes(R);dizer(ctx,`${a} ${sinal} ${b}`);await esperar(ctx,1500)}));
    passos.push(...ROT.comparar(a,b).passos.slice(-3));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);dLegenda(ctx);return{box,A:dLinha(L,T1,true),B:dLinha(L,T2,true),dA:[],dB:[],sims:[]}},passos};
  },
  /* ---------- 4829 + 3476: as peças se juntam e 10 viram 1 ---------- */
  somaN(a,b){
    const res=a+b,sr=String(res),cols=Math.max(String(a).length,String(b).length,sr.length),info=[];let c=0;
    for(let k=0;k<cols;k++){const da=digitoDe(a,k),db=digitoDe(b,k),t=(da||0)+(db||0)+c;info.push({k,da,db,c,t,w:t%10,nc:t>9?1:0});c=t>9?1:0}
    const passos=[P(`Vamos somar ${a} + ${b}: a conta em números e o material dourado juntos, casa por casa.`,4500,async(ctx,R)=>{
      dContaBase(R,R.row,a,b,"+");await esperar(ctx,700);dCasas(R,R.row,CASA_Y,CASA_H);await esperar(ctx,400);
      await voarVarios(ctx,dNasceLista(R,R.row,info.map(f=>(f.da||0)+(f.db||0)),null),1200,25);await esperar(ctx,300)},{"vai um":"quando a coluna passa de 9, 10 peças viram 1 da casa da esquerda"})];
    info.forEach(f=>{
      if(f.da==null&&f.db==null&&f.c===0)return;
      const so=f.da==null&&f.db==null,fala=so?`Sobrou 1 ${DN1[f.k]} que veio: ele fica nas ${NM4[f.k]}. Escreve 1.`:`${cap4(NM4[f.k])}: ${f.da||0} + ${f.db||0}${f.c?" + 1 que veio":""} = ${f.t}.${f.nc?` Dez ${DNP[f.k]} formam 1 ${DN1[f.k+1]}: escreve ${f.w} e vai 1.`:` Escreve ${f.w}.`}`;
      passos.push(P(fala,4500,async(ctx,R)=>{
        dRealce(R.row,f.k,true);dContaRealce(R,f.k,true);await esperar(ctx,500);
        if(f.nc){await dAgrupa(ctx,R,R.row,f.k,1000,300);dVum(R,R.row,f.k+1,1)}
        dDigC(R,R.row,f.k,f.w);dContaRealce(R,f.k,false);dizer(ctx,so?"1":`${f.da||0} + ${f.db||0}${f.c?" + 1":""} = ${f.t}`);await esperar(ctx,700);dRealce(R.row,f.k,false)}));
    });
    passos.push(P(`O resultado é ${res}! Confira: ${res} − ${b} tem que voltar a ${a}.`,4000,async(ctx,R)=>{glowRes(R);dizer(ctx,`${a} + ${b} = ${res}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,300,332);dLegenda(ctx);return{box,row:dLinha(cols,CASA_TOP)}},passos};
  },
  /* ---------- 5003 − 1468: 1 peça se parte em 10 (inclusive pelos zeros) ---------- */
  subN(a,b){
    const res=a-b,sr=String(res),cols=Math.max(String(a).length,String(b).length),W=Array.from({length:cols},(_,k)=>digitoDe(a,k)||0),Bd=Array.from({length:cols},(_,k)=>digitoDe(b,k)||0),passos=[],W0=W.slice();
    passos.push(P(`Vamos calcular ${a} − ${b}: montamos ${a} com as peças e vamos tirar ${b}, olhando a conta em números.`,4500,async(ctx,R)=>{
      dContaBase(R,R.row,a,b,"−");await esperar(ctx,700);dCasas(R,R.row,CASA_Y,CASA_H);await esperar(ctx,400);
      await voarVarios(ctx,dNasceLista(R,R.row,W0,null),1200,40);await esperar(ctx,300)},{"empréstimo":"quando falta, 1 peça da casa da esquerda se parte em 10 peças da casa da direita"}));
    for(let k=0;k<cols;k++){
      const w0=W[k],bk=Bd[k];
      if(w0<bk){
        let j=k+1;const meio=[];while(j<cols&&W[j]===0){meio.push(j);j++}
        W[j]-=1;meio.forEach(m=>{W[m]=9});W[k]=w0+10;const nj=W[j],nk=W[k];
        const fala=meio.length?`${w0} − ${bk}: não dá! O 0 não tem de onde emprestar. Vamos buscar nas ${NM4[j]}: o ${W[j]+1} vira ${W[j]}, os zeros viram 9 e fica ${W[k]}.`:`${w0} − ${bk}: não dá! Empreste 1 das ${NM4[j]}: ela vale 10 aqui e fica ${W[k]}.`;
        passos.push(P(fala,5000,async(ctx,R)=>{
          dRealce(R.row,k,true);await esperar(ctx,300);
          for(let c=j;c>k;c--){R.ca[c].classList.add("pm-risc");dVum(R,R.row,c,c===j?nj:9);await dParte(ctx,R,R.row,c,j-k>3?450:700)}
          R.ca[k].classList.add("pm-risc");dVum(R,R.row,k,nk);dizer(ctx,`${w0} → ${w0+10}`);await esperar(ctx,j-k>3?100:400);dRealce(R.row,k,false)}));
      }
      const r=W[k]-bk,topo=W[k],somb=k>=sr.length;
      passos.push(P(`${cap4(NM4[k])}: ${topo} − ${bk} = ${r}.${somb?" Zero à esquerda não se escreve.":""}`,4500,async(ctx,R)=>{
        dRealce(R.row,k,true);dContaRealce(R,k,true);await esperar(ctx,400);if(bk>0)await dTira(ctx,R,R.row,k,bk);
        if(!somb)dDigC(R,R.row,k,r);dContaRealce(R,k,false);dizer(ctx,`${topo} − ${bk} = ${r}`);await esperar(ctx,700);dRealce(R.row,k,false)}));
    }
    passos.push(P(`O resultado é ${res}! Para conferir: ${res} + ${b} = ${a}.`,4000,async(ctx,R)=>{glowRes(R);dizer(ctx,`${a} − ${b} = ${res}`);await esperar(ctx,2000)}));
    return{montar:ctx=>{const box=novaCena(ctx,300,332);dLegenda(ctx);return{box,row:dLinha(cols,CASA_TOP)}},passos};
  },
  /* ---------- 25, 38, 75: propriedades da adição na fita (barra de partes e todo), com a regra e o porquê ---------- */
  propriedades4(a,b,c){
    const r=a+b,m=a+c,tot=a+b+c,passos=[],W=300,H=200,Y=44;
    const mostrar=(R,txt)=>{resSub(R,txt,5,Y+112,290);glowRes(R)};
    passos.push(P(`${a} maçãs mais ${b} maçãs: juntando, ficam ${r}. Isso é adicionar: ${a} + ${b} = ${r}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:a,c:"a"},{n:b,c:"b"}],r,Y);await esperar(ctx,700);
      const ch=chaveFita(R,f,0,1,String(r),Y+46);mostrar(R,`${a} + ${b} = ${r}`);dizer(ctx,`${a} + ${b} = ${r}`);await esperar(ctx,1500)},{"adicionar":"juntar quantidades: o resultado é a soma"}));
    passos.push(P(`Se das ${r} maçãs eu tirar as ${b} que juntei, voltam as ${a}: ${r} − ${b} = ${a}. Subtrair desfaz somar!`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:a,c:"a"},{n:b,c:"b"}],r,Y,true);chaveFita(R,f,0,1,String(r),Y+46);
      const t=criar(R.box,`tira ${b}`,"pm-txt pm-pop",f.xs[1],Y-30,f.ws[1],22);await esperar(ctx,900);
      f.els[1].classList.add("pm-sumir");await esperar(ctx,700);chaveFita(R,f,0,0,String(a),Y+80);mostrar(R,`${r} − ${b} = ${a}`);dizer(ctx,`${r} − ${b} = ${a}`);await esperar(ctx,1400)},{"operações inversas":"uma desfaz a outra: a + b = c e c − b = a"}));
    passos.push(P(`Juntar ${b} com ${a} dá as mesmas ${r} maçãs: só mudou a ordem. Por isso a ordem das parcelas não importa.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:a,c:"a"},{n:b,c:"b"}],r,Y,true);chaveFita(R,f,0,1,String(r),Y+46);await esperar(ctx,700);
      await voarVarios(ctx,[[f.els[0],f.xs[0]+f.ws[1],Y],[f.els[1],f.xs[0],Y]],1300,0);mostrar(R,`${b} + ${a} = ${r}`);dizer(ctx,`${b} + ${a} = ${r}`);await esperar(ctx,1200)},{"propriedade comutativa":"trocar a ordem das parcelas não muda o resultado"}));
    passos.push(P(`Com três parcelas, escolhemos quais juntar primeiro. As maçãs são as mesmas, então o total ${tot} não muda.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:a,c:"a"},{n:b,c:"b"},{n:c,c:"c"}],tot,Y,true);await esperar(ctx,500);
      const c1=chaveFita(R,f,0,1,`${a} + ${b} = ${r}`,Y+46);await esperar(ctx,1200);c1.forEach(e=>e.remove());
      chaveFita(R,f,1,2,`${b} + ${c} = ${b+c}`,Y+46);mostrar(R,`(${a} + ${b}) + ${c} = ${a} + (${b} + ${c}) = ${tot}`);dizer(ctx,`${tot}`);await esperar(ctx,1300)},{"propriedade associativa":"o agrupamento das parcelas não muda o total"}));
    passos.push(P(`Juntando ${a} + ${c} dá ${m}, um número redondo e fácil de somar! A ordem não muda o total.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:a,c:"a"},{n:b,c:"b"},{n:c,c:"c"}],tot,Y,true);await esperar(ctx,600);
      await voarVarios(ctx,[[f.els[1],f.xs[0]+f.ws[0]+f.ws[2],Y],[f.els[2],f.xs[0]+f.ws[0],Y]],1300,0);
      chaveFita(R,{xs:[f.xs[0],f.xs[0]+f.ws[0]],ws:[f.ws[0],f.ws[2]]},0,1,`${a} + ${c} = ${m}`,Y+46);mostrar(R,`${a} + ${c} = ${m}`);dizer(ctx,`${a} + ${c} = ${m}`);await esperar(ctx,1300)}));
    passos.push(P(`Agora ${m} + ${b} = ${tot}. O total é o mesmo, qualquer que seja a ordem em que somamos!`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:m,c:"m"},{n:b,c:"b"}],tot,Y);await esperar(ctx,700);chaveFita(R,f,0,1,String(tot),Y+46);mostrar(R,`${m} + ${b} = ${tot}`);dizer(ctx,`${m} + ${b} = ${tot}`);await esperar(ctx,1500)}));
    passos.push(P(`E se faltar um número? ☐ + ${b} = ${r}. Use a inversa: ☐ = ${r} − ${b} = ${a}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";const f=fita(R,[{n:a,c:"q",t:"☐"},{n:b,c:"b"}],r,Y);await esperar(ctx,700);chaveFita(R,f,0,1,String(r),Y+46);await esperar(ctx,600);
      f.els[0].textContent=String(a);f.els[0].classList.remove("pm-sgq");f.els[0].classList.add("pm-sga","pm-pop");mostrar(R,`☐ + ${b} = ${r} → ☐ = ${a}`);dizer(ctx,`☐ = ${r} − ${b} = ${a}`);await esperar(ctx,1300)},{"valor desconhecido":"o número que falta, que descobrimos com a operação inversa"}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);semLegenda(ctx);return{box}},passos};
  }
});
