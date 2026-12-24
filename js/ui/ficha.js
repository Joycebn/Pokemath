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
/* v60 — Visual novo, Lote V3: a ficha virou a Pokédex do anime: aparelho vermelho com a tela verde em pixel art
   (fontes VT323 e Press Start 2P, licença OFL, em fonts/) e 3 abas clicáveis: Informações, Habitat e Evolução.
   Informações segue o modelo do site oficial que a Joyce mandou: descrição, altura, peso, categoria, habilidades,
   sexo, tipo, fraquezas e estatísticas em barrinhas. Categoria, habilidades, sexo e estatísticas vêm da PokéAPI
   (repositório público no GitHub), traduzidos para o português e guardados no app em dados/pokedex/*.json;
   as fraquezas são calculadas pelos tipos; o resto continua sendo os textos da Joyce. */
const DEX_ARQ=[];for(let a=1;a<=1025;a+=100)DEX_ARQ.push([a,Math.min(a+99,1025)]);
const DEX_MEM={};
async function pokedexDados(id){
  id=+id;const f=DEX_ARQ.find(([a,b])=>id>=a&&id<=b);if(!f)return null;
  const nome=`dados/pokedex/pokedex_${String(f[0]).padStart(4,"0")}_${String(f[1]).padStart(4,"0")}.json`;
  if(!DEX_MEM[nome])DEX_MEM[nome]=fetch(nome).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{delete DEX_MEM[nome];return null});
  const j=await DEX_MEM[nome];return j&&j[id]||null;
}
/* tabela de tipos: quanto cada tipo de ataque causa em cada tipo de defesa (2 = super efetivo, .5 = pouco, 0 = nada) */
const EFETIV={
  Normal:{Pedra:.5,Fantasma:0,Aço:.5},
  Fogo:{Fogo:.5,Água:.5,Planta:2,Gelo:2,Inseto:2,Pedra:.5,Dragão:.5,Aço:2},
  Água:{Fogo:2,Água:.5,Planta:.5,Terra:2,Pedra:2,Dragão:.5},
  Elétrico:{Água:2,Elétrico:.5,Planta:.5,Terra:0,Voador:2,Dragão:.5},
  Planta:{Fogo:.5,Água:2,Planta:.5,Veneno:.5,Terra:2,Voador:.5,Inseto:.5,Pedra:2,Dragão:.5,Aço:.5},
  Gelo:{Fogo:.5,Água:.5,Planta:2,Gelo:.5,Terra:2,Voador:2,Dragão:2,Aço:.5},
  Lutador:{Normal:2,Gelo:2,Veneno:.5,Voador:.5,Psíquico:.5,Inseto:.5,Pedra:2,Fantasma:0,Sombrio:2,Aço:2,Fada:.5},
  Veneno:{Planta:2,Veneno:.5,Terra:.5,Pedra:.5,Fantasma:.5,Aço:0,Fada:2},
  Terra:{Fogo:2,Elétrico:2,Planta:.5,Veneno:2,Voador:0,Inseto:.5,Pedra:2,Aço:2},
  Voador:{Elétrico:.5,Planta:2,Lutador:2,Inseto:2,Pedra:.5,Aço:.5},
  Psíquico:{Lutador:2,Veneno:2,Psíquico:.5,Sombrio:0,Aço:.5},
  Inseto:{Fogo:.5,Planta:2,Lutador:.5,Veneno:.5,Voador:.5,Psíquico:2,Fantasma:.5,Sombrio:2,Aço:.5,Fada:.5},
  Pedra:{Fogo:2,Gelo:2,Lutador:.5,Terra:.5,Voador:2,Inseto:2,Aço:.5},
  Fantasma:{Normal:0,Psíquico:2,Fantasma:2,Sombrio:.5},
  Dragão:{Dragão:2,Aço:.5,Fada:0},
  Sombrio:{Lutador:.5,Psíquico:2,Fantasma:2,Sombrio:.5,Fada:.5},
  Aço:{Fogo:.5,Água:.5,Elétrico:.5,Gelo:2,Pedra:2,Aço:.5,Fada:2},
  Fada:{Fogo:.5,Lutador:2,Veneno:.5,Dragão:2,Sombrio:2,Aço:.5}};
/* fraquezas: tipos de ataque que causam 2× ou mais nos tipos do Pokémon */
function fraquezas(tipos){
  return TIPOS_DEX.filter(at=>tipos.reduce((m,df)=>m*((EFETIV[at]||{})[df]??1),1)>=2);
}
const NOMES_ST=["PS","Ataque","Defesa","Ataque Especial","Defesa Especial","Velocidade"];
/* barrinhas como no modelo: 15 quadradinhos por estatística (255 = cheio) */
function htmlStats(st){
  if(!st)return `<p class="dexNada">Estatísticas desconhecidas.</p>`;
  return `<div class="dexStats" role="img" aria-label="Estatísticas: ${st.map((v,i)=>NOMES_ST[i]+" "+v).join(", ")}">${st.map((v,i)=>{const n=Math.max(1,Math.min(15,Math.round(v/255*15)));
    return `<div class="stCol" data-st="${v}"><div class="stBar">${Array.from({length:15},(_,k)=>`<i class="${15-k<=n?"on":""}"></i>`).join("")}</div><small>${NOMES_ST[i]}</small></div>`}).join("")}</div>`;
}
const SEXO_TXT={mf:`<span class="sx m">♂</span> <span class="sx f">♀</span>`,m:`<span class="sx m">♂</span>`,f:`<span class="sx f">♀</span>`,nenhum:"Desconhecido"};
/* dados do bestiário do Pyri (não estão na PokéAPI) */
const DEX_PROPRIO={900001:{cat:"Fênix Filhote",hab:["Chama"],sexo:"nenhum",st:null},900002:{cat:"Fênix Jovem",hab:["Chama"],sexo:"nenhum",st:null},900003:{cat:"Fênix Lendária",hab:["Chama","Renascer das Cinzas"],sexo:"nenhum",st:null}};

/* corrente de evolução a partir dos textos da Joyce (evolui_de / evolui_para) */
async function correnteEvo(id,d){
  let raiz=id,dr=d,g=0;
  while(dr&&dr.evolui_de&&g++<4){const a=await descricaoPokemon(dr.evolui_de);if(!a)break;raiz=dr.evolui_de;dr=a}
  const est=[[{id:raiz,d:dr,como:""}]];
  for(let k=0;k<3;k++){const prox=[];for(const n of est[k])for(const e of (n.d&&n.d.evolui_para)||[]){const de=await descricaoPokemon(e.id);prox.push({id:e.id,d:de,como:e.como})}
    if(!prox.length)break;est.push(prox)}
  return est;
}
function htmlCorrente(est,atual){
  if(!est||!est.length)return "";
  const ramo=est.some(c=>c.length>1);   // evolução com galhos (ex.: Eevee): as fases ficam uma embaixo da outra
  return `<div class="dexCorr${ramo?" ramo":""}">${est.map((col,k)=>`${k?`<span class="corrSeta" aria-hidden="true">${ramo?"▼":"›"}</span>`:""}<div class="corrCol">${col.map(n=>{const tem=!!S.caught[n.id],nm=tem&&n.d?n.d.nome:"???";
    return `<button class="corrNo${n.id===atual?" atual":""}${tem?"":" falta"}" data-evo="${n.id}" onclick="abrirFicha(${n.id})"><span class="corrImg"><img src="${IMG(n.id)}" alt="" class="${tem?"":"escura"}"></span><b>${nm}</b><small>${numDex(n.id)}</small>${tem&&n.d?`<span class="corrTipos">${n.d.tipos.map(chipTipo).join("")}</span>`:""}${n.como?`<em>${n.como}</em>`:""}</button>`}).join("")}</div>`).join("")}</div>`;
}
/* habitats do jogo onde o Pokémon se sente em casa (pelos tipos; o lendário premium tem a casa dele) */
function habitatsDoJogo(id,tipos){
  if(typeof HABITATS==="undefined")return [];
  const lenda=Object.keys(HAB_LENDA||{}).filter(k=>HAB_LENDA[k]===id);
  return lenda.concat(Object.keys(HABITATS).filter(k=>!HABITATS[k].lenda&&HABITATS[k].tipos.some(t=>tipos.includes(t))));
}

let FICHA_ID=null,FICHA_ABA="info";
async function abrirFicha(id,aba){
  id=+id;FICHA_ID=id;FICHA_ABA=aba||"info";fecharFicha();
  const ov=document.createElement("div");ov.className="ov fichaOv";ov.dataset.ficha=id;ov.setAttribute("role","dialog");
  ov.innerHTML=`<div class="ficha dexAnime"><p class="dexCarregando">Abrindo a Pokédex...</p></div>`;document.body.append(ov);
  ov.addEventListener("click",e=>{if(e.target===ov)fecharFicha()});
  const [d,px]=await Promise.all([descricaoPokemon(id),id>=900000?Promise.resolve(DEX_PROPRIO[id]||null):pokedexDados(id)]);
  if(FICHA_ID!==id||!ov.isConnected)return;
  const evo={};if(d&&d.evolui_de){const a=await descricaoPokemon(d.evolui_de);evo.de=a?a.nome:numDex(d.evolui_de)}
  evo.corr=d?await correnteEvo(id,d):null;
  if(FICHA_ID!==id||!ov.isConnected)return;
  ov.innerHTML=htmlFicha(id,d,evo,px);
  ligarDex(ov);
  if(typeof ativar3DFicha==="function")ativar3DFicha(ov,id);   // v63: premium e bestiário em 3D no visor
}
/* v62 — a Pokédex "liga": o aparelho sobe e a tela verde acende com a varredura e "POKÉDEX" */
function ligarDex(ov){
  const t=ov.querySelector(".dexTela");if(!t||(typeof semMov==="function"&&semMov()))return false;
  ov.classList.add("liga");t.classList.add("boot");setTimeout(()=>{t.classList.remove("boot");ov.classList.remove("liga")},1100);return true;
}
function fecharFicha(){document.querySelectorAll(".ov.fichaOv").forEach(o=>o.remove());if(typeof tela!=="undefined"&&tela==="cuidar"&&typeof ativar3DCuidar==="function"&&!document.querySelector("#cena.com3d"))setTimeout(()=>{if(!document.querySelector(".ov.fichaOv"))ativar3DCuidar()},0)}   // v63: o 3D do Cuidar volta
/* troca de aba (clicável na tela verde) */
function abaDex(aba){
  FICHA_ABA=aba;const f=document.querySelector(".ov.fichaOv .ficha");if(!f)return;
  f.querySelectorAll(".dexAba").forEach(b=>{const on=b.dataset.aba===aba;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false")});
  f.querySelectorAll(".dexPag").forEach(p=>p.hidden=p.dataset.pag!==aba);
  const t=f.querySelector(".dexTela");if(t&&!(typeof semMov==="function"&&semMov())){t.classList.remove("pisca");void t.offsetWidth;t.classList.add("pisca");setTimeout(()=>t.classList.remove("pisca"),300)}   // v62: a tela pisca
  if(typeof bip==="function")bip([988]);
}
const topoDex=()=>`<div class="dexTopo"><span class="dexLente"></span><span class="dexLed r"></span><span class="dexLed a"></span><span class="dexLed v"></span></div>`;
function htmlFicha(id,d,evo,px){
  const c=S.caught[id],ger=geracaoDe(id),fechar=`<button class="fichaX" aria-label="Fechar" onclick="fecharFicha()">✕</button>`;
  const emBreve=id===PYRELIS_ID&&!c;evo=evo||{};
  if(!c&&!emBreve)return `<div class="ficha dexAnime bloq">${fechar}${topoDex()}<div class="dexTela"><img class="fichaImg escura" src="${IMG(id)}" alt=""><div class="fichaNum">${numDex(id)}${ger?` · Geração ${ger}`:""}</div><h2>???</h2><p class="fichaFalta">Ainda não encontrado. Continue estudando para encontrá-lo!</p></div></div>`;
  if(!d)return `<div class="ficha dexAnime">${fechar}${topoDex()}<div class="dexTela"><img class="fichaImg" src="${IMG(id)}" alt=""><div class="fichaNum">${numDex(id)}</div><h2>${c?c.nome:"???"}</h2><p class="fichaFalta">Não consegui abrir a ficha agora. Conecte-se à internet uma vez para guardar as fichas no aparelho.</p></div></div>`;
  const zona=typeof zonaDoLendario==="function"?zonaDoLendario(id):null;
  const selos=[zona?`<span class="seloLend">🏆 Lendário do ${zona}º ano</span>`:"",d.especial==="lendário"&&!zona?`<span class="seloEsp">✨ Lendário</span>`:"",d.especial==="mítico"?`<span class="seloEsp">🌟 Mítico</span>`:"",
    c&&c.rar==="premium"?`<span class="seloEsp premium">🌟 Premium</span>`:"",S.comp===id?`<span class="seloEsp comp">⭐ Companheiro</span>`:""].join("");
  const evoTxt=[evo.de?`<li>Evolui de <b>${evo.de}</b></li>`:"",...(d.evolui_para||[]).map(e=>`<li>Evolui para <b>${e.nome}</b> ${e.como}</li>`)].join("")||"<li>Não evolui.</li>";
  const v=c&&typeof vital==="function"?vital(id):null;
  const meu=c?`<div class="fichaMeu"><h3>Com você</h3><p>Nível ${c.nivel||1} · ${c.xp||0} XP · ❤ ${c.amizade||0} de 100 · ${txtDesde(c.desde)}</p>${v?`<p>🍎 Barriga ${v.fome} de 100 · ⚡ Energia ${v.energia} de 100</p>`:""}</div>`:"";
  const botao=!c?"":S.comp===id?`<p class="fichaComp">⭐ Este é o seu companheiro.</p>`:
    `<div class="fichaEscolha"><button class="grande" data-acao="escolher" onclick="this.parentNode.classList.add('confirma')">⭐ Escolher como companheiro</button>
     <div class="confirmaBox"><p>Trocar o companheiro para <b>${c.nome}</b>?</p><button class="grande" data-acao="sim" onclick="escolherCompFicha(${id})">Sim</button><button class="grande sec" data-acao="nao" onclick="this.closest('.fichaEscolha').classList.remove('confirma')">Agora não</button></div></div>`;
  const fr=fraquezas(d.tipos),habs=habitatsDoJogo(id,d.tipos),aba=FICHA_ABA;
  const ABAS=[["info","Informações"],["habitat","Habitat"],["evo","Evolução"]];
  return `<div class="ficha dexAnime" style="--tipo:${COR_TIPO[d.tipos[0]]||"#777"}">${fechar}${topoDex()}
  <div class="dexTela">
  <div class="dexCab"><div class="fichaNum">${numDex(id)}${ger?` · Geração ${ger}`:""}</div><h2>${d.nome}${emBreve?" <small>(em breve)</small>":""}</h2></div>
  <div class="dexVisor"><img class="fichaImg${emBreve?" escura":""}" src="${IMG(id)}" alt="${d.nome}">${c?`<button class="ouvirBtn" data-acao="ouvir" onclick="ouvirFicha(${id})">🔊 Ouvir</button>`:""}</div>
  <div class="dexAbas" role="tablist">${ABAS.map(([k,n])=>`<button class="dexAba${aba===k?" on":""}" role="tab" aria-selected="${aba===k}" data-aba="${k}" onclick="abaDex('${k}')">${n}</button>`).join("")}</div>
  <section class="dexPag" data-pag="info"${aba==="info"?"":" hidden"}>
    <p class="fichaDesc">${d.descricao}</p>
    <dl class="fichaDados dexInfo"><dt>Altura</dt><dd>${fmtNum(d.altura_m)} m</dd><dt>Peso</dt><dd>${fmtNum(d.peso_kg)} kg</dd>
      <dt>Categoria</dt><dd>${px&&px.cat?px.cat:"—"}</dd><dt>Habilidades</dt><dd>${px&&px.hab?px.hab.join(", "):"—"}</dd><dt>Sexo</dt><dd>${px?SEXO_TXT[px.sexo]||"—":"—"}</dd></dl>
    <h3>Tipo</h3><div class="fichaTipos">${d.tipos.map(chipTipo).join("")}</div>
    <h3>Fraquezas</h3><div class="dexFraq">${fr.length?fr.map(chipTipo).join(""):"Nenhuma"}</div>
    <h3>Estatísticas</h3>${htmlStats(px&&px.st)}
    <div class="fichaSelos">${selos}</div>
  </section>
  <section class="dexPag" data-pag="habitat"${aba==="habitat"?"":" hidden"}>
    <dl class="fichaDados dexHab"><dt>Habitat</dt><dd>${d.habitat}</dd><dt>Jeito</dt><dd>${d.personalidade}</dd></dl>
    ${habs.length?`<h3>No jogo, se sente em casa em:</h3><div class="dexHabs">${habs.map(k=>`<figure data-hab="${k}"><img src="${imgHab(k)}" alt=""><figcaption>${HABITATS[k].lenda?"👑 ":""}${HABITATS[k].nome}</figcaption></figure>`).join("")}</div>`:""}
    ${d.mitologia?`<div class="fichaMito"><h3>📜 A história</h3><p>${d.mitologia}</p></div>`:""}
  </section>
  <section class="dexPag" data-pag="evo"${aba==="evo"?"":" hidden"}>
    ${htmlCorrente(evo.corr,id)}
    <div class="fichaEvo"><h3>Evolução</h3><ul>${evoTxt}</ul></div>
  </section>
  </div>
  <div class="dexBase">${meu}${botao}</div></div>`;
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
