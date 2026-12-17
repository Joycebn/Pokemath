/* Explicações do 4º ano — ajustes pela verificação com o livro A Conquista Matemática 4 (v42).
   - multN2(a, b): multiplicação com o 2º fator de DOIS algarismos (livro, U4 p. 106–109), em conta armada de duas linhas:
     24 = 20 + 4 → 1ª linha: a × 4; 2ª linha: a × 20 com "o zerinho guarda a casa"; depois soma das linhas e confere dividindo.
     Cores da Joyce: vermelho = da vez, azul = recém-escrito, cinza = já usado; o vai-um aparece pequeno em cima e some quando a linha acaba.
   - dupla([nomeA, ...argsA], [nomeB, ...argsB]): junta duas explicações na mesma fase (a 1ª sem o resumo final), por exemplo
     a divisão por 1 algarismo (156 ÷ 4) e depois por 2 algarismos (864 ÷ 24). A 2ª parte monta a própria cena quando começa,
     e o estado fica todo em R (o "Anterior" refaz tudo do começo sem esperar). */
Object.assign(ROT,{
  multN2(a,b,sep){
    a=a||36;b=b||24;const N=n=>sep?String(n).replace(/\B(?=(\d{3})+(?!\d))/g," "):String(n);   /* sep: 5º ano escreve 4 000 com espaço entre as classes (v46) */
    const s=String(a),L=s.length,bu=b%10,bt=Math.floor(b/10),l1=a*bu,l2=a*bt*10,tot=a*b,W=300,PS=30,PYY=38,F=F4C(PYY,PS),CW=30,XR=232,passos=[];
    const NCOL=Math.max(String(tot).length,String(l2).length)+1,cx=k=>XR-(k+1)*CW,cc=k=>cx(k)+CW/2,Y0=18,YT=40,YB=76,YL1=112,R1=118,R2=154,YL2=190,RS=196,H=RS+34+64;
    const linha=(m,des)=>{const cols=[];let vai=0;for(let k=0;k<L;k++){const d=+s[L-1-k],p=d*m,t=p+vai,last=k===L-1;cols.push({k:k+des,dk:k,d,p,vai,t,esc:last?String(t):String(t%10),sobe:last?0:Math.floor(t/10)});vai=last?0:Math.floor(t/10)}return cols};
    const C1=linha(bu,0),C2=linha(bt,1);
    const dg=(R,t,x,y,c)=>criar(R.box,t,"pm-ca"+(c?" "+c:""),x,y,CW,34);
    const pinta=(els,c)=>els.forEach(e=>{if(!e)return;e.classList.remove("vm","az","cz");if(c)e.classList.add(c)});
    const tudoCinza=R=>pinta([...R.box.querySelectorAll(".pm-ca.vm,.pm-ca.az")],"cz");
    const escreve=async(ctx,R,c,y,arr,vaiArr,mDig)=>{
      tudoCinza(R);pinta([R.sup[L-1-c.dk],mDig],"vm");if(c.vai&&vaiArr[c.dk])pinta([vaiArr[c.dk]],"vm");await F.ir(ctx,R,cc(c.k),700);await esperar(ctx,400);
      const novos=[...c.esc].reverse().map((d,j)=>dg(R,d,cx(c.k+j),y+40,"az"));await voarVarios(ctx,novos.map((e,j)=>[e,cx(c.k+j),y]),800,80);arr.push(...novos);
      if(c.sobe){const v=dg(R,String(c.sobe),cx(c.dk+1)+8,Y0-4,"az pq");v.style.width="16px";v.style.height="20px";v.dataset.vai="1";vaiArr[c.dk+1]=v}};
    const fala=(c,m)=>{const vt=c.vai?` + ${c.vai} que subiu = ${c.t}`:"",e=c.sobe?`Escreve ${c.esc} e sobe ${c.sobe}.`:c.esc.length>1?`É a última: escreve ${c.esc} inteiro.`:`Escreve ${c.esc}.`;return `${m} × ${c.d} = ${c.p}${vt}. ${e}`};
    passos.push(P(`Macete: separe o ${b} em ${bt*10} + ${bu}. Então ${a} × ${b} é ${a} × ${bu} mais ${a} × ${bt*10}: duas contas fáceis e uma soma.`,5000,async(ctx,R)=>{
      F.regra(R,`Macete: ${b} = ${bt*10} + ${bu}`);R.box.innerHTML="";F.pyri(R,40);
      F.pil(R,`${a} × ${bu} = ${N(l1)}`,8,20,136);await F.ir(ctx,R,76,700);F.pil(R,`${a} × ${bt*10} = ${N(l2)}`,156,20,136);await F.ir(ctx,R,224,700);
      F.fim(R,`${N(l1)} + ${N(l2)} = ${N(tot)}`,84);dizer(ctx,`${a} × ${b}`);await esperar(ctx,400)},{"decompor":"separar um número em partes, como 24 = 20 + 4"}));
    passos.push(P(`Na conta armada fazemos tudo junto: ${a} em cima, ${b} embaixo, unidade embaixo de unidade. Vamos fazer duas linhas e somar.`,5000,async(ctx,R)=>{
      F.regra(R,"Unidade embaixo de unidade");R.box.innerHTML="";
      R.sup=[...s].map((d,i)=>dg(R,d,cx(L-1-i),-40));R.mb=[...String(b)].map((d,i)=>dg(R,d,cx(1-i),-40));dg(R,"×",cx(NCOL-1),YB);
      await voarVarios(ctx,[...R.sup.map((e,i)=>[e,cx(L-1-i),YT]),...R.mb.map((e,i)=>[e,cx(1-i),YB])],1200,100);
      criar(R.box,"","pm-ln pm-pop",cx(NCOL-1),YL1,NCOL*CW,3);R.r1=[];R.r2=[];R.v1=[];R.v2=[];
      await F.ir(ctx,R,cc(0),700);dizer(ctx,`${a} × ${b}`);await esperar(ctx,400)},{"conta armada":"a conta em pé, com os números um embaixo do outro, casa por casa"}));
    C1.forEach((c,n)=>passos.push(P(`1ª linha, só com o ${bu} das unidades: ${fala(c,bu)}`,5000,async(ctx,R)=>{
      F.regra(R,n===0?`1ª linha: ${a} × ${bu}`:c.vai?"Não esqueça o que subiu":"Próxima casa, à esquerda");await escreve(ctx,R,c,R1,R.r1,R.v1,R.mb[1]);
      dizer(ctx,`${bu} × ${c.d}${c.vai?` + ${c.vai}`:""} = ${c.t}`);await esperar(ctx,500)},n===0?{"vai um":"quando dá 10 ou mais, a dezena sobe para a casa da esquerda"}:undefined)));
    passos.push(P(`2ª linha: agora o ${bt} do ${b}, que vale ${bt*10}. Macete: o zerinho guarda a casa! Escreva 0 nas unidades antes de começar.`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: o zerinho guarda a casa");tudoCinza(R);R.v1.forEach(e=>e&&e.remove());R.v1=[];
      pinta([R.mb[0]],"vm");const zero=dg(R,"0",cx(0),R2+40,"az");zero.dataset.zero="1";
      await voarVarios(ctx,[[zero,cx(0),R2]],800,0);R.r2.push(zero);await F.ir(ctx,R,cc(0),700);dizer(ctx,`${bt} vale ${bt*10}: 0 guarda a casa`);await esperar(ctx,500)},{"zerinho":"o 0 nas unidades mostra que agora multiplicamos por dezenas"}));
    C2.forEach((c,n)=>passos.push(P(`2ª linha, com o ${bt} das dezenas: ${fala(c,bt)}`,5000,async(ctx,R)=>{
      F.regra(R,n===0?`2ª linha: ${a} × ${bt*10}`:c.vai?"Não esqueça o que subiu":"Próxima casa, à esquerda");await escreve(ctx,R,c,R2,R.r2,R.v2,R.mb[0]);
      dizer(ctx,`${bt} × ${c.d}${c.vai?` + ${c.vai}`:""} = ${c.t}`);await esperar(ctx,500)})));
    passos.push(P(`Agora somamos as duas linhas: ${N(l1)} + ${N(l2)} = ${N(tot)}. Esse é o resultado: ${a} × ${b} = ${N(tot)}.`,5000,async(ctx,R)=>{
      F.regra(R,"Some as duas linhas");tudoCinza(R);R.v2.forEach(e=>e&&e.remove());R.v2=[];pinta([...R.r1,...R.r2],"vm");dg(R,"+",cx(NCOL-1),R2);
      criar(R.box,"","pm-ln pm-pop",cx(NCOL-1),YL2,NCOL*CW,3);const ts=String(tot);
      R.rs=[...ts].reverse().map((d,j)=>dg(R,d,cx(j),RS+40,"az"));await voarVarios(ctx,R.rs.map((e,j)=>[e,cx(j),RS]),900,60);R.rs.forEach(e=>e.classList.add("pm-glow"));
      await F.ir(ctx,R,cc(Math.floor(ts.length/2)),800);F.fim(R,`${a} × ${b} = ${N(tot)}`,RS+44);dizer(ctx,`${N(l1)} + ${N(l2)} = ${N(tot)}`);await esperar(ctx,400)}));
    passos.push(P(`Para conferir: ${N(tot)} ÷ ${b} = ${a}. Voltou o número do começo, porque dividir desfaz multiplicar!`,4500,async(ctx,R)=>{
      F.regra(R,"Confira: dividir desfaz multiplicar");tudoCinza(R);pinta(R.rs,"vm");pinta(R.sup,"az");await F.ir(ctx,R,cc(L-1),700);
      F.fim(R,`${N(tot)} ÷ ${b} = ${a} ✔`,RS+44);dizer(ctx,`${N(tot)} ÷ ${b} = ${a}`);await esperar(ctx,600)}));
    passos.push(P(`Guarde: separe o ${b} em ${bt*10} + ${bu}; o zerinho guarda a casa na 2ª linha; some as duas linhas e confira dividindo.`,5000,async(ctx,R)=>{
      F.regra(R,"Os macetes para guardar");F.resumo(ctx,R,[`Separe o número de baixo: ${b} = ${bt*10} + ${bu}`,"2ª linha: o zerinho guarda a casa das unidades","Some as duas linhas e confira dividindo"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  dupla(pa,pb){
    const A=ROT[pa[0]](...pa.slice(1)),B=ROT[pb[0]](...pb.slice(1)),pA=A.passos.slice(0,-1);
    const passos=[...pA.map(p=>({...p,acao:(ctx,R)=>p.acao(ctx,R.A)})),
      ...B.passos.map((p,i)=>({...p,acao:async(ctx,R)=>{if(!R.B){R.B=B.montar(ctx);R.parte=2}return p.acao(ctx,R.B)}}))];
    return{montar:ctx=>({A:A.montar(ctx),B:null,parte:1}),passos,partes:[pA.length,B.passos.length]};
  }
});
