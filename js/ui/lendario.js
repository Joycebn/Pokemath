/* v51 — Entrega do lendário ao fim da zona.
   Quando TODAS as fases de um ano estão com o Ouro (anoCompleto), o portal da zona se abre e o lendário daquele ano
   é entregue numa cerimônia própria (não é sorteio): 3º Pyron, 4º Lugia, 5º Ho-Oh...
   - Cada zona entrega UMA vez só. A data fica em S.lendZona = {3:"2026-12-21", 4:"..."}.
   - Quem já tinha completado o ano antes da v51 recebe ao abrir a trilha.
   - Se a criança já tinha esse Pokémon (ex.: ganhou na ofensiva), não duplica: ganha o selo e 🪙 50.
   - O selo 🏆 "Lendário do Xº ano" aparece na Pokédex (lido de S.lendZona; nada é guardado dentro de S.caught).
   - Em "reduzir movimento" a cerimônia é curta e sem flash; o som segue o botão de som (bip). */
const BONUS_LEND_REPETIDO=50;
const DADOS_PROPRIOS={[PYRI_ID]:{nome:"Pyri",tipos:["Fogo","Voador"]},[PYRELIS_ID]:{nome:"Pyrelis",tipos:["Fogo","Voador"]},[PYRON_ID]:{nome:"Pyron",tipos:["Fogo","Voador"]}};   // v55: tipos do bestiário da Joyce   // o Pyron não existe na PokéAPI
let LEND_ABERTO=false,LEND_ESPERA=null;

/* qual zona completa ainda não entregou o lendário (a de ano menor primeiro) */
function lendZonaPendente(){
  const rec=S.lendZona||{};
  for(const a of Object.keys(ZONAS).map(Number).sort((x,y)=>x-y))
    if(ZONAS[a].lendario&&!rec[a]&&anoCompleto(a))return a;
  return null;
}
/* de qual zona é o selo deste Pokémon (só se já foi entregue) */
function zonaDoLendario(id){
  for(const a of Object.keys(S.lendZona||{}))if(ZONAS[a]&&ZONAS[a].lendario&&ZONAS[a].lendario.id===+id)return +a;
  return null;
}
const dataBR=d=>d?String(d).slice(8,10)+"/"+String(d).slice(5,7):"";
async function dadosLend(id){return DADOS_PROPRIOS[id]||await dados(id)}

/* guarda a entrega (sem tela). Devolve {dup} ou null se a zona já tinha entregado. */
function registrarLendario(a,d){
  const L=ZONAS[a]&&ZONAS[a].lendario;if(!L)return null;
  S.lendZona=S.lendZona||{};if(S.lendZona[a])return null;
  S.lendZona[a]=hoje();
  const dup=!!S.caught[L.id];
  if(dup)S.coins=(S.coins||0)+BONUS_LEND_REPETIDO;
  else S.caught[L.id]={nome:L.nome,n:1,nivel:1,xp:0,amizade:0,rar:"lendario"};
  save();return{dup};
}

/* entrega a próxima zona pendente (uma por vez; a seguinte vem quando esta cerimônia fecha) */
async function checarLendario(){
  if(LEND_ABERTO)return false;
  const a=lendZonaPendente();if(a==null)return false;
  LEND_ABERTO=true;
  try{
    const L=ZONAS[a].lendario,d={...(await dadosLend(L.id)),nome:L.nome};
    const r=registrarLendario(a,d);if(r)await cerimoniaLendario(a,d,r.dup);
  }finally{LEND_ABERTO=false}
  return true;
}
/* espera a tela ficar livre (sem outra janela por cima, ex.: a captura do Ouro perfeito) e então entrega */
function checarLendarioQuandoLivre(){
  clearTimeout(LEND_ESPERA);
  if(lendZonaPendente()==null)return;
  if(LEND_ABERTO||document.querySelector(".ov,.pm-tut")){LEND_ESPERA=setTimeout(checarLendarioQuandoLivre,400);return}
  checarLendario();
}

async function cerimoniaLendario(a,d,dup){
  const z=ZONAS[a],L=z.lendario,red=!!(S.cfg.reduzir||(typeof sysReduz!=="undefined"&&sysReduz));
  const ov=document.createElement("div");ov.className="ov lendOv"+(red?" red":"");ov.dataset.ano=a;
  ov.style.setProperty("--z1",z.cor1);ov.style.setProperty("--z2",z.cor2);
  ov.innerHTML=`<h2>🏆 Você completou o ${a}º ano!</h2><div class="lendPortal"><img class="lendSil escura" src="${IMG(L.id)}" alt=""></div><p class="lendTxt">O portal da zona ${z.nome} está se abrindo...</p>`;
  document.body.append(ov);
  await esp(1200);
  ov.querySelector(".lendPortal").classList.add("aberto");ov.querySelector(".lendSil").classList.remove("escura");
  await esp(1400);
  if(!red)ov.insertAdjacentHTML("beforeend","<div class='flash'></div>");
  bip([523,659,784,1046,1318]);
  await esp(400);
  if(!ov.isConnected)return;
  const fala=`Você completou o ${a}º ano! ${L.nome} agora é seu!`,grito=typeof gritoDe==="function"?await gritoDe(L.id):"";if(typeof tocarGrito==="function")tocarGrito(L.id);   // v56
  ov.innerHTML=`<div class="reveal lendReveal"><div class="seloLend">🏆 Lendário do ${a}º ano</div>
  <img src="${IMG(L.id)}" alt="${L.nome}"><div class="nome">${L.nome}</div>${grito?`<div class="onoma">${grito}</div>`:""}
  <div class="falaCap lendFala">🔥 Pyri: “${fala}”</div>
  <div>${(d.tipos||[]).map(t=>`<span class="tipo">${t}</span>`).join("")}</div>
  <p class="lendMsg">${dup?`Você já tinha ${L.nome}! Agora ele tem o selo de lendário do ${a}º ano, e você ganhou 🪙 ${BONUS_LEND_REPETIDO}.`:"Novo na sua Pokédex, com o selo de lendário!"}</p>
  <button class="grande" data-acao="dex" onclick="fecharLendario(this,'dex')">📖 Ver na Pokédex</button>
  <button class="grande sec" data-acao="continuar" onclick="fecharLendario(this)">Continuar</button></div>`;
  if(typeof ativar3DGanhar==="function")ativar3DGanhar(ov,L.id);   // v63
}
function fecharLendario(b,para){
  const o=b&&b.closest(".ov");if(o)o.remove();
  if(para)ir(para);else render();
  checarLendarioQuandoLivre();          // se outra zona também está completa, a próxima cerimônia vem agora
}

/* Pokédex: faixa com os lendários das zonas (entregues coloridos, os outros em silhueta) */
function htmlLendariosDex(){
  const rec=S.lendZona||{},anos=Object.keys(ZONAS).map(Number).sort((x,y)=>x-y).filter(a=>ZONAS[a].lendario);
  return `<section class="lendDex"><h3>🏆 Lendários das zonas</h3><div class="lendLista">`+anos.map(a=>{const L=ZONAS[a].lendario,r=rec[a];
    return `<div class="lendCard ${r?"ok":"bloq"}" data-ano="${a}"><img loading="lazy" src="${IMG(L.id)}" alt="" class="${r?"":"escura"}"><b>${r?L.nome:"???"}</b><small>${r?`Lendário do ${a}º ano · ${dataBR(r)}`:`Complete o ${a}º ano`}</small></div>`}).join("")+`</div></section>`;
}
