/* v64 — Etapa 7, Lote 7B: vitrine premium na loja.
   Decisões da Joyce (plano aprovado com as recomendações, 23/12/2026):
   - Os 9 premium podem ser comprados; preço padrão 3.000 🪙 (Pikachu, Lucario, Haxorus) e 8.000 🪙 (os lendários).
   - O responsável muda o preço de cada um pela página dele (fica em configuracoes.extras.precos_premium — sem SQL novo);
     vazio = preço padrão; 0 = não está à venda. O app usa o último preço recebido quando está sem internet.
   - A vitrine fica fora da lista comum da loja: um premium por vez, com o 3D girando, o nome, o tipo e uma fala do Pyri.
   - Comprar desconta as moedas e mostra a animação de premium (pokébolas + 3D). O Pyri comenta o primeiro premium. */
const VITRINE=[
  {id:25,nome:"Pikachu",tipos:["Elétrico"],padrao:3000,fala:"O Pikachu guarda eletricidade nas bochechas. É o parceiro mais famoso de todos!"},
  {id:448,nome:"Lucario",tipos:["Lutador","Aço"],padrao:3000,fala:"O Lucario sente a aura das pessoas. Ele sabe quando você está estudando com vontade!"},
  {id:612,nome:"Haxorus",tipos:["Dragão"],padrao:3000,fala:"O Haxorus tem presas afiadas como machados. Um dragão forte e corajoso!"},
  {id:249,nome:"Lugia",tipos:["Psíquico","Voador"],padrao:8000,fala:"O Lugia é o guardião dos mares. Dizem que as asas dele acalmam as tempestades."},
  {id:250,nome:"Ho-Oh",tipos:["Fogo","Voador"],padrao:8000,fala:"O Ho-Oh espalha as sete cores do arco-íris por onde voa. Ver um traz sorte!"},
  {id:150,nome:"Mewtwo",tipos:["Psíquico"],padrao:8000,fala:"O Mewtwo é um dos Pokémon mais poderosos. A mente dele é forte como um furacão."},
  {id:484,nome:"Palkia",tipos:["Água","Dragão"],padrao:8000,fala:"O Palkia controla o espaço. Ele consegue abrir caminhos entre mundos!"},
  {id:384,nome:"Rayquaza",tipos:["Dragão","Voador"],padrao:8000,fala:"O Rayquaza vive no alto do céu, acima das nuvens, e acalma as brigas entre o mar e a terra."},
  {id:493,nome:"Arceus",tipos:["Normal"],padrao:8000,fala:"Nas lendas, o Arceus deu forma ao universo. É o mais raro de todos!"}];
/* preço que vale agora: o do responsável (se veio) ou o padrão; 0 = não está à venda */
function precoPremium(id){
  const v=VITRINE.find(x=>x.id===+id);if(!v)return 0;
  const p=S.cfg&&S.cfg.precosPremium&&S.cfg.precosPremium[String(id)];
  return typeof p==="number"&&isFinite(p)&&p>=0?Math.round(p):v.padrao;
}
let VIT_I=0;
const fmtMoedas=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");
function htmlVitrine(){
  const v=VITRINE[(VIT_I%VITRINE.length+VITRINE.length)%VITRINE.length],tem=!!S.caught[v.id],p=precoPremium(v.id),falta=Math.max(0,p-(S.coins||0));
  const chips=typeof chipTipo==="function"?v.tipos.map(chipTipo).join(""):v.tipos.join(", ");
  const acao=tem?`<p class="vitTem">✔ Você já tem o ${v.nome}!</p>`:p<=0?`<p class="vitFora">Este premium não está à venda agora.</p>`:
    `<button class="grande vitCompra" data-acao="comprarPremium" onclick="comprarPremium(${v.id})" ${falta?"disabled":""}>🪙 ${fmtMoedas(p)} · Comprar</button>${falta?`<p class="vitFalta">Faltam 🪙 ${fmtMoedas(falta)}. Continue estudando para juntar!</p>`:""}`;
  return `<section class="vitrine" data-premium="${v.id}" aria-label="Vitrine premium"><h2>✨ Vitrine premium</h2>
  <div class="vitPalco"><button class="vitSeta" aria-label="Premium anterior" onclick="mudarVitrine(-1)">◀</button>
  <div class="vitVisor"><img src="${IMG(v.id)}" alt="${v.nome}"></div>
  <button class="vitSeta" aria-label="Próximo premium" onclick="mudarVitrine(1)">▶</button></div>
  <div class="vitNome">${v.nome} <small>${VITRINE.indexOf(v)+1} de ${VITRINE.length}</small></div><div class="vitTipos">${chips}</div>
  <p class="vitFala">🔥 Pyri: “${v.fala}”</p>${acao}</section>`;
}
function ativar3DVitrine(){
  const s=document.querySelector("#app .vitrine");if(!s||typeof mostrar3D!=="function")return Promise.resolve("2d");
  return mostrar3D(s.querySelector(".vitVisor"),+s.dataset.premium);
}
function mudarVitrine(d){
  VIT_I=((VIT_I+d)%VITRINE.length+VITRINE.length)%VITRINE.length;
  const s=document.querySelector("#app .vitrine");if(!s)return;s.outerHTML=htmlVitrine();ativar3DVitrine();
}
/* comprar: confere tudo de novo (preço, moedas, se já tem) antes de descontar */
async function comprarPremium(id){
  const v=VITRINE.find(x=>x.id===+id);if(!v||S.caught[v.id])return false;
  const p=precoPremium(v.id);if(p<=0||(S.coins||0)<p)return false;
  const antes=VITRINE.filter(x=>S.caught[x.id]).length;
  S.coins-=p;S.caught[v.id]={nome:v.nome,n:1,nivel:1,xp:0,amizade:0,rar:"premium"};save();
  if(typeof revelar==="function")await revelar(v.id,{nome:v.nome,tipos:v.tipos},"✨ Premium comprado!",false,"premium");
  if(!antes)comentarPrimeiroPremium(v.nome);
  return true;
}
/* o Pyri comenta o primeiro premium (da vitrine ou do baú de 90 dias) */
function comentarPrimeiroPremium(nome){
  const t=`🔥 Pyri: “Seu primeiro premium! O ${nome} é muito especial. Cuide bem dele!”`;
  if(typeof toast==="function")toast(t);return t;
}
