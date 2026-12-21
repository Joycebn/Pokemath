/* Visual da trilha de fases: cada ANO é uma zona; cada FASE é um botão no caminho (PEDESTAL do mapa de aventura nas zonas ilustradas; tábua nas outras); tocar abre a folha com os
   3 níveis (Bronze, Prata e Ouro). Aqui só se DESENHA: as regras (vidas, tentativas, liberação) continuam em trilha.js e matriz.js.
   Nada novo é gravado: o estado do círculo é calculado a partir dos 3 níveis. */
const MEDALHA={bronze:"🥉",prata:"🥈",ouro:"🥇"};
const ROT_CIRC={bloqueado:"bloqueada",disponivel:"disponível",concluido:"concluída",refazer:"para refazer"};

/* situação da fase inteira, a partir dos 3 níveis */
function estadoFase(f){
  const e=NIVEIS.map(n=>estadoNivel(f,n));
  if(e[0]==="bloqueado")return"bloqueado";
  if(e[2]==="concluido")return"concluido";
  if(e.includes("refazer"))return"refazer";
  return"disponivel";
}
/* melhor medalha já conquistada na fase (ou "") */
function medalhaFase(f){let m="";NIVEIS.forEach(n=>{if(estadoNivel(f,n)==="concluido")m=MEDALHA[n]});return m}
/* o ano está completo quando todas as fases existentes têm o Ouro e não há fase "em breve" pendente */
function anoCompleto(a){const fs=fasesDoAno(a);return fs.length>0&&!(EM_BREVE[a]||[]).length&&fs.every(f=>estadoFase(f)==="concluido")}

/* pos = [x%,y%] quando a zona é ilustrada (círculo sobre a imagem); sem pos, vai no caminho em zigue-zague */
const classePos=(i,pos)=>pos?(pos[2]==="e"?"esq":pos[2]==="d"?"dir":pos[0]>50?"esq":"dir"):`l${i%4}`;
const estiloPos=pos=>pos?` style="left:${pos[0]}%;top:${pos[1]}%"`:"";
function noCirculo(f,i,pos,tipo){
  tipo=tipo||"tabua";
  if(tipo==="pedestal")return noPedestal(f,i,pos);
  const st=estadoFase(f),m=medalhaFase(f);
  return `<li class="no ${classePos(i,pos)} ${st==="concluido"?"feito":""}"${estiloPos(pos)}><button class="circulo ${tipo} ${st}" data-fase="${f.id}" data-estado="${st}" aria-label="${f.titulo}, ${ROT_CIRC[st]}" onclick="abrirFolhaFase('${f.id}')"><span class="ic">${f.icone}</span>${st==="bloqueado"?`<span class="cad">🔒</span>`:""}${st==="concluido"?`<span class="selo" aria-hidden="true">✔</span>`:""}${m?`<span class="medalha">${m}</span>`:""}</button>${pos?"":`<span class="tit">${f.titulo}</span>`}</li>`;
}
function noEmBreve(t,i,pos,tipo){
  tipo=tipo||"tabua";
  if(tipo==="pedestal")return `<li class="no breve ${classePos(i,pos)}"${estiloPos(pos)}><button class="circulo pedestal embreve" disabled title="${t} (em breve)" aria-label="${t}, em breve"><span class="ic">🔒</span><span class="num" aria-hidden="true">${i+1}</span></button><span class="nuvem" aria-hidden="true"></span></li>`;
  /* na zona ilustrada os "em breve" são só cadeados (o nome fica no rótulo e no title) para não cobrir a trilha da imagem */
  return `<li class="no ${classePos(i,pos)}"${estiloPos(pos)}><button class="circulo ${tipo} embreve" disabled title="${t} (em breve)" aria-label="${t}, em breve"><span class="ic">🔒</span></button>${pos?"":`<span class="tit">${t} <small>(em breve)</small></span>`}</li>`;
}
/* ---------- mapa de aventura (zonas ilustradas com botao:"pedestal") ---------- */
/* fase em que a criança está: a 1ª fase ainda não completa do ano escolar dela (depois, dos outros anos liberados) */
function faseAtual(){
  const ae=S.cfg&&S.cfg.anoEscolar,anos=Object.keys(ANOS).map(Number).filter(a=>anoLiberado(a)).sort((a,b)=>a===ae?-1:b===ae?1:a-b);
  for(const a of anos)for(const f of fasesDoAno(a)){const st=estadoFase(f);if(st==="disponivel"||st==="refazer")return f}
  return null;
}
/* próximo nível que falta na fase (o 1º disponível ou para refazer) */
const proximoNivel=f=>NIVEIS.find(n=>{const s=estadoNivel(f,n);return s==="disponivel"||s==="refazer"})||null;
/* botão JOGAR!: abre direto o próximo nível que falta da fase atual (as regras de bloqueio e de tentativas continuam em abrirNivel) */
function jogarAgora(){
  const f=faseAtual();if(!f){toast("Parabéns! Você completou todas as fases liberadas! 🎉");return}
  abrirNivel(f.id,proximoNivel(f)||"bronze");
}
/* as 3 medalhas pequenas (Bronze, Prata, Ouro): acesa quando o nível já foi concluído; o Ouro vazio mostra a Pokébola (o prêmio do Ouro) */
const medsPed=(f,prox)=>NIVEIS.map(n=>`<i class="md ${n}${estadoNivel(f,n)==="concluido"?" on":""}${n===prox?" prox":""}" data-n="${n}"></i>`).join("");
function noPedestal(f,i,pos){
  const st=estadoFase(f),atual=faseAtual(),eh=!!(atual&&atual.id===f.id&&pos),x=pos?pos[0]:50;
  let extra="";
  if(eh){
    const prox=proximoNivel(f),lado=x<16?"dir":x>84?"esq":x<50?"esq":"dir",outro=lado==="dir"?"esq":"dir",cabe=outro==="esq"?x-15>=0:x+15<=100,mac=typeof macetesDaFase==="function"?macetesDaFase(f):[];
    extra=`<img class="pyriNo" src="${IMG(S.comp||PYRI_ID)}" alt="" aria-hidden="true" onerror="this.style.visibility='hidden'">`
      +`<span class="marcador ${lado}" aria-label="Níveis de ${f.titulo}" role="img">${medsPed(f,prox)}</span>`
      +(mac.length&&cabe?`<button class="cartaMac ${outro}" aria-label="Macete de ${f.titulo}" onclick="abrirMacetesFase('${f.id}')">💡</button>`:"");
  }
  return `<li class="no ${classePos(i,pos)} ${st==="concluido"?"feito":""}${eh?" atual":""}"${estiloPos(pos)}><button class="circulo pedestal ${st}" data-fase="${f.id}" data-estado="${st}" aria-label="${f.titulo}, ${ROT_CIRC[st]}" onclick="abrirFolhaFase('${f.id}')"><span class="ic">${f.icone}</span><span class="num" aria-hidden="true">${i+1}</span>${eh?"":`<span class="meds" aria-hidden="true">${medsPed(f)}</span>`}${st==="bloqueado"?`<span class="cad">🔒</span>`:""}${st==="concluido"?`<span class="selo" aria-hidden="true">✔</span>`:""}</button>${extra}</li>`;
}
/* caminho brilhante: curva suave que passa por todos os pontos; a parte já feita (até a fase atual) brilha mais */
function curvaPontos(P){
  if(!P.length)return"";const f=v=>v.toFixed(2);let d=`M${f(P[0][0])} ${f(P[0][1])}`;
  for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;
    d+=` C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`}
  return d;
}
function svgCaminho(a,n,feitos){
  const z=ZONAS[a],[w,h]=(z.aspecto||"800/1732").split("/").map(Number),H=100*h/w,P=z.pontos.slice(0,n).map(p=>[p[0],p[1]*H/100]);
  const todo=curvaPontos(P),feito=feitos>0?curvaPontos(P.slice(0,feitos+1)):"";
  return `<svg class="trilhaSvg" viewBox="0 0 100 ${H.toFixed(2)}" preserveAspectRatio="none" aria-hidden="true" data-feitos="${feitos}"><defs><filter id="brilho${a}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.1"/></filter></defs>
  <path class="tBorda" d="${todo}"/><path class="tBase" d="${todo}"/><path class="tPontos" d="${todo}"/>${feito?`<path class="tGlow" d="${feito}" filter="url(#brilho${a})"/><path class="tFeito" d="${feito}"/><path class="tLinha" d="${feito}"/>`:""}</svg>`;
}
const decorZona=a=>((ZONAS[a].tema||{}).decor||[]).map(([id,x,y,w])=>`<img class="decor" data-decor="${id}" src="${IMG(id)}" alt="" aria-hidden="true" loading="lazy" style="left:${x}%;top:${y}%;width:${w}%" onerror="this.remove()">`).join("")
  +(((ZONAS[a].tema||{}).voa)?(([id,x,y,w])=>`<img class="decor voa" data-voa="${id}" src="${IMG(id)}" alt="" aria-hidden="true" loading="lazy" style="left:${x}%;top:${y}%;width:${w}%" onerror="this.remove()">`)(ZONAS[a].tema.voa):"");   /* tema.voa: o lendário voando no céu do cenário (5º ano: Ho-Oh perto da torre e do arco-íris) */
const varsTema=t=>t?`;--pd1:${t.pd1};--pd2:${t.pd2};--pdRim:${t.rim};--pdLado:${t.lado};--pdGlow:${t.glow};--cam:${t.cam};--cam2:${t.cam2}`:"";
/* topo da trilha: ofensiva e moedas (como no Início) */
function hudTrilha(){const aceso=S.last===hoje();return `<div class="topo hudTrilha"><div class="fogo ${aceso?"on":""}">🔥<b>${S.streak||0}</b><small>${S.streak===1?"dia":"dias"}</small></div><div class="moedas">🪙 ${S.coins||0}</div></div>`}

function portalZona(a){
  const z=ZONAS[a],ok=anoCompleto(a),rec=(S.lendZona||{})[a];
  if(rec)return `<div class="portal recebido" data-lendario="${z.lendario.id}" data-completo="1" data-recebido="${rec}" role="button" tabindex="0" aria-label="Ver ${z.lendario.nome} na Pokédex" onclick="ir('dex')"><img class="sil" src="${IMG(z.lendario.id)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
  <span>🏆 <b>${z.lendario.nome}</b> é seu! Recebido em ${dataBR(rec)}.</span></div>`;      // v51: lendário já entregue
  return `<div class="portal" data-lendario="${z.lendario.id}" data-completo="${ok?1:0}"><img class="sil ${ok?"":"escura"}" src="${IMG(z.lendario.id)===PYRI_IMG?PYRI_FOTO:IMG(z.lendario.id)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
  <span>${ok?`✅ Zona concluída! O portal está se abrindo para <b>${z.lendario.nome}</b>.`:`Conclua todas as fases do ano para receber <b>${z.lendario.nome}</b>.`}</span></div>`;
}
function htmlZona(a){
  const z=ZONAS[a],lib=anoLiberado(a),fs=fasesDoAno(a),brev=EM_BREVE[a]||[];
  const tipo=z.botao||"tabua",ilus=!!(z.fundo&&z.pontos&&(fs.length||brev.length)&&z.pontos.length>=fs.length+brev.length);   // faltou ponto para alguma fase → volta ao degradê (nunca esconde fase)
  const mapa=ilus&&tipo==="pedestal";
  let h=`<section class="zona z${a} ${ilus?"ilus":""}${mapa?" mapa":""} ${ilus&&fs.length+brev.length>16?"semrot":""}${mapa&&z.tema&&z.tema.img?" pdimg":""} ${lib?"":"bloq"}" data-ano="${a}" style="--z1:${z.cor1};--z2:${z.cor2}${ilus?`;background-image:url(${z.fundo})${z.aspecto?`;aspect-ratio:${z.aspecto}`:""}`:""}${mapa?varsTema(z.tema):""}"><h2>${z.emoji} ${ANOS[a].nome} · ${z.nome}${lib?"":" 🔒"}</h2>`;
  if(!fs.length&&!brev.length)h+=`<p class="emBreve">${lib?"As fases deste ano chegam nos próximos lotes.":"Libera quando o ano escolar for "+a+"º."}</p>`;
  else{
    if(!lib)h+=`<p class="emBreve">Libera quando o ano escolar for ${a}º.</p>`;
    if(mapa){let k=0;while(k<fs.length&&estadoFase(fs[k])==="concluido")k++;h+=svgCaminho(a,fs.length+brev.length,Math.min(k,fs.length+brev.length-1))+decorZona(a)}
    h+=ilus?`<ol class="caminho caminhoI">`+fs.map((f,i)=>noCirculo(f,i,z.pontos[i],tipo)).join("")+brev.map((t,i)=>noEmBreve(t,fs.length+i,z.pontos[fs.length+i],tipo)).join("")+`</ol>`
           :`<ol class="caminho">`+fs.map((f,i)=>noCirculo(f,i)).join("")+brev.map((t,i)=>noEmBreve(t,fs.length+i)).join("")+`</ol>`;
  }
  return h+portalZona(a)+`</section>`;
}
function htmlTrilhaZonas(){
  return hudTrilha()+introTrilha()+Object.keys(ANOS).map(Number).map(htmlZona).join("")
    +`<div class="jogarEspaco" aria-hidden="true"></div><button class="jogar" id="bt-jogar" onclick="jogarAgora()" aria-label="Jogar a próxima fase">JOGAR!</button>`;
}

/* ---------- folha com os 3 níveis: laje de pedra com 3 medalhas, no meio da tela ---------- */
const COR_MEDALHA={bronze:["#f3b88f","#b3683b","#74391b"],prata:["#ffffff","#c5c9cf","#868c96"],ouro:["#fff1a6","#f3c431","#b07808"]};
function medalhaSvg(n,trava){
  const [c1,c2,c3]=COR_MEDALHA[n],g="g-"+n+(trava?"-t":"");
  return `<svg class="medal ${n} ${trava?"trava":""}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient></defs>
  <circle cx="50" cy="50" r="47" fill="url(#${g})" stroke="${c3}" stroke-width="2"/><circle cx="50" cy="50" r="38" fill="none" stroke="${c1}" stroke-opacity=".85" stroke-width="3"/><circle cx="50" cy="50" r="38" fill="none" stroke="${c3}" stroke-opacity=".35" stroke-width="1" transform="translate(1.5 1.5)"/>
  <path d="M37 24 L50 40 L63 24 L63 38 L50 54 L37 38Z" fill="${c2}" stroke="${c3}" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="55" r="13" fill="none" stroke="${c3}" stroke-width="4"/><circle cx="50" cy="55" r="13" fill="none" stroke="${c1}" stroke-opacity=".6" stroke-width="1.5" transform="translate(-1 -1)"/>
  <path d="M41 67 L34 83 L45 78 L50 85 L55 78 L66 83 L59 67Z" fill="${c2}" stroke="${c3}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
const FOLHA_SVG=`<svg class="folhagem %C" viewBox="0 0 40 40" aria-hidden="true"><path d="M3 37C3 15 17 4 37 3C37 25 24 37 3 37Z" fill="#58b552"/><path d="M5 35L31 9" stroke="#2f7d32" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 27L13 17M21 20L29 20" stroke="#2f7d32" stroke-width="1.5" fill="none"/></svg>`;
const laje=miolo=>`<div class="laje">${["a","b","c","d","e","f"].map(c=>FOLHA_SVG.replace("%C","f"+c)).join("")}${miolo}</div>`;
const SELO={concluido:`<span class="selo ok" aria-hidden="true">✔</span>`,bloqueado:`<span class="selo trava" aria-hidden="true">🔒</span>`,refazer:`<span class="selo refaz" aria-hidden="true">🔁</span>`,disponivel:""};
const ROT_ACESSO={bloqueado:"bloqueado",disponivel:"disponível",concluido:"concluído",refazer:"para refazer"};
function fecharFolha(){const e=document.getElementById("folha");if(e)e.remove();if(typeof fecharLampada==="function")fecharLampada()}
function abrirFolhaFase(id){
  const f=FASES.find(x=>x.id===id);if(!f)return;
  fecharFolha();
  const lib=faseLiberada(f);
  const medalhas=lib?NIVEIS.map(n=>{const st=estadoNivel(f,n),rest=restantesNivel(f.id,n);
    return `<button class="nv ${n} ${st}" data-estado="${st}" aria-label="${NOME_N[n]}, ${ROT_ACESSO[st]}" onclick="abrirNivel('${f.id}','${n}')">${medalhaSvg(n)}${SELO[st]}<span class="leg"><b>${NOME_N[n]}</b><small>${ROT_ESTADO[st]}${st!=="bloqueado"&&rest<=0?" · volte amanhã":""}</small></span></button>`}).join("")
    :NIVEIS.map(n=>`<div class="nvTrava" aria-hidden="true">${medalhaSvg(n,true)}</div>`).join("");
  const d=document.createElement("div");d.id="folha";d.className="folhaFundo";
  d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",f.titulo);
  d.innerHTML=`<div class="folha"><div class="folhaTopo fHead"><span class="ic">${f.icone}</span><span class="fTxt"><b>${f.titulo}</b><small>${f.resumo}</small></span>${macetesDaFase(f).length?`<button class="lin pm-macete" aria-label="Ver macetes" onclick="abrirMacetesFase('${f.id}')">💡</button>`:""}${lib?`<button class="lin pm-livro" onclick="abrirExplicacao('${f.id}')" aria-label="Ver explicação">📖</button>`:""}<button class="lin fecha" aria-label="Fechar" onclick="fecharFolha()">✕</button></div>
    ${laje(medalhas)}
    ${lib?"":`<p class="aviso folhaAviso">${anoLiberado(f.ano)?"Termine os 3 níveis da fase anterior primeiro!":"Esse ano ainda não está liberado."}</p>`}</div>`;
  d.addEventListener("click",e=>{if(e.target===d)fecharFolha()});
  document.body.appendChild(d);
  const b=d.querySelector(".nv:not(.bloqueado)")||d.querySelector(".fecha");if(b)b.focus();
}
document.addEventListener("keydown",e=>{if(e.key==="Escape")fecharFolha()});

/* ao abrir a aba, leva a trilha até a fase em que a criança está (a primeira disponível ou para refazer) */
function rolarTrilha(){
  const c=document.querySelector(".no.atual button.circulo")||document.querySelector("button.circulo.disponivel,button.circulo.refazer");
  if(c&&c.scrollIntoView)c.scrollIntoView({block:"center"});
}
