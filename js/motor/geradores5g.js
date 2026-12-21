/* Geradores do 5º ano — Lote G, o último (fases 21 a 24; livro A Conquista Matemática 5, U8, U9 e seções de Estatística):
   Decimais até milésimos · Somar e subtrair decimais · Multiplicar e dividir decimais · Tabelas e gráficos.
   Decisões da Joyce (plano do Lote G):
   - resposta decimal com até 3 casas: guardada em MILÉSIMOS (2,345 → 2345) com `dec3`; a criança digita com vírgula e
     2,3 = 2,30 = 2,300 (parseDec3 em trilha.js);
   - só decimal × número natural e decimal ÷ número natural (BNCC EF05MA08);
   - gráfico de linhas e média simples no Ouro.
   Dinheiro continua em centavos com `din` (fechaDin4). As dicas nunca trazem números. */
const d3=m=>{const i=Math.floor(m/1000),f=m%1000;return f5(i)+(f?","+String(f).padStart(3,"0").replace(/0+$/,""):"")};
/* fecha questão de resposta decimal (milésimos) */
function fechaDec5(tipo,sp){
  const {lac,rotOps,...r0}=sp,r={...r0,respTxt:sp.respTxt||d3(sp.resposta),chave:sp.enunciado+(sp.visual?JSON.stringify(sp.visual):"")};
  if(tipo==="escolha"){const s=new Set([sp.resposta]);for(const x of embaralhar(sp.sim||[]))if(s.size<4&&Number.isInteger(x)&&x>=0&&x!==sp.resposta)s.add(x);
    for(const k of embaralhar([10,100,1000,1,-10,-100,-1,-1000]))if(s.size<4&&sp.resposta+k>=0)s.add(sp.resposta+k);
    const op=embaralhar([...s]);return{...r,tipo:"escolha",opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,(rotOps&&rotOps[o])||d3(o)])),respTxt:(rotOps&&rotOps[sp.resposta])||r.respTxt}}
  if(tipo==="lacuna")return{...r,tipo:"lacuna",dec3:true,enunciado:lac||`${sp.enunciado} Resposta: ___`};
  return{...r,tipo:"digitar",dec3:true};
}
const ORD5=["unidade","décimo","centésimo","milésimo"];

/* ---------- 21. Decimais até milésimos ---------- */
function montarDecimais5(d,tipo,nivel){
  const dica="Depois da vírgula vêm os décimos, os centésimos e os milésimos: uma, duas ou três casas. Para comparar, iguale o número de casas completando com zeros; zeros no fim, depois da vírgula, não mudam o valor.";
  const fr2dec=()=>{const [den,c]=umDe([[10,1],[100,2],[1000,3]]),n=rnd(1,den-1);if(n%10===0)return fr2dec();const m=n*1000/den;
    return{...fechaDec5(tipo,{enunciado:`Como se escreve a fração decimal ${n}/${f5(den)} na forma de número decimal?`,lac:`Complete: ${n}/${f5(den)} = ___`,resposta:m,calc:`${n}*1000/${den}`,dica,sim:[m*10,m/10,n,m+1].filter(x=>Number.isInteger(x)),erro:`${den===10?"Décimos: 1":den===100?"Centésimos: 2":"Milésimos: 3"} ${c>1?"casas":"casa"} depois da vírgula: ${n}/${f5(den)} = ${d3(m)}.`}),fr:true}};
  const dec2fr=()=>{const [den,c]=umDe([[10,1],[100,2],[1000,3]]),n=rnd(1,den-1);if(n%10===0)return dec2fr();const m=n*1000/den;
    return{...fecha4(tipo,{enunciado:`O número ${d3(m)} é igual a quantos ${den===10?"décimos":den===100?"centésimos":"milésimos"}?`,lac:`Complete: ${d3(m)} = ___/${f5(den)}`,resposta:n,calc:`${n}`,dica,sim:[n*10,Math.floor(n/10),n+1,den-n].filter(x=>x>0&&x!==n),erro:`${d3(m)} tem ${c} ${c>1?"casas":"casa"} depois da vírgula: ${n} ${den===10?"décimos":den===100?"centésimos":"milésimos"} (${n}/${f5(den)}).`}),fr:true}};
  const extenso=()=>{const i=rnd(0,9),[den,nm]=umDe([[10,"décimos"],[100,"centésimos"],[1000,"milésimos"]]),n=rnd(2,den-1),m=i*1000+n*1000/den;if(n%10===0&&den>10)return extenso();
    const txt=(i?`${i===1?"um inteiro":ext3(i)+" inteiros"} e `:"")+`${ext3(n)} ${nm}`;return fechaDec5(tipo,{enunciado:`Como se escreve com algarismos: "${txt}"?`,lac:`Complete: ${txt} = ___`,resposta:m,calc:`${m}`,dica,sim:[m*10,Math.floor(m/10),i*1000+n,m+1000].filter(x=>x>=0),erro:`${nm} = ${den===10?1:den===100?2:3} ${den===10?"casa":"casas"} depois da vírgula: ${d3(m)}.`})};
  const quadro=()=>{const ds=[rnd(0,9),rnd(0,9),rnd(0,9),rnd(1,9)],m=ds[0]*1000+ds[1]*100+ds[2]*10+ds[3];return fechaDec5(tipo,{enunciado:"Que número decimal está escrito no quadro de ordens?",lac:"O número do quadro é ___",resposta:m,calc:`${m}`,visual:{tipo:"tabela",titulo:"Quadro de ordens",cols:["","U","d","c","m"],linhas:[["algarismo",...ds]]},dica,sim:[ds[3]*1000+ds[2]*100+ds[1]*10+ds[0],m*10%100000,Math.floor(m/10),m+100],erro:`U = ${ds[0]}, d = ${ds[1]}, c = ${ds[2]}, m = ${ds[3]}: ${d3(m)}.`})};
  const valor=()=>{let ds,k;do{ds=[rnd(1,9),rnd(1,9),rnd(1,9),rnd(1,9)];k=rnd(1,3)}while(ds.filter(x=>x===ds[k]).length>1);const m=ds.reduce((s,x,i)=>s+x*Math.pow(10,3-i),0),v=ds[k]*Math.pow(10,3-k);
    return fechaDec5(tipo,{enunciado:`No número ${d3(m)}, quanto vale o algarismo ${ds[k]}?`,lac:`No número ${d3(m)}, o ${ds[k]} vale ___`,resposta:v,calc:`${ds[k]}*${Math.pow(10,3-k)}`,dica,sim:[v*10,v/10,ds[k]*1000,v*100].filter(x=>Number.isInteger(x)&&x!==v),erro:`O ${ds[k]} está na casa dos ${ORD5[k]}s: vale ${d3(v)}.`})};
  const milesimos=()=>{const m=rnd(1001,9999);if(m%10===0)return milesimos();return fecha4(tipo,{enunciado:`Quantos milésimos há, ao todo, em ${d3(m)}?`,lac:`Complete: ${d3(m)} = ___ milésimos`,resposta:m,calc:`${m}`,dica,sim:[m/10|0,m*10,m%1000,m+1].filter(x=>x>0&&x!==m&&x<=99999),erro:`Cada inteiro tem 1 000 milésimos: ${d3(m)} = ${f5(m)} milésimos.`})};
  const decomp=()=>{const ds=[rnd(1,9),rnd(1,9),rnd(1,9),rnd(1,9)],m=ds[0]*1000+ds[1]*100+ds[2]*10+ds[3],p=[d3(ds[0]*1000),d3(ds[1]*100),d3(ds[2]*10),d3(ds[3])];
    return fechaDec5(tipo,{enunciado:`Quanto é ${p.join(" + ")}?`,lac:`Complete: ${p.join(" + ")} = ___`,resposta:m,calc:`${ds[0]*1000}+${ds[1]*100}+${ds[2]*10}+${ds[3]}`,dica,sim:[ds[0]*1000+ds[1]*10+ds[2]*100+ds[3],m+100,m*10%100000,ds.reduce((a,b)=>a+b,0)*1000],erro:`Cada algarismo na sua casa: ${d3(m)}.`})};
  const reta=()=>{const k=rnd(1,9);return fechaDec5(tipo,{enunciado:"Que número decimal o ponto vermelho marca na reta de 0 a 1 (dividida em décimos)?",lac:"O ponto marca ___",resposta:k*100,calc:`${k}*100`,visual:{tipo:"retaFr",d:10,m:k},dica,sim:[k*10,k*1000,(k+1)*100,(10-k)*100].filter(x=>x>0),erro:`De 0 a 1 há 10 partes (décimos) e o ponto está na ${k}ª: 0,${k}.`})};
  const maior=()=>{const k=rnd(2,8),vals=[k*100,(k-1)*100+rnd(1,9)*10+rnd(1,9),k*10+rnd(1,9),k*100+rnd(1,9)],mx=Math.max(...vals);
    return{enunciado:`Qual é o maior número: ${embaralhar(vals).map(d3).join(", ").replace(/, ([^,]+)$/," ou $1")}?`,tipo:"escolha",resposta:mx,calc:`Math.max(${vals.join(",")})`,opcoes:embaralhar(vals),rotulos:Object.fromEntries(vals.map(v=>[v,d3(v)])),respTxt:d3(mx),dica,sim:[],chave:"mx"+vals.join(),erro:`Com 3 casas: ${vals.map(v=>"0,"+String(v).padStart(3,"0")).join(", ")}. O maior é ${d3(mx)}.`}};
  const zeros=()=>{const k=rnd(1,9),m=k*100,rot={[m]:`0,${k}00`,[k*10]:`0,0${k}`,[k]:`0,00${k}`,[k*1000]:`${k},0`};const op=embaralhar([m,k*10,k,k*1000]);
    return{enunciado:`Qual destes números é igual a 0,${k}?`,tipo:"escolha",resposta:m,calc:`${k}*100`,opcoes:op,rotulos:Object.fromEntries(op.map(o=>[o,rot[o]])),respTxt:rot[m],dica,sim:[],chave:"z"+k,erro:`Zeros no fim, depois da vírgula, não mudam o valor: 0,${k} = 0,${k}0 = 0,${k}00. Zeros logo depois da vírgula mudam!`}};
  const meio=()=>{const vals=[];while(vals.length<3){const v=rnd(1,9)*100+umDe([0,rnd(1,9)*10,rnd(1,9)]);if(!vals.includes(v))vals.push(v)}const o=[...vals].sort((a,b)=>a-b);
    return fechaDec5(tipo,{enunciado:`Colocando ${embaralhar(vals).map(d3).join(", ").replace(/, ([^,]+)$/," e $1")} em ordem crescente, qual fica no meio?`,lac:`Em ordem crescente, no meio fica ___`,resposta:o[1],calc:`${o[1]}`,dica,sim:[o[0],o[2]],erro:`Com 3 casas: ${o.map(v=>"0,"+String(v).padStart(3,"0")).join(" < ")}. No meio: ${d3(o[1])}.`})};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const [den]=umDe([[10],[100],[1000]]),n=rnd(1,9)*(den===10?1:umDe([1,11])),m=n*1000/den;if(vd.has(m)||n>=den)continue;vd.add(m);pares.push({e:`${n}/${f5(den)}`,d:d3(m)})}
    return{...relac4("Ligue cada fração decimal ao seu número decimal.",pares,"d21",dica),fr:true}}
  let pool;
  if(nivel==="bronze")pool=[fr2dec,dec2fr,extenso,quadro];
  else if(nivel==="prata")pool=[valor,milesimos,decomp,reta];
  else pool=tipo==="escolha"?[maior,zeros,meio]:[meio,milesimos];
  return umDe(pool)();
}

/* ---------- 22. Somar e subtrair decimais ---------- */
function montarSomaSubDec5(d,tipo,nivel){
  const dica="Monte a conta com vírgula embaixo de vírgula e complete com zeros para as duas ficarem com o mesmo número de casas. Faça como com números inteiros e desça a vírgula no resultado.";
  const dec=(lo,hi,c)=>{const m=rnd(lo,hi)*1000+rnd(1,Math.pow(10,c)-1)*Math.pow(10,3-c);return m%10===0&&c===3?dec(lo,hi,c):m};
  const soma=()=>{const a=dec(1,20,rnd(1,2)),b=dec(1,20,rnd(1,3));return fechaDec5(tipo,{enunciado:`Quanto é ${d3(a)} + ${d3(b)}?`,lac:`Complete: ${d3(a)} + ${d3(b)} = ___`,resposta:a+b,calc:`${a}+${b}`,dica,sim:[a+b+100,a+b-10,a+b+1000,a+b*10].filter(x=>x>0),erro:`Vírgula embaixo de vírgula, completando com zeros: ${d3(a)} + ${d3(b)} = ${d3(a+b)}.`})};
  const sub=()=>{const a=rnd(3,30)*1000+umDe([0,rnd(1,9)*100]),b=dec(1,Math.floor(a/1000)-1,rnd(1,2));return fechaDec5(tipo,{enunciado:`Quanto é ${d3(a)} − ${d3(b)}?`,lac:`Complete: ${d3(a)} − ${d3(b)} = ___`,resposta:a-b,calc:`${a}-${b}`,dica,sim:[a-b+100,a-b-10,a+b,a-b+1000].filter(x=>x>0),erro:`Complete com zeros (${d3(a)} vira ${(a/1000).toFixed(2).replace(".",",")}) e subtraia com trocas: ${d3(a-b)}.`})};
  const troco=()=>{const pago=umDe([1000,2000,5000,10000]),p=rnd(Math.floor(pago/400),pago/100-1)*100+rnd(1,19)*5,r=pago-p;if(r<=0)return troco();return fechaDin4(tipo,{enunciado:`Paguei com ${Rs(pago)} uma compra de ${Rs(p)}. Quanto recebi de troco?`,lac:`${Rs(pago)} − ${Rs(p)} = R$ ___`,resposta:r,calc:`${pago}-${p}`,dica,sim:[r+100,r-10,pago+p,r+5].filter(x=>x>0),erro:`${Rs(pago)} − ${Rs(p)} = ${Rs(r)}.`})};
  const doisPassos=()=>{const a=dec(5,30,2),b=dec(1,10,2),c=dec(1,4,1),r=a+b-c;if(r<=0)return doisPassos();return fechaDec5(tipo,{enunciado:`Quanto é ${d3(a)} + ${d3(b)} − ${d3(c)}?`,lac:`Complete: ${d3(a)} + ${d3(b)} − ${d3(c)} = ___`,resposta:r,calc:`${a}+${b}-${c}`,dica,sim:[a+b+c,a-b-c,r+100,r-10].filter(x=>x>0),erro:`Primeiro ${d3(a)} + ${d3(b)} = ${d3(a+b)}; depois − ${d3(c)} = ${d3(r)}.`})};
  const compras=()=>{const p1=rnd(2,15)*100+rnd(1,19)*5,p2=rnd(2,15)*100+rnd(1,19)*5,pago=Math.ceil((p1+p2)/1000)*1000+umDe([0,1000]),r=pago-p1-p2;if(r<=0)return compras();
    return fechaDin4(tipo,{enunciado:`Comprei um caderno de ${Rs(p1)} e uma caneta de ${Rs(p2)}. Paguei com ${Rs(pago)}. Quanto recebi de troco?`,u:"reais",resposta:r,calc:`${pago}-${p1}-${p2}`,dica,sim:[p1+p2,r+100,pago-p1,r-5].filter(x=>x>0&&x!==r),erro:`Total: ${Rs(p1)} + ${Rs(p2)} = ${Rs(p1+p2)}; troco: ${Rs(pago)} − ${Rs(p1+p2)} = ${Rs(r)}.`})};
  const medida=()=>{const m=rnd(1,4)*1000+umDe([0,500,250,750]),cm=rnd(1,9)*10+umDe([0,5]),r=m+cm*10;return fechaDec5(tipo,{enunciado:`Uma fita de ${d3(m)} m foi emendada com outra de ${cm} cm. Quantos metros tem a fita inteira?`,lac:`${d3(m)} m + ${cm} cm = ___ m`,u:"m",resposta:r,calc:`${m}+${cm}*10`,dica:"Antes de somar, deixe as duas medidas na mesma unidade: centímetros viram metros dividindo por cem.",sim:[m+cm*1000,m+cm,r+100,r-10].filter(x=>x>0&&x!==r),erro:`${cm} cm = ${d3(cm*10)} m; ${d3(m)} + ${d3(cm*10)} = ${d3(r)} m.`})};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const a=rnd(1,9)*100+rnd(1,9)*10,b=rnd(1,9)*100,s=Math.random()<.5,r=s?a+b:Math.abs(a-b);if(vd.has(r)||r===0)continue;vd.add(r);pares.push({e:s?`${d3(a)} + ${d3(b)}`:`${d3(Math.max(a,b))} − ${d3(Math.min(a,b))}`,d:d3(r)})}return relac4("Ligue cada conta ao seu resultado.",pares,"s22",dica)}
  let pool;
  if(nivel==="bronze")pool=[soma,soma];
  else if(nivel==="prata")pool=[sub,troco,sub];
  else pool=[doisPassos,compras,medida];
  return umDe(pool)();
}

/* ---------- 23. Multiplicar e dividir decimais ---------- */
function montarMultDivDec5(d,tipo,nivel){
  const dica="Vezes dez, cem ou mil: a vírgula anda uma, duas ou três casas para a direita; dividir: anda para a esquerda. Para multiplicar um decimal por um número natural, faça sem a vírgula e depois conte as casas.";
  const anda=()=>{const m=rnd(1,99)*100+rnd(0,9)*10+rnd(1,9),q=umDe([10,100,1000]),vezes=Math.random()<.5;if(!vezes&&m%q!==0&&m%(q/10|1)!==0){}
    const r=vezes?m*q:m/q;if(!Number.isInteger(r)||r>99999)return anda();
    return fechaDec5(tipo,{enunciado:`Quanto é ${d3(m)} ${vezes?"×":"÷"} ${f5(q)}?`,lac:`Complete: ${d3(m)} ${vezes?"×":"÷"} ${f5(q)} = ___`,resposta:r,calc:`${m}${vezes?"*":"/"}${q}`,dica,sim:[vezes?m*q/10:m/q*10,vezes?m*q*10:m/q/10,m,vezes?m/q:m*q].filter(x=>Number.isInteger(x)&&x>0&&x!==r&&x<=99999),erro:`A vírgula anda ${String(q).length-1} ${q>10?"casas":"casa"} para a ${vezes?"direita":"esquerda"}: ${d3(r)}.`})};
  const mult=()=>{const m=rnd(1,9)*1000+rnd(1,99)*10,n=rnd(2,9),r=m*n;if(m%100===0)return mult();return fechaDec5(tipo,{enunciado:`Quanto é ${d3(m)} × ${n}?`,lac:`Complete: ${d3(m)} × ${n} = ___`,resposta:r,calc:`${m}*${n}`,dica,sim:[r*10,r/10|0,m+n*1000,r+100].filter(x=>x>0&&x!==r),erro:`Sem a vírgula: ${m/10} × ${n} = ${r/10}; ${d3(m).split(",")[1].length} casas depois da vírgula: ${d3(r)}.`})};
  const div=()=>{const n=rnd(2,9),q=rnd(1,30)*100+umDe([0,rnd(1,9)*10]),m=q*n;if(m>99999||m%10)return div();return fechaDec5(tipo,{enunciado:`Quanto é ${d3(m)} ÷ ${n}?`,lac:`Complete: ${d3(m)} ÷ ${n} = ___`,resposta:q,calc:`${m}/${n}`,dica,sim:[q*10,q/10|0,q+100,m-n*1000].filter(x=>x>0&&x!==q),erro:`Na chave, ponha a vírgula no quociente quando descer o primeiro algarismo depois da vírgula: ${d3(m)} ÷ ${n} = ${d3(q)}.`})};
  const medida=()=>{const k=rnd(0,4);
    if(k===0){const m=rnd(1,9)*1000+rnd(1,9)*100+umDe([0,rnd(1,9)*10]);return fecha4(tipo,{enunciado:`Quantos centímetros há em ${d3(m)} m?`,lac:`Complete: ${d3(m)} m = ___ cm`,u:"cm",resposta:m/10,calc:`${m}/10`,dica,sim:[m,m/100|0,m/10+10,m/10*10].filter(x=>x>0&&x!==m/10),erro:`De m para cm, × 100: ${d3(m)} × 100 = ${m/10} cm.`})}
    if(k===1){const g=rnd(1,9)*1000+rnd(1,99)*10;return fechaDec5(tipo,{enunciado:`Quantos quilogramas há em ${f5(g)} g?`,lac:`Complete: ${f5(g)} g = ___ kg`,u:"kg",resposta:g,calc:`${g}`,dica,sim:[g*10,g/10|0,g+1000,g/100|0].filter(x=>x>0&&x!==g),erro:`De g para kg, ÷ 1 000 (a vírgula anda 3 casas para a esquerda): ${d3(g)} kg.`})}
    if(k===2){const l=rnd(1,9)*1000+rnd(1,9)*100+umDe([0,50]);return fecha4(tipo,{enunciado:`Quantos mililitros há em ${d3(l)} L?`,lac:`Complete: ${d3(l)} L = ___ mL`,u:"mL",resposta:l,calc:`${l}`,dica,sim:[l/10|0,l*10,l+100,l+1000].filter(x=>x>0&&x!==l&&x<=99999),erro:`De L para mL, × 1 000: ${d3(l)} × 1 000 = ${f5(l)} mL.`})}
    if(k===3){const c=rnd(101,999);return fechaDec5(tipo,{enunciado:`Quantos metros há em ${c} cm?`,lac:`Complete: ${c} cm = ___ m`,u:"m",resposta:c*10,calc:`${c}*10`,dica,sim:[c,c*100,c*10+100,c/10|0].filter(x=>x>0&&x!==c*10),erro:`De cm para m, ÷ 100: ${d3(c*10)} m.`})}
    const km=rnd(1,9)*1000+rnd(1,9)*100;return fecha4(tipo,{enunciado:`Quantos metros há em ${d3(km)} km?`,lac:`Complete: ${d3(km)} km = ___ m`,u:"m",resposta:km,calc:`${km}`,dica,sim:[km/10,km*10,km+100,km/100].filter(x=>Number.isInteger(x)&&x>0&&x!==km&&x<=99999),erro:`De km para m, × 1 000: ${d3(km)} × 1 000 = ${f5(km)} m.`})};
  const pct=()=>{const [p,f]=umDe([[10,10],[50,2],[25,4]]),q=rnd(11,99)*(f===4?1:1);const r=q*1000/f;if(!Number.isInteger(r)||r%1000===0)return pct();
    return fechaDec5(tipo,{enunciado:`Quanto é ${p}% de ${q}?`,lac:`Complete: ${p}% de ${q} = ___`,resposta:r,calc:`${q}*1000/${f}`,dica,sim:[r*10,r/10|0,q*1000/2,r+1000].filter(x=>Number.isInteger(x)&&x>0&&x!==r),erro:`${p}% é ${p===10?"dividir por 10":p===50?"a metade":"a metade da metade"}: ${q} ÷ ${f} = ${d3(r)}.`})};
  const preco=()=>{const p=rnd(2,25)*100+umDe([50,25,75,90,10]),n=rnd(2,6);return fechaDin4(tipo,{enunciado:`Um caderno custa ${Rs(p)}. Quanto custam ${n} cadernos?`,lac:`${n} × ${Rs(p)} = R$ ___`,u:"reais",resposta:p*n,calc:`${p}*${n}`,dica,sim:[p*n+100,p+n*100,p*(n-1),p*n*10].filter(x=>x>0&&x!==p*n),erro:`${n} × ${Rs(p)} = ${Rs(p*n)}.`})};
  const partilha=()=>{const q=rnd(0,1);if(q===0){const b=rnd(3,30),t=3*b;return fecha4(tipo,{enunciado:`Ana e Bia vão dividir R$ ${t}. Ana recebe o dobro de Bia. Quanto Bia recebe?`,lac:`R$ ${t}: Ana recebe o dobro de Bia. Bia recebe R$ ___`,u:"reais",resposta:b,calc:`${t}/3`,dica:"Na partilha desigual, pense em partes: se uma recebe o dobro, o total tem três partes iguais (uma da menor e duas da maior).",sim:[t/2,2*b,b+1,t-b].filter(x=>Number.isInteger(x)&&x!==b),erro:`Bia = 1 parte, Ana = 2 partes: 3 partes. ${t} ÷ 3 = ${b}: Bia recebe R$ ${b} e Ana R$ ${2*b}.`})}
    const b=rnd(5,40),k=rnd(2,10),t=2*b+k;return fecha4(tipo,{enunciado:`Leo e Davi têm juntos ${t} figurinhas. Leo tem ${k} a mais que Davi. Quantas figurinhas tem Davi?`,lac:`Juntos ${t}, Leo tem ${k} a mais: Davi tem ___`,u:"figurinhas",resposta:b,calc:`(${t}-${k})/2`,dica:"Tire a diferença do total; o que sobra se divide igualmente entre os dois.",sim:[t/2|0,b+k,t-k,b+1].filter(x=>x>0&&x!==b),erro:`${t} − ${k} = ${t-k}; ${t-k} ÷ 2 = ${b}: Davi tem ${b} e Leo ${b+k}.`})};
  if(tipo==="relacionar"){const pares=[],vd=new Set();let g=0;while(pares.length<4&&g++<200){const m=rnd(1,9)*100+rnd(1,9)*10+rnd(1,9),q=umDe([10,100,1000]),r=m*q;if(vd.has(r))continue;vd.add(r);pares.push({e:`${d3(m)} × ${f5(q)}`,d:d3(r)})}return relac4("Ligue cada multiplicação ao resultado.",pares,"m23",dica)}
  let pool;
  if(nivel==="bronze")pool=[anda,anda];
  else if(nivel==="prata")pool=[mult,div,medida];
  else pool=[pct,preco,partilha];
  return umDe(pool)();
}

/* ---------- 24. Tabelas e gráficos ---------- */
/* gráfico de linhas: valores ao longo dos dias, com marcas e grade */
function svgLinhas5(v){
  const n=v.vals.length,L=44,Rt=308,T=34,B=170,sc=(B-T)/v.max,x=i=>L+(Rt-L)*(i+.5)/n,y=q=>B-q*sc;let s="";
  for(let t=0;t<=v.max;t+=v.passo)s+=`<line x1="${L}" y1="${y(t).toFixed(1)}" x2="${Rt}" y2="${y(t).toFixed(1)}" stroke="${t?"#cfd6ee":"#16224a"}" stroke-width="${t?1:2}"/><text x="${L-6}" y="${(y(t)+4).toFixed(1)}" text-anchor="end" font-size="11" font-weight="700" fill="#16224a">${t}</text>`;
  s+=`<polyline points="${v.vals.map((q,i)=>x(i).toFixed(1)+","+y(q).toFixed(1)).join(" ")}" fill="none" stroke="#d62839" stroke-width="3"/>`;
  v.vals.forEach((q,i)=>{s+=`<circle data-valor="${q}" data-rot="${v.rot[i]}" cx="${x(i).toFixed(1)}" cy="${y(q).toFixed(1)}" r="5" fill="#d62839" stroke="#fff" stroke-width="2"/><text x="${x(i).toFixed(1)}" y="${B+16}" text-anchor="middle" font-size="11" font-weight="700" fill="#16224a">${v.rot[i]}</text>`});
  return `<svg viewBox="0 0 320 200" role="img" aria-label="gráfico de linhas: ${v.titulo}" class="graficoSvg linhasSvg" data-linhas="${v.vals.join(",")}"><text x="160" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="#16224a">${v.titulo}</text>${s}</svg>`;
}
function montarGraficos5(d,tipo,nivel){
  const dica="Leia primeiro o título, os eixos e a legenda. Ache a linha e a coluna (ou a barra, ou o ponto) e só então o número. Para a média, some todos os valores e divida pela quantidade de valores.";
  const tab=()=>{const it=dadosEst(4,12,60),x=umDe(it);return fecha4(tipo,{enunciado:`Segundo a tabela, quantos ${x.nome} foram capturados?`,lac:`Na tabela, foram ___ ${x.nome}.`,resposta:x.n,calc:`${x.n}`,visual:visTab2(it),dica,sim:it.map(y=>y.n).filter(n=>n!==x.n),erro:`Na linha do ${x.nome}: ${x.n}.`})};
  const pic=()=>{const vale=umDe([2,5,10]),it=dadosEst(4,1,6),x=umDe(it),r=x.n*vale;return fecha4(tipo,{enunciado:`No pictograma, cada ícone vale ${vale}. Quantos ${x.nome} foram capturados?`,lac:`Cada ícone vale ${vale}: foram ___ ${x.nome}.`,resposta:r,calc:`${x.n}*${vale}`,visual:visPic(it,vale),dica,sim:[x.n,r+vale,r-vale,x.n+vale].filter(y=>y>0&&y!==r),erro:`${x.n} ícones × ${vale} = ${r}.`})};
  const dupla=()=>{const D=dadosDupla(3,3,2,20),i=rnd(0,2),j=rnd(0,2),r=D.itens[i].v[j];return fecha4(tipo,{enunciado:`Na tabela de dupla entrada, quantos ${D.itens[i].nome} foram capturados na ${D.dias[j]}?`,lac:`Na ${D.dias[j]}, foram ___ ${D.itens[i].nome}.`,resposta:r,calc:`${r}`,visual:visDupla(D),dica,sim:D.itens[i].v.concat(D.itens.map(x=>x.v[j])).filter(n=>n!==r),erro:`Linha do ${D.itens[i].nome} com a coluna da ${D.dias[j]}: ${r}.`})};
  const totalCol=()=>{const D=dadosDupla(3,3,2,20),j=rnd(0,2),r=D.itens.reduce((s,x)=>s+x.v[j],0);return fecha4(tipo,{enunciado:`Quantos Pokémon foram capturados ao todo na ${D.dias[j]}?`,lac:`Na ${D.dias[j]}, foram ___ ao todo.`,resposta:r,calc:D.itens.map(x=>x.v[j]).join("+"),visual:visDupla(D),dica,sim:[r+1,r-1,r+10].filter(x=>x>0),erro:`Somando a coluna da ${D.dias[j]}: ${D.itens.map(x=>x.v[j]).join(" + ")} = ${r}.`})};
  const dif=()=>{const passo=umDe([5,10]),it=dadosEst(4,1,8,passo),[a,b]=parMaior(it),t=umDe(["colunas","barras"]);return fecha4(tipo,{enunciado:`No gráfico de ${t}, quantos ${a.nome} foram capturados a mais que ${b.nome}?`,lac:`Foram ___ ${a.nome} a mais que ${b.nome}.`,resposta:a.n-b.n,calc:`${a.n}-${b.n}`,visual:visGraf(it,t,passo,a.n+passo),dica,sim:[a.n+b.n,a.n,b.n].filter(x=>x!==a.n-b.n),erro:`${a.n} − ${b.n} = ${a.n-b.n}.`})};
  const quemMais=()=>{const passo=umDe([5,10]),it=dadosEst(4,1,8,passo),[a]=parMaior(it);return fechaNome4({enunciado:"Qual Pokémon foi o mais capturado, segundo o gráfico?",visual:visGraf(it,umDe(["colunas","barras"]),passo,a.n+passo),dica,erro:`A maior é a do ${a.nome} (${a.n}).`},it.map(x=>x.nome),a.nome,{chave:"qm5"+it.map(x=>x.nome+x.n).join()})};
  const DIAS=["seg","ter","qua","qui","sex"];
  const linhaVal=()=>{const vals=DIAS.map(()=>rnd(4,16)*2),i=rnd(0,4);return fecha4(tipo,{enunciado:`No gráfico de linhas, qual era a temperatura (°C) na ${DIAS[i]}?`,lac:`Na ${DIAS[i]}, o termômetro marcou ___ °C.`,u:"°C",resposta:vals[i],calc:`${vals[i]}`,visual:{tipo:"linhas5",titulo:"Temperatura ao meio-dia (°C)",rot:DIAS,vals,max:36,passo:4},dica,sim:vals.filter(x=>x!==vals[i]),erro:`O ponto da ${DIAS[i]} está no ${vals[i]}.`})};
  const linhaVar=()=>{let vals,i;do{vals=DIAS.map(()=>rnd(4,16)*2);i=rnd(0,3)}while(vals[i]===vals[i+1]);const sobe=vals[i+1]>vals[i],r=Math.abs(vals[i+1]-vals[i]);
    return fecha4(tipo,{enunciado:`No gráfico de linhas, de ${DIAS[i]} para ${DIAS[i+1]} a temperatura ${sobe?"subiu":"desceu"}. Quantos graus?`,lac:`De ${DIAS[i]} para ${DIAS[i+1]} a temperatura ${sobe?"subiu":"desceu"} ___ graus.`,u:"graus",resposta:r,calc:`${Math.max(vals[i],vals[i+1])}-${Math.min(vals[i],vals[i+1])}`,visual:{tipo:"linhas5",titulo:"Temperatura ao meio-dia (°C)",rot:DIAS,vals,max:36,passo:4},dica,sim:[vals[i],vals[i+1],r+2,r+4].filter(x=>x>0&&x!==r),erro:`${vals[i]} °C → ${vals[i+1]} °C: ${sobe?"subiu":"desceu"} ${r} graus.`})};
  const media=()=>{const k=rnd(3,5),m=rnd(4,20);let vals;do{vals=Array.from({length:k},()=>m+rnd(-4,4));const s=vals.reduce((a,b)=>a+b,0);vals[k-1]+=m*k-s}while(vals.some(x=>x<=0)||new Set(vals).size<2);
    return fecha4(tipo,{enunciado:`Lia fez ${vals.join(", ").replace(/, (\d+)$/," e $1")} pontos em ${k} jogos. Qual foi a média de pontos por jogo?`,lac:`A média de ${vals.join(", ")} é ___`,u:"pontos",resposta:m,calc:`(${vals.join("+")})/${k}`,dica,sim:[m+1,m-1,Math.max(...vals),m*k].filter(x=>x>0&&x!==m),erro:`Soma: ${vals.join(" + ")} = ${m*k}; ${m*k} ÷ ${k} = ${m}.`})};
  const qualGraf=()=>{const [txt,r]=umDe([["a temperatura de uma cidade em cada dia da semana, para ver se subiu ou desceu","gráfico de linhas"],["quantos alunos preferem cada fruta, comparando as quantidades","gráfico de colunas"],["o número de Pokémon de cada tipo, desenhando um ícone para cada 2 Pokémon","pictograma"],["os pontos de cada time em cada rodada, com linhas e colunas","tabela de dupla entrada"]]);
    return fechaNome4({enunciado:`Qual é o melhor jeito de mostrar ${txt}?`,dica,erro:`O melhor é o ${r}.`},["gráfico de linhas","gráfico de colunas","pictograma","tabela de dupla entrada"],r)};
  if(tipo==="relacionar"){const it=dadosEst(4,12,48);return{...relac4("Ligue cada Pokémon à sua quantidade na tabela.",it.map(x=>({e:x.nome,d:String(x.n)})),"g24"+it.map(x=>x.n).join(),dica),visual:visTab2(it)}}
  let pool;
  if(nivel==="bronze")pool=tipo==="escolha"?[tab,pic,quemMais]:[tab,pic];
  else if(nivel==="prata")pool=[dupla,totalCol,dif];
  else pool=tipo==="escolha"?[linhaVal,linhaVar,qualGraf,media]:[linhaVal,linhaVar,media];
  return umDe(pool)();
}
Object.assign(GER,{
  decimais5:(d,tipo,nivel)=>montarDecimais5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  somasubdec5:(d,tipo,nivel)=>montarSomaSubDec5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  multdivdec5:(d,tipo,nivel)=>montarMultDivDec5(d,tipo||tipoAleatorio(),nivelA(d,nivel)),
  graficos5:(d,tipo,nivel)=>montarGraficos5(d,tipo||tipoAleatorio(),nivelA(d,nivel))
});
