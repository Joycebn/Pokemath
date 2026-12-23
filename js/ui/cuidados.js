/* v54 — Etapa 4, Lote B: fome, energia, frutas à venda, Poffins, Poké Blocks, brinquedos novos e habitats.
   Decisão da Joyce: SEM CASTIGO. A fome e a energia só mudam a cara e a fala do companheiro; ele nunca perde
   amizade, nível, nem vai embora. Com pouca energia ele só pede para descansar (não brinca até comer ou até amanhã).
   - Barriga 🍎 (0 a 100): desce 25 por dia sem comer; cada comida enche um pouco.
   - Energia ⚡ (0 a 100): cada brincadeira gasta 15; volta 40 por dia de descanso e com algumas frutas.
   - Guardado por Pokémon em S.vital = {id:{fome,energia,dia}} (fica no estado que já vai para a nuvem; nada de SQL).
   - Habitat que combina com o tipo do companheiro: +1 a mais de amizade em cada carinho, comida ou brincadeira. */
const VITAL_INI={fome:70,energia:80},FOME_DIA=25,DESCANSO_DIA=40,GASTO_BRINCAR=15,BAIXO=30;
/* o que cada comida faz (além da amizade que já fazia) */
const EFEITO={petisco:{fome:15},fruta:{fome:20},oran:{fome:5,energia:30},pecha:{fome:35},cheri:{fome:10},rawst:{fome:10,xp:10},
  sitrus:{fome:10,energia:100},lum:{fome:100,energia:100},poffin:{fome:20}};
/* habitat ↔ tipos que se sentem em casa nele */
const HAB_TIPO={floresta:["Planta","Inseto"],oceano:["Água","Gelo"],caverna:["Pedra","Terra","Aço","Fantasma","Sombrio"],vulcao:["Fogo","Dragão"]};

/* loja nova: frutas comuns, Poffin, Poké Block e habitats passam a ser vendidos; Sitrus, Lum e a Pokébola de pelúcia continuam só de baú */
const VENDA_4B={oran:15,pecha:15,cheri:15,rawst:15,poffin:40,pokeblock:60,"cen-floresta":90,"cen-oceano":90,"cen-caverna":90,"cen-vulcao":90};
for(const [id,p] of Object.entries(VENDA_4B)){const i=LOJA.find(x=>x.id===id);if(i){delete i.so;i.preco=p}}
{const pb=LOJA.find(x=>x.id==="pokeblock");if(pb)pb.cat="Evolução"}
for(const i of [
  {id:"frisbee",nome:"Frisbee",cat:"Brinquedo",preco:40,emoji:"🥏",desc:"+4 de amizade (até 3 brincadeiras por dia)",amz:4},
  {id:"corda",nome:"Corda de pular",cat:"Brinquedo",preco:35,emoji:"🪢",desc:"+3 de amizade (até 3 brincadeiras por dia)",amz:3},
  {id:"balanco",nome:"Balanço",cat:"Brinquedo",preco:60,emoji:"🛝",desc:"+5 de amizade (até 3 brincadeiras por dia)",amz:5}])
  if(!LOJA.some(x=>x.id===i.id))LOJA.push(i);
/* a descrição mostra o que a comida faz */
for(const [id,e] of Object.entries(EFEITO)){const i=LOJA.find(x=>x.id===id);if(!i)continue;
  const ex=[e.fome?(e.fome>=100?"🍎 barriga cheia":`🍎 +${e.fome}`):"",e.energia?(e.energia>=100?"⚡ energia cheia":`⚡ +${e.energia}`):"",e.xp?`+${e.xp} XP`:""].filter(Boolean).join(" · ");
  i.desc=`+${i.amz} de amizade · ${ex}`}
for(const id of ["cen-floresta","cen-oceano","cen-caverna","cen-vulcao"]){const i=LOJA.find(x=>x.id===id),h=id.slice(4);if(i)i.desc=`Muda o fundo do espaço. Tipos ${HAB_TIPO[h].join(", ")} ganham amizade a mais aqui`}

const diasEntre=(a,b)=>Math.max(0,Math.round((Date.parse(b)-Date.parse(a))/864e5))||0;
/* fome e energia do companheiro atual, já contando os dias que passaram */
function vital(id){
  id=id||S.comp;if(!id)return null;S.vital=S.vital||{};const h=hoje();let v=S.vital[id];
  if(!v){v=S.vital[id]={...VITAL_INI,dia:h};return v}
  if(v.dia!==h){const d=diasEntre(v.dia,h);v.fome=Math.max(0,v.fome-FOME_DIA*d);v.energia=Math.min(100,v.energia+DESCANSO_DIA*d);v.dia=h}
  return v;
}
function estadoVital(){const v=vital();if(!v)return "";return v.fome<BAIXO?"fome":v.energia<BAIXO?"sono":""}
const classeVital=()=>{const e=estadoVital();return e?" com"+e[0].toUpperCase()+e.slice(1):""};
function falaVital(){const e=estadoVital();return e==="fome"?"Estou com fominha... 🥺 Me dá uma comida?":e==="sono"?"Estou com soninho... 😴 Uma fruta Oran me dá energia, ou amanhã eu descanso.":""}
function htmlVital(){
  const v=vital();if(!v)return "";const f=falaVital();
  return `<div class="info vital" data-fome="${v.fome}" data-energia="${v.energia}"><p>🍎 Barriga: ${v.fome} de 100</p><div class="barra fome"><i style="width:${v.fome}%"></i></div>
  <p>⚡ Energia: ${v.energia} de 100</p><div class="barra energia"><i style="width:${v.energia}%"></i></div>${f?`<p class="falaVital">${f}</p>`:""}</div>`;
}
/* chamado quando o companheiro come: enche a barriga/energia (e XP da Rawst). Devolve o texto extra da fala. */
function aoComer(i){
  const e=EFEITO[i.id]||{fome:10},v=vital();if(!v)return "";
  v.fome=Math.min(100,v.fome+(e.fome||0));if(e.energia)v.energia=Math.min(100,v.energia+e.energia);save();
  if(e.xp&&typeof ganharXP==="function")ganharXP(e.xp,true);
  return [e.fome?` 🍎 +${e.fome}`:"",e.energia?` ⚡ +${e.energia}`:"",e.xp?` +${e.xp} XP`:""].join("");
}
/* antes de brincar: sem energia ele pede para descansar (não gasta a brincadeira do dia) */
function podeBrincar(){const v=vital();return v&&v.energia<GASTO_BRINCAR?"Estou com soninho... 😴 Uma fruta Oran me dá energia, ou amanhã eu descanso.":""}
function aoBrincar(){const v=vital();if(v){v.energia=Math.max(0,v.energia-GASTO_BRINCAR);save()}}

/* tipos do companheiro (guardados na primeira vez que a PokéAPI responde) */
function tiposComp(){
  const c=S.caught[S.comp];if(!c)return [];if(c.tipos)return c.tipos;
  if(S.comp>=PYRI_ID)return (typeof DADOS_PROPRIOS!=="undefined"&&DADOS_PROPRIOS[S.comp]?DADOS_PROPRIOS[S.comp].tipos:["Fogo"]);
  return [];
}
let BUSCANDO_TIPOS=null;
async function buscarTiposComp(){
  const id=S.comp,c=S.caught[id];if(!c||c.tipos||id>=PYRI_ID||BUSCANDO_TIPOS===id)return;
  BUSCANDO_TIPOS=id;const d=await dados(id);BUSCANDO_TIPOS=null;if(d&&Array.isArray(d.tipos)&&d.tipos.length&&!/^Pokémon #/.test(d.nome)){c.tipos=d.tipos;save();if(tela==="cuidar")render()}
}
const habCombina=h=>!!(h&&((typeof HAB_LENDA!=="undefined"&&HAB_LENDA[h]&&HAB_LENDA[h]===+S.comp)||(HAB_TIPO[h]&&tiposComp().some(t=>HAB_TIPO[h].includes(t)))));   // v59: o lendário se sente em casa no habitat dele
function bonusHabitat(){return habCombina(S.cen)?1:0}
