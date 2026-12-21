/* v52 — Etapa 4, Lote A: ofensiva com baús, premium aos 90 dias e caixa de sorte na tabuada.
   Decisões da Joyce (plano aprovado):
   - O lendário sorteado a cada 7 dias ACABOU: lendário agora é só o prêmio do fim do ano (v51). Aos 7 dias vem o baú de madeira.
   - Baús por dias seguidos: 7 madeira · 14 prata · 28 ouro · 56 diamante · depois um baú de ouro a cada 28 dias.
   - 90, 180 e 270 dias: baú premium → a criança ESCOLHE Pikachu, Lucario ou Haxorus (um por baú, até ter os três; 2D, o 3D é a Etapa 7).
   - Caixa de sorte: 1 por dia, ao terminar SEM ERROS um nível da trilha da tabuada.
   Guardado em S.baus = {"<início da ofensiva>:<dia>:<tipo>": {tipo, dia, ganho, aberto, premio}}. Cada baú vem uma vez só por ofensiva;
   na nuvem (regras.js) um baú aberto em qualquer aparelho conta como aberto. Nada de SQL.
   Itens novos (frutas, Poffin, Poké Block, Pokébola de pelúcia, habitats) só saem de baú/caixa por enquanto (so:"bau");
   a fome, a energia e a venda na loja vêm no Lote 4B. */
const ITENS_4A=[
{id:"oran",nome:"Fruta Oran",cat:"Comida",preco:15,emoji:"🫐",desc:"+5 de amizade",amz:5,so:"bau",grupo:"comum"},
{id:"pecha",nome:"Fruta Pecha",cat:"Comida",preco:15,emoji:"🍑",desc:"+5 de amizade",amz:5,so:"bau",grupo:"comum"},
{id:"cheri",nome:"Fruta Cheri",cat:"Comida",preco:15,emoji:"🍒",desc:"+5 de amizade",amz:5,so:"bau",grupo:"comum"},
{id:"rawst",nome:"Fruta Rawst",cat:"Comida",preco:15,emoji:"🥝",desc:"+5 de amizade",amz:5,so:"bau",grupo:"comum"},
{id:"sitrus",nome:"Fruta Sitrus (rara)",cat:"Comida",preco:0,emoji:"🍋",desc:"+10 de amizade",amz:10,so:"bau",grupo:"rara"},
{id:"lum",nome:"Fruta Lum (rara)",cat:"Comida",preco:0,emoji:"🍏",desc:"+12 de amizade",amz:12,so:"bau",grupo:"rara"},
{id:"poffin",nome:"Poffin",cat:"Comida",preco:0,emoji:"🧁",desc:"+12 de amizade",amz:12,so:"bau"},
{id:"pokeblock",nome:"Poké Block",cat:"Doce",preco:0,emoji:"🟪",desc:"+20 de XP",xp:20,so:"bau"},
{id:"pelupoke",nome:"Pokébola de pelúcia",cat:"Brinquedo",preco:0,emoji:"🔴",desc:"+5 de amizade (até 3 brincadeiras por dia)",amz:5,so:"bau"},
{id:"cen-floresta",nome:"Habitat: floresta",cat:"Cenário",preco:0,emoji:"🌲",desc:"Muda o fundo do espaço",so:"bau",grupo:"habitat"},
{id:"cen-oceano",nome:"Habitat: oceano",cat:"Cenário",preco:0,emoji:"🌊",desc:"Muda o fundo do espaço",so:"bau",grupo:"habitat"},
{id:"cen-caverna",nome:"Habitat: caverna",cat:"Cenário",preco:0,emoji:"🪨",desc:"Muda o fundo do espaço",so:"bau",grupo:"habitat"},
{id:"cen-vulcao",nome:"Habitat: vulcão",cat:"Cenário",preco:0,emoji:"🌋",desc:"Muda o fundo do espaço",so:"bau",grupo:"habitat"}];
for(const i of ITENS_4A)if(!LOJA.some(x=>x.id===i.id))LOJA.push(i);
Object.assign(CEN,{floresta:"linear-gradient(#a8d8a0 0 50%,#2e7d32 50%)",oceano:"linear-gradient(#9fd8f5 0 40%,#1e88e5 40%)",caverna:"linear-gradient(#5d4e44 0 55%,#3e342d 55%)",vulcao:"linear-gradient(#ffb37a 0 50%,#6d2b1a 50%)"});
const itemPor=id=>LOJA.find(i=>i.id===id);
const ITENS_GRUPO=g=>ITENS_4A.filter(i=>i.grupo===g).map(i=>i.id);

const BAU_TIPOS={
  madeira:{nome:"baú de madeira",emoji:"🧰",cor:"#a0703c"},
  prata:{nome:"baú de prata",emoji:"🥈",cor:"#b8c4cf"},
  ouro:{nome:"baú de ouro",emoji:"🥇",cor:"#f2c230"},
  diamante:{nome:"baú de diamante",emoji:"💎",cor:"#7fd8f5"},
  premium:{nome:"baú premium",emoji:"🌟",cor:"#c58cff"}};
/* desenho do baú (SVG próprio): madeira, prata, ouro, diamante ou premium; aberto = tampa levantada e brilho */
function svgBau(tipo,aberto){
  const c=BAU_TIPOS[tipo].cor,tampa=aberto?`<g transform="rotate(-28 14 40)"><path d="M14 40 Q14 16 50 16 Q86 16 86 40 Z" fill="${c}" stroke="#3b2414" stroke-width="3"/></g>`:`<path d="M14 40 Q14 16 50 16 Q86 16 86 40 Z" fill="${c}" stroke="#3b2414" stroke-width="3"/>`;
  return `<svg class="bauSvg" data-tipo="${tipo}" viewBox="${aberto?"-8 -24 116 114":"0 0 100 90"}" aria-hidden="true">${aberto?`<circle cx="50" cy="38" r="30" fill="#fff6b0" opacity=".75"/>`:""}
  <rect x="14" y="40" width="72" height="42" rx="6" fill="${c}" stroke="#3b2414" stroke-width="3"/>${tampa}
  <rect x="14" y="54" width="72" height="6" fill="#3b2414" opacity=".35"/><rect x="44" y="${aberto?48:34}" width="12" height="16" rx="3" fill="#ffd54a" stroke="#3b2414" stroke-width="2"/>
  ${tipo==="madeira"?`<path d="M30 46v32M70 46v32" stroke="#3b2414" stroke-width="2" opacity=".4"/>`:`<path d="M24 66l4-4 4 4-4 4z M68 66l4-4 4 4-4 4z" fill="#fff" opacity=".8"/>`}</svg>`;
}
const PREMIUM=[{id:25,nome:"Pikachu"},{id:448,nome:"Lucario"},{id:612,nome:"Haxorus"}];

/* quais baús vêm ao completar n dias seguidos */
function bausDoDia(n){
  const r=[];if(n===7)r.push("madeira");if(n===14)r.push("prata");if(n===28)r.push("ouro");if(n===56)r.push("diamante");
  if(n>56&&(n-56)%28===0)r.push("ouro");if(n>0&&n%90===0)r.push("premium");return r;
}
function proximoBau(n){for(let k=n+1;k<=n+120;k++){const t=bausDoDia(k);if(t.length)return{dia:k,tipo:t[t.length-1],faltam:k-n}}return null}
/* guarda os baús que a ofensiva atual já alcançou e ainda não estão guardados (vale para quem já tinha ofensiva antes da v52) */
function ganharBausOfensiva(){
  if(!S.inicio||!(S.streak>=7))return [];
  S.baus=S.baus||{};const novos=[];
  for(let k=7;k<=S.streak;k++)for(const t of bausDoDia(k)){const id=`${S.inicio}:${k}:${t}`;if(!S.baus[id]){S.baus[id]={tipo:t,dia:k,ganho:hoje(),aberto:null};novos.push(id)}}
  if(novos.length)save();return novos;
}
const bausFechados=()=>Object.keys(S.baus||{}).filter(k=>!S.baus[k].aberto).sort((a,b)=>S.baus[a].dia-S.baus[b].dia);
const premiumQueFalta=()=>PREMIUM.filter(p=>!S.caught[p.id]);

/* o que vem dentro de cada baú (sorteado só na hora de abrir) */
const sorteia=l=>l[Math.floor(Math.random()*l.length)];
function premioBau(tipo){
  const p={moedas:0,itens:{},pokemon:false},add=id=>{p.itens[id]=(p.itens[id]||0)+1};
  if(tipo==="premium"&&!premiumQueFalta().length)tipo="ouro";            // já tem os três: vira baú de ouro
  if(tipo==="madeira"){p.moedas=30;add(sorteia(ITENS_GRUPO("comum")));add(sorteia(ITENS_GRUPO("comum")))}
  else if(tipo==="prata"){p.moedas=60;add("poffin");add(sorteia(ITENS_GRUPO("rara")))}
  else if(tipo==="ouro"){p.moedas=100;add(sorteia(ITENS_GRUPO("rara")));add(sorteia(ITENS_GRUPO("rara")));add("pokeblock");p.pokemon=true}
  else if(tipo==="diamante"){p.moedas=200;add("pelupoke");const h=ITENS_GRUPO("habitat").filter(id=>!S.inv[id]);if(h.length)add(sorteia(h));else p.moedas+=100}
  else if(tipo==="premium"){p.premium=true}
  return p;
}
function aplicarPremio(p){S.coins=(S.coins||0)+p.moedas;for(const [id,n] of Object.entries(p.itens))S.inv[id]=(S.inv[id]||0)+n}
const listaPremio=p=>[p.moedas?`🪙 ${p.moedas} moedas`:""].concat(Object.entries(p.itens).map(([id,n])=>{const i=itemPor(id);return `${i.emoji} ${n>1?n+" × ":""}${i.nome}`})).concat(p.pokemon?["⚪ 1 Pokémon raro"]:[]).filter(Boolean);

let BAU_ABRINDO=false;
async function abrirBau(id){
  const b=(S.baus||{})[id];if(!b||b.aberto||BAU_ABRINDO)return;
  BAU_ABRINDO=true;
  try{
    const p=premioBau(b.tipo),T=BAU_TIPOS[b.tipo];
    const ov=document.createElement("div");ov.className="ov bauOv";ov.dataset.bau=id;ov.style.setProperty("--bau",T.cor);
    ov.innerHTML=`<h2>🔥 ${b.dia} dias seguidos!</h2><div class="bau balanca">${svgBau(b.tipo,false)}</div><p>Abrindo o ${T.nome}...</p>`;
    document.body.append(ov);bip([392,523]);
    await esp(1300);
    if(p.premium){ov.innerHTML=htmlEscolhaPremium(id);return}             // premium: só conta como aberto depois da escolha
    aplicarPremio(p);b.aberto=hoje();b.premio=p;save();
    bip([523,659,784,1046]);
    ov.innerHTML=`<div class="reveal bauReveal"><div class="bau aberto">${svgBau(p.premium?"premium":b.tipo,true)}</div><h2>Você abriu o ${T.nome}!</h2>
      <ul class="bauLista">${listaPremio(p).map(x=>`<li>${x}</li>`).join("")}</ul>
      <p class="dica">Use as frutas e os brinquedos na aba Cuidar.</p>
      <button class="grande" data-acao="ok" onclick="fecharBau(this,${p.pokemon})">Que legal!</button></div>`;
  }finally{BAU_ABRINDO=false}
}
async function fecharBau(btn,pokemon){
  const o=btn&&btn.closest(".ov");if(o)o.remove();render();
  if(pokemon)await capturar("Baú de ouro! Um Pokémon apareceu!");
}
function htmlEscolhaPremium(id){
  return `<div class="reveal premEsc"><h2>🌟 Baú premium! Escolha o seu Pokémon especial:</h2><div class="premLista">`+
    premiumQueFalta().map(p=>`<button class="premCard" data-premium="${p.id}" onclick="escolherPremium('${id}',${p.id})"><img src="${IMG(p.id)}" alt=""><b>${p.nome}</b></button>`).join("")+
    `</div><p class="dica">Os outros continuam esperando nos próximos baús premium (a cada 90 dias seguidos).</p></div>`;
}
function escolherPremium(id,pid){
  const b=(S.baus||{})[id],P=PREMIUM.find(x=>x.id===pid);if(!b||b.aberto||!P||S.caught[pid])return;
  S.caught[pid]={nome:P.nome,n:1,nivel:1,xp:0,amizade:0,rar:"premium"};b.aberto=hoje();b.premio={moedas:0,itens:{},pokemon:false,premium:pid};save();
  bip([523,659,784,1046,1318]);
  const ov=document.querySelector(".ov.bauOv");if(!ov)return render();
  ov.innerHTML=`<div class="reveal bauReveal"><div class="seloLend">🌟 Pokémon premium</div><img src="${IMG(pid)}" alt="${P.nome}"><div class="nome">${P.nome}</div>
    <div class="falaCap">🔥 Pyri: “${b.dia} dias seguidos! ${P.nome} veio morar com você!”</div>
    <button class="grande" data-acao="ok" onclick="fecharBau(this,false)">Que legal!</button></div>`;
}

/* tela inicial: barrinha até o próximo baú e a prateleira "Meus baús" */
function htmlOfensivaBaus(){
  ganharBausOfensiva();
  const n=S.streak||0,px=proximoBau(n),fe=bausFechados();
  let h="";
  if(px){const ant=[...Array(px.dia).keys()].reverse().find(k=>k>0&&k<=n&&bausDoDia(k).length)||0,pct=Math.round((n-ant)/(px.dia-ant)*100);
    h+=`<div class="info ofensivaBar" data-prox="${px.dia}"><p>🔥 <b>${n}</b> ${n===1?"dia":"dias"} seguidos · ${px.faltam===1?"falta 1 dia":`faltam ${px.faltam} dias`} para o ${BAU_TIPOS[px.tipo].emoji} ${BAU_TIPOS[px.tipo].nome}</p><div class="barra"><i style="width:${pct}%"></i></div></div>`}
  if(fe.length)h+=`<div class="info meusBaus"><h3>🎁 Meus baús</h3>`+fe.map(k=>{const b=S.baus[k],T=BAU_TIPOS[b.tipo];return `<button class="bauBtn" data-bau="${k}" style="--bau:${T.cor}" onclick="abrirBau('${k}')"><span class="bau">${svgBau(b.tipo,false)}</span>Abrir ${T.nome} (${b.dia} dias)</button>`}).join("")+`</div>`;
  return h;
}

/* caixa de sorte da tabuada: 60% moedas (10 a 30) · 25% fruta comum · 10% Poffin · 5% fruta rara */
let SORTE_OK=false;
const podeCaixaSorte=()=>!(S.uso&&S.uso.sorte&&S.uso.sorte.dia===hoje()&&S.uso.sorte.n>=1);
function premioSorte(r){
  if(r<.60)return{moedas:10+Math.floor(Math.random()*21),itens:{},pokemon:false};
  if(r<.85)return{moedas:0,itens:{[sorteia(ITENS_GRUPO("comum"))]:1},pokemon:false};
  if(r<.95)return{moedas:0,itens:{poffin:1},pokemon:false};
  return{moedas:0,itens:{[sorteia(ITENS_GRUPO("rara"))]:1},pokemon:false};
}
async function abrirCaixaSorte(btn){
  if(!SORTE_OK||!usoDia("sorte",1))return;SORTE_OK=false;if(btn)btn.remove();
  const p=premioSorte(Math.random());aplicarPremio(p);save();
  const ov=document.createElement("div");ov.className="ov bauOv sorteOv";
  ov.innerHTML=`<h2>🎁 Caixa de sorte!</h2><div class="bau balanca" aria-hidden="true">🎁</div>`;document.body.append(ov);bip([440,554]);
  await esp(1000);bip([523,659,784]);
  ov.innerHTML=`<div class="reveal bauReveal"><div class="bau aberto">🎁</div><h2>Tabuada sem erros! Você ganhou:</h2><ul class="bauLista">${listaPremio(p).map(x=>`<li>${x}</li>`).join("")}</ul>
    <p class="dica">Amanhã tem outra caixa de sorte.</p><button class="grande" data-acao="ok" onclick="this.closest('.ov').remove()">Que legal!</button></div>`;
}
/* a tela inicial já foi desenhada antes deste arquivo carregar: redesenha uma vez para mostrar a barrinha e os baús */
if(typeof tela!=="undefined"&&tela==="inicio"&&S.comp&&!window.PM_PARAR&&document.querySelector("#app .topo"))render();
