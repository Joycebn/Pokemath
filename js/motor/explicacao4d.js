/* Explicações animadas do 4º ano — Lote D (v39). Estendem o ROT (mesmos auxiliares do Lote C: F4C, montar4c, criar, voarVarios).
   Formato da Joyce: montado como no caderno, colorido passo a passo (vermelho = da vez, azul = recém-escrito, cinza = já usado) e com macetes.
   - frac4(n, d): 3/4 — a pizza INTEIRA é o todo; repartida em partes iguais, o número de BAIXO mostra o todo; o Pyri come um pedaço e o de
     CIMA mostra as partes pegas; leitura, reta numérica, comparar e a ideia de 1/2 = 2/4.
   - fracq4(n, d, t): 3/4 de 20 — o de baixo reparte o todo em grupos (÷), o de cima diz quantos grupos pegamos (×), na ordem em que aparecem. */
Object.assign(ROT,{
  frac4(n,d){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],PX=8,PY=14,PR=70,PC=PX+PR+8,FX=214,comeu=d-n;
    const pizza=(R,pint,o)=>{R.box.querySelectorAll(".pm-pz").forEach(e=>e.remove());const e=criar(R.box,"","pm-pz pm-pop",PX,PY,2*PR+16,2*PR+16);e.innerHTML=svgPizza(pint===0&&o&&o.inteira?1:d,pint,{r:PR,...(o||{})});return e};
    const fracao=R=>{R.fn=criar(R.box,"","pm-ca",FX,40,50,40);R.fl=criar(R.box,"","pm-ln",FX-6,84,62,5);R.fd=criar(R.box,"","pm-ca",FX,92,50,40);
      R.fn.style.fontSize=R.fd.style.fontSize="2.2rem"};
    const cor=(e,c)=>{e.classList.remove("vm","az","cz");if(c)e.classList.add(c)};
    const nomes=["","","meio","terço","quarto","quinto","sexto","sétimo","oitavo","nono","décimo"];
    passos.push(P("Esta pizza inteira é o TODO. Uma fração sempre fala de partes de um todo. Embaixo do traço vai ficar o número do todo.",5000,async(ctx,R)=>{
      F.regra(R,"A pizza inteira é o todo");R.box.innerHTML="";F.pyri(R,PC);pizza(R,0,{inteira:true});fracao(R);
      criar(R.box,"o todo","pm-txt pm-pop",PX+40,PY+2*PR+20,80,22);await F.ir(ctx,R,FX+20,800);dizer(ctx,"a pizza inteira = o todo");await esperar(ctx,800)},
      {"fração":"um jeito de contar partes iguais de um todo","todo":"o inteiro: a pizza toda, a barra toda, de 0 até 1"}));
    passos.push(P("Para ser fração, as partes precisam ser IGUAIS. Cortada em pedaços de tamanhos diferentes, não dá para contar fração.",4500,async(ctx,R)=>{
      F.regra(R,"As partes precisam ser iguais");R.box.innerHTML="";pizza(R,0,{inteira:true});fracao(R);
      const e=criar(R.box,"","pm-pz pm-pop",176,130,110,110);e.innerHTML=svgPizza(4,0,{r:46,desiguais:[1,3,2,6],risco:true});
      await F.ir(ctx,R,230,800);dizer(ctx,"partes diferentes ✗");await esperar(ctx,900)}));
    passos.push(P(`O Pyri corta o todo em ${d} partes iguais. O ${d} vai embaixo do traço: o número de baixo mostra o todo, em quantas partes ele foi dividido.`,5000,async(ctx,R)=>{
      F.regra(R,"Embaixo: o todo, em quantas partes");R.box.innerHTML="";pizza(R,0);fracao(R);await F.ir(ctx,R,PC,700);
      R.fd.textContent=String(d);cor(R.fd,"vm");await voarVarios(ctx,[[R.fd,FX,92]],10,0);await F.ir(ctx,R,FX+25,700);dizer(ctx,`o todo em ${d} partes iguais`);await esperar(ctx,700)},
      {"denominador":"o número de baixo: em quantas partes iguais o todo foi dividido"}));
    passos.push(P(`As ${d} fatias juntas formam a pizza inteira de novo: ${d}/${d} é 1 inteiro, o todo.`,4500,async(ctx,R)=>{
      F.regra(R,"Todas as partes juntas = o todo");R.box.innerHTML="";pizza(R,d);fracao(R);R.fn.textContent=String(d);R.fd.textContent=String(d);cor(R.fn,"az");cor(R.fd,"vm");
      await F.ir(ctx,R,PC,700);F.fim(R,`${d}/${d} = 1 inteiro`,196);dizer(ctx,`${d}/${d} = 1`);await esperar(ctx,900)}));
    passos.push(P(`Nham! O Pyri comeu ${comeu} ${comeu>1?"pedaços":"pedaço"}. O número de cima mostra quantas partes pegamos: ele comeu ${comeu}/${d} da pizza.`,5000,async(ctx,R)=>{
      F.regra(R,"Em cima: quantas partes pegamos");R.box.innerHTML="";const pz=pizza(R,0);fracao(R);R.fd.textContent=String(d);cor(R.fd,"cz");
      await F.ir(ctx,R,PC+40,700);
      const svg=pz.querySelector("svg"),fs=[...svg.querySelectorAll("path[data-fatia]")].slice(d-comeu);
      const voa=fs.map(p=>{const e=criar(R.top,"","pm-pz",PX,PY+70,2*PR+16,2*PR+16);e.innerHTML=`<svg viewBox="${svg.getAttribute("viewBox")}">${p.outerHTML}</svg>`;p.setAttribute("fill","none");p.setAttribute("stroke-dasharray","6 5");p.dataset.comida="1";return e});
      await voarVarios(ctx,voa.map(e=>[e,PC+40-PR-8,PYY-PR+8]),1100,0);voa.forEach(e=>e.remove());
      R.fn.textContent=String(comeu);cor(R.fn,"az");dizer(ctx,`nham! comeu ${comeu}/${d}`);await esperar(ctx,600)},
      {"numerador":"o número de cima: quantas partes pegamos (ou comemos, ou pintamos)"}));
    passos.push(P(`Na pizza sobraram ${n} pedaços: ${n}/${d}. O de baixo continua ${d}, porque o todo não mudou — só mudou o que tem em cima.`,4500,async(ctx,R)=>{
      F.regra(R,"O todo não muda: só muda o de cima");R.box.innerHTML="";pizza(R,n,{comidas:comeu});fracao(R);R.fn.textContent=String(n);R.fd.textContent=String(d);cor(R.fn,"az");cor(R.fd,"vm");
      await F.ir(ctx,R,PC,700);F.fim(R,`sobraram ${n}/${d} da pizza`,196);dizer(ctx,`${n}/${d}`);await esperar(ctx,800)}));
    passos.push(P(`Lemos ${n}/${d} assim: "${NUM_FR4[n]} ${nomes[d]}${n>1?"s":""}". Macete: 2 é meio, 3 terço, 4 quarto… 10 décimo; de 11 em diante, "avos".`,5000,async(ctx,R)=>{
      F.regra(R,"Macete: como se lê a fração");R.box.innerHTML="";
      for(let k=2;k<=10;k++){const e=F.pil(R,`${k}: ${nomes[k]}`,6+((k-2)%3)*98,6+Math.floor((k-2)/3)*40,92,32);e.style.fontSize=".82rem";if(k===d)e.classList.add("pm-glow")}
      await F.ir(ctx,R,6+((d-2)%3)*98+46,700);F.fim(R,`${n}/${d} = ${NUM_FR4[n]} ${nomes[d]}${n>1?"s":""}`,140);dizer(ctx,"11 em diante: avos (onze avos…)");await esperar(ctx,600)}));
    const X0=24,X1=276,xr=k=>X0+(X1-X0)*k/d;
    passos.push(P(`Na reta, de 0 até 1 é o todo. Dividimos em ${d} partes iguais e o Pyri pula ${n}: ele chega em ${n}/${d}.`,5000,async(ctx,R)=>{
      F.regra(R,"Na reta: de 0 até 1 é o todo");R.box.innerHTML="";
      const e=criar(R.box,"","pm-pz pm-pop",0,40,300,86);e.innerHTML=svgRetaFr(d,n).replace(/<circle[^>]*\/><text[^>]*>\?<\/text>/,"");
      await F.ir(ctx,R,xr(0),700);for(let k=1;k<=n;k++){await F.ir(ctx,R,xr(k),650)}
      const m=criar(R.box,`${n}/${d}`,"pm-txt pm-pop pm-mfr",xr(n)-24,130,48,28);m.innerHTML=fracHtml(`${n}/${d}`);F.fim(R,`${n} pulos de ${d}: ${n}/${d}`,190);dizer(ctx,`${n}/${d}`);await esperar(ctx,300)}));
    const barra=(R,nn,dd,y,lab)=>{const e=criar(R.box,"","pm-pz pm-pop",20,y,248,74);e.innerHTML=svgBarraFr(dd,nn);const t=criar(R.box,"","pm-txt pm-pop",250,y+18,48,40);t.innerHTML=fracHtml(lab);return e};
    passos.push(P(`Comparando com o mesmo de baixo (o mesmo todo): ganha quem pegou mais partes. ${n}/${d} é maior que 1/${d}.`,4500,async(ctx,R)=>{
      F.regra(R,"Mesmo de baixo: maior em cima ganha");R.box.innerHTML="";barra(R,n,d,6,`${n}/${d}`);barra(R,1,d,90,`1/${d}`);
      await F.ir(ctx,R,120,700);F.fim(R,`${n}/${d} > 1/${d}`,186);dizer(ctx,"mais partes do mesmo todo");await esperar(ctx,800)}));
    passos.push(P("Com o mesmo de cima: quanto mais partes, menor o pedaço. 1/2 é maior que 1/4. Macete: pizza dividida para mais gente, pedaço menor!",5000,async(ctx,R)=>{
      F.regra(R,"Mesmo de cima: mais partes, menor");R.box.innerHTML="";
      const a=criar(R.box,"","pm-pz pm-pop",14,10,120,120),b=criar(R.box,"","pm-pz pm-pop",166,10,120,120);a.innerHTML=svgPizza(2,1,{r:52});b.innerHTML=svgPizza(4,1,{r:52});
      const la=criar(R.box,"","pm-txt",50,136,48,40),lb=criar(R.box,"","pm-txt",202,136,48,40);la.innerHTML=fracHtml("1/2");lb.innerHTML=fracHtml("1/4");
      await F.ir(ctx,R,74,700);await F.ir(ctx,R,226,700);F.fim(R,"1/2 > 1/4",190);dizer(ctx,"mais gente, pedaço menor");await esperar(ctx,600)}));
    passos.push(P("Cortando cada metade em 2 pedaços, 1/2 vira 2/4: é o mesmo tanto de chocolate, só cortado em mais partes.",4500,async(ctx,R)=>{
      F.regra(R,"1/2 e 2/4: o mesmo tanto");R.box.innerHTML="";barra(R,1,2,6,"1/2");barra(R,2,4,90,"2/4");
      await F.ir(ctx,R,80,700);F.fim(R,"1/2 = 2/4",186);dizer(ctx,"mesmo tanto");await esperar(ctx,800)}));
    passos.push(P("Guarde: embaixo fica o todo, em quantas partes iguais; em cima, quantas partes pegamos; e as partes são sempre iguais.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["Embaixo: o todo, em quantas partes iguais","Em cima: quantas partes pegamos","Partes sempre iguais · mesmo de baixo, maior em cima ganha"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  },
  fracq4(n,d,t){
    const W=300,PS=30,PYY=38,H=250,F=F4C(PYY,PS),passos=[],k=t/d,r=k*n,EM="🍬",gw=Math.floor((W-12)/d)-6,gx=i=>6+i*(gw+6),gc=i=>gx(i)+gw/2;
    const linha=(R,tk,y,cs)=>{const ws=tk.map(x=>x.length*15+10),tot=ws.reduce((a,b)=>a+b,0);let x=Math.round((W-tot)/2);
      return tk.map((x0,i)=>{const e=criar(R.box,x0,"pm-ca pm-ex"+(cs&&cs[i]?" "+cs[i]:""),x,y,ws[i],32);x+=ws[i];return e})};
    const grupos=(R,on,y)=>{R.g=[];for(let i=0;i<d;i++){const e=criar(R.box,EM.repeat(k),"pm-txt pm-grupo pm-pop"+(i<on?" on":""),gx(i),y,gw,64);R.g.push(e)}};
    passos.push(P(`Quanto é ${n}/${d} de ${t} balas? Lembre: o de baixo é o todo repartido. Então repartimos as ${t} balas em ${d} grupos iguais.`,5000,async(ctx,R)=>{
      F.regra(R,"O de baixo reparte o todo");R.box.innerHTML="";F.pyri(R,gc(0));
      const tt=criar(R.box,"","pm-txt pm-pop",110,4,80,44);tt.innerHTML=fracHtml(`${n}/${d}`)+` de ${t}`;tt.style.fontSize="1.2rem";
      grupos(R,0,60);for(let i=1;i<d;i++)await F.ir(ctx,R,gc(i),600);dizer(ctx,`${t} em ${d} grupos`);await esperar(ctx,400)},{"fração de uma quantidade":"uma parte de um grupo de coisas, como 3/4 de 20 balas"}));
    passos.push(P(`${t} ÷ ${d} = ${k}: cada grupo tem ${k} balas. Um grupo é 1/${d} de ${t}.`,4500,async(ctx,R)=>{
      F.regra(R,"Divida pelo de baixo");R.box.innerHTML="";grupos(R,1,60);await F.ir(ctx,R,gc(0),700);
      linha(R,[String(t),"÷",String(d),"=",String(k)],150,["vm","vm","vm","","az"]);dizer(ctx,`1/${d} de ${t} = ${k}`);await esperar(ctx,900)}));
    passos.push(P(`Agora o de cima: pegamos ${n} grupos. ${k} × ${n} = ${r}. Então ${n}/${d} de ${t} = ${r}.`,4500,async(ctx,R)=>{
      F.regra(R,"Multiplique pelo de cima");R.box.innerHTML="";grupos(R,n,60);for(let i=0;i<n;i++)await F.ir(ctx,R,gc(i),600);
      linha(R,[String(k),"×",String(n),"=",String(r)],150,["vm","vm","vm","","az"]);F.fim(R,`${n}/${d} de ${t} = ${r}`,196);dizer(ctx,`${k} × ${n} = ${r}`);await esperar(ctx,500)}));
    passos.push(P(`Na conta seguida: ${t} ÷ ${d} × ${n}, na ordem em que aparecem. Primeiro ${t} ÷ ${d} = ${k}, depois ${k} × ${n} = ${r}.`,5000,async(ctx,R)=>{
      F.regra(R,"Na ordem em que aparecem");R.box.innerHTML="";
      const l1=linha(R,[String(t),"÷",String(d),"×",String(n)],14,["vm","vm","vm","",""]);await F.ir(ctx,R,150,700);
      const l2=linha(R,[String(k),"×",String(n)],62,["az","",""]);await esperar(ctx,400);l2.forEach(e=>e.classList.add("vm"));await F.ir(ctx,R,170,700);
      linha(R,[String(r)],110,["az"]);F.fim(R,`${t} ÷ ${d} × ${n} = ${r}`,180);dizer(ctx,`= ${r}`);await esperar(ctx,400)}));
    passos.push(P(`Macete: o de baixo divide, o de cima multiplica! Por isso ${n}/${d} de ${t} vira ${t} ÷ ${d} × ${n}.`,4500,async(ctx,R)=>{
      F.regra(R,"Macete: baixo divide, cima multiplica");R.box.innerHTML="";
      const fr=criar(R.box,"","pm-txt pm-pop",100,10,70,90);fr.innerHTML=fracHtml(`${n}/${d}`);fr.style.fontSize="2.4rem";
      const a=criar(R.box,`× ${n}`,"pm-ca az pm-pop",176,14,80,36),b=criar(R.box,`÷ ${d}`,"pm-ca vm pm-pop",176,60,80,36);a.style.fontSize=b.style.fontSize="1.5rem";
      await F.ir(ctx,R,135,700);await F.ir(ctx,R,216,700);F.fim(R,"baixo: ÷ (reparte) · cima: × (pega)",130);dizer(ctx,"baixo divide, cima multiplica");await esperar(ctx,500)}));
    passos.push(P(`Conferindo: sobrou ${d-n} ${d-n>1?"grupos":"grupo"} de ${k}, isto é, ${(d-n)*k} balas. ${r} + ${(d-n)*k} = ${t}: deu o todo inteiro!`,4500,async(ctx,R)=>{
      F.regra(R,"Confira: as partes juntas dão o todo");R.box.innerHTML="";grupos(R,n,60);await F.ir(ctx,R,gc(d-1),700);
      linha(R,[String(r),"+",String((d-n)*k),"=",String(t)],150,["az","","vm","","az"]);F.fim(R,`${r} + ${(d-n)*k} = ${t} ✔`,196);dizer(ctx,"o todo inteiro");await esperar(ctx,600)}));
    passos.push(P(`O caminho de volta: se 1/${d} de um número é ${k}, o todo tem ${d} grupos de ${k}: ${k} × ${d} = ${t}.`,4500,async(ctx,R)=>{
      F.regra(R,"De volta: multiplique pelo de baixo");R.box.innerHTML="";grupos(R,1,60);await F.ir(ctx,R,gc(0),700);
      linha(R,[String(k),"×",String(d),"=",String(t)],150,["vm","vm","vm","","az"]);await F.ir(ctx,R,150,700);dizer(ctx,`${k} × ${d} = ${t}`);await esperar(ctx,500)}));
    passos.push(P("Guarde: o de baixo reparte o todo (divida); o de cima diz quantos grupos (multiplique); e confira juntando as partes.",5000,async(ctx,R)=>{
      F.regra(R,"As 3 ideias para guardar");F.resumo(ctx,R,["O de baixo reparte o todo: divida","O de cima diz quantos grupos: multiplique","Confira: as partes juntas dão o todo"]);await esperar(ctx,2500)}));
    return{montar:montar4c(W,H),passos};
  }
});
