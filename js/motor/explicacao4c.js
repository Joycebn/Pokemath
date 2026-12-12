/* Explicações animadas do 4º ano — Lote C. Estendem o ROT (mesmos auxiliares: P, criar, voarVarios, resSub, glowRes).
   Formato didático: a regra fica no alto, uma ideia por passo, o porquê na fala, o Pyri anda devagar e os números voam.
   - divN(a, b): CONTA ARMADA na chave (v37), passo a passo com o número da vez colorido: não dá/agora sim, tabuada do divisor ao lado, quanto cabe, multiplica, subtrai, baixa e prova real.
   - multN(a, b): CONTA EM PÉ (v37; antes ficava em explicacao4b.js): estimativa, unidade embaixo de unidade, casa por casa com o vai-um colorido, conferência pela divisão.
   - multdiv4(a, b): multiplicar e dividir se desfazem; calculadora desenhada (estimar, digitar, comparar o visor, conferir pela inversa) e a ordem das contas.
   - massacap4(kg, g): t, kg, g, mg e L, mL — converter (× 1000 ou ÷ 1000), juntar partes e usar a mesma unidade.
   - tempo4(h, min): horas, minutos, segundos, calendário, duração de um filme e termômetro (°C).
   Cada passo dura de 3 a 5 s, com uma ação por vez. */
const F4C=(PYY,PS)=>({
  regra:(R,tx)=>{R.top.querySelectorAll(".pm-regra").forEach(e=>e.remove());return criar(R.top,tx,"pm-txt pm-regra pm-pop",0,0,300,36)},
  ir:(ctx,R,cx,tt)=>{R.py.dataset.n=String((+R.py.dataset.n||0)+1);R.py.dataset.t=String(tt);return voarVarios(ctx,[[R.py,Math.round(cx)-PS/2,PYY]],tt,0)},
  pyri:(R,cx)=>{R.py=criar(R.top,"","pm-pyri pm-pop",Math.round(cx)-PS/2,PYY,PS,PS);R.py.innerHTML=`<img src="${IMG(PYRI_ID)}" alt="">`;return R.py},
  fim:(R,txt,y)=>{resSub(R,txt,5,y,290);glowRes(R)},
  pil:(R,t,x,y,w,h)=>criar(R.box,t,"pm-txt pm-pill pm-pop",x,y,w,h||32),
  resumo:(ctx,R,tx)=>{R.py.remove();R.box.innerHTML="";
    tx.forEach((t,i)=>{const e=criar(R.box,t,"pm-txt pm-pill pm-pop",5,10+i*58,290,50);e.style.fontSize=".8rem";e.style.lineHeight="1.2"});
    dizer(ctx,"Guarde as 3 ideias!")}
});
const montar4c=(W,H)=>ctx=>{const top=novaCena(ctx,W,70+H),box=document.createElement("div");box.style.cssText=`position:absolute;left:0;top:70px;width:${W}px;height:${H}px`;top.append(box);semLegenda(ctx);return{top,box}};
const ESPERAR4C=(ctx,ms)=>esperar(ctx,ms);
Object.assign(ROT,{
  /* ---------- CONTA ARMADA (v37): 156 ÷ 4 na chave — um passo por vez, com o número da vez colorido ----------
     Cores: vermelho (vm) = o que estamos usando agora; azul (az) = o que acabou de ser escrito; cinza (cz) = já usado.
     Macetes: a tabuada do divisor escrita ao lado; "não dá? junte mais um algarismo"; a sobra é sempre menor que o divisor; prova real. */
  divN(a,b){
    const s=String(a),L=s.length,q0=Math.floor(a/b),r0=a%b,W=300,PS=30,PYY=38,F=F4C(PYY,PS),CW=26,X0=34,Y0=6,CH=36,RH=30;
    const ini=[],cyc=[];let i=0,cur=+s[0];
    while(cur<b&&i<L-1){ini.push({i,cur});i++;cur=cur*10+(+s[i])}
    for(;;){const qd=Math.floor(cur/b),prod=qd*b,rem=cur-prod;cyc.push({i,cur,qd,prod,rem});if(i>=L-1)break;i++;cur=rem*10+(+s[i])}
    const XB=X0+L*CW+10,QY=Y0+CH+8,TX=XB+16,TY=QY+40,colX=k=>X0+k*CW,cx=k=>colX(k)+CW/2,rowY=r=>Y0+CH+8+r*RH,qx=c=>XB+12+c*CW;
    const H=Math.max(rowY(2*cyc.length)+6,TY+9*18)+50,yRes=H-44,passos=[];
    const dg=(R,t,x,y,c)=>criar(R.box,t,"pm-ca"+(c?" "+c:""),x,y,CW,34);
    const pinta=(els,c)=>els.forEach(e=>{e.classList.remove("vm","az","cz");if(c)e.classList.add(c)});
    const tudoCinza=R=>pinta([...R.box.querySelectorAll(".pm-ca.vm,.pm-ca.az")],"cz");
    const nomeQ=n=>n===1?"vez":"vezes";
    passos.push(P(`Vamos dividir ${a} por ${b} na chave: o ${a} (dividendo) fica à esquerda e o ${b} (divisor) à direita, depois da chave.`,5000,async(ctx,R)=>{
      F.regra(R,"Monte a conta na chave");F.pyri(R,cx(0));
      R.dv=[...s].map((d,k)=>dg(R,d,colX(k),-40));R.dvs=dg(R,String(b),XB+12,-40);
      const lv=criar(R.box,"","pm-ln pm-pop",XB,Y0,3,CH+4),lh=criar(R.box,"","pm-ln pm-pop",XB,Y0+CH+4,W-XB-6,3);
      await voarVarios(ctx,[...R.dv.map((e,k)=>[e,colX(k),Y0]),[R.dvs,XB+12,Y0]],1200,120);R.q=[];R.cur=[];
      dizer(ctx,`${a} ÷ ${b}`);await F.ir(ctx,R,XB+20,700);await esperar(ctx,600)},
      {"dividendo":"o número que vamos repartir ("+a+")","divisor":"o número que divide ("+b+")","chave":"o sinal em forma de L onde se arma a divisão"}));
    passos.push(P(`Macete: antes de começar, escreva a tabuada do ${b} ao lado. Ela mostra na hora quantas vezes o ${b} cabe.`,5000,async(ctx,R)=>{
      F.regra(R,`Macete: tabuada do ${b} ao lado`);await F.ir(ctx,R,TX+50,700);
      R.tab=[];for(let k=1;k<=9;k++){R.tab.push(criar(R.box,`${b} × ${k} = ${b*k}`,"pm-tab pm-pop",TX,TY+(k-1)*18,W-TX-4,17));await esperar(ctx,180)}
      dizer(ctx,`tabuada do ${b}`);await esperar(ctx,400)},{"macete":"um jeito esperto de fazer a conta mais rápido e sem errar"}));
    ini.forEach(({i:k,cur:c})=>passos.push(P(`Começamos pela esquerda: o ${c}. Não dá, pois o ${c} é menor que o ${b}: o ${b} não cabe no ${c}.`,4500,async(ctx,R)=>{
      F.regra(R,"Não dá? Junte mais um algarismo");pinta(R.dv,"");pinta(R.dv.slice(0,k+1),"vm");await F.ir(ctx,R,cx(k),700);dizer(ctx,`${c} < ${b}: não dá`);await esperar(ctx,900)})));
    const c0=cyc[0];
    passos.push(P(ini.length?`Agora sim: juntando o próximo algarismo fica ${c0.cur}, e ${c0.cur} ${c0.cur>b?"é maior que":"é igual a"} ${b}. Vamos dividir o ${c0.cur}.`:`Começamos pela esquerda: o ${c0.cur} ${c0.cur>b?"é maior que":"é igual a"} ${b}, então dá para dividir. Vamos dividir o ${c0.cur}.`,4500,async(ctx,R)=>{
      F.regra(R,ini.length?"Agora sim: dá para dividir":"Comece pela esquerda");pinta(R.dv,"");R.cur=R.dv.slice(0,c0.i+1);pinta(R.cur,"vm");
      await F.ir(ctx,R,cx(c0.i),700);dizer(ctx,`${c0.cur} ≥ ${b}: agora dá`);await esperar(ctx,900)}));
    cyc.forEach((c,n)=>{
      const ps=String(c.prod),rs=String(c.rem),last=n===cyc.length-1,fala=c.qd===0?`Quantas vezes o ${b} cabe no ${c.cur}? Nenhuma: ${c.cur} é menor que ${b}. Escrevemos 0 no resultado.`
        :c.qd===9?`Quantas vezes o ${b} cabe no ${c.cur}? Na tabuada, ${b} × 9 = ${c.prod} cabe, e é a maior. Então cabe 9 vezes.`
        :`Quantas vezes o ${b} cabe no ${c.cur}? Na tabuada: ${b} × ${c.qd} = ${c.prod} cabe; ${b} × ${c.qd+1} = ${b*(c.qd+1)} passa. Então ${c.qd} ${nomeQ(c.qd)}.`;
      passos.push(P(fala,5000,async(ctx,R)=>{
        F.regra(R,"Quantas vezes cabe? Olhe a tabuada");tudoCinza(R);pinta(R.cur,"vm");pinta([R.dvs],"vm");
        R.tab.forEach(e=>e.classList.remove("az","vm"));await F.ir(ctx,R,TX+50,700);
        if(c.qd>0)R.tab[c.qd-1].classList.add("az");if(c.qd<9)R.tab[c.qd].classList.add("vm");await esperar(ctx,500);
        const qe=dg(R,String(c.qd),qx(n),QY+40,"az");R.q.push(qe);await voarVarios(ctx,[[qe,qx(n),QY]],800,0);
        dizer(ctx,`${c.cur} ÷ ${b} → ${c.qd}`);await esperar(ctx,500)},n===0?{"quociente":"o resultado da divisão, escrito embaixo da chave"}:undefined));
      passos.push(P(`Multiplicamos: ${c.qd} × ${b} = ${c.prod}. Escrevemos o ${c.prod} embaixo do ${c.cur}, com o sinal de menos, para subtrair.`,4500,async(ctx,R)=>{
        F.regra(R,"Multiplique e escreva embaixo");tudoCinza(R);R.tab.forEach(e=>e.classList.remove("az","vm"));
        pinta([R.q[n],R.dvs],"vm");const y=rowY(2*n),x0=c.i-ps.length+1;
        criar(R.box,"−","pm-ca",colX(x0-1),y,CW,34);R.pr=[...ps].map((d,k)=>dg(R,d,colX(x0+k),y,"az"));
        await F.ir(ctx,R,cx(c.i),700);dizer(ctx,`${c.qd} × ${b} = ${c.prod}`);await esperar(ctx,800)}));
      passos.push(P(`Subtraímos: ${c.cur} − ${c.prod} = ${c.rem}. O ${c.rem} é menor que o ${b}, então está certo: não cabe mais nenhum.`,4500,async(ctx,R)=>{
        F.regra(R,"Subtraia: a sobra é menor que o divisor");tudoCinza(R);pinta(R.cur,"vm");pinta(R.pr,"vm");
        const y=rowY(2*n+1),x0=c.i-ps.length;criar(R.box,"","pm-ln pm-pop",colX(Math.max(0,x0)),y-2,(c.i-Math.max(0,x0)+1)*CW,3);
        R.rs=[...rs].map((d,k)=>dg(R,d,colX(c.i-rs.length+1+k),y,"az"));await F.ir(ctx,R,cx(c.i),700);
        dizer(ctx,`${c.cur} − ${c.prod} = ${c.rem}`);await esperar(ctx,800)},last?{"resto":"o que sobra no fim da divisão; é sempre menor que o divisor"}:undefined));
      if(!last){const d=s[c.i+1],nx=cyc[n+1].cur;
        passos.push(P(`Baixamos o próximo algarismo, o ${d}: ele desce para o lado do ${c.rem} e forma ${nx}. Agora vamos dividir o ${nx}.`,4500,async(ctx,R)=>{
          F.regra(R,"Baixe o próximo algarismo");tudoCinza(R);pinta([R.dv[c.i+1]],"vm");await F.ir(ctx,R,cx(c.i+1),700);
          const e=dg(R,d,colX(c.i+1),Y0,"vm");await voarVarios(ctx,[[e,colX(c.i+1),rowY(2*n+1)]],1100,0);
          const arr=criar(R.box,"↓","pm-ca pm-seta",colX(c.i+1),Y0+26,CW,24);arr.style.fontSize="1rem";
          R.cur=[...R.rs.filter(x=>!(c.rem===0&&x.textContent==="0")),e];pinta(R.cur,"vm");if(c.rem===0)R.rs.forEach(x=>x.classList.add("cz"));
          dizer(ctx,`forma ${nx}`);await esperar(ctx,600)}))}
    });
    passos.push(P(`Acabaram os algarismos: ${a} ÷ ${b} = ${q0}${r0?` e sobra ${r0}`:", sem sobra"}. O ${q0}, embaixo da chave, é o quociente${r0?`; o ${r0} é o resto`:""}.`,4500,async(ctx,R)=>{
      F.regra(R,"O resultado fica embaixo da chave");tudoCinza(R);R.tab.forEach(e=>e.classList.remove("az","vm"));pinta(R.q,"az");R.q.forEach(e=>e.classList.add("pm-glow"));
      await F.ir(ctx,R,qx(Math.floor(R.q.length/2)),700);F.fim(R,`${a} ÷ ${b} = ${q0}${r0?` (resto ${r0})`:""}`,yRes);dizer(ctx,`quociente ${q0}`);await esperar(ctx,800)}));
    passos.push(P(`Macete da prova real: ${q0} × ${b}${r0?` + ${r0}`:""} = ${a}. Voltou o número do começo, então a divisão está certa!`,4500,async(ctx,R)=>{
      F.regra(R,"Macete: confira com a prova real");pinta(R.q,"vm");pinta([R.dvs],"vm");await F.ir(ctx,R,XB+20,700);
      F.fim(R,`${q0} × ${b}${r0?` + ${r0}`:""} = ${a} ✔`,yRes);pinta(R.dv,"az");dizer(ctx,`${q0} × ${b}${r0?` + ${r0}`:""} = ${a}`);await esperar(ctx,800)}));
    passos.push(P("Guarde os macetes: não dá, junte mais um algarismo; olhe a tabuada do divisor; a sobra é menor que o divisor; faça a prova real.",5000,async(ctx,R)=>{
      F.regra(R,"Os macetes para guardar");F.resumo(ctx,R,["Não dá? Junte mais um algarismo","Tabuada do divisor ao lado: veja quantas vezes cabe","Sobra menor que o divisor e prova real: quociente × divisor + resto"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- CONTA ARMADA (v37): 236 × 4 em pé — casa por casa, das unidades para a esquerda, com o "vai um" colorido ----------
     Macetes: estimar entre dois números redondos antes; unidade embaixo de unidade; não esquecer o que sobe; conferir dividindo. */
  multN(a,b){
    const s=String(a),L=s.length,tot=a*b,st=String(tot),W=300,PS=30,PYY=38,F=F4C(PYY,PS),CW=30,XR=196,Y0=22,passos=[];
    const NM=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar"],AB=["U","D","C","UM","DM"];
    const cx=k=>XR-(k+1)*CW,cc=k=>cx(k)+CW/2,YT=Y0+24,YB=YT+38,YL=YB+38,YR=YL+8,H=YR+100;
    const p10=Math.pow(10,L-1),lo=Math.floor(a/p10)*p10,hi=lo+p10;
    const cols=[];let vai=0;for(let k=0;k<L;k++){const d=+s[L-1-k],p=d*b,t=p+vai,last=k===L-1;cols.push({k,d,p,vai,t,esc:last?String(t):String(t%10),sobe:last?0:Math.floor(t/10)});vai=last?0:Math.floor(t/10)}
    const dg=(R,t,x,y,c)=>criar(R.box,t,"pm-ca"+(c?" "+c:""),x,y,CW,34);
    const pinta=(els,c)=>els.forEach(e=>{e.classList.remove("vm","az","cz");if(c)e.classList.add(c)});
    const tudoCinza=R=>pinta([...R.box.querySelectorAll(".pm-ca.vm,.pm-ca.az")],"cz");
    passos.push(P(`Multiplicar é somar grupos iguais: ${a} × ${b} é ${Array(b).fill(a).join(" + ")}. A conta em pé faz isso bem mais rápido.`,4500,async(ctx,R)=>{
      F.regra(R,"Multiplicar é somar grupos iguais");R.box.innerHTML="";F.pyri(R,40);
      const gw=Math.min(66,Math.floor(290/b)-4),g0=(W-b*(gw+4))/2;
      for(let i=0;i<b;i++){F.pil(R,String(a),g0+i*(gw+4),30,gw,40);await F.ir(ctx,R,g0+i*(gw+4)+gw/2,600)}
      dizer(ctx,`${b} grupos de ${a}`);await esperar(ctx,300)},{"grupos iguais":"cada grupo tem a mesma quantidade"}));
    passos.push(P(`Macete: estime antes. ${a} fica entre ${lo} e ${hi}, então ${a} × ${b} fica entre ${lo*b} e ${hi*b}.`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: estime antes de fazer");R.box.innerHTML="";
      F.pil(R,`${lo} × ${b} = ${lo*b}`,10,20,135);await F.ir(ctx,R,78,700);F.pil(R,`${hi} × ${b} = ${hi*b}`,155,20,135);await F.ir(ctx,R,222,700);
      F.fim(R,`o resultado fica entre ${lo*b} e ${hi*b}`,80);dizer(ctx,`entre ${lo*b} e ${hi*b}`);await esperar(ctx,600)},{"estimar":"fazer uma conta aproximada com números redondos"}));
    passos.push(P(`Montamos a conta em pé: o ${a} em cima e o ${b} embaixo, bem na casa das unidades. Unidade embaixo de unidade!`,5000,async(ctx,R)=>{
      F.regra(R,"Unidade embaixo de unidade");R.box.innerHTML="";
      R.cs=[];for(let k=0;k<Math.max(L,st.length);k++)R.cs.push(criar(R.box,AB[k],"pm-txt pm-casaL",cx(k),Y0-20,CW,16));
      R.sup=[...s].map((d,i)=>dg(R,d,cx(L-1-i),-40));R.mb=dg(R,String(b),cx(0),-40);R.x=dg(R,"×",cx(Math.max(L,st.length)),YB);
      await voarVarios(ctx,[...R.sup.map((e,i)=>[e,cx(L-1-i),YT]),[R.mb,cx(0),YB]],1200,120);
      criar(R.box,"","pm-ln pm-pop",cx(Math.max(L,st.length)),YL,(Math.max(L,st.length)+1)*CW,3);R.res=[];R.vai=[];
      await F.ir(ctx,R,cc(0),700);dizer(ctx,`${a} × ${b}`);await esperar(ctx,500)},{"conta em pé":"a conta armada, com os números um embaixo do outro, casa por casa"}));
    cols.forEach(c=>{
      const vaiTxt=c.vai?`, mais ${c.vai} que subiu = ${c.t}`:"",esc=c.sobe?`Escrevemos o ${c.esc} e o ${c.sobe} sobe para as ${NM[c.k+1]}.`:c.esc.length>1?`Como é a última casa, escrevemos o ${c.esc} inteiro.`:`Escrevemos o ${c.esc}.`;
      passos.push(P(`${NM[c.k][0].toUpperCase()+NM[c.k].slice(1)}: ${b} × ${c.d} = ${c.p}${vaiTxt}. ${esc}`,5000,async(ctx,R)=>{
        F.regra(R,c.k===0?"Comece pelas unidades":c.vai?"Não esqueça o que subiu":"Agora a próxima casa, à esquerda");tudoCinza(R);
        const dTop=R.sup[L-1-c.k];pinta([dTop,R.mb],"vm");if(c.vai&&R.vai[c.k])pinta([R.vai[c.k]],"vm");await F.ir(ctx,R,cc(c.k),700);await esperar(ctx,500);
        const novos=[...c.esc].reverse().map((d,j)=>dg(R,d,cx(c.k+j),YR+40,"az"));await voarVarios(ctx,novos.map((e,j)=>[e,cx(c.k+j),YR]),900,80);R.res.push(...novos);
        if(c.sobe){const v=dg(R,String(c.sobe),cx(c.k+1)+8,Y0-4,"az pq");v.style.width="16px";v.style.height="20px";R.vai[c.k+1]=v}
        dizer(ctx,`${b} × ${c.d} = ${c.p}${c.vai?` + ${c.vai} = ${c.t}`:""}`);await esperar(ctx,600)},c.k===0?{"vai um":"quando dá 10 ou mais, a dezena sobe para a casa da esquerda"}:undefined))});
    passos.push(P(`Resultado: ${a} × ${b} = ${tot}. E ${tot} está entre ${lo*b} e ${hi*b}, como a gente estimou. Deu certo!`,4500,async(ctx,R)=>{
      F.regra(R,"Confira com a estimativa");tudoCinza(R);pinta(R.res,"az");R.res.forEach(e=>e.classList.add("pm-glow"));
      await F.ir(ctx,R,cc(Math.floor(st.length/2)),700);F.fim(R,`${a} × ${b} = ${tot}`,YR+46);dizer(ctx,`${a} × ${b} = ${tot}`);await esperar(ctx,800)}));
    passos.push(P(`Para conferir de outro jeito: ${tot} ÷ ${b} = ${a}. Voltamos ao número de partida, porque dividir desfaz multiplicar!`,4500,async(ctx,R)=>{
      F.regra(R,"Dividir desfaz multiplicar");pinta(R.res,"vm");pinta(R.sup,"az");await F.ir(ctx,R,cc(L-1),700);
      F.fim(R,`${tot} ÷ ${b} = ${a} ✔`,YR+46);dizer(ctx,`${tot} ÷ ${b} = ${a}`);await esperar(ctx,800)}));
    passos.push(P("Guarde os macetes: estime antes; unidade embaixo de unidade e comece por ela; não esqueça o que sobe; confira dividindo.",5000,async(ctx,R)=>{
      F.regra(R,"Os macetes para guardar");F.resumo(ctx,R,["Estime antes: o resultado fica entre dois números redondos","Comece pelas unidades e não esqueça o que sobe","Confira: dividir desfaz multiplicar"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- 24 × 15: contas inversas e calculadora desenhada ---------- */
  multdiv4(a,b){
    const p=a*b,W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[];
    const ra=Math.round(a/10)*10||10,rb=Math.round(b/10)*10||10,est=ra*rb;
    const CX=c=>70+c*42+17,KY=r=>58+r*32,KS=[["7","8","9","÷"],["4","5","6","×"],["1","2","3","−"],["0","=","C","+"]];
    const calc=R=>{R.box.innerHTML="";const vis=criar(R.box,"0","pm-txt pm-pop",70,10,160,34);
      vis.style.cssText+=";background:#cfe8cf;border:2px solid #333;border-radius:6px;font-family:monospace;font-size:1.2rem;text-align:right;justify-content:flex-end;padding-right:8px;box-sizing:border-box";
      const t={};KS.forEach((lin,r)=>lin.forEach((k,c)=>{t[k]=criar(R.box,k,"pm-txt pm-pill pm-pop",70+c*42,KY(r),34,26)}));return{vis,t}};
    const col=ch=>{for(const lin of KS){const c=lin.indexOf(ch);if(c>=0)return CX(c)}return CX(0)};
    const aperta=async(ctx,R,C,ch,txt)=>{await F.ir(ctx,R,col(ch),600);C.t[ch].classList.add("pm-dest");await ESPERAR4C(ctx,250);C.vis.textContent=txt;C.t[ch].classList.remove("pm-dest")};
    passos.push(P(`Multiplicar junta grupos iguais: ${a} × ${b} = ${p}. São ${a} grupos de ${b}.`,4500,async(ctx,R)=>{
      F.regra(R,"Multiplicar e dividir se desfazem");R.box.innerHTML="";F.pyri(R,60);
      const e=F.pil(R,`${a} × ${b}`,20,20,120);await F.ir(ctx,R,80,700);const r=F.pil(R,`= ${p}`,160,20,120);r.classList.add("cn2");dizer(ctx,`${a} × ${b} = ${p}`);await ESPERAR4C(ctx,900)}));
    passos.push(P(`A divisão desfaz a multiplicação: ${p} ÷ ${b} = ${a} e ${p} ÷ ${a} = ${b}.`,4500,async(ctx,R)=>{
      F.regra(R,"A divisão volta ao começo");R.box.innerHTML="";
      F.pil(R,`${a} × ${b} = ${p}`,20,10,260);await F.ir(ctx,R,150,700);
      F.pil(R,`${p} ÷ ${b} = ${a}`,20,60,260);await ESPERAR4C(ctx,700);F.pil(R,`${p} ÷ ${a} = ${b}`,20,110,260);
      F.fim(R,"Uma conta desfaz a outra",166);dizer(ctx,"operações inversas");await ESPERAR4C(ctx,900)},{"operações inversas":"contas que desfazem uma à outra, como × e ÷"}));
    passos.push(P(`Antes de usar a calculadora, estimamos: ${a} fica perto de ${ra} e ${b} perto de ${rb}, e ${ra} × ${rb} = ${est}.`,5000,async(ctx,R)=>{
      F.regra(R,"Estime antes de apertar as teclas");R.box.innerHTML="";
      const x=F.pil(R,`${a} ≈ ${ra}`,20,10,120),y=F.pil(R,`${b} ≈ ${rb}`,160,10,120);await F.ir(ctx,R,80,700);await ESPERAR4C(ctx,500);await F.ir(ctx,R,220,700);
      F.pil(R,`${ra} × ${rb} = ${est}`,60,60,180);F.fim(R,`estimativa: perto de ${est}`,120);dizer(ctx,`perto de ${est}`);await ESPERAR4C(ctx,800)},{"estimar":"fazer uma conta aproximada, com números redondos"}));
    passos.push(P(`Agora digitamos ${a} e a tecla ×. O visor mostra o que foi apertado.`,4500,async(ctx,R)=>{
      F.regra(R,"Aperte uma tecla por vez");const C=calc(R);let tx="";
      for(const d of String(a)){tx+=d;await aperta(ctx,R,C,d,tx)}
      await aperta(ctx,R,C,"×",tx+" ×");dizer(ctx,`${a} ×`);await ESPERAR4C(ctx,500)}));
    passos.push(P(`Digitamos ${b} e a tecla =. O visor mostra ${p}.`,4500,async(ctx,R)=>{
      F.regra(R,"A tecla = mostra o resultado");const C=calc(R);C.vis.textContent=`${a} ×`;let tx=`${a} × `;
      for(const d of String(b)){tx+=d;await aperta(ctx,R,C,d,tx)}
      await aperta(ctx,R,C,"=",String(p));C.vis.classList.add("pm-glow");dizer(ctx,`${a} × ${b} = ${p}`);await ESPERAR4C(ctx,700)}));
    passos.push(P(`Comparamos: o visor mostra ${p} e a estimativa era ${est}. Os dois têm o mesmo tamanho, então o visor faz sentido.`,4500,async(ctx,R)=>{
      F.regra(R,"O visor tem que combinar com a estimativa");R.box.innerHTML="";
      const v=F.pil(R,`visor: ${p}`,20,20,120),e=F.pil(R,`estimativa: ${est}`,160,20,120);await F.ir(ctx,R,80,700);await ESPERAR4C(ctx,500);await F.ir(ctx,R,220,700);
      F.fim(R,"Perto? Então a conta faz sentido",80);dizer(ctx,"visor ≈ estimativa");await ESPERAR4C(ctx,800)}));
    passos.push(P(`Para conferir, usamos a conta inversa: ${p} ÷ ${b} tem que dar ${a}.`,4500,async(ctx,R)=>{
      F.regra(R,"Confira com a operação inversa");const C=calc(R);C.vis.textContent=`${p} ÷ ${b}`;
      await F.ir(ctx,R,col("÷"),700);C.t["÷"].classList.add("pm-dest");await ESPERAR4C(ctx,400);await aperta(ctx,R,C,"=",String(a));C.t["÷"].classList.remove("pm-dest");
      C.vis.classList.add("pm-glow");dizer(ctx,`${p} ÷ ${b} = ${a}`);await ESPERAR4C(ctx,800)}));
    passos.push(P("Numa conta com várias operações, primeiro fazemos × e ÷: 10 + 6 × 5 − 8 ÷ 2 vira 10 + 30 − 4.",5000,async(ctx,R)=>{
      F.regra(R,"Primeiro × e ÷, na ordem");R.box.innerHTML="";
      const l1=F.pil(R,"10 + 6 × 5 − 8 ÷ 2",20,20,260);await F.ir(ctx,R,150,700);await ESPERAR4C(ctx,500);
      F.pil(R,"10 + 30 − 4",20,70,260);F.fim(R,"× e ÷ vêm antes",126);dizer(ctx,"6 × 5 = 30 e 8 ÷ 2 = 4");await ESPERAR4C(ctx,900)},{"expressão numérica":"uma conta com várias operações"}));
    passos.push(P("Depois fazemos + e −, da esquerda para a direita: 10 + 30 = 40 e 40 − 4 = 36.",4500,async(ctx,R)=>{
      F.regra(R,"Depois + e −, da esquerda para a direita");R.box.innerHTML="";
      F.pil(R,"10 + 30 − 4",20,20,260);await F.ir(ctx,R,100,700);F.pil(R,"40 − 4",20,70,260);await F.ir(ctx,R,200,700);
      F.fim(R,"10 + 6 × 5 − 8 ÷ 2 = 36",126);dizer(ctx,"= 36");await ESPERAR4C(ctx,800)}));
    passos.push(P("Guarde: × e ÷ se desfazem; estime antes de usar a calculadora; × e ÷ vêm primeiro.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["× e ÷ são contas inversas: uma desfaz a outra","Estime antes e compare com o visor","Nas contas misturadas: primeiro × e ÷, depois + e −"]);await ESPERAR4C(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- 2 kg e 300 g; 2 L e 300 mL ---------- */
  massacap4(k,g){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),tot=k*1000+g,passos=[];
    passos.push(P("Cada unidade de massa é 1000 vezes menor que a anterior: 1 t = 1000 kg, 1 kg = 1000 g e 1 g = 1000 mg.",5000,async(ctx,R)=>{
      F.regra(R,"Cada unidade vale 1000 da seguinte");R.box.innerHTML="";F.pyri(R,150);
      const l=["1 t = 1000 kg","1 kg = 1000 g","1 g = 1000 mg"].map((t,i)=>{const e=F.pil(R,t,-200,20+i*50,200);e.style.opacity="0";return e});
      for(let i=0;i<3;i++){l[i].style.opacity="";await voarVarios(ctx,[[l[i],50,20+i*50]],800,0);await F.ir(ctx,R,150,600)}
      dizer(ctx,"× 1000 para a unidade menor");await ESPERAR4C(ctx,600)},{"tonelada":"1000 quilogramas","miligrama":"a milésima parte do grama"}));
    passos.push(P(`${k} kg em gramas: cada quilograma tem 1000 g, então ${k} × 1000 = ${k*1000} g.`,4500,async(ctx,R)=>{
      F.regra(R,"Para a unidade menor, multiplique por 1000");R.box.innerHTML="";
      const gs=[];for(let i=0;i<k;i++)gs.push(F.pil(R,"1000 g",20+i*90,20,80));await F.ir(ctx,R,60,600);
      F.pil(R,`${k} kg`,100,70,100);await ESPERAR4C(ctx,400);F.fim(R,`${k} × 1000 = ${k*1000} g`,126);dizer(ctx,`${k} kg = ${k*1000} g`);await ESPERAR4C(ctx,800)}));
    passos.push(P(`Somando mais ${g} g: ${k*1000} + ${g} = ${tot} g. Para somar, as medidas precisam estar na mesma unidade.`,4500,async(ctx,R)=>{
      F.regra(R,"Some só na mesma unidade");R.box.innerHTML="";
      const x=F.pil(R,`${k*1000} g`,20,20,110),y=F.pil(R,`${g} g`,170,20,110);await F.ir(ctx,R,75,600);
      await voarVarios(ctx,[[y,70,20]],1200,0);await F.ir(ctx,R,150,600);F.fim(R,`${k*1000} + ${g} = ${tot} g`,80);dizer(ctx,`${tot} g`);await ESPERAR4C(ctx,800)}));
    passos.push(P(`Ao contrário, ${tot} g: ${tot} ÷ 1000 dá ${k} kg e sobram ${g} g. Ficamos com ${k} kg e ${g} g.`,4500,async(ctx,R)=>{
      F.regra(R,"Para a unidade maior, divida por 1000");R.box.innerHTML="";
      F.pil(R,`${tot} g`,20,20,110);await F.ir(ctx,R,75,600);F.pil(R,`${k} kg`,170,20,50);F.pil(R,`${g} g`,230,20,60);await F.ir(ctx,R,200,600);
      F.fim(R,`${tot} ÷ 1000 = ${k}, resto ${g}`,80);dizer(ctx,`${k} kg e ${g} g`);await ESPERAR4C(ctx,800)}));
    passos.push(P("Com a capacidade é igual: 1 L = 1000 mL. Por isso 2 L são 2000 mL, e meio litro são 500 mL.",5000,async(ctx,R)=>{
      F.regra(R,"1 litro = 1000 mililitros");R.box.innerHTML="";F.pyri(R,60);
      F.pil(R,"1 L = 1000 mL",20,20,260);await F.ir(ctx,R,150,700);F.pil(R,"2 L = 2 × 1000 = 2000 mL",20,70,260);await ESPERAR4C(ctx,500);
      F.pil(R,"½ L = 1000 ÷ 2 = 500 mL",20,120,260);dizer(ctx,"1 L = 1000 mL");await ESPERAR4C(ctx,900)},{"capacidade":"quanto cabe num recipiente","mililitro":"a milésima parte do litro"}));
    passos.push(P(`${k} L e ${g} mL: ${k} × 1000 = ${k*1000} mL, e ${k*1000} + ${g} = ${tot} mL. A conta é a mesma da massa!`,4500,async(ctx,R)=>{
      F.regra(R,"Mesma ideia: converta e some");R.box.innerHTML="";
      F.pil(R,`${k} L = ${k*1000} mL`,20,20,260);await F.ir(ctx,R,150,700);F.pil(R,`${k*1000} + ${g} = ${tot} mL`,20,70,260);
      F.fim(R,`${k} L e ${g} mL = ${tot} mL`,126);dizer(ctx,`${tot} mL`);await ESPERAR4C(ctx,800)}));
    passos.push(P("Guarde: a unidade menor tem 1000 de cada; × 1000 vai para a menor, ÷ 1000 vai para a maior; some na mesma unidade.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["1 kg = 1000 g, 1 L = 1000 mL, 1 t = 1000 kg","Para a unidade menor, × 1000; para a maior, ÷ 1000","Só some ou compare na mesma unidade"]);await ESPERAR4C(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  /* ---------- 2 h 15 min; calendário; termômetro ---------- */
  tempo4(h,m){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),tot=h*60+m,passos=[],pad=n=>String(n).padStart(2,"0"),ini=14;
    passos.push(P("Uma hora tem 60 minutos e um minuto tem 60 segundos. É sempre de 60 em 60.",4500,async(ctx,R)=>{
      F.regra(R,"1 h = 60 min  ·  1 min = 60 s");R.box.innerHTML="";F.pyri(R,60);
      F.pil(R,"1 h = 60 min",20,20,260);await F.ir(ctx,R,150,700);F.pil(R,"1 min = 60 s",20,70,260);await ESPERAR4C(ctx,600);F.pil(R,"1 dia = 24 h",20,120,260);dizer(ctx,"de 60 em 60");await ESPERAR4C(ctx,900)}));
    passos.push(P(`${h} h em minutos: cada hora tem 60 min, então ${h} × 60 = ${h*60} min.`,4500,async(ctx,R)=>{
      F.regra(R,"Hora para minuto: multiplique por 60");R.box.innerHTML="";
      const hs=[];for(let i=0;i<h;i++)hs.push(F.pil(R,"60 min",20+i*90,20,80));await F.ir(ctx,R,60,600);F.pil(R,`${h} h`,100,70,100);await ESPERAR4C(ctx,400);
      F.fim(R,`${h} × 60 = ${h*60} min`,126);dizer(ctx,`${h} h = ${h*60} min`);await ESPERAR4C(ctx,800)}));
    passos.push(P(`Com mais ${m} min: ${h*60} + ${m} = ${tot} min. ${h} h ${m} min é o mesmo que ${tot} min.`,4500,async(ctx,R)=>{
      F.regra(R,"Junte as partes em minutos");R.box.innerHTML="";
      const x=F.pil(R,`${h*60} min`,20,20,110),y=F.pil(R,`${m} min`,170,20,110);await F.ir(ctx,R,75,600);await voarVarios(ctx,[[y,70,20]],1200,0);await F.ir(ctx,R,150,600);
      F.fim(R,`${h*60} + ${m} = ${tot} min`,80);dizer(ctx,`${tot} min`);await ESPERAR4C(ctx,800)}));
    passos.push(P(`Ao contrário, ${tot} min: ${tot} ÷ 60 dá ${h} h e sobram ${m} min.`,4500,async(ctx,R)=>{
      F.regra(R,"Minuto para hora: divida por 60");R.box.innerHTML="";
      F.pil(R,`${tot} min`,20,20,110);await F.ir(ctx,R,75,600);F.pil(R,`${h} h`,170,20,50);F.pil(R,`${m} min`,230,20,60);await F.ir(ctx,R,200,600);
      F.fim(R,`${tot} ÷ 60 = ${h}, resto ${m}`,80);dizer(ctx,`${h} h e ${m} min`);await ESPERAR4C(ctx,800)}));
    passos.push(P("No calendário: 1 semana tem 7 dias e 1 ano tem 12 meses. Duas semanas têm 2 × 7 = 14 dias.",4500,async(ctx,R)=>{
      F.regra(R,"1 semana = 7 dias  ·  1 ano = 12 meses");R.box.innerHTML="";F.pyri(R,60);
      F.pil(R,"1 semana = 7 dias",20,20,260);await F.ir(ctx,R,150,700);F.pil(R,"2 semanas = 2 × 7 = 14 dias",20,70,260);await ESPERAR4C(ctx,500);
      F.pil(R,"1 ano = 12 meses",20,120,260);dizer(ctx,"semanas, meses e anos");await ESPERAR4C(ctx,900)}));
    passos.push(P(`Um filme começa às ${ini} h e dura ${h} h ${m} min. Somamos as horas: ${ini} + ${h} = ${ini+h}, e os minutos ficam ${m}.`,5000,async(ctx,R)=>{
      F.regra(R,"Para a duração, some horas e minutos");R.box.innerHTML="";
      const x=F.pil(R,`começa ${ini}:00`,20,20,120),y=F.pil(R,`dura ${h} h ${pad(m)} min`,160,20,120);await F.ir(ctx,R,80,700);await ESPERAR4C(ctx,500);await F.ir(ctx,R,220,700);
      F.fim(R,`termina às ${ini+h}:${pad(m)}`,80);dizer(ctx,`${ini} + ${h} = ${ini+h}`);await ESPERAR4C(ctx,800)}));
    passos.push(P("No termômetro, o líquido vermelho sobe quando esquenta e desce quando esfria. Estava em 22 °C e subiu 5 graus: 22 + 5 = 27 °C.",5000,async(ctx,R)=>{
      F.regra(R,"Esquentou: sobe. Esfriou: desce");R.box.innerHTML="";F.pyri(R,60);
      const base=190,tubo=criar(R.box,"","pm-cel pm-pop",130,base-120,22,120);tubo.style.cssText+=";border:2px solid #333;border-radius:11px;background:#fff;box-sizing:border-box";
      const mer=criar(R.box,"","pm-cel pm-pop pm-merc",134,base-22*3,14,22*3);mer.style.cssText+=";background:#e53935;border-radius:7px;transition:top 1.4s,height 1.4s";
      const t1=F.pil(R,"22 °C",180,base-22*3-14,70,28);await F.ir(ctx,R,141,700);await ESPERAR4C(ctx,500);
      mer.style.top=(base-27*3)+"px";mer.style.height=(27*3)+"px";t1.textContent="27 °C";posEl(t1,180,base-27*3-14);await F.ir(ctx,R,141,700);
      dizer(ctx,"22 + 5 = 27 °C");await ESPERAR4C(ctx,800)},{"termômetro":"instrumento que mede a temperatura","grau Celsius":"unidade de temperatura, escrita °C"}));
    passos.push(P("Guarde: de 60 em 60 para horas e minutos; semana tem 7 dias; no termômetro, sobe ou desce.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["1 h = 60 min e 1 min = 60 s","1 semana = 7 dias e 1 ano = 12 meses","No termômetro: esquentou, sobe; esfriou, desce"]);await ESPERAR4C(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
