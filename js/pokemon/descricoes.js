/* Descrições dos Pokémon: lê dados/descricoes/descricoes_*.json (um arquivo por geração, baixado só quando precisa).
   Uso: const d=await descricaoPokemon(25);
   Devolve null se o número não existir ou se estiver sem internet. Campos: nome, tipos, altura_m, peso_kg, descricao,
   personalidade, habitat, evolui_de (número ou null), evolui_para ([{id,nome,como}]), especial ("lendário", "mítico" ou null).
   A família Pyron (900001 a 900003) tem também o campo mitologia. */
const DESCR_ARQ=[[1,151,"001_151"],[152,251,"152_251"],[252,386,"252_386"],[387,493,"387_493"],[494,649,"494_649"],[650,721,"650_721"],[722,809,"722_809"],[810,905,"810_905"],[906,1025,"906_1025"],[900001,900003,"pyron"]];
const DESCR_MEM={};
async function descricaoPokemon(id){
  id=+id;const arq=DESCR_ARQ.find(a=>id>=a[0]&&id<=a[1]);if(!arq)return null;
  if(!DESCR_MEM[arq[2]]){
    try{const r=await fetch(`dados/descricoes/descricoes_${arq[2]}.json`);if(!r.ok)return null;DESCR_MEM[arq[2]]=await r.json()}catch(_){return null}
  }
  return DESCR_MEM[arq[2]][id]||null;
}
