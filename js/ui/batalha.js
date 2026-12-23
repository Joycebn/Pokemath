/* v61 — Etapa 6, Lote 6A: o Desafio diário vira uma batalha.
   Decisões da Joyce (plano aprovado com as recomendações, 23/12/2026):
   - As mesmas 10 contas e as mesmas regras do desafio diário (montarDiario, sem tempo). Só a tela muda.
   - Acertou: o companheiro ataca com um golpe do tipo dele; com vantagem de tipo aparece "É super efetivo!".
   - Errou: o rival ataca e o companheiro perde um pouco de vida, mas NUNCA desmaia (no mínimo 25 de 100).
   - O rival é sorteado por dia (o mesmo o dia inteiro), sem lendários nem míticos, de nível parecido com o do companheiro.
   - O prêmio é o mesmo de hoje (XP + 🪙). Nada de estado novo: a batalha vive só em Q.bat (não é salva). */
const GOLPE={Normal:"Investida",Fogo:"Brasa",Água:"Jato d'Água",Elétrico:"Choque do Trovão",Planta:"Folha Navalha",Gelo:"Raio de Gelo",
  Lutador:"Golpe de Caratê",Veneno:"Ferrão Venenoso",Terra:"Tapa de Lama",Voador:"Ataque de Asa",Psíquico:"Confusão",Inseto:"Picada",
  Pedra:"Lançamento de Pedras",Fantasma:"Lambida",Dragão:"Fúria do Dragão",Sombrio:"Mordida",Aço:"Cauda de Ferro",Fada:"Voz Encantadora"};
const HP_MIN_COMP=25,DANO_RIVAL=12;
/* número do dia → rival (o mesmo o dia todo) */
function hashDia(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rivalDoDia(dia){const h=hashDia(dia||hoje());let id=1+h%1025;if(+id===+S.comp)id=id%1025+1;return id}
/* multiplicador do golpe do companheiro no rival (o melhor dos tipos do companheiro) */
function multGolpe(tc,tr){if(!tc||!tc.length||!tr||!tr.length)return 1;return Math.max(...tc.map(a=>tr.reduce((m,d)=>m*((EFETIV[a]||{})[d]??1),1)))}
const tipoGolpe=tc=>(tc&&tc[0])||"Normal";

/* começa a batalha (chamado por iniciar('diario')) — síncrono; nome e tipos chegam depois */
function prepararBatalha(q){
  const c=S.caught[S.comp]||{},h=hashDia(hoje());
  q.bat={id:rivalDoDia(),nome:"???",tipos:[],nv:Math.max(1,(c.nivel||1)+(h>>>8)%5-2),hpR:100,hpC:100,tiposC:(typeof tiposComp==="function"?tiposComp():[])||[],msg:"Um rival apareceu!",anim:null,gritou:false};
  carregarRival(q);
  return q.bat;
}
async function carregarRival(q){
  const b=q.bat;let id=b.id;
  for(let k=0;k<12;k++){const px=typeof pokedexDados==="function"?await pokedexDados(id):null;if(!px||!px.lend)break;id=id%1025+1;if(id===+S.comp)id=id%1025+1}
  const d=await descricaoPokemon(id);if(q.bat!==b)return;
  b.id=id;if(d){b.nome=d.nome;b.tipos=d.tipos}
  if(!b.tiposC.length){const dc=await descricaoPokemon(S.comp);if(dc)b.tiposC=dc.tipos}
  b.msg=`Um ${b.nome} selvagem apareceu!`;
  const a=document.querySelector(".arena");if(a&&Q&&Q.bat===b){a.outerHTML=htmlArena(b,null);}
  if(!b.gritou&&Q&&Q.bat===b){b.gritou=true;if(typeof tocarGrito==="function")tocarGrito(id)}
}
function htmlArena(b,fimLuta){
  const c=S.caught[S.comp]||{},hab=typeof habAtual==="function"?habAtual():"campina",nomeC=c.nome||"";
  const corR=b.hpR>50?"":b.hpR>20?" meio":" baixo",corC=b.hpC>50?"":b.hpC>30?" meio":" baixo";
  return `<div class="arena${fimLuta?" fimLuta":""}" data-rival="${b.id}" style="background-image:url(${typeof imgHab==="function"?imgHab(hab):""})">
  <div class="lutador rival${fimLuta?" desmaiou":""}"><div class="hpBox"><b class="nomeR">${b.nome}</b> <small>Nv. ${b.nv}</small><div class="hp${corR}"><i style="width:${b.hpR}%"></i></div></div><img src="${IMG(b.id)}" alt="Rival: ${b.nome}"></div>
  <div class="lutador comp"><img src="${IMG(S.comp)}" alt="${nomeC}"><div class="hpBox"><b>${nomeC}</b> <small>Nv. ${c.nivel||1}</small><div class="hp${corC}"><i style="width:${b.hpC}%"></i></div><small class="hpNum">${b.hpC}/100</small></div></div>
  <div class="arenaMsg" id="arenaMsg" aria-live="polite">${b.msg}</div></div>`;
}
/* acerto: o companheiro ataca (a animação roda depois que a próxima pergunta aparece) */
function batalhaAcerto(q){
  const b=q.bat;if(!b)return;const n=q.f.length,feitas=q.i+1;
  const antes=b.hpR;b.hpR=Math.max(0,Math.round(100*(1-feitas/n)));if(feitas<n&&b.hpR<1)b.hpR=1;
  const m=multGolpe(b.tiposC,b.tipos),tp=tipoGolpe(b.tiposC),c=S.caught[S.comp]||{};
  b.msg=`${c.nome} usou ${GOLPE[tp]}!${m>=2?" É super efetivo!":m>0&&m<1?" Não foi muito efetivo...":""}`;
  b.anim={tipo:"ataque",de:antes,cor:(typeof COR_TIPO!=="undefined"&&COR_TIPO[tp])||"#fff",sup:m>=2};
}
/* erro: o rival ataca na hora (sem trocar de pergunta) */
function batalhaErro(q){
  const b=q.bat;if(!b)return;const c=S.caught[S.comp]||{};
  b.hpC=Math.max(HP_MIN_COMP,b.hpC-DANO_RIVAL);
  b.msg=`${b.nome} atacou! ${c.nome} aguentou firme.`;
  const a=document.querySelector(".arena");if(!a)return;
  a.querySelector(".arenaMsg").textContent=b.msg;
  const hp=a.querySelector(".comp .hp i");if(hp)hp.style.width=b.hpC+"%";const num=a.querySelector(".hpNum");if(num)num.textContent=b.hpC+"/100";
  if(!(typeof semMov==="function"&&semMov())){a.querySelector(".rival").classList.remove("avanca");void a.offsetWidth;a.querySelector(".rival").classList.add("avanca");
    a.querySelector(".comp").classList.remove("leva");void a.offsetWidth;a.querySelector(".comp").classList.add("leva")}
}
/* depois de desenhar a pergunta: anima o golpe e desce a vida do rival */
function animarBatalha(q){
  const b=q&&q.bat;if(!b||!b.anim)return;const an=b.anim;b.anim=null;
  const a=document.querySelector(".arena");if(!a)return;const hp=a.querySelector(".rival .hp i");
  if(typeof semMov==="function"&&semMov()){if(hp)hp.style.width=b.hpR+"%";return}
  if(hp){hp.style.transition="none";hp.style.width=an.de+"%";void hp.offsetWidth;hp.style.transition="";}
  a.querySelector(".comp").classList.add("ataca");
  const fx=document.createElement("span");fx.className="golpeFx"+(an.sup?" sup":"");fx.style.setProperty("--cor",an.cor);a.append(fx);
  setTimeout(()=>{a.querySelector(".rival").classList.add("leva");if(hp)hp.style.width=b.hpR+"%";if(typeof bip==="function")bip(an.sup?[330,660,990]:[330,660])},260);
  setTimeout(()=>{fx.remove();a.querySelector(".comp").classList.remove("ataca")},900);
}
function htmlFimBatalha(q){const b=q.bat;b.hpR=0;b.msg=`${b.nome} desmaiou! Vitória! 🏆`;return htmlArena(b,true)}
