/* v56 — Etapa 5: sons e balões.
   Decisões da Joyce (plano aprovado com as recomendações):
   - Grito de verdade do repositório público da PokéAPI (.ogg). Cada grito é guardado no aparelho na 1ª vez (o sw.js
     guarda o que passa por fetch), e os da Pokédex da criança são guardados ao abrir a Pokédex com internet.
   - iPhone/iPad não tocam .ogg: lá aparece só o balão com o grito escrito e um bipe curto.
   - Pyri, Pyrelis e Pyron: piado de fênix feito no próprio aparelho (mais agudo no Pyri, mais grave no Pyron).
   - As falas não são lidas em voz alta: só o balão escrito.
   - 8ª geração (810 a 905): sem arquivo de falas, usa as de reserva.
   - Um som por vez (o novo para o anterior, inclusive os bipes) e o botão 🔊/🔇 desliga tudo (S.cfg.som). */
const CRY_URL=id=>`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`;
let TOCA_OGG=(()=>{try{const a=document.createElement("audio");return !!(a.canPlayType&&a.canPlayType('audio/ogg; codecs="vorbis"'))}catch(_){return false}})();
const GRITO_BEST={[PYRI_ID]:"Pyri-pi!",[PYRELIS_ID]:"Py-re-lis!",[PYRON_ID]:"PY-RON!"};
const PIADO={[PYRI_ID]:[1400,1900],[PYRELIS_ID]:[1000,1500],[PYRON_ID]:[560,950]};
let SOM_ATUAL=null,ULT_GRITO={id:null,t:0};
window.BIP_NOS=window.BIP_NOS||[];

/* para o som que estiver tocando (grito ou bipes) */
function pararSom(){
  if(SOM_ATUAL){try{SOM_ATUAL.pause()}catch(_){}SOM_ATUAL=null}
  for(const o of window.BIP_NOS){try{o.stop()}catch(_){}}window.BIP_NOS=[];
}
/* grito do Pokémon (decide sozinho: som de verdade, piado da fênix ou bipe) — devolve o que tocou */
function tocarGrito(id){
  id=+id;if(!S.cfg.som||!id)return "mudo";
  const agora=Date.now();if(ULT_GRITO.id===id&&agora-ULT_GRITO.t<1500)return "repetido";ULT_GRITO={id,t:agora};
  pararSom();
  if(PIADO[id]){piadoFenix(id);return "piado"}
  if(!TOCA_OGG){bip([660,880]);return "bipe"}
  const a=new Audio();a.volume=.7;SOM_ATUAL=a;
  fetch(CRY_URL(id)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(SOM_ATUAL!==a)return;a.src=URL.createObjectURL(b);return a.play()}).catch(()=>{if(SOM_ATUAL===a){SOM_ATUAL=null;bip([660,880])}});
  return "grito";
}
/* piado de fênix: duas subidas rápidas (sintetizado, sem arquivo) */
function piadoFenix(id){
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const [f1,f2]=PIADO[id];let t=AC.currentTime;
    for(let k=0;k<2;k++){const o=AC.createOscillator(),g=AC.createGain();o.type="sawtooth";o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+.18);
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.24);window.BIP_NOS.push(o);t+=.26}
  }catch(_){}
}
/* guarda no aparelho os gritos da Pokédex da criança (no máximo 40 por vez, só com internet e onde .ogg toca) */
let GUARDANDO=false;
async function guardarGritos(){
  if(GUARDANDO||!TOCA_OGG||!navigator.onLine||!("caches" in window))return 0;GUARDANDO=true;let n=0;
  try{const ids=[S.comp,...Object.keys(S.caught).map(Number)].filter((x,i,a)=>x&&x<900000&&a.indexOf(x)===i);
    const c=await caches.open("pokemath-gritos");
    for(const id of ids){if(n>=40)break;const u=CRY_URL(id);if(await c.match(u))continue;try{const r=await fetch(u);if(r.ok){await c.put(u,r);n++}}catch(_){}}
  }finally{GUARDANDO=false}
  return n;
}

/* onomatopeia escrita (dos arquivos de falas da Joyce) */
async function gritoDe(id){
  id=+id;if(GRITO_BEST[id])return GRITO_BEST[id];
  const e=typeof falasDe==="function"?await falasDe(id):null;if(e&&e.grito)return e.grito;
  const c=S.caught[id];return c?c.nome+"!":"";
}
const htmlFalaPk=(g,f)=>`${g?`<b class="onoma">${g}</b> `:""}${f||""}`;

/* balão em cima do companheiro (aba Cuidar): grito escrito + fala do momento; some depois de 6 s */
let BALAO={txt:"",ate:0};
const htmlBalaoPk=()=>BALAO.ate>Date.now()?`<div class="balaoPk">${BALAO.txt}</div>`:"";
async function falarComp(momento,comSom=true){
  const id=S.comp,c=S.caught[id];if(!id||!c)return "";
  const [g,f]=await Promise.all([gritoDe(id),falaPokemon(id,momento,c.nome)]);
  BALAO={txt:htmlFalaPk(g,f),ate:Date.now()+6000};if(comSom)tocarGrito(id);
  const cena=document.getElementById("cena");
  if(cena){let el=cena.querySelector(".balaoPk");if(!el){el=document.createElement("div");el.className="balaoPk";cena.prepend(el)}el.innerHTML=BALAO.txt}
  setTimeout(()=>{if(BALAO.ate<=Date.now())document.querySelectorAll("#cena .balaoPk").forEach(e=>e.remove())},6100);
  return BALAO.txt;
}
/* ficha da Pokédex: 🔊 Ouvir */
async function ouvirFicha(id){
  const c=S.caught[id];if(!c)return;tocarGrito(id);
  const [g,f]=await Promise.all([gritoDe(id),falaPokemon(id,"pokedex",c.nome)]);
  const fi=document.querySelector(`.ov.fichaOv[data-ficha="${id}"] .ficha`);if(!fi)return;
  let el=fi.querySelector(".fichaBalao");if(!el){el=document.createElement("div");el.className="balaoPk fichaBalao";fi.querySelector(".fichaNum").before(el)}
  el.innerHTML=htmlFalaPk(g,f);
}

/* botão 🔊/🔇 (todas as telas): liga e desliga todos os sons; o mesmo "Sons ligados" das Configurações */
function atualizarSomBtn(){
  let b=document.getElementById("somBtn");
  if(!b){b=document.createElement("button");b.id="somBtn";b.className="somBtn";b.onclick=alternarSom;document.body.append(b)}
  b.textContent=S.cfg.som?"🔊":"🔇";b.setAttribute("aria-label",S.cfg.som?"Desligar os sons":"Ligar os sons");b.setAttribute("aria-pressed",S.cfg.som?"true":"false");
}
function alternarSom(){S.cfg.som=!S.cfg.som;if(!S.cfg.som)pararSom();save();atualizarSomBtn();if(tela==="prof")render()}
atualizarSomBtn();
