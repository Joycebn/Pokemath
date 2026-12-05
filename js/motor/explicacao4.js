/* Explicações animadas do 4º ano — Lote A, agora com MATERIAL DOURADO (veja js/motor/dourado4.js). Estendem o ROT de js/motor/explicacao.js (mesmos auxiliares: P, criar, voarVarios, …).
   - posicional4(n): números até 99999 — cada algarismo vira peças (bloco grande, cubo, placa, barra, cubinho) na sua casa; 10 peças de uma casa = 1 da casa seguinte.
   - comparar4(a, b): os dois números em peças, uma linha em cima da outra; as casas iguais são riscadas, da maior para a menor, até achar a diferente.
   - somaN(a, b): as peças dos dois números se juntam por casa; 10 peças viram 1 da casa seguinte (o “vai um”).
   - subN(a, b): monta o número em peças; quando falta, 1 peça da casa seguinte se parte em 10 (o “empréstimo”, inclusive pelos zeros); depois tira as peças.
   - propriedades4(a, b, c): cada conta aparece em grupos de peças (inversa, comutativa, associativa e valor desconhecido).
   Os números e as contas continuam aparecendo em cada passo. Cada passo dura de 3 a 5 s, com uma ação por vez. */
const NM4=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar"],AB4=["U","D","C","UM","DM"];
const cap4=s=>s[0].toUpperCase()+s.slice(1);
const regra4=(R,t)=>{R.box.querySelectorAll(".pm-regra").forEach(e=>e.remove());return criar(R.box,t,"pm-txt pm-regra pm-pop",0,0,300,36)};
Object.assign(ROT,{
  /* ---------- 47382: casas, valor da posição e decomposição — o Pyri anda de casa em casa, devagar ---------- */
  posicional4(n){
    const s=String(n),L=s.length,W=300,H=356,CTOP=100,PYY=254,VY=284,RESY=318,DY=40,PS=28;
    const kk=i=>L-1-i,cx=i=>dX(L,kk(i))+(DCW-54)/2,gx=k=>dX(L,k)+DCW/2,vals=[...s].map((d,i)=>String(+d*Math.pow(10,kk(i))));
    const ir=(ctx,R,k,t)=>{R.py.dataset.n=String((+R.py.dataset.n||0)+1);R.py.dataset.t=String(t);return voarVarios(ctx,[[R.py,gx(k)-PS/2,PYY]],t,0)};
    const termos=vals.filter(v=>+v>0),ka=L-1,kb=Math.max(0,L-2);
    const passos=[P(`Cada algarismo mora numa casa: ${NM4.slice(0,L).join(", ").replace(/, ([^,]+)$/," e $1")}.`,5000,async(ctx,R)=>{
      regra4(R,"Cada algarismo vale pela casa onde está");dCasas(R,R.row,CTOP,150);await esperar(ctx,600);
      await voarVarios(ctx,R.dig.map((e,i)=>[e,cx(i),DY]),1500,200);
      R.py=criar(R.box,"","pm-pyri pm-pop",gx(0)-PS/2,PYY,PS,PS);R.py.innerHTML=`<img src="${IMG(PYRI_ID)}" alt="">`;await esperar(ctx,500)},
      {"unidade de milhar":"mil unidades (1000)","dezena de milhar":"dez milhares (10000)"})];
    for(let k=0;k<L;k++){const i=L-1-k,d=s[i],q=+d;passos.push(P(`Casa das ${NM4[k]}: o ${d} mora aqui, ${q?dQtd(k,q):"nenhuma peça"}. Ele vale ${vals[i]}${q===0?": não há "+NM4[k]:""}.`,4500,async(ctx,R)=>{
      regra4(R,k===0?"Comece pela casa das unidades":"Cada casa vale 10 vezes a da direita");
      R.row.casas.forEach((c,j)=>dRealce(R.row,j,j===k));await ir(ctx,R,k,550);
      const e=R.dig[i];e.classList.add("pm-dest");await esperar(ctx,300);
      const l=dNasceLista(R,R.row,Array.from({length:k+1},(_,j)=>j===k?q:0),{x:gx(k)-6,y:DY+40});await voarVarios(ctx,l,1100,120);
      e.classList.remove("pm-dest");criar(R.box,vals[i],"pm-txt pm-val pm-pop",dX(L,k)+1,VY,DCW-2,28);dizer(ctx,`${d} ${NM4[k]} = ${vals[i]}`);await esperar(ctx,500)},
      k===0?{"cubinho":"a peça de 1: a unidade","barra":"10 cubinhos juntos: a dezena","placa":"10 barras juntas: a centena"}:undefined))}
    passos.push(P(`O algarismo vale mais quanto mais à esquerda: o ${s[0]} vale ${vals[0]}, mas o ${s[L-2>=0?1:0]} vale só ${vals[L-2>=0?1:0]}.`,4500,async(ctx,R)=>{
      regra4(R,"Mais à esquerda, maior o valor");R.row.casas.forEach((c,j)=>dRealce(R.row,j,j===ka));await esperar(ctx,500);
      criar(R.box,`${s[0]} × ${Math.pow(10,ka)} = ${vals[0]}`,"pm-txt pm-res pm-pop",5,RESY,290,30);await esperar(ctx,1200);
      R.row.casas.forEach((c,j)=>dRealce(R.row,j,j===kb));await ir(ctx,R,kb,600);
      R.box.querySelectorAll(".pm-res").forEach(e=>e.remove());criar(R.box,`${s[0]} × ${Math.pow(10,ka)} = ${vals[0]}  ·  ${s[L-2>=0?1:0]} × ${Math.pow(10,kb)} = ${vals[L-2>=0?1:0]}`,"pm-txt pm-res pm-pop",5,RESY,290,30);glowRes(R);dizer(ctx,"cada casa tem o seu valor");await esperar(ctx,800)}));
    passos.push(P(`Juntando os valores de cada casa: ${n} = ${termos.join(" + ")}.`,5000,async(ctx,R)=>{
      regra4(R,"O número é a soma dos valores das casas");R.box.querySelectorAll(".pm-res").forEach(e=>e.remove());R.row.casas.forEach((c,j)=>dRealce(R.row,j,false));
      const ord=[...R.box.querySelectorAll(".pm-val")].filter(e=>+e.textContent>0).sort((u,v)=>u._x-v._x),tw=t=>t.length*11+10,GP=24,tot=ord.reduce((a,e)=>a+tw(e.textContent),0)+(ord.length-1)*GP;let xx=(W-tot)/2;const alvo=ord.map(e=>{const a=xx;xx+=tw(e.textContent)+GP;return a});
      R.box.querySelectorAll(".pm-val").forEach(e=>{if(!(+e.textContent>0))e.remove()});
      ord.forEach(e=>{e.style.width=tw(e.textContent)+"px"});dizer(ctx,"somando os valores");
      await voarVarios(ctx,ord.map((e,j)=>[e,alvo[j],RESY-30]),1500,150);
      ord.forEach((e,j)=>{if(j<ord.length-1)criar(R.box,"+","pm-txt pm-pop",alvo[j]+tw(e.textContent)+(GP-14)/2,RESY-30,14,28)});await esperar(ctx,500);
      criar(R.box,`${n} = ${termos.join(" + ")}`,"pm-txt pm-res pm-pop",5,RESY+6,290,30);glowRes(R);await esperar(ctx,1000)}));
    passos.push(P("Dez cubinhos formam 1 barra. Dez barras formam 1 placa. Dez de uma casa viram 1 da casa seguinte.",5000,async(ctx,R)=>{
      regra4(R,"10 de uma casa = 1 da casa seguinte");
      const t=R.row.pc.flat();t.forEach(x=>x.classList.add("pm-sumir"));R.box.querySelectorAll(".pm-val,.pm-res,.pm-txt:not(.pm-regra)").forEach(e=>e.classList.add("pm-sumir"));await esperar(ctx,500);
      t.forEach(x=>x.remove());R.box.querySelectorAll(".pm-val,.pm-res,.pm-txt:not(.pm-regra)").forEach(e=>e.remove());R.row.pc.forEach(a=>a.length=0);
      await ir(ctx,R,0,500);
      const l=dNasceLista(R,R.row,[10],{x:gx(0)-6,y:DY+40});await voarVarios(ctx,l,900,30);await esperar(ctx,200);
      await dAgrupa(ctx,R,R.row,0,900,200);dizer(ctx,"10 cubinhos = 1 barra");await esperar(ctx,500)}));
    passos.push(P("Guarde: a casa dá o nome, o valor muda com a posição e o número é a soma dos valores.",4500,async(ctx,R)=>{
      regra4(R,"As 3 ideias para guardar");R.box.querySelectorAll(".pm-pc,.pm-casa,.pm-d,.pm-pyri").forEach(e=>e.remove());R.row.pc.forEach(a=>a.length=0);
      [`Casa: onde o algarismo mora`,`Valor da posição: ${s[0]} × ${Math.pow(10,ka)} = ${vals[0]}`,`Soma: ${n} = ${termos.join(" + ")}`].forEach((t,i)=>{const e=criar(R.box,t,"pm-txt pm-pill pm-pop",5,64+i*54,290,40);e.style.fontSize=t.length>40?".74rem":".86rem"});
      dizer(ctx,"Guarde as 3 ideias!");await esperar(ctx,2500)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H),R={box,dig:[],row:dLinha(L,CTOP+4)};dLegenda(ctx);[...s].forEach((d,i)=>R.dig.push(criar(box,d,"pm-d "+DCOR[kk(i)],cx(i),-70)));return R},passos};
  },
  /* ---------- 35420 × 35240: comparar casa por casa, da maior para a menor, com as peças ---------- */
  comparar4(a,b){
    const sa=String(a),sb=String(b),L=Math.max(sa.length,sb.length),kk=i=>L-1-i,W=300,H=360,T1=74,T2=206,Y1=140,Y2=272,YS=178,PYY=34,PS=30,passos=[];
    const dg=(s,k)=>+(s[s.length-1-k]||0);let dif=0;while(dif<L-1&&sa[dif]===sb[dif])dif++;
    const sinal=a>b?">":a<b?"<":"=",maior=Math.max(a,b),c3=Math.min(a,b)-260;
    const col=(R,k)=>[...R.A.pc[k],...R.B.pc[k],R.dA[k],R.dB[k]];
    const gx=(l,k)=>dX(l,k)+DCW/2;
    const ir=(ctx,R,l,k,t)=>{R.py.dataset.n=String((+R.py.dataset.n||0)+1);R.py.dataset.t=String(t);return voarVarios(ctx,[[R.py,gx(l,k)-PS/2,PYY]],t,0)};
    const limpar=R=>[...R.box.children].filter(e=>!e.classList.contains("pm-pyri")).forEach(e=>e.remove());
    passos.push(P(`Vamos comparar ${a} e ${b}. Cada número é feito de peças do material dourado.`,4500,async(ctx,R)=>{
      regra4(R,"Compare da esquerda para a direita");dCasas(R,R.A,66,262);R.B.casas=R.A.casas;await esperar(ctx,500);
      const l=[...dNasceLista(R,R.A,Array.from({length:L},(_,k)=>dg(sa,k)),null),...dNasceLista(R,R.B,Array.from({length:L},(_,k)=>dg(sb,k)),null)];
      await voarVarios(ctx,l,1200,25);
      for(let k=0;k<L;k++){R.dA[k]=criar(R.box,String(dg(sa,k)),"pm-d pm-mini "+DCOR[k]+" pm-pop",dX(L,k)+(DCW-54)/2,Y1);R.dB[k]=criar(R.box,String(dg(sb,k)),"pm-d pm-mini "+DCOR[k]+" pm-pop",dX(L,k)+(DCW-54)/2,Y2)}
      R.py=criar(R.box,"","pm-pyri pm-pop",gx(L,kk(0))-PS/2,PYY,PS,PS);R.py.innerHTML=`<img src="${IMG(PYRI_ID)}" alt="">`;
      await esperar(ctx,500)},{comparar:"descobrir qual número é maior ou menor"}));
    for(let i=0;i<=dif;i++){const k=kk(i),x0=dg(sa,k),y0=dg(sb,k),igual=x0===y0,s=igual?"=":(x0>y0?">":"<");
      passos.push(P(igual?`Casa das ${NM4[k]}: ${dQtd(k,x0)} e ${dQtd(k,y0)}. ${i===0?"São iguais, então passamos para a próxima casa.":"Iguais de novo: ainda não dá para decidir."}`:`Casa das ${NM4[k]}: ${dQtd(k,x0)} e ${dQtd(k,y0)}. Achamos a primeira casa diferente! ${x0} é ${x0>y0?"maior":"menor"} que ${y0}.`,4500,async(ctx,R)=>{
        regra4(R,igual?"Casas iguais: passe para a próxima":"A primeira casa diferente decide");
        R.A.casas.forEach((c,j)=>dRealce(R.A,j,j===k));await ir(ctx,R,L,k,550);
        if(igual)col(R,k).forEach(e=>e.classList.add("pm-risc"));else col(R,k).forEach(e=>e.classList.add(e._k!=null?"pm-hl":"pm-glow"))
        const m=criar(R.box,s,"pm-op pm-pop",dX(L,k)+(DCW-54)/2,YS,54,26);m.style.fontSize="1.6rem";R.sims.push(m);dizer(ctx,`${x0} ${s} ${y0}`);await esperar(ctx,igual?900:1400)}))}
    passos.push(P(`Então ${a} ${sinal} ${b}: a primeira casa diferente decide. O maior número é ${maior}!`,4500,async(ctx,R)=>{
      limpar(R);regra4(R,"A primeira casa diferente decide");
      criar(R.box,String(a),"pm-d cn pm-pop",8,100,120,52);criar(R.box,String(b),"pm-d cn pm-pop",172,100,120,52);await esperar(ctx,600);
      const sg=criar(R.box,sinal,"pm-d cn pm-op pm-sinal",125,-50,50,52);await voarVarios(ctx,[[sg,125,100]],1100,0);
      criar(R.box,`${a} ${sinal} ${b}`,"pm-txt pm-res pm-pop",5,176,290,34);glowRes(R);dizer(ctx,"o maior vence");
      criar(R.box,"a boca do sinal abre para o número maior","pm-txt pm-cap pm-pop",5,222,290,22);await esperar(ctx,1400)}));
    passos.push(P("Outro exemplo: 4087 e 4807. Casas iguais passam; nas centenas, 0 é menor que 8. Então 4087 < 4807.",5000,async(ctx,R)=>{
      limpar(R);regra4(R,"Mesma ideia, casa por casa");
      const rw=dLinha(4,0);dCasas(R,rw,66,150);const U1=84,U2=160;
      const dd=[...("4087")].map((d,i)=>criar(R.box,d,"pm-d pm-mini "+DCOR[3-i]+" pm-pop",dX(4,3-i)+(DCW-54)/2,U1)),ee=[...("4807")].map((d,i)=>criar(R.box,d,"pm-d pm-mini "+DCOR[3-i]+" pm-pop",dX(4,3-i)+(DCW-54)/2,U2));
      await ir(ctx,R,4,3,600);rw.casas.forEach((c,j)=>dRealce(rw,j,j===3));dd[0].classList.add("pm-risc");ee[0].classList.add("pm-risc");
      const m1=criar(R.box,"=","pm-op pm-pop",dX(4,3)+(DCW-54)/2,122,54,26);m1.style.fontSize="1.6rem";await esperar(ctx,300);
      await ir(ctx,R,4,2,600);rw.casas.forEach((c,j)=>dRealce(rw,j,j===2));dd[1].classList.add("pm-glow");ee[1].classList.add("pm-glow");
      const m2=criar(R.box,"<","pm-op pm-pop",dX(4,2)+(DCW-54)/2,122,54,26);m2.style.fontSize="1.6rem";
      criar(R.box,"4087 < 4807","pm-txt pm-res pm-pop",5,228,290,34);glowRes(R);dizer(ctx,"0 < 8");await esperar(ctx,500)}));
    passos.push(P(`Para ordenar, comparamos dois a dois e colocamos do menor para o maior: ${c3} < ${Math.min(a,b)} < ${maior}.`,5000,async(ctx,R)=>{
      limpar(R);regra4(R,"Ordenar: do menor para o maior");
      const lista=[a,c3,b],ys=[56,112,168],tk=lista.map((v,i)=>criar(R.box,String(v),"pm-d cn pm-ord pm-pop",95,ys[i],110,44));
      await esperar(ctx,300);await voarVarios(ctx,[[R.py,30,98]],600,0);R.py.dataset.n=String((+R.py.dataset.n||0)+1);R.py.dataset.t="600";
      await voarVarios(ctx,[[R.py,30,154]],600,0);R.py.dataset.n=String((+R.py.dataset.n||0)+1);
      const ord=[...lista].sort((u,v)=>u-v);await voarVarios(ctx,tk.map((e,i)=>[e,95,ys[ord.indexOf(lista[i])]]),1100,100);
      ["menor","do meio","maior"].forEach((t,i)=>criar(R.box,t,"pm-txt pm-cap pm-pop",212,ys[i]+12,80,20));
      criar(R.box,`${ord.join(" < ")}`,"pm-txt pm-res pm-pop",5,226,290,34);glowRes(R);dizer(ctx,"do menor para o maior");await esperar(ctx,400)}));
    passos.push(P("Guarde: comece pela esquerda, as casas iguais passam e a primeira diferente decide.",4500,async(ctx,R)=>{
      limpar(R);R.py.remove();regra4(R,"As 3 ideias para guardar");
      ["Comece pela casa da esquerda","Casas iguais: passe para a próxima","A primeira diferente decide quem é maior"].forEach((t,i)=>criar(R.box,t,"pm-txt pm-pill pm-pop",5,64+i*54,290,40).style.fontSize=".86rem");
      dizer(ctx,"Guarde as 3 ideias!");await esperar(ctx,2500)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);dLegenda(ctx);return{box,A:dLinha(L,T1,true),B:dLinha(L,T2,true),dA:[],dB:[],sims:[]}},passos};
  },
  /* ---------- 4829 + 3476: as peças se juntam e 10 viram 1 — o Pyri anda da direita para a esquerda, coluna por coluna ---------- */
  somaN(a,b){
    const res=a+b,sr=String(res),cols=Math.max(String(a).length,String(b).length,sr.length),info=[],PS=30,PYY=38;let c=0;
    for(let k=0;k<cols;k++){const da=digitoDe(a,k),db=digitoDe(b,k),t=(da||0)+(db||0)+c;info.push({k,da,db,c,t,w:t%10,nc:t>9?1:0});c=t>9?1:0}
    const regraS=(R,t)=>{R.top.querySelectorAll(".pm-regra").forEach(e=>e.remove());return criar(R.top,t,"pm-txt pm-regra pm-pop",0,0,300,36)};
    const ir=(ctx,R,k,t)=>{R.py.dataset.n=String((+R.py.dataset.n||0)+1);R.py.dataset.t=String(t);return voarVarios(ctx,[[R.py,dX(cols,k)+DCW/2-PS/2,PYY]],t,0)};
    const passos=[P(`Vamos somar ${a} + ${b}: a conta em números e o material dourado juntos, casa por casa.`,4500,async(ctx,R)=>{
      regraS(R,"Some da direita para a esquerda");
      dContaBase(R,R.row,a,b,"+");await esperar(ctx,600);dCasas(R,R.row,CASA_Y,CASA_H);await esperar(ctx,300);
      await voarVarios(ctx,dNasceLista(R,R.row,info.map(f=>(f.da||0)+(f.db||0)),null),1200,25);
      R.py=criar(R.top,"","pm-pyri pm-pop",dX(cols,0)+DCW/2-PS/2,PYY,PS,PS);R.py.innerHTML=`<img src="${IMG(PYRI_ID)}" alt="">`;await esperar(ctx,500)},{"vai um":"quando a coluna passa de 9, 10 peças viram 1 da casa da esquerda"})];
    info.forEach(f=>{
      if(f.da==null&&f.db==null&&f.c===0)return;
      const so=f.da==null&&f.db==null,soma=`${cap4(NM4[f.k])}: ${f.da||0} + ${f.db||0}${f.c?" + 1 que veio":""} = ${f.t}.`,troca=`Dez ${DNP[f.k]} formam 1 ${DN1[f.k+1]}: escreve ${f.w} e vai 1.`;
      const escreve=async(ctx,R)=>{R.rd=R.rd||[];if(f.nc){await dAgrupa(ctx,R,R.row,f.k,1000,300);dVum(R,R.row,f.k+1,1)}
        R.rd[f.k]=dDigC(R,R.row,f.k,f.w);dContaRealce(R,f.k,false);dizer(ctx,so?"1":`${f.da||0} + ${f.db||0}${f.c?" + 1":""} = ${f.t}`);await esperar(ctx,700);dRealce(R.row,f.k,false)};
      const olha=async(ctx,R)=>{regraS(R,f.k===0?"Comece pelas unidades":"Some a casa e o que veio");dRealce(R.row,f.k,true);dContaRealce(R,f.k,true);await ir(ctx,R,f.k,650);await esperar(ctx,500)};
      if(so){passos.push(P(`Sobrou 1 ${DN1[f.k]} que veio: ele fica nas ${NM4[f.k]}. Escreve 1.`,4500,async(ctx,R)=>{await olha(ctx,R);await escreve(ctx,R)}));return}
      if(f.k===0&&f.nc){
        passos.push(P(`${soma} Não cabe numa casa só!`,4000,async(ctx,R)=>{await olha(ctx,R);dizer(ctx,`${f.da} + ${f.db} = ${f.t}`);await esperar(ctx,900)}));
        passos.push(P(troca,4500,async(ctx,R)=>{regraS(R,"10 peças viram 1 da casa da esquerda");dRealce(R.row,f.k,true);dContaRealce(R,f.k,true);await esperar(ctx,300);await escreve(ctx,R)}));
        return}
      passos.push(P(`${soma}${f.nc?" "+troca:` Escreve ${f.w}.`}`,4500,async(ctx,R)=>{await olha(ctx,R);await escreve(ctx,R)}));
    });
    const lim=R=>{R.box.querySelectorAll(".pm-pc,.pm-casa,.pm-vum,.pm-legenda").forEach(e=>e.remove());R.row.pc.forEach(a=>a.length=0)};
    passos.push(P(`O resultado é ${res}: ${[...sr].map((d,i)=>`${d} ${NM4[sr.length-1-i]}`).join(", ").replace(/, ([^,]+)$/," e $1")}.`,4500,async(ctx,R)=>{
      regraS(R,"Leia o resultado da esquerda para a direita");glowRes(R);
      for(let k=sr.length-1;k>=0;k--){await ir(ctx,R,k,500);const e=R.rd&&R.rd[k];if(e)e.classList.add("pm-dest");await esperar(ctx,250);if(e)e.classList.remove("pm-dest")}
      dizer(ctx,`${a} + ${b} = ${res}`);await esperar(ctx,300)}));
    passos.push(P(`Para conferir: ${res} − ${b} tem que voltar a ${a}. Subtrair desfaz somar.`,4500,async(ctx,R)=>{
      regraS(R,"Subtrair desfaz somar");R.box.querySelectorAll(".pm-pc,.pm-casa,.pm-vum").forEach(e=>e.classList.add("pm-sumir"));await esperar(ctx,500);lim(R);
      criar(R.box,`${res} − ${b} = ${a}`,"pm-txt pm-inv pm-pop",5,150,290,44).style.fontSize="1.4rem";dizer(ctx,`${res} − ${b} = ${a}`);await esperar(ctx,1500)}));
    passos.push(P("Guarde: some da direita para a esquerda, 10 peças viram 1 da casa ao lado e a subtração confere.",4500,async(ctx,R)=>{
      regraS(R,"As 3 ideias para guardar");R.py.remove();[...R.box.children].forEach(e=>e.remove());
      ["Some da direita para a esquerda","10 peças viram 1 da casa da esquerda (vai um)","Para conferir: subtrair desfaz somar"].forEach((t,i)=>criar(R.box,t,"pm-txt pm-pill pm-pop",5,30+i*68,290,54).style.fontSize=".86rem");
      dizer(ctx,"Guarde as 3 ideias!");await esperar(ctx,2500)}));
    return{montar:ctx=>{const top=novaCena(ctx,300,402),box=document.createElement("div");box.style.cssText="position:absolute;left:0;top:70px;width:300px;height:332px";top.append(box);dLegenda(ctx);return{top,box,row:dLinha(cols,CASA_TOP)}},passos};
  },
  /* ---------- 5003 − 1468: 1 peça se parte em 10 (inclusive pelos zeros) — o Pyri anda da direita para a esquerda ---------- */
  subN(a,b){
    const res=a-b,sr=String(res),cols=Math.max(String(a).length,String(b).length),W=Array.from({length:cols},(_,k)=>digitoDe(a,k)||0),Bd=Array.from({length:cols},(_,k)=>digitoDe(b,k)||0),passos=[],W0=W.slice(),PS=30,PYY=38;
    const regraS=(R,t)=>{R.top.querySelectorAll(".pm-regra").forEach(e=>e.remove());return criar(R.top,t,"pm-txt pm-regra pm-pop",0,0,300,36)};
    const ir=(ctx,R,k,t)=>{R.py.dataset.n=String((+R.py.dataset.n||0)+1);R.py.dataset.t=String(t);return voarVarios(ctx,[[R.py,dX(cols,k)+DCW/2-PS/2,PYY]],t,0)};
    passos.push(P(`Vamos calcular ${a} − ${b}: montamos ${a} com as peças e vamos tirar ${b}, olhando a conta em números.`,4500,async(ctx,R)=>{
      regraS(R,"Subtraia da direita para a esquerda");
      dContaBase(R,R.row,a,b,"−");await esperar(ctx,600);dCasas(R,R.row,CASA_Y,CASA_H);await esperar(ctx,300);
      await voarVarios(ctx,dNasceLista(R,R.row,W0,null),1200,40);
      R.py=criar(R.top,"","pm-pyri pm-pop",dX(cols,0)+DCW/2-PS/2,PYY,PS,PS);R.py.innerHTML=`<img src="${IMG(PYRI_ID)}" alt="">`;await esperar(ctx,500)},{"empréstimo":"quando falta, 1 peça da casa da esquerda se parte em 10 peças da casa da direita"}));
    for(let k=0;k<cols;k++){
      const w0=W[k],bk=Bd[k];
      if(w0<bk){
        let j=k+1;const meio=[];while(j<cols&&W[j]===0){meio.push(j);j++}
        W[j]-=1;meio.forEach(m=>{W[m]=9});W[k]=w0+10;const nj=W[j],nk=W[k];
        passos.push(P(`${cap4(NM4[k])}: ${w0} − ${bk}: não dá! Tenho só ${w0} e preciso tirar ${bk}.`,4000,async(ctx,R)=>{
          regraS(R,"Se faltar, peça emprestado à casa da esquerda");dRealce(R.row,k,true);dContaRealce(R,k,true);await ir(ctx,R,k,650);dizer(ctx,`${w0} − ${bk}: não dá`);await esperar(ctx,900)}));
        meio.forEach(m=>passos.push(P(`${cap4(NM4[m])}: o 0 não tem de onde emprestar. Vamos olhar a casa ao lado.`,4000,async(ctx,R)=>{
          regraS(R,"Não dá para emprestar de um zero");dRealce(R.row,k,false);dRealce(R.row,m,true);await ir(ctx,R,m,650);dizer(ctx,"0: não tem para emprestar");await esperar(ctx,900);dRealce(R.row,m,false)})));
        const fala=meio.length?`Nas ${NM4[j]} tem ${nj+1}: empresta 1, vira ${nj}. Os zeros viram 9 e as ${NM4[k]} ficam com ${nk}.`:`Empreste 1 das ${NM4[j]} (de ${nj+1} vira ${nj}): ela vale 10 aqui e fica ${nk}.`;
        passos.push(P(fala,5000,async(ctx,R)=>{
          regraS(R,"1 peça da esquerda vale 10 peças daqui");dRealce(R.row,k,false);await ir(ctx,R,j,650);dRealce(R.row,j,true);await esperar(ctx,300);
          for(let c=j;c>k;c--){R.ca[c].classList.add("pm-risc");dVum(R,R.row,c,c===j?nj:9);await dParte(ctx,R,R.row,c,j-k>3?450:700)}
          R.ca[k].classList.add("pm-risc");dVum(R,R.row,k,nk);dizer(ctx,`${w0} → ${w0+10}`);await esperar(ctx,j-k>3?100:400);dRealce(R.row,j,false)}));
      }
      const r=W[k]-bk,topo=W[k],somb=k>=sr.length;
      passos.push(P(`${cap4(NM4[k])}: ${topo} − ${bk} = ${r}.${somb?" Zero à esquerda não se escreve.":""}`,4500,async(ctx,R)=>{
        regraS(R,"Tire as peças e escreva o que sobrou");dRealce(R.row,k,true);dContaRealce(R,k,true);await ir(ctx,R,k,650);await esperar(ctx,300);if(bk>0)await dTira(ctx,R,R.row,k,bk);
        R.rd=R.rd||[];if(!somb)R.rd[k]=dDigC(R,R.row,k,r);dContaRealce(R,k,false);dizer(ctx,`${topo} − ${bk} = ${r}`);await esperar(ctx,500);dRealce(R.row,k,false)}));
    }
    passos.push(P(`O resultado é ${res}: ${[...sr].map((d,i)=>`${d} ${NM4[sr.length-1-i]}`).join(", ").replace(/, ([^,]+)$/," e $1")}.`,4500,async(ctx,R)=>{
      regraS(R,"Leia o resultado da esquerda para a direita");glowRes(R);
      for(let k=sr.length-1;k>=0;k--){await ir(ctx,R,k,500);const e=R.rd&&R.rd[k];if(e)e.classList.add("pm-dest");await esperar(ctx,250);if(e)e.classList.remove("pm-dest")}
      dizer(ctx,`${a} − ${b} = ${res}`);await esperar(ctx,300)}));
    passos.push(P(`Para conferir: ${res} + ${b} tem que dar ${a}. Somar desfaz subtrair.`,4500,async(ctx,R)=>{
      regraS(R,"Somar desfaz subtrair");R.box.querySelectorAll(".pm-pc,.pm-casa,.pm-vum").forEach(e=>e.classList.add("pm-sumir"));await esperar(ctx,500);
      R.box.querySelectorAll(".pm-pc,.pm-casa,.pm-vum,.pm-legenda").forEach(e=>e.remove());R.row.pc.forEach(q=>q.length=0);
      criar(R.box,`${res} + ${b} = ${a}`,"pm-txt pm-inv pm-pop",5,150,290,44).style.fontSize="1.4rem";dizer(ctx,`${res} + ${b} = ${a}`);await esperar(ctx,1500)}));
    passos.push(P("Guarde: subtraia da direita para a esquerda, se faltar empreste 1 da casa ao lado e confira somando.",4500,async(ctx,R)=>{
      regraS(R,"As 3 ideias para guardar");R.py.remove();[...R.box.children].forEach(e=>e.remove());
      ["Subtraia da direita para a esquerda","Se faltar, empreste 1 da casa da esquerda: ela vale 10","Para conferir: somar desfaz subtrair"].forEach((t,i)=>criar(R.box,t,"pm-txt pm-pill pm-pop",5,30+i*68,290,54).style.fontSize=".86rem");
      dizer(ctx,"Guarde as 3 ideias!");await esperar(ctx,2500)}));
    return{montar:ctx=>{const top=novaCena(ctx,300,402),box=document.createElement("div");box.style.cssText="position:absolute;left:0;top:70px;width:300px;height:332px";top.append(box);dLegenda(ctx);return{top,box,row:dLinha(cols,CASA_TOP)}},passos};
  },
  /* ---------- 25, 38, 75: propriedades da adição só com números: cada número voa para o seu lugar, com a regra no alto e o porquê na fala ---------- */
  propriedades4(a,b,c){
    const r=a+b,tot=a+b+c,bc=b+c,ac=a+c,W=300,H=262,passos=[];
    const tw=t=>/^[+−=]$/.test(t)?24:Math.max(2,String(t).length)*17+16;
    const lay=l=>{const g=6,t=l.reduce((s,q)=>s+tw(q),0)+g*(l.length-1);let x=(W-t)/2;return l.map(q=>{const r0=x;x+=tw(q)+g;return r0})};
    const tk=(R,t,x,y,cl)=>{const e=criar(R.box,String(t),"pm-txt pm-tk pm-pop"+(cl?" pm-t"+cl:""),x,y,tw(t),34);return e};
    const linha=(R,l,y,cls)=>{const xs=lay(l);return l.map((t,i)=>tk(R,t,xs[i],y,(cls||[])[i]))};
    const regra=(R,t)=>criar(R.box,t,"pm-txt pm-regra pm-pop",0,0,W,40);
    const cap=(R,t,x,y,w)=>criar(R.box,t,"pm-txt pm-cap pm-pop",x,y,w||70,18);
    const colch=(R,xa,xb,y,t)=>{const e=criar(R.box,"","pm-colch pm-pop",xa,y,xb-xa,8);const l=criar(R.box,t,"pm-txt pm-cap pm-pop",xa-10,y+10,xb-xa+20,18);return[e,l]};
    const res=(R,t,y)=>{R.box.querySelectorAll(".pm-res").forEach(e=>e.remove());const e=criar(R.box,t,"pm-txt pm-res pm-pop",5,y,290,36);e.style.fontSize=t.length>34?".82rem":".95rem";glowRes(R);return e};
    const fim=(e)=>e.forEach(q=>q.remove());
    passos.push(P(`Somar é juntar: as parcelas ${a} e ${b} formam a soma ${r}. Escrevemos ${a} + ${b} = ${r}.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"Adição: parcela + parcela = soma");const t=linha(R,[a,"+",b,"=",r],96,["a","","b","","r"]);
      await esperar(ctx,600);cap(R,"parcela",t[0]._x-8,134,tw(a)+16);cap(R,"parcela",t[2]._x-8,134,tw(b)+16);cap(R,"soma",t[4]._x-8,134,tw(r)+16);
      res(R,`${a} + ${b} = ${r}`,180);dizer(ctx,`${a} + ${b} = ${r}`);await esperar(ctx,2400)},{"parcelas":"os números que somamos","soma":"o resultado de juntar as parcelas"}));
    passos.push(P(`Inversa: o ${b} passa para o outro lado do = e o sinal troca, + vira −. Subtrair desfaz somar: ${r} − ${b} = ${a}.`,5000,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"Inversa: subtrair desfaz somar");const t=linha(R,[a,"+",b,"=",r],96,["a","","b","","r"]);await esperar(ctx,700);
      const fin=lay([a,"=",r,"−",b]);
      await voarVarios(ctx,[[t[3],fin[1],96],[t[4],fin[2],96],[t[1],fin[3],96],[t[2],fin[4],96]],1500,120);
      t[1].textContent="−";t[1].classList.add("pm-pop");cap(R,"o sinal troca",fin[3]-24,134,tw("−")+48);await esperar(ctx,500);
      res(R,`${r} − ${b} = ${a}`,180);dizer(ctx,`${a} = ${r} − ${b}`);await esperar(ctx,1500)},{"operação inversa":"a que desfaz a outra: a subtração desfaz a adição"}));
    passos.push(P(`Trocar a ordem das parcelas não muda a soma: ${a} + ${b} e ${b} + ${a} dão ${r}. É a propriedade comutativa.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"Comutativa: a ordem não muda a soma");linha(R,[a,"+",b,"=",r],70,["a","","b","","r"]);const t=linha(R,[a,"+",b,"=",r],140,["a","","b","","r"]);await esperar(ctx,700);
      const fin=lay([b,"+",a,"=",r]);await voarVarios(ctx,[[t[0],fin[2],140],[t[2],fin[0],140]],1500,0);
      res(R,`${a} + ${b} = ${b} + ${a} = ${r}`,196);dizer(ctx,`${b} + ${a} = ${r}`);await esperar(ctx,1300)},{"propriedade comutativa":"trocar a ordem das parcelas não muda a soma"}));
    passos.push(P(`Associativa: juntar ${a} + ${b} primeiro ou ${b} + ${c} primeiro, o total não muda: dá ${tot} nos dois jeitos.`,5000,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"Associativa: o agrupamento não muda o total");
      const t1=linha(R,[a,"+",b,"+",c],64,["a","","b","","c"]),t2=linha(R,[a,"+",b,"+",c],132,["a","","b","","c"]);await esperar(ctx,500);
      const x1=lay([a,"+",b,"+",c]),b1=colch(R,x1[0],x1[2]+tw(b),100,"junta primeiro"),b2=colch(R,x1[2],x1[4]+tw(c),168,"junta primeiro");await esperar(ctx,800);
      const f1=lay([r,"+",c,"=",tot]),f2=lay([a,"+",bc,"=",tot]);
      await voarVarios(ctx,[[t1[0],f1[0],64],[t1[2],f1[0],64],[t1[3],f1[1],64],[t1[4],f1[2],64],[t2[0],f2[0],132],[t2[1],f2[1],132],[t2[2],f2[2],132],[t2[4],f2[2],132]],1300,0);
      fim([t1[0],t1[2],t1[1],t2[2],t2[4],t2[3]]);fim(b1);fim(b2);
      tk(R,r,f1[0],64,"r");tk(R,bc,f2[2],132,"r");
      tk(R,"=",f1[3],64);tk(R,tot,f1[4],64,"r");tk(R,"=",f2[3],132);tk(R,tot,f2[4],132,"r");
      res(R,`(${a} + ${b}) + ${c} = ${a} + (${b} + ${c}) = ${tot}`,196);dizer(ctx,`${tot}`);await esperar(ctx,900)},{"propriedade associativa":"o agrupamento das parcelas não muda o total"}));
    passos.push(P(`Dá para escolher a ordem mais fácil: ${a} + ${c} = ${ac}, e ${ac} + ${b} = ${tot}. O total é o mesmo!`,5000,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"Agrupar fácil: some os números redondos primeiro");
      const t=linha(R,[a,"+",b,"+",c],96,["a","","b","","c"]);await esperar(ctx,600);
      const o=lay([a,"+",c,"+",b]);await voarVarios(ctx,[[t[2],o[4],96],[t[4],o[2],96]],1200,0);
      const bk=colch(R,o[0],o[2]+tw(c),132,"vira "+ac);await esperar(ctx,500);
      const f=lay([ac,"+",b,"=",tot]);await voarVarios(ctx,[[t[0],f[0],96],[t[4],f[0],96],[t[3],f[1],96],[t[2],f[2],96]],1200,0);
      fim([t[0],t[4],t[1]]);fim(bk);tk(R,ac,f[0],96,"r");tk(R,"=",f[3],96);tk(R,tot,f[4],96,"r");
      res(R,`${a} + ${c} = ${ac} → ${ac} + ${b} = ${tot}`,196);dizer(ctx,`${ac} + ${b} = ${tot}`);await esperar(ctx,800)},{"número redondo":"termina em zero (10, 100…) e é fácil de somar"}));
    passos.push(P(`Valor desconhecido: ☐ + ${b} = ${r}. O ${b} passa para o outro lado, o sinal troca e ☐ = ${r} − ${b} = ${a}.`,5000,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"Valor desconhecido: use a inversa");const t=linha(R,["☐","+",b,"=",r],96,["q","","b","","r"]);await esperar(ctx,700);
      const fin=lay(["☐","=",r,"−",b]);
      await voarVarios(ctx,[[t[3],fin[1],96],[t[4],fin[2],96],[t[1],fin[3],96],[t[2],fin[4],96]],1400,120);
      t[1].textContent="−";t[1].classList.add("pm-pop");await esperar(ctx,500);
      t[0].textContent=String(a);t[0].classList.remove("pm-tq");t[0].classList.add("pm-ta","pm-pop");
      res(R,`☐ + ${b} = ${r} → ☐ = ${a}`,180);dizer(ctx,`☐ = ${r} − ${b} = ${a}`);await esperar(ctx,1500)},{"valor desconhecido":"o número que falta; a inversa ajuda a descobrir"}));
    passos.push(P(`Resumo: somar junta, subtrair desfaz, a ordem e o agrupamento não mudam o total, e a inversa acha o número que falta.`,4500,async(ctx,R)=>{
      R.box.innerHTML="";regra(R,"As 4 ideias para guardar");
      [`Inversa: ${r} − ${b} = ${a}`,`Comutativa: ${a} + ${b} = ${b} + ${a}`,`Associativa: (${a} + ${b}) + ${c} = ${a} + (${b} + ${c})`,`Desconhecido: ☐ + ${b} = ${r} → ☐ = ${a}`].forEach((s,i)=>{const e=criar(R.box,s,"pm-txt pm-pill pm-pop",5,54+i*48,290,34);e.style.fontSize=s.length>38?".78rem":".9rem"});
      dizer(ctx,"Guarde as 4 ideias!");await esperar(ctx,2500)}));
    return{montar:ctx=>{const box=novaCena(ctx,W,H);semLegenda(ctx);return{box}},passos};
  }
});
