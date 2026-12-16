/* Explicações do 5º ano — Lote A (v43; livro A Conquista Matemática 5, U1 e U2). Usam os auxiliares do 4º ano (F4C, montar4c, CEL4, LB4, PIN4).
   Formato da Joyce: conta montada como no caderno, colorida passo a passo (vermelho = da vez, azul = recém-escrito, cinza = já usado), com macetes e o Pyri devagar.
   - classes5(n): quadro de classes e ordens (CM DM UM | C D U); "separe de 3 em 3"; leitura; valor de cada algarismo; decomposição; o zero guarda a casa.
   - arred5(a, b, n): comparar casa por casa; arredondar na reta ("5 ou mais, sobe"); para a centena, o milhar e a dezena; estimar uma conta.
   - somaA(a, b) e subA(a, b): conta armada até 6 algarismos, coluna por coluna; na subtração, o empréstimo passa pelos zeros (cada 0 vira 9).
   - igual5(): a balança da igualdade (tirar o mesmo dos dois pratos), expressões sem e com parênteses e a calculadora para conferir.
   Cada passo redesenha a cena a partir do estado guardado em R (o "Anterior" refaz tudo do começo sem esperar). */
const NOMES5E=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar","centenas de milhar"],ABR5E=["U","D","C","UM","DM","CM"];
const cap5=s=>s[0].toUpperCase()+s.slice(1);
Object.assign(ROT,{
  /* ---------- 482 315 no quadro de classes e ordens ---------- */
  classes5(n){
    n=n||482315;const s=String(n).padStart(6,"0"),W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],X=k=>256-k*46-(k>=3?14:0);
    const quadro=(R,hl,cor,extra)=>{R.box.innerHTML="";
      CEL4(R,"classe dos milhares",X(5)-2,0,3*46+2,24,"cab");CEL4(R,"classe das unidades simples",X(2)-2,0,3*46+2,24,"cab");
      for(let k=0;k<6;k++){CEL4(R,ABR5E[k],X(k),28,44,26,"cab");const e=CEL4(R,s[5-k],X(k),58,44,40,hl.includes(k)?cor:(extra&&extra.cinza?"cz":""));e.dataset.ordem=ABR5E[k];e.dataset.dig=s[5-k]}};
    const vals=[5,4,3,2,1,0].map(k=>+s[5-k]*Math.pow(10,k)).filter(v=>v>0);
    passos.push(P(`Número grande assusta? Macete: separe de 3 em 3 algarismos, da direita para a esquerda: ${f5(n)}. Cada grupo é uma classe.`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: separe de 3 em 3, da direita");R.box.innerHTML="";F.pyri(R,40);
      const a=CEL4(R,String(n),70,20,160,44);a.style.fontSize="1.5rem";await F.ir(ctx,R,230,800);await F.ir(ctx,R,150,700);
      a.textContent=f5(n);a.classList.add("az");F.fim(R,`${f5(n)}: dois grupos de 3`,120);dizer(ctx,f5(n));await esperar(ctx,400)},{"classe":"grupo de 3 casas: centena, dezena e unidade"}));
    passos.push(P(`No quadro, cada classe tem centena, dezena e unidade. A classe das unidades simples é a da direita; a dos milhares fica à esquerda.`,5000,async(ctx,R)=>{
      F.regra(R,"Quadro de classes e ordens");quadro(R,[],"");await F.ir(ctx,R,X(1)+22,700);await F.ir(ctx,R,X(4)+22,800);dizer(ctx,"CM DM UM · C D U");await esperar(ctx,500)},{"ordem":"cada casa do número (U, D, C, UM, DM, CM)"}));
    passos.push(P(`Classe das unidades simples: ${+s.slice(3)} (${s[3]} C, ${s[4]} D e ${s[5]} U). Lemos: ${ext3(+s.slice(3))||"zero"}.`,4500,async(ctx,R)=>{
      F.regra(R,"Primeiro, a classe da direita");quadro(R,[0,1,2],"vm");await F.ir(ctx,R,X(1)+22,700);F.fim(R,`${+s.slice(3)}: ${ext3(+s.slice(3))||"zero"}`,120);dizer(ctx,String(+s.slice(3)));await esperar(ctx,500)}));
    passos.push(P(`Classe dos milhares: ${+s.slice(0,3)}. Lemos o número dela e falamos "mil": ${ext3(+s.slice(0,3))} mil.`,4500,async(ctx,R)=>{
      F.regra(R,"Depois, a classe dos milhares");quadro(R,[3,4,5],"vm",{cinza:1});await F.ir(ctx,R,X(4)+22,800);F.fim(R,`${+s.slice(0,3)} mil`,120);dizer(ctx,`${+s.slice(0,3)} mil`);await esperar(ctx,500)}));
    passos.push(P(`Juntando, da esquerda para a direita: ${porExtenso5(n)}.`,5000,async(ctx,R)=>{
      F.regra(R,"Leia da esquerda para a direita");quadro(R,[0,1,2,3,4,5],"az");await F.ir(ctx,R,X(5)+22,700);await F.ir(ctx,R,X(0)+22,1200);F.fim(R,porExtenso5(n),120);dizer(ctx,f5(n));await esperar(ctx,300)}));
    passos.push(P(`O valor depende da casa: o ${s[0]} da CM vale ${f5(+s[0]*100000)}, mas o ${s[2]} da UM vale só ${f5(+s[2]*1000)}. Cada casa vale 10 vezes a da direita.`,5000,async(ctx,R)=>{
      F.regra(R,"Mais à esquerda, maior o valor");quadro(R,[5],"vm",{cinza:1});const e=R.box.querySelector(`[data-ordem="UM"]`);if(e){e.classList.remove("cz");e.classList.add("az")}
      await F.ir(ctx,R,X(5)+22,700);await F.ir(ctx,R,X(3)+22,700);F.fim(R,`${s[0]} × 100 000 = ${f5(+s[0]*100000)} · ${s[2]} × 1 000 = ${f5(+s[2]*1000)}`,120);dizer(ctx,"cada casa: 10 vezes");await esperar(ctx,300)}));
    passos.push(P(`Decompondo pelo valor de cada casa: ${f5(n)} = ${vals.map(f5).join(" + ")}.`,5000,async(ctx,R)=>{
      F.regra(R,"O número é a soma dos valores das casas");quadro(R,[0,1,2,3,4,5],"az");
      vals.forEach((v,i)=>{F.pil(R,f5(v),5+(i%3)*98,108+Math.floor(i/3)*38,94,32)});await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);dizer(ctx,"soma dos valores");await esperar(ctx,500)}));
    passos.push(P("Cuidado com o zero: em 305 040 não há dezenas de milhar nem unidades. O zero guarda a casa vazia: 3 CM, 0 DM, 5 UM, 0 C, 4 D e 0 U.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: o zero guarda a casa vazia");R.box.innerHTML="";const z="305040";
      for(let k=0;k<6;k++){CEL4(R,ABR5E[k],X(k),28,44,26,"cab");const e=CEL4(R,z[5-k],X(k),58,44,40,z[5-k]==="0"?"vm":"az");e.dataset.zero=z[5-k]==="0"?"1":"0"}
      await F.ir(ctx,R,X(4)+22,700);await F.ir(ctx,R,X(0)+22,800);F.fim(R,"305 040 = 300 000 + 5 000 + 40",120);dizer(ctx,"zero guarda a casa");await esperar(ctx,300)}));
    passos.push(P("Guarde: separe de 3 em 3 da direita; leia a classe dos milhares e diga mil; o valor do algarismo depende da casa.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Separe de 3 em 3, da direita: cada grupo é uma classe","Leia os milhares e diga “mil”; depois a outra classe","Valor = algarismo × casa; o zero guarda a casa vazia"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- comparar 482 315 × 482 351 e arredondar 48 276 ---------- */
  arred5(a,b,n){
    a=a||482315;b=b||482351;n=n||48276;const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const sa=String(a),sb=String(b);let dif=0;while(dif<sa.length&&sa[dif]===sb[dif])dif++;const sinal=a>b?">":"<";
    const linhaN=(R,str,y,hl)=>[...str].map((d,i)=>{const e=CEL4(R,d,40+i*36,y,32,36,i<hl?"cz":i===hl?"vm":"");return e});
    passos.push(P(`Comparar ${f5(a)} e ${f5(b)}: os dois têm 6 algarismos. Olhe casa por casa, da esquerda para a direita, até achar uma diferente.`,5000,async(ctx,R)=>{
      F.regra(R,"Compare da esquerda para a direita");R.box.innerHTML="";F.pyri(R,58);linhaN(R,sa,10,-1);linhaN(R,sb,56,-1);
      for(let i=0;i<Math.min(dif,3);i++)await F.ir(ctx,R,58+i*36,600);dizer(ctx,"casa por casa");await esperar(ctx,500)},{"comparar":"descobrir qual número é maior ou menor"}));
    passos.push(P(`As ${dif} primeiras casas são iguais. Na ${dif+1}ª casa: ${sa[dif]} e ${sb[dif]}. Como ${sa[dif]} ${sinal} ${sb[dif]}, ${f5(a)} ${sinal} ${f5(b)}.`,5000,async(ctx,R)=>{
      F.regra(R,"A primeira casa diferente decide");R.box.innerHTML="";linhaN(R,sa,10,dif);linhaN(R,sb,56,dif);
      await F.ir(ctx,R,58+dif*36,800);F.fim(R,`${f5(a)} ${sinal} ${f5(b)}`,120);dizer(ctx,`${sa[dif]} ${sinal} ${sb[dif]}`);await esperar(ctx,400)}));
    const c0=Math.floor(n/100)*100,c1=c0+100,rc=Math.round(n/100)*100,x=v=>20+(v-c0)/100*260;
    passos.push(P(`Arredondar ${f5(n)} para a centena: ele fica entre ${f5(c0)} e ${f5(c1)}. Na reta, o Pyri vê de qual dos dois ele está mais perto.`,5000,async(ctx,R)=>{
      F.regra(R,"Arredondar: qual vizinho redondo está mais perto?");R.box.innerHTML="";
      const ln=criar(R.box,"","pm-ln pm-pop",20,60,260,3);for(let k=0;k<=10;k++)criar(R.box,"","pm-ln pm-pop",20+k*26,52,2,k%5?10:18);
      CEL4(R,f5(c0),0,80,80,28,"cab");CEL4(R,f5(c1),220,80,80,28,"cab");const p=CEL4(R,"●",x(n)-8,46,18,20,"vm");p.dataset.ponto=String(n);
      await F.ir(ctx,R,x(c0),700);await F.ir(ctx,R,x(n),900);F.fim(R,`${f5(n)} está mais perto de ${f5(rc)}`,130);dizer(ctx,f5(rc));await esperar(ctx,300)},{"arredondar":"trocar por um número redondo próximo, para fazer contas de cabeça"}));
    const sn=String(n),L=sn.length,dc=+sn[L-2];
    passos.push(P(`Macete: olhe o algarismo logo à direita da casa pedida. Para a centena, olhe a dezena: ${dc}. ${dc>=5?"5 ou mais, sobe":"Menos de 5, fica"}: ${f5(rc)}.`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: 5 ou mais, sobe; menos de 5, fica");R.box.innerHTML="";[...sn].forEach((d,i)=>{const k=L-1-i;CEL4(R,ABR5E[k],60+i*36,0,32,24,"cab");CEL4(R,d,60+i*36,28,32,36,k===2?"vm":k===1?"az":k===0?"cz":"")});
      await F.ir(ctx,R,60+(L-3)*36+16,700);await F.ir(ctx,R,60+(L-2)*36+16,700);F.fim(R,`${f5(n)} ≈ ${f5(rc)}`,100);dizer(ctx,dc>=5?"sobe":"fica");await esperar(ctx,400)},{"macete":"um jeito esperto de fazer a conta mais rápido e sem errar"}));
    const rm=Math.round(n/1000)*1000,dm=+sn[L-3],rd=Math.round(n/10)*10,du=+sn[L-1];
    passos.push(P(`Para o milhar, olhe a centena (${dm}): ${dm>=5?"sobe":"fica"}, ${f5(rm)}. Para a dezena, olhe a unidade (${du}): ${du>=5?"sobe":"fica"}, ${f5(rd)}.`,5000,async(ctx,R)=>{
      F.regra(R,"Sempre olhe a casa da direita");R.box.innerHTML="";F.pil(R,`milhar: olha o ${dm} → ${f5(rm)}`,10,10,280,36);F.pil(R,`dezena: olha o ${du} → ${f5(rd)}`,10,56,280,36);
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);dizer(ctx,`${f5(rm)} e ${f5(rd)}`);await esperar(ctx,400)}));
    passos.push(P("Arredondar ajuda a estimar: 3 812 + 4 375 dá mais ou menos 4 000 + 4 000 = 8 000. A conta exata, 8 187, fica perto disso.",5000,async(ctx,R)=>{
      F.regra(R,"Estime antes de calcular");R.box.innerHTML="";F.pil(R,"3 812 ≈ 4 000",10,10,135,36);F.pil(R,"4 375 ≈ 4 000",155,10,135,36);
      await F.ir(ctx,R,78,700);await F.ir(ctx,R,222,700);F.fim(R,"≈ 8 000 (exato: 8 187)",80);dizer(ctx,"≈ 8 000");await esperar(ctx,400)},{"estimar":"fazer uma conta aproximada com números redondos"}));
    passos.push(P("Guarde: para comparar, a primeira casa diferente decide; para arredondar, olhe a casa da direita: 5 ou mais, sobe.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Mais algarismos = número maior","Mesmo tamanho: a primeira casa diferente decide","Arredondar: olhe a casa da direita; 5 ou mais, sobe"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- soma em conta armada, até 6 algarismos ---------- */
  somaA(a,b){
    a=a||128457;b=b||245368;const res=a+b,L=String(res).length,W=300,PS=30,PYY=38,F=F4C(PYY,PS),CW=32,XR=268,cx=k=>XR-(k+1)*CW,cc=k=>cx(k)+CW/2,Y0=18,YT=40,YB=78,YL=116,YR=122,H=YR+34+70,passos=[];
    const dgt=(v,k)=>{const s=String(v);return k<s.length?+s[s.length-1-k]:null};const cols=[];let c=0;
    for(let k=0;k<L;k++){const da=dgt(a,k),db=dgt(b,k),t=(da||0)+(db||0)+c,last=k===L-1;cols.push({k,da,db,c,t,w:t%10,nc:t>9?1:0});c=t>9?1:0}
    const dg=(R,t,x,y,cl)=>criar(R.box,t,"pm-ca"+(cl?" "+cl:""),x,y,CW,34);
    const desenha=(R,st)=>{R.box.innerHTML="";const E={a:[],b:[],r:[],v:[]};
      for(let k=0;k<L;k++)criar(R.box,ABR5E[k],"pm-txt pm-casaL",cx(k),0,CW,16);
      [...String(a)].reverse().forEach((d,k)=>{E.a[k]=dg(R,d,cx(k),YT,"")});[...String(b)].reverse().forEach((d,k)=>{E.b[k]=dg(R,d,cx(k),YB,"")});dg(R,"+",cx(L),YB,"");
      const l=criar(R.box,"","pm-ln pm-pop",cx(L),YL,(L+1)*CW,3);
      for(let k=0;k<st;k++){E.r[k]=dg(R,String(cols[k].w),cx(k),YR,"cz");E.r[k].dataset.res=String(k);if(cols[k].nc){const v=dg(R,"1",cx(k+1)+8,Y0-2,"cz pq");v.style.width="16px";v.style.height="20px";v.dataset.vai="1";E.v[k+1]=v}}
      if(st)[...E.a,...E.b].forEach(e=>e&&e.classList.add("cz"));return E};
    passos.push(P(`Vamos somar ${f5(a)} + ${f5(b)} na conta armada. Macete: unidade embaixo de unidade, e comece pelas unidades.`,5000,async(ctx,R)=>{
      F.regra(R,"Unidade embaixo de unidade");desenha(R,0);F.pyri(R,cc(0));await F.ir(ctx,R,cc(L-1),800);await F.ir(ctx,R,cc(0),800);dizer(ctx,`${f5(a)} + ${f5(b)}`);await esperar(ctx,300)},{"conta armada":"a conta em pé, com os números um embaixo do outro, casa por casa"}));
    cols.forEach(f=>{const so=f.da==null&&f.db==null;
      passos.push(P(so?`Nas ${NOMES5E[f.k]} só ficou o 1 que subiu: escreve 1.`:`${cap5(NOMES5E[f.k])}: ${f.da||0} + ${f.db||0}${f.c?" + 1 que subiu":""} = ${f.t}. ${f.nc?`Escreve ${f.w} e sobe 1.`:`Escreve ${f.w}.`}`,4500,async(ctx,R)=>{
        F.regra(R,f.k===0?"Comece pelas unidades":f.c?"Não esqueça o que subiu":"Próxima casa, à esquerda");const E=desenha(R,f.k+1);
        PIN4([E.a[f.k],E.b[f.k],E.v[f.k]],"vm");PIN4([E.r[f.k],E.v[f.k+1]],"az");await F.ir(ctx,R,cc(f.k),700);dizer(ctx,so?"1":`${f.da||0} + ${f.db||0}${f.c?" + 1":""} = ${f.t}`);await esperar(ctx,500)},f.k===0?{"sobe um":"quando a casa passa de 9, a dezena sobe para a casa da esquerda"}:undefined))});
    passos.push(P(`Resultado: ${f5(a)} + ${f5(b)} = ${f5(res)}. Para conferir pela inversa: ${f5(res)} − ${f5(b)} = ${f5(a)}.`,5000,async(ctx,R)=>{
      F.regra(R,"Confira pela operação inversa");const E=desenha(R,L);PIN4(E.r,"az");E.r.forEach(e=>e.classList.add("pm-glow"));await F.ir(ctx,R,cc(Math.floor(L/2)),800);
      F.fim(R,`${f5(a)} + ${f5(b)} = ${f5(res)} ✔`,YR+44);dizer(ctx,f5(res));await esperar(ctx,300)}));
    passos.push(P("Guarde: unidade embaixo de unidade; comece pela direita; quando passar de 9, sobe 1; confira subtraindo.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Unidade embaixo de unidade; comece pela direita","Passou de 9? Escreve a unidade e sobe 1","Confira pela inversa: resultado − parcela"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- subtração em conta armada, com empréstimo que passa pelos zeros ---------- */
  subA(a,b){
    a=a||300000;b=b||128457;const res=a-b,sa=String(a),L=sa.length,W=300,PS=30,PYY=38,F=F4C(PYY,PS),CW=32,XR=268,cx=k=>XR-(k+1)*CW,cc=k=>cx(k)+CW/2,YN=6,YT=40,YB=78,YL=116,YR=122,H=YR+34+70,passos=[];
    const top0=[...sa].reverse().map(Number),bot=[...String(b)].reverse().map(Number);while(bot.length<L)bot.push(null);
    /* estados: cada evento guarda o topo atual, as casas já trocadas e os resultados */
    const est=[];let cur=top0.slice(),mud=new Set,resd=[];
    for(let k=0;k<L;k++){const bb=bot[k]||0;
      if(cur[k]<bb){let j=k+1;while(cur[j]===0)j++;const cadeia=[];for(let m=j;m>k;m--)cadeia.push(m);const antes=cur.slice();cur[j]-=1;for(let m=j-1;m>k;m--){cur[m]=9;mud.add(m)}mud.add(j);cur[k]+=10;mud.add(k);
        est.push({tipo:"emp",k,j,antes,cur:cur.slice(),mud:new Set(mud),resd:resd.slice()})}
      const r=cur[k]-bb;resd[k]=r;est.push({tipo:"conta",k,t:cur[k],b:bot[k],r,cur:cur.slice(),mud:new Set(mud),resd:resd.slice()})}
    const ultimoUtil=String(res).length-1;
    const dg=(R,t,x,y,cl)=>criar(R.box,t,"pm-ca"+(cl?" "+cl:""),x,y,CW,34);
    const desenha=(R,e)=>{R.box.innerHTML="";const E={a:[],n:[],b:[],r:[]};
      for(let k=0;k<L;k++)criar(R.box,ABR5E[k],"pm-txt pm-casaL",cx(k),YN+14,CW,14);
      top0.forEach((d,k)=>{E.a[k]=dg(R,String(d),cx(k),YT,"");if(e&&e.mud.has(k)){E.a[k].classList.add("risc","cz");const nv=dg(R,String(e.cur[k]),cx(k)+(e.cur[k]>9?0:6),YN-4,"pq");nv.style.width=(e.cur[k]>9?30:20)+"px";nv.style.height="20px";nv.dataset.novo=String(e.cur[k]);E.n[k]=nv}});
      bot.forEach((d,k)=>{if(d!=null)E.b[k]=dg(R,String(d),cx(k),YB,"")});dg(R,"−",cx(L),YB,"");criar(R.box,"","pm-ln pm-pop",cx(L),YL,(L+1)*CW,3);
      if(e)e.resd.forEach((r,k)=>{if(r==null)return;if(k>ultimoUtil&&r===0)return;E.r[k]=dg(R,String(r),cx(k),YR,"cz");E.r[k].dataset.res=String(k)});
      [...E.a,...E.b,...E.n].forEach(x=>x&&!x.classList.contains("cz")&&e&&x.classList.add("cz"));return E};
    passos.push(P(`Vamos fazer ${f5(a)} − ${f5(b)} na conta armada: o maior em cima, unidade embaixo de unidade, e começamos pelas unidades.`,5000,async(ctx,R)=>{
      F.regra(R,"O maior em cima, unidade embaixo de unidade");desenha(R,null);F.pyri(R,cc(0));await F.ir(ctx,R,cc(L-1),800);await F.ir(ctx,R,cc(0),800);dizer(ctx,`${f5(a)} − ${f5(b)}`);await esperar(ctx,300)},{"conta armada":"a conta em pé, com os números um embaixo do outro, casa por casa"}));
    est.forEach((e,i)=>{
      if(e.tipo==="emp"){const t=e.antes[e.k],bb=bot[e.k],zeros=e.j-e.k-1;
        passos.push(P(zeros?`${cap5(NOMES5E[e.k])}: ${t} − ${bb} não dá. As casas do lado têm 0, então o empréstimo passa pelos zeros: o ${e.antes[e.j]} vira ${e.cur[e.j]}, cada 0 vira 9 e o ${t} vira ${t+10}.`
          :`${cap5(NOMES5E[e.k])}: ${t} − ${bb} não dá. Pede 1 emprestado à casa da esquerda: o ${e.antes[e.j]} vira ${e.cur[e.j]} e o ${t} vira ${t+10}.`,5000,async(ctx,R)=>{
          F.regra(R,zeros?"Macete: o empréstimo passa pelos zeros (0 vira 9)":"Não dá? Peça emprestado à esquerda");const E=desenha(R,e);
          PIN4([E.a[e.j]],"vm");for(let m=e.k;m<e.j;m++)PIN4([E.n[m]],"az");PIN4([E.n[e.j]],"az");PIN4([E.b[e.k]],"vm");
          await F.ir(ctx,R,cc(e.j),800);await F.ir(ctx,R,cc(e.k),900);dizer(ctx,zeros?"0 vira 9":"empresta 1");await esperar(ctx,300)},
          i===0||zeros?{"empréstimo":"trocar 1 da casa da esquerda por 10 na casa da direita"}:undefined))}
      else{const so=e.b==null;
        passos.push(P(so?(e.k===L-1&&e.r===0?`${cap5(NOMES5E[e.k])}: ficou 0 e não há nada embaixo. Zero na frente não precisa escrever.`:`${cap5(NOMES5E[e.k])}: não há nada embaixo, então desce o ${e.t}.`)
          :`${cap5(NOMES5E[e.k])}: ${e.t} − ${e.b} = ${e.r}. Escreve ${e.r}.`,4500,async(ctx,R)=>{
          F.regra(R,e.k===0?"Comece pelas unidades":"Próxima casa, à esquerda");const E=desenha(R,e);
          PIN4([E.n[e.k]||E.a[e.k],E.b[e.k]],"vm");PIN4([E.r[e.k]],"az");await F.ir(ctx,R,cc(e.k),700);dizer(ctx,so?String(e.t):`${e.t} − ${e.b} = ${e.r}`);await esperar(ctx,500)}))}});
    passos.push(P(`Resultado: ${f5(a)} − ${f5(b)} = ${f5(res)}. Macete: confira pela inversa, ${f5(res)} + ${f5(b)} = ${f5(a)}.`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: confira pela inversa");const E=desenha(R,est[est.length-1]);PIN4(E.r.filter(Boolean),"az");E.r.forEach(x=>x&&x.classList.add("pm-glow"));
      await F.ir(ctx,R,cc(Math.floor(L/2)),800);F.fim(R,`${f5(res)} + ${f5(b)} = ${f5(a)} ✔`,YR+44);dizer(ctx,f5(res));await esperar(ctx,300)}));
    passos.push(P("Guarde: o maior em cima; não dá? peça emprestado à esquerda; nos zeros, o empréstimo passa e cada 0 vira 9; confira somando.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Não dá? Peça 1 emprestado à casa da esquerda","Nos zeros, o empréstimo passa: cada 0 vira 9","Confira pela inversa: resultado + o que tirou"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- balança da igualdade, expressões e calculadora ---------- */
  igual5(){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const balanca=(R,esq,dir,cor)=>{const tri=criar(R.box,"▲","pm-txt pm-pop",136,118,28,30);tri.style.fontSize="1.6rem";criar(R.box,"","pm-ln pm-pop",30,112,240,4);
      const e=CEL4(R,esq,10,64,130,44,cor||"");e.dataset.prato="esq";const d=CEL4(R,dir,160,64,130,44,cor||"");d.dataset.prato="dir";return[e,d]};
    passos.push(P("Uma igualdade é como uma balança equilibrada: ☐ + 1 250 de um lado e 4 000 do outro pesam igual. Qual é o ☐?",5000,async(ctx,R)=>{
      F.regra(R,"Igualdade = balança equilibrada");R.box.innerHTML="";F.pyri(R,40);balanca(R,"☐ + 1 250","4 000");await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);dizer(ctx,"equilibrada");await esperar(ctx,500)},{"igualdade":"os dois lados do sinal = valem o mesmo"}));
    passos.push(P("Macete: tire o mesmo dos dois pratos e a balança continua equilibrada. Tirando 1 250 dos dois lados: ☐ = 4 000 − 1 250 = 2 750.",5000,async(ctx,R)=>{
      F.regra(R,"Macete: o que faz de um lado, faz do outro");R.box.innerHTML="";const [e,d]=balanca(R,"☐ + 1 250 − 1 250","4 000 − 1 250","vm");
      await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);F.fim(R,"☐ = 2 750",160);dizer(ctx,"☐ = 2 750");await esperar(ctx,400)}));
    passos.push(P("Confira: 2 750 + 1 250 = 4 000. A balança fica equilibrada, então o ☐ vale 2 750 mesmo!",4500,async(ctx,R)=>{
      F.regra(R,"Confira colocando o número no ☐");R.box.innerHTML="";balanca(R,"2 750 + 1 250","4 000","az");await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);F.fim(R,"2 750 + 1 250 = 4 000 ✔",160);dizer(ctx,"certo!");await esperar(ctx,400)}));
    passos.push(P("Se 300 + 200 = 500, somando 50 dos dois lados a igualdade continua: 300 + 200 + 50 = 500 + 50 (550 = 550).",5000,async(ctx,R)=>{
      F.regra(R,"Somar o mesmo dos dois lados mantém a igualdade");R.box.innerHTML="";balanca(R,"300 + 200 + 50","500 + 50","az");await F.ir(ctx,R,75,700);await F.ir(ctx,R,225,700);F.fim(R,"550 = 550",160);dizer(ctx,"550 = 550");await esperar(ctx,400)}));
    passos.push(P("Expressão sem parênteses: resolva da esquerda para a direita. 1 250 + 380 − 430: primeiro 1 250 + 380 = 1 630; depois 1 630 − 430 = 1 200.",5000,async(ctx,R)=>{
      F.regra(R,"Sem parênteses: da esquerda para a direita");R.box.innerHTML="";const a=CEL4(R,"1 250 + 380",10,20,150,40,"vm");CEL4(R,"− 430",160,20,120,40);
      await F.ir(ctx,R,85,700);F.pil(R,"1 630 − 430",10,74,280,36);await F.ir(ctx,R,150,700);F.fim(R,"= 1 200",130);dizer(ctx,"1 200");await esperar(ctx,300)}));
    passos.push(P("Com parênteses, eles vêm primeiro: 5 000 − (1 200 + 800). Parênteses: 1 200 + 800 = 2 000. Depois: 5 000 − 2 000 = 3 000.",5000,async(ctx,R)=>{
      F.regra(R,"Com parênteses: eles primeiro");R.box.innerHTML="";CEL4(R,"5 000 −",10,20,110,40);CEL4(R,"(1 200 + 800)",120,20,170,40,"vm");
      await F.ir(ctx,R,205,700);F.pil(R,"5 000 − 2 000",10,74,280,36);await F.ir(ctx,R,150,700);F.fim(R,"= 3 000",130);dizer(ctx,"3 000");await esperar(ctx,300)},{"parênteses":"os sinais ( ) que mostram o que fazer primeiro"}));
    passos.push(P("A calculadora ajuda a conferir: 125 430 + 87 590 = 213 020. Antes, estime: 125 000 + 88 000 ≈ 213 000. Bate!",5000,async(ctx,R)=>{
      F.regra(R,"Calculadora: estime e confira");R.box.innerHTML="";const c=VS4(R,svgCalc({visor:"213020"}),60,0,180,170);c.dataset.calc="213020";
      await F.ir(ctx,R,100,700);await F.ir(ctx,R,200,700);F.fim(R,"≈ 213 000 ✔",185);dizer(ctx,"213 020");await esperar(ctx,300)},{"estimar":"fazer uma conta aproximada com números redondos"}));
    passos.push(P("Guarde: igualdade é balança; o que faz de um lado, faz do outro; parênteses primeiro, depois da esquerda para a direita.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Igualdade é balança: o que faz de um lado, faz do outro","Parênteses primeiro; depois da esquerda para a direita","Na calculadora, estime antes para conferir"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
