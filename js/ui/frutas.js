/* v58 — Visual novo, Lote V1: as 70 frutas em pixel art da Joyce (img/frutas/<nome>.webp).
   Decisões da Joyce (plano aprovado): todas as 70 entram como coleção; as 6 que já existiam (Oran, Pecha, Cheri,
   Rawst, Sitrus e Lum) ganham o desenho e continuam com o mesmo efeito.
   Grupos:
   - comum   → loja 🪙 15 · 🍎 +15 · ❤ +5 (e o baú de madeira)
   - boa     → loja 🪙 25 · 🍎 +25 ⚡ +10 · ❤ +7 (e o baú de madeira)
   - rara    → só de baú (prata e ouro) e da caixa de sorte · 🍎 +30 ⚡ +30 · ❤ +10
   - especial→ só do baú de ouro · 🍎 +50 ⚡ +50 · +20 XP · ❤ +15
   - dourada → só do baú de diamante · barriga e energia cheias · +50 XP · ❤ +20
   Nada de estado novo: as frutas são itens comuns do inventário (S.inv), que já vai para a nuvem. */
const NOME_FRUTA={"golden-razz":"Razz Dourada","golden-pinap":"Pinap Dourada","silver-pinap":"Pinap Prateada"};
const FRUTAS_GRUPO={
  comum:["cheri","chesto","pecha","rawst","aspear","persim","figy","wiki","mago","aguav","iapapa","razz","bluk","nanab","wepear","pinap","oran"],
  boa:["leppa","pomeg","kelpsy","qualot","hondew","grepa","tamato","cornn","magost","rabuta","nomel","spelon","pamtre","watmel","durin","belue"],
  rara:["occa","passho","wacan","rindo","yache","chople","kebia","shuca","coba","payapa","tanga","charti","kasib","haban","colbur","babiri","chilan","roseli","sitrus","lum"],
  especial:["liechi","ganlon","salac","petaya","apicot","lansat","starf","enigma","micle","custap","jaboca","rowap","kee","maranga"],
  dourada:["golden-razz","golden-pinap","silver-pinap"]};
const FRUTA_GRUPO_DE={};for(const [g,l] of Object.entries(FRUTAS_GRUPO))for(const id of l)FRUTA_GRUPO_DE[id]=g;
const TODAS_FRUTAS=Object.values(FRUTAS_GRUPO).flat();
const REGRA_GRUPO={
  comum:{preco:15,amz:5,ef:{fome:15},emoji:"🍒"},
  boa:{preco:25,amz:7,ef:{fome:25,energia:10},emoji:"🍑"},
  rara:{preco:0,amz:10,ef:{fome:30,energia:30},emoji:"🍇",so:"bau"},
  especial:{preco:0,amz:15,ef:{fome:50,energia:50,xp:20},emoji:"🍍",so:"bau"},
  dourada:{preco:0,amz:20,ef:{fome:100,energia:100,xp:50},emoji:"🌟",so:"bau"}};
const imgFruta=id=>`img/frutas/${id}.webp`;
const ehFruta=id=>!!FRUTA_GRUPO_DE[id];

for(const id of TODAS_FRUTAS){
  const g=FRUTA_GRUPO_DE[id],R=REGRA_GRUPO[g];let i=LOJA.find(x=>x.id===id);
  if(!i){   // fruta nova
    const nome=NOME_FRUTA[id]||id[0].toUpperCase()+id.slice(1);
    i={id,nome:`Fruta ${nome}${g==="rara"||g==="especial"?" (rara)":g==="dourada"?" (lendária)":""}`,cat:"Comida",preco:R.preco,emoji:R.emoji,amz:R.amz,grupo:g==="boa"?"comum":g};
    if(R.so)i.so=R.so;LOJA.push(i);ITENS_4A.push(i);EFEITO[id]={...R.ef};
  }
  i.img=imgFruta(id);i.fruta=g;
  if(g==="boa"&&i.grupo!=="comum")i.grupo="comum";
}
/* a descrição das frutas novas mostra o efeito (as antigas já mostravam) */
for(const id of TODAS_FRUTAS){const i=LOJA.find(x=>x.id===id),e=EFEITO[id];if(!i||!e)continue;
  const ex=[e.fome?(e.fome>=100?"🍎 barriga cheia":`🍎 +${e.fome}`):"",e.energia?(e.energia>=100?"⚡ energia cheia":`⚡ +${e.energia}`):"",e.xp?`+${e.xp} XP`:""].filter(Boolean).join(" · ");
  i.desc=`+${i.amz} de amizade · ${ex}${i.so?" · só em baús":""}`}

/* desenho do item: a fruta em pixel art; os outros itens continuam com o emoji */
function iconeItem(i,cls){return i&&i.img?`<img class="icoItem${cls?" "+cls:""}" src="${i.img}" alt="${i.nome}" draggable="false">`:(i?i.emoji:"")}

/* ---------- alimentar tipo Pou: bandeja com as frutas que a criança tem, arrasta até o Pokémon ---------- */
function htmlBandeja(){
  const l=LOJA.map((i,x)=>({i,x})).filter(o=>o.i.cat==="Comida"&&S.inv[o.i.id]>0);
  if(!l.length)return `<div class="bandeja vazia" id="bandeja"><p>Sem comida. Visite a loja! 🛒</p></div>`;
  return `<div class="bandeja" id="bandeja" aria-label="Comidas: arraste até o Pokémon">${l.map(o=>`<button class="fruBand${o.i.img?"":" emo"}" data-id="${o.i.id}" title="${o.i.nome}" onpointerdown="arrastarComida(event,${o.x})" style="touch-action:none">${iconeItem(o.i)}<b>${S.inv[o.i.id]}</b></button>`).join("")}</div>`;
}
/* migalhas em pixel (quadradinhos) quando o Pokémon morde */
const COR_MIGALHA=["#e74c3c","#f39c12","#f1c40f","#8bc34a","#9b59b6","#ffffff"];
function migalhas(x,y,n=8){
  if(typeof semMov==="function"&&semMov())n=0;
  for(let k=0;k<n;k++){const m=document.createElement("i");m.className="migalha";const a=Math.PI*2*k/n+Math.random()*.6,d=26+Math.random()*30;
    m.style.cssText=`left:${x}px;top:${y}px;background:${COR_MIGALHA[k%COR_MIGALHA.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d+14}px`;document.body.append(m);setTimeout(()=>m.remove(),700)}
  return n;
}
