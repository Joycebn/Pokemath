/* Explicações animadas do 4º ano — Lote C. Estendem o ROT (mesmos auxiliares: P, criar, voarVarios, resSub, glowRes).
   Formato didático: a regra fica no alto, uma ideia por passo, o porquê na fala, o Pyri anda devagar e os números voam.
   - divN(a, b): conta de dividir, um algarismo por vez (junta/baixa, quanto cabe, quanto sobra) e a prova (quociente × divisor + resto).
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
  /* ---------- 156 ÷ 4: um algarismo por vez ---------- */
  divN(a,b){
    const s=String(a),L=s.length,q0=Math.floor(a/b),r0=a%b,W=300,PS=30,PYY=38,F=F4C(PYY,PS),DW=34;
    const x0=Math.round((W-(L*DW+8+50))/2),cxD=i=>x0+i*DW+15;
    const rs=[];let i=0,cur=+s[0];while(cur<b&&i<L-1){i++;cur=cur*10+(+s[i])}
    let rem=0;
    for(;;){const qd=Math.floor(cur/b),prod=qd*b;rem=cur-prod;rs.push({idx:i,cur,qd,prod,rem});if(i>=L-1)break;i++;cur=rem*10+(+s[i])}
    const RH=62,Y1=96,H=Y1+rs.length*RH+60,passos=[],dig=[],qs=[];
    const marca=(R,de,ate)=>dig.forEach((e,k)=>e.classList.toggle("pm-dest",k>=de&&k<=ate));
    passos.push(P(`Dividir ${a} por ${b} é repartir ${a} em ${b} partes iguais. Vamos de um algarismo por vez, da esquerda para a direita.`,5000,async(ctx,R)=>{
      F.regra(R,"Dividir é repartir em partes iguais");
      for(let k=0;k<L;k++)dig.push(F.pil(R,s[k],x0+k*DW,0,30));
      F.pil(R,"÷ "+b,x0+L*DW+8,0,50);F.pyri(R,cxD(0));
      dizer(ctx,`${a} ÷ ${b}`);await ESPERAR4C(ctx,900);await F.ir(ctx,R,cxD(0),600);await ESPERAR4C(ctx,500)},
      {"dividir":"repartir em partes iguais","divisor":"o número que divide, aqui o "+b,"dividendo":"o número que será repartido, aqui o "+a}));
    rs.forEach((r,n)=>{
      const y=Y1+n*RH,de=n===0?0:r.idx,fal=n===0?(r.idx===0?`Começamos pela esquerda: ${r.cur} dividido por ${b}.`:`${s.slice(0,r.idx)} é menor que ${b} e não dá para repartir. Juntamos o próximo algarismo: ${r.cur}.`):`Baixamos o ${s[r.idx]} ao lado do resto ${n?rs[n-1].rem:0}: formamos ${r.cur}.`;
      passos.push(P(fal,4500,async(ctx,R)=>{
        F.regra(R,n===0?"Comece pela esquerda":"Baixe o próximo algarismo");marca(R,de,r.idx);await F.ir(ctx,R,cxD(r.idx),700);
        const e=F.pil(R,String(r.cur),8,y,60,28);e.style.opacity="0";await voarVarios(ctx,[[e,8,y]],10,0);e.style.opacity="";dizer(ctx,`${r.cur} ÷ ${b}`);await ESPERAR4C(ctx,900)}));
      passos.push(P(`${r.cur} dividido por ${b}: o ${b} cabe ${r.qd} ${r.qd===1?"vez":"vezes"}, porque ${r.qd} × ${b} = ${r.prod}.`,4500,async(ctx,R)=>{
        F.regra(R,"Quantas vezes cabe? Use a multiplicação");
        await F.ir(ctx,R,cxD(r.idx),600);
        const q=F.pil(R,String(r.qd),x0+r.idx*DW,44,30);q.classList.add("cn2");qs.push(q);
        await voarVarios(ctx,[[q,x0+r.idx*DW,44]],10,0);F.pil(R,`${r.qd} × ${b} = ${r.prod}`,76,y,200,28);dizer(ctx,`${r.qd} × ${b} = ${r.prod}`);await ESPERAR4C(ctx,1200)}));
      passos.push(P(`Sobra: ${r.cur} − ${r.prod} = ${r.rem}. ${r.rem===0?"Não sobrou nada, então ninguém fica sem a sua parte.":"O que sobrou é menor que "+b+", por isso não dá para repartir mais."}`,4500,async(ctx,R)=>{
        F.regra(R,"Subtraia para ver o que sobrou");
        await F.ir(ctx,R,x0+(L*DW+8+50)/2,600);
        F.pil(R,`${r.cur} − ${r.prod} = ${r.rem}`,76,y+30,200,28);dizer(ctx,`sobra ${r.rem}`);await ESPERAR4C(ctx,1200)},
        n===rs.length-1?{"resto":"o que sobra da divisão"}:undefined))});
    passos.push(P(`Terminamos: ${a} ÷ ${b} = ${q0}${r0?`, e o resto é ${r0}`:", sem resto"}. O número de cima é o quociente.`,4500,async(ctx,R)=>{
      F.regra(R,"O resultado é o quociente");marca(R,0,-1);
      await F.ir(ctx,R,x0+(L*DW+8+50)/2,700);qs.forEach(q=>q.classList.add("pm-glow"));
      F.fim(R,`${a} ÷ ${b} = ${q0}${r0?` (resto ${r0})`:""}`,Y1+rs.length*RH+4);dizer(ctx,`quociente ${q0}`);await ESPERAR4C(ctx,900)},
      {"quociente":"o resultado da divisão"}));
    passos.push(P(`Para conferir: ${q0} × ${b}${r0?` + ${r0}`:""} = ${a}. A multiplicação desfaz a divisão!`,4500,async(ctx,R)=>{
      F.regra(R,"Confira: quociente × divisor + resto");
      F.fim(R,`${q0} × ${b}${r0?` + ${r0}`:""} = ${a}`,Y1+rs.length*RH+4);dizer(ctx,`${q0} × ${b}${r0?` + ${r0}`:""} = ${a}`);await ESPERAR4C(ctx,1200)}));
    passos.push(P("Guarde: dividir é repartir; veja quantas vezes cabe; confira com a multiplicação.",4500,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Dividir é repartir em partes iguais","Quantas vezes cabe? Multiplique para descobrir","Confira: quociente × divisor + resto = dividendo"]);await ESPERAR4C(ctx,2500)}));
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
