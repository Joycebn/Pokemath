/* v59 — Visual novo, Lote V2: habitats em camadas, com as artes da Joyce (img/habitats/<id>/fundo.webp + peças 1..n).
   Camada sobre camada: fundo (a cena) → céu (nuvens, aurora, raios) → meio (atrás do Pokémon) → Pokémon → frente
   (moitas, pedras, cristais na frente dos pés). As camadas se mexem um pouquinho com o dedo (parallax) e algumas
   peças têm animação leve; com "reduzir movimento" fica tudo parado.
   Decisões da Joyce (plano aprovado): os comuns custam 🪙 90 na loja; os 6 habitats dos lendários premium (Lugia,
   Ho-Oh, Mewtwo, Palkia, Rayquaza e Arceus) são exclusivos: aparecem quando a criança tem o lendário, e o lendário
   ganha amizade a mais na casa dele. Os cenários antigos (praia, noite, neve, floresta, oceano, caverna, vulcão)
   continuam com o mesmo item e passam a usar a arte nova; o fundo padrão (sem cenário) é a Campina.
   Peça: [camada, x %, y % (céu: do topo; meio/frente: da base), largura %, animação]. */
const HABITATS={
  campina:{nome:"Campina",emoji:"🌼",tipos:["Normal"],pecas:[["ceu",58,4,34,"nuvem"],["frente",-4,-5,30,""],["frente",70,-4,34,"balanca"],["frente",22,-3,12,"balanca"]]},
  praia:{nome:"Praia da cascata",emoji:"🏖️",tipos:["Água"],pos:"85% 60%",pecas:[["ceu",4,3,36,"nuvem"],["frente",62,-6,44,""],["frente",-6,-3,26,"balanca"],["frente",34,-5,26,""]]},
  oceano:{nome:"Lago da cascata",emoji:"🏞️",tipos:["Água", "Gelo"],pos:"18% 55%",pecas:[["ceu",50,2,46,"brilho"],["meio",-12,10,36,"balanca"],["frente",76,-3,26,"balanca"],["frente",-4,-5,30,""]]},
  noite:{nome:"Floresta sombria",emoji:"🌙",tipos:["Sombrio", "Veneno"],pecas:[["meio",76,52,16,"balanca"],["frente",-4,-4,30,"brilho"],["frente",72,-4,30,""],["frente",30,-6,24,""]]},
  neve:{nome:"Geleira",emoji:"❄️",tipos:["Gelo"],pecas:[["ceu",0,0,100,"brilho"],["frente",-8,-4,28,""],["frente",68,-5,36,""],["meio",80,14,14,""]]},
  floresta:{nome:"Floresta",emoji:"🌲",tipos:["Planta", "Inseto"],pecas:[["meio",-2,52,30,"balanca"],["frente",-8,-5,34,"balanca"],["frente",74,-4,26,""],["frente",56,-4,18,"balanca"]]},
  caverna:{nome:"Cânion",emoji:"🪨",tipos:["Pedra", "Terra"],pecas:[["ceu",50,3,44,"nuvem"],["frente",-8,-5,34,""],["frente",80,-3,14,""],["frente",60,-4,16,"balanca"]]},
  vulcao:{nome:"Vulcão",emoji:"🌋",tipos:["Fogo", "Dragão"],pecas:[["ceu",62,0,34,"fumaca"],["meio",-10,8,34,""],["frente",74,-5,30,""],["frente",-4,-4,36,"brilho"]]},
  selva:{nome:"Selva das ruínas",emoji:"🌿",tipos:["Planta"],pecas:[["ceu",-4,0,108,"balanca"],["frente",-8,-5,32,"balanca"],["frente",72,-4,28,""],["frente",56,-3,14,"balanca"]]},
  usina:{nome:"Usina",emoji:"⚡",tipos:["Elétrico"],pecas:[["ceu",30,2,50,"nuvem"],["ceu",48,14,12,"raio"],["frente",-4,-4,24,"brilho"],["frente",72,-4,28,""],["meio",78,12,22,""]]},
  dojo:{nome:"Dojô",emoji:"🥋",tipos:["Lutador"],pecas:[["frente",-2,-3,14,""],["frente",72,-4,30,""],["meio",84,14,10,""],["frente",20,-3,12,"balanca"]]},
  deserto:{nome:"Deserto",emoji:"🏜️",tipos:["Terra"],pecas:[["ceu",44,8,50,"nuvem"],["frente",-4,-4,20,""],["frente",70,-4,30,""],["frente",44,-3,12,"rola"]]},
  montanha:{nome:"Montanha nas nuvens",emoji:"⛰️",tipos:["Voador"],pecas:[["ceu",4,6,42,"nuvem"],["meio",64,46,32,"flutua"],["frente",-8,-4,30,""],["frente",72,-5,30,""]]},
  ninho:{nome:"Vale do ninho",emoji:"🪺",tipos:["Voador", "Normal"],pecas:[["ceu",54,6,40,"nuvem"],["meio",14,-4,72,""],["frente",-8,-3,20,""],["frente",70,-5,34,""]]},
  mistico:{nome:"Vale místico",emoji:"🔮",tipos:["Psíquico"],pecas:[["meio",70,50,24,"flutua"],["frente",-4,-4,24,"brilho"],["frente",72,-4,30,""],["frente",40,-6,20,""]]},
  palco:{nome:"Palco mágico",emoji:"🎩",tipos:["Psíquico", "Fada"],pecas:[["meio",-4,48,30,"flutua"],["frente",-6,-4,28,""],["frente",80,-3,16,"brilho"],["frente",62,-4,18,"brilho"]]},
  mina:{nome:"Mina",emoji:"⛏️",tipos:["Aço", "Pedra"],pecas:[["meio",72,20,30,"gira"],["frente",-6,-4,30,""],["frente",68,-5,36,""],["frente",28,-3,12,"balanca"]]},
  cemiterio:{nome:"Cemitério",emoji:"👻",tipos:["Fantasma"],pecas:[["ceu",50,0,48,"nuvem"],["frente",-2,-3,20,""],["frente",82,-3,12,"brilho"],["meio",14,40,10,"flutua"],["frente",62,-3,18,"balanca"]]},
  bosque:{nome:"Bosque encantado",emoji:"🍄",tipos:["Fada"],pecas:[["meio",78,46,16,"balanca"],["frente",-6,-4,28,""],["frente",74,-4,22,"brilho"],["frente",40,-5,22,"balanca"]]},
  galaxia:{nome:"Galáxia de cristal",emoji:"🌌",tipos:["Psíquico", "Dragão"],pecas:[["meio",64,48,32,"flutua"],["frente",-6,-4,28,"brilho"],["frente",74,-4,26,"brilho"],["ceu",6,6,30,"cometa"]]},
  lugia:{nome:"Caverna da tempestade",emoji:"🌊",tipos:[],lenda:249,pecas:[["frente",-10,-6,36,""],["frente",70,-5,34,""],["meio",84,18,12,""]]},
  hooh:{nome:"Torre do Sino",emoji:"🌈",tipos:[],lenda:250,pecas:[["meio",76,16,26,""],["frente",-10,-4,34,"balanca"],["frente",84,-3,12,""],["frente",30,-5,30,""]]},
  mewtwo:{nome:"Caverna de cristal",emoji:"🧬",tipos:[],lenda:150,pecas:[["meio",-6,6,52,""],["frente",-6,-4,24,"brilho"],["frente",78,-4,20,"brilho"],["meio",56,20,40,""]]},
  palkia:{nome:"Pilar da Lança",emoji:"🌀",tipos:[],lenda:484,pecas:[["ceu",4,2,34,"gira"],["meio",68,48,26,"flutua"],["frente",-8,-5,32,"brilho"],["frente",82,-3,12,""]]},
  rayquaza:{nome:"Pilar do Céu",emoji:"🐉",tipos:[],lenda:384,pecas:[["ceu",0,0,70,"brilho"],["ceu",62,6,26,"cometa"],["meio",74,44,22,"flutua"],["frente",-4,-4,16,""],["frente",84,-3,12,"brilho"]]},
  arceus:{nome:"Salão da Origem",emoji:"✨",tipos:[],lenda:493,pecas:[["ceu",64,6,26,"gira"],["meio",6,40,10,"flutua"],["frente",-2,-4,12,""],["frente",88,-4,10,""],["frente",-10,-14,120,"nuvem"]]}};
const HAB_PADRAO="campina";
const HAB_LENDA={};for(const [k,h] of Object.entries(HABITATS))if(h.lenda)HAB_LENDA[k]=h.lenda;
const imgHab=(k,n)=>`img/habitats/${k}/${n?n:"fundo"}.webp`;

/* tipos que se sentem em casa: o HAB_TIPO da v54 passa a vir daqui */
for(const k of Object.keys(HAB_TIPO))delete HAB_TIPO[k];
for(const [k,h] of Object.entries(HABITATS))if(h.tipos.length)HAB_TIPO[k]=h.tipos;

/* loja: os itens antigos mudam de nome/desenho; os novos entram por 🪙 90 (e podem sair do baú de diamante) */
const HAB_NOVOS=["selva","usina","dojo","deserto","montanha","ninho","mistico","palco","mina","cemiterio","bosque","galaxia"];
for(const k of HAB_NOVOS)if(!LOJA.some(i=>i.id==="cen-"+k)){const i={id:"cen-"+k,cat:"Cenário",preco:90,grupo:"habitat"};LOJA.push(i);ITENS_4A.push(i)}
for(const i of LOJA){if(i.cat!=="Cenário")continue;const k=i.id.slice(4),h=HABITATS[k];if(!h)continue;
  i.nome="Habitat: "+h.nome.toLowerCase();i.emoji=h.emoji;i.img=imgHab(k);i.hab=k;
  i.desc=`Muda o fundo do espaço.${h.tipos.length?` Tipos ${h.tipos.join(", ")} ganham amizade a mais aqui`:""}`}

/* qual habitat está valendo (lendário sem o Pokémon, ou nome desconhecido → Campina) */
function habAtual(){const k=S.cen;if(!k||!HABITATS[k])return HAB_PADRAO;if(HAB_LENDA[k]&&!S.caught[HAB_LENDA[k]])return HAB_PADRAO;return k}
/* habitats dos lendários que a criança já tem */
const habLendasMeus=()=>Object.keys(HAB_LENDA).filter(k=>S.caught[HAB_LENDA[k]]);

function htmlPeca(k,n,p){
  const [cam,x,y,w,an]=p,pos=cam==="ceu"?`top:${y}%`:`bottom:${y}%`;
  return `<img class="habPeca ${cam}${an?" a-"+an:""}" src="${imgHab(k,n)}" style="left:${x}%;${pos};width:${w}%" alt="" draggable="false">`;
}
/* camadas de trás (fundo, céu e meio) e da frente */
function htmlHabAtras(){
  const k=habAtual(),h=HABITATS[k];
  return `<div class="habFundo" data-hab="${k}" style="background-image:url(${imgHab(k)});background-position:${h.pos||"50% 60%"}"></div>`+
    h.pecas.map((p,i)=>p[0]!=="frente"?htmlPeca(k,i+1,p):"").join("");
}
function htmlHabFrente(){const k=habAtual(),h=HABITATS[k];return h.pecas.map((p,i)=>p[0]==="frente"?htmlPeca(k,i+1,p):"").join("")}
/* parallax: o fundo quase não mexe, a frente mexe mais */
function habParallax(e){
  if(typeof semMov==="function"&&semMov())return;const c=e.currentTarget,r=c.getBoundingClientRect();
  c.style.setProperty("--px",((e.clientX-r.left)/r.width-.5).toFixed(3));c.style.setProperty("--py",((e.clientY-r.top)/r.height-.5).toFixed(3));
}
/* lista de habitats no Cuidar: miniaturas (padrão + os que tem + os dos lendários) */
function htmlListaHabitats(nomeComp){
  const meus=LOJA.filter(i=>i.cat==="Cenário"&&S.inv[i.id]&&i.hab).map(i=>i.hab),cur=habAtual();
  const l=[HAB_PADRAO,...meus.filter(k=>k!==HAB_PADRAO),...habLendasMeus()];
  return `<div class="habLista">${l.map(k=>{const h=HABITATS[k],ok=typeof habCombina==="function"&&habCombina(k);
    return `<button class="habMini${cur===k?" sel":""}${HAB_LENDA[k]?" lenda":""}" data-hab="${k}" onclick="equipCen('${k}')"><img src="${imgHab(k)}" alt=""><span>${HAB_LENDA[k]?"👑 ":""}${h.nome}${ok?" ⭐":""}${cur===k?" ✔":""}</span></button>`}).join("")}</div>`+
    (l.some(k=>typeof habCombina==="function"&&habCombina(k))?`<p class="dicaHab">⭐ = ${nomeComp} se sente em casa (amizade a mais)</p>`:"");
}
