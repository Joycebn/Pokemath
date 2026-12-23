/* v55 — Etapa 8: Pokédex completa.
   - Ficha de cada Pokémon (toque no card): imagem, número, nome, tipos, altura, peso, habitat, personalidade,
     descrição e evolução — textos escritos pela Joyce em dados/descricoes/*.json (lidos por descricaoPokemon, js/pokemon/descricoes.js).
   - Pokémon que falta: a ficha abre em silhueta, só com o número, a geração e "Ainda não encontrado".
   - Bestiário do Pyri (Pyri → Pyrelis → Pyron), com a história (campo mitologia).
   - O companheiro é escolhido só pela ficha, com confirmação (decisão da Joyce).
   - Busca por nome ou número e filtro por tipo; contador com barrinha.
   - "desde": dia em que cada Pokémon chegou. Os que já existiam antes da v55 ficam como "antes". */
const COR_TIPO={Normal:"#a8a77a",Fogo:"#ee8130",Água:"#6390f0",Elétrico:"#d9b400",Planta:"#5fa83a",Gelo:"#5fc4c0",Lutador:"#c22e28",Veneno:"#a33ea1",
  Terra:"#c9a43f",Voador:"#8f7fd6",Psíquico:"#f95587",Inseto:"#8f9c1a",Pedra:"#b6a136",Fantasma:"#735797",Dragão:"#6f35fc",Sombrio:"#705746",Aço:"#8a8aa6",Fada:"#d685ad"};
const TIPOS_DEX=Object.keys(COR_TIPO);
const chipTipo=t=>`<span class="tipo tipoCor" data-tipo="${t}" style="background:${COR_TIPO[t]||"#777"}">${t}</span>`;
const numDex=id=>id>=900000?"Bestiário":"nº "+String(id).padStart(3,"0");
const geracaoDe=id=>{const g=GERS.findIndex(([a,b])=>id>=a&&id<=b);return g<0?null:g+1};
const fmtNum=n=>String(n).replace(".",",");

/* carimba o dia em que cada Pokémon chegou; na primeira vez (v55) os que já existiam ficam "antes" */
function carimbarDesde(){
  if(!S||!S.caught)return;const prim=!S.desdeOk;
  for(const id of Object.keys(S.caught)){const c=S.caught[id];if(c&&!c.desde)c.desde=prim?"antes":hoje()}
  S.desdeOk=true;
}
const txtDesde=d=>!d||d==="antes"?"desde antes":"desde "+String(d).slice(8,10)+"/"+String(d).slice(5,7)+"/"+String(d).slice(0,4);

/* ---------- ficha ---------- */
let FICHA_ID=null;
async function abrirFicha(id){
  id=+id;FICHA_ID=id;fecharFicha();
  const ov=document.createElement("div");ov.className="ov fichaOv";ov.dataset.ficha=id;ov.setAttribute("role","dialog");
  ov.innerHTML=`<div class="ficha"><p>Abrindo a ficha...</p></div>`;document.body.append(ov);
  ov.addEventListener("click",e=>{if(e.target===ov)fecharFicha()});
  const d=await descricaoPokemon(id);
  if(FICHA_ID!==id||!ov.isConnected)return;
  const evo={};if(d&&d.evolui_de){const a=await descricaoPokemon(d.evolui_de);evo.de=a?a.nome:numDex(d.evolui_de)}
  if(FICHA_ID!==id||!ov.isConnected)return;
  ov.innerHTML=htmlFicha(id,d,evo);
}
function fecharFicha(){document.querySelectorAll(".ov.fichaOv").forEach(o=>o.remove())}
function htmlFicha(id,d,evo){
  const c=S.caught[id],ger=geracaoDe(id),fechar=`<button class="fichaX" aria-label="Fechar" onclick="fecharFicha()">✕</button>`;
  const emBreve=id===PYRELIS_ID&&!c;
  if(!c&&!emBreve)return `<div class="ficha bloq">${fechar}<img class="fichaImg escura" src="${IMG(id)}" alt=""><div class="fichaNum">${numDex(id)}${ger?` · Geração ${ger}`:""}</div><h2>???</h2><p class="fichaFalta">Ainda não encontrado. Continue estudando para encontrá-lo!</p></div>`;
  if(!d)return `<div class="ficha">${fechar}<img class="fichaImg" src="${IMG(id)}" alt=""><div class="fichaNum">${numDex(id)}</div><h2>${c?c.nome:"???"}</h2><p class="fichaFalta">Não consegui abrir a ficha agora. Conecte-se à internet uma vez para guardar as fichas no aparelho.</p></div>`;
  const zona=typeof zonaDoLendario==="function"?zonaDoLendario(id):null;
  const selos=[zona?`<span class="seloLend">🏆 Lendário do ${zona}º ano</span>`:"",d.especial==="lendário"&&!zona?`<span class="seloEsp">✨ Lendário</span>`:"",d.especial==="mítico"?`<span class="seloEsp">🌟 Mítico</span>`:"",
    c&&c.rar==="premium"?`<span class="seloEsp premium">🌟 Premium</span>`:"",S.comp===id?`<span class="seloEsp comp">⭐ Companheiro</span>`:""].join("");
  const evoTxt=[evo.de?`<li>Evolui de <b>${evo.de}</b></li>`:"",...(d.evolui_para||[]).map(e=>`<li>Evolui para <b>${e.nome}</b> ${e.como}</li>`)].join("")||"<li>Não evolui.</li>";
  const v=c&&typeof vital==="function"?vital(id):null;
  const meu=c?`<div class="fichaMeu"><h3>Com você</h3><p>Nível ${c.nivel||1} · ${c.xp||0} XP · ❤ ${c.amizade||0} de 100 · ${txtDesde(c.desde)}</p>${v?`<p>🍎 Barriga ${v.fome} de 100 · ⚡ Energia ${v.energia} de 100</p>`:""}</div>`:"";
  const botao=!c?"":S.comp===id?`<p class="fichaComp">⭐ Este é o seu companheiro.</p>`:
    `<div class="fichaEscolha"><button class="grande" data-acao="escolher" onclick="this.parentNode.classList.add('confirma')">⭐ Escolher como companheiro</button>
     <div class="confirmaBox"><p>Trocar o companheiro para <b>${c.nome}</b>?</p><button class="grande" data-acao="sim" onclick="escolherCompFicha(${id})">Sim</button><button class="grande sec" data-acao="nao" onclick="this.closest('.fichaEscolha').classList.remove('confirma')">Agora não</button></div></div>`;
  return `<div class="ficha" style="--tipo:${COR_TIPO[d.tipos[0]]||"#777"}">${fechar}
  <img class="fichaImg${emBreve?" escura":""}" src="${IMG(id)}" alt="${d.nome}">
  <div class="fichaNum">${numDex(id)}${ger?` · Geração ${ger}`:""}</div><h2>${d.nome}${emBreve?" <small>(em breve)</small>":""}</h2>${c?`<button class="ouvirBtn" data-acao="ouvir" onclick="ouvirFicha(${id})">🔊 Ouvir</button>`:""}
  <div class="fichaTipos">${d.tipos.map(chipTipo).join("")}</div><div class="fichaSelos">${selos}</div>
  <p class="fichaDesc">${d.descricao}</p>
  <dl class="fichaDados"><dt>Altura</dt><dd>${fmtNum(d.altura_m)} m</dd><dt>Peso</dt><dd>${fmtNum(d.peso_kg)} kg</dd><dt>Habitat</dt><dd>${d.habitat}</dd><dt>Jeito</dt><dd>${d.personalidade}</dd></dl>
  ${d.mitologia?`<div class="fichaMito"><h3>📜 A história</h3><p>${d.mitologia}</p></div>`:""}
  <div class="fichaEvo"><h3>Evolução</h3><ul>${evoTxt}</ul></div>${meu}${botao}</div>`;
}
function escolherCompFicha(id){if(!S.caught[id])return;fecharFicha();comp(id)}

/* ---------- Pokédex: bestiário, busca e filtro ---------- */
let dexBusca="",dexTipo="";
const DEX_GER={};          // gerAtual → dados da geração (para o filtro por tipo)
async function carregarGerDex(g){
  if(DEX_GER[g])return;const [a]=GERS[g-1];await descricaoPokemon(a);
  const arq=DESCR_ARQ.find(x=>a>=x[0]&&a<=x[1]);if(arq&&DESCR_MEM[arq[2]]){DEX_GER[g]=DESCR_MEM[arq[2]];if(tela==="dex"&&dexTipo)render()}
}
function htmlBestiario(){
  const L=[[PYRI_ID,"Pyri"],[PYRELIS_ID,"Pyrelis"],[PYRON_ID,"Pyron"]];
  return `<section class="bestiario"><h3>🔥 Bestiário do Pyri</h3><div class="bestLista">`+L.map(([id,n],i)=>{const tem=!!S.caught[id],breve=id===PYRELIS_ID&&!tem;
    return `${i?'<span class="bestSeta">→</span>':""}<button class="bestCard ${tem?"ok":"bloq"}" data-best="${id}" onclick="abrirFicha(${id})"><img src="${IMG(id)}" alt="" class="${tem?"":"escura"}"><b>${tem||breve?n:"???"}</b><small>${tem?"conquistado":breve?"em breve":"ainda não"}</small></button>`}).join("")+`</div></section>`;
}
function htmlBuscaDex(total){
  const pct=Math.round(total/1025*100);
  return `<div class="info dexProg"><p>📖 <b>${total}</b> de 1025 Pokémon</p><div class="barra"><i style="width:${pct}%"></i></div></div>
  <div class="dexBusca"><input id="dexBusca" type="search" placeholder="Buscar por nome ou número" value="${dexBusca.replace(/"/g,"&quot;")}" oninput="dexBusca=this.value;renderDexGrade()">
  <select id="dexTipo" onchange="dexTipo=this.value;carregarGerDex(gerAtual);render()"><option value="">Todos os tipos</option>${TIPOS_DEX.map(t=>`<option ${dexTipo===t?"selected":""}>${t}</option>`).join("")}</select></div>`;
}
/* o card passa no filtro? (os que faltam só aparecem pelo número; o tipo vem da ficha da geração) */
function passaFiltroDex(i){
  const c=S.caught[i],q=dexBusca.trim().toLowerCase();
  if(q){const num=q.replace(/^n[ºo]?\s*/,"");if(/^\d+$/.test(num)){if(!String(i).startsWith(String(+num))&&String(i).padStart(3,"0")!==num)return false}
    else if(!c||!c.nome.toLowerCase().includes(q))return false}
  if(dexTipo){const g=DEX_GER[gerAtual];if(g){const d=g[i];if(!d||!d.tipos.includes(dexTipo))return false}}
  return true;
}
function renderDexGrade(){const g=document.querySelector("#app .grade");if(!g)return;g.querySelectorAll(".card[data-id]").forEach(e=>{e.style.display=passaFiltroDex(+e.dataset.id)?"":"none"})}
