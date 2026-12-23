/* v56 — Etapa 5: sons e balões.
   Decisões da Joyce (plano aprovado com as recomendações):
   - Grito de verdade do repositório público da PokéAPI (.ogg). Cada grito é guardado no aparelho na 1ª vez (o sw.js
     guarda o que passa por fetch), e os da Pokédex da criança são guardados ao abrir a Pokédex com internet.
   - iPhone/iPad não tocam .ogg. (v57: agora tocam o grito de verdade, ver gritoWebAudio.)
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
  GRITO_SEQ++;   // v57: um grito do iPhone que ainda estava carregando não toca mais
}
/* grito do Pokémon (decide sozinho: som de verdade, piado da fênix ou bipe) — devolve o que tocou */
function tocarGrito(id){
  id=+id;if(!S.cfg.som||!id)return "mudo";
  const agora=Date.now();if(ULT_GRITO.id===id&&agora-ULT_GRITO.t<1500)return "repetido";ULT_GRITO={id,t:agora};
  pararSom();
  if(PIADO[id]){piadoFenix(id);return "piado"}
  if(!TOCA_OGG){if(id>N_GRITOS){bip([660,880]);return "bipe"}gritoWebAudio(id);return "grito"}
  const a=new Audio();a.volume=.7;SOM_ATUAL=a;
  fetch(CRY_URL(id)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(SOM_ATUAL!==a)return;a.src=URL.createObjectURL(b);return a.play()}).catch(()=>{if(SOM_ATUAL===a){SOM_ATUAL=null;bip([660,880])}});
  return "grito";
}
/* v57 — iPhone/iPad: os mesmos gritos convertidos para .mp3 (que o iPhone toca), guardados no próprio app em
   dados/gritos/, 50 Pokémon por arquivo (o GitHub aceita no máximo 100 arquivos por envio). Tocam pelo áudio do
   aparelho (Web Audio), que fica destravado depois do 1º toque — assim o grito pode tocar mesmo depois de carregar. */
const N_GRITOS=1025;
const GRITO_PACOTE=id=>{const ini=Math.floor((id-1)/50)*50+1,fim=Math.min(ini+49,N_GRITOS),p=n=>String(n).padStart(4,"0");return `dados/gritos/gritos_${p(ini)}_${p(fim)}.json`};
const PACOTES={},BUF_GRITO=new Map();let GRITO_SEQ=0;
async function bufferGrito(id){
  if(BUF_GRITO.has(id))return BUF_GRITO.get(id);
  const u=GRITO_PACOTE(id);
  PACOTES[u]=PACOTES[u]||fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete PACOTES[u];throw e});
  const b64=(await PACOTES[u])[id];if(!b64)throw 0;
  const bin=atob(b64),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  const buf=await new Promise((ok,er)=>{const p=AC.decodeAudioData(u8.buffer,ok,er);if(p&&p.then)p.then(ok,er)});   // iPhones antigos só aceitam o jeito com ok/er
  BUF_GRITO.set(id,buf);if(BUF_GRITO.size>30)BUF_GRITO.delete(BUF_GRITO.keys().next().value);
  return buf;
}
function gritoWebAudio(id){
  const seq=++GRITO_SEQ;
  bufferGrito(id).then(buf=>{
    if(seq!==GRITO_SEQ||!S.cfg.som)return;   // outro som começou, ou o som foi desligado, enquanto carregava
    if(AC.state==="suspended")AC.resume();
    const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.7;s.buffer=buf;s.connect(g);g.connect(AC.destination);s.start(0);window.BIP_NOS.push(s);
  }).catch(()=>{if(seq===GRITO_SEQ&&S.cfg.som)bip([660,880])});
}
/* piado de fênix: duas subidas rápidas (sintetizado, sem arquivo) */
function piadoFenix(id){
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const [f1,f2]=PIADO[id];let t=AC.currentTime;
    for(let k=0;k<2;k++){const o=AC.createOscillator(),g=AC.createGain();o.type="sawtooth";o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+.18);
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.24);window.BIP_NOS.push(o);t+=.26}
  }catch(_){}
}
/* guarda no aparelho os gritos da Pokédex da criança (no máximo 40 por vez, só com internet).
   v57: no iPhone guarda os pacotes de .mp3 de quem a criança tem (no máximo 6 pacotes por vez). */
let GUARDANDO=false;
async function guardarGritos(){
  if(GUARDANDO||!navigator.onLine||!("caches" in window))return 0;GUARDANDO=true;let n=0;
  try{const ids=[S.comp,...Object.keys(S.caught).map(Number)].filter((x,i,a)=>x&&x<900000&&a.indexOf(x)===i);
    const c=await caches.open("pokemath-gritos");
    if(!TOCA_OGG){const us=ids.filter(id=>id<=N_GRITOS).map(GRITO_PACOTE).filter((x,i,a)=>a.indexOf(x)===i);
      for(const u of us){if(n>=6)break;if(await c.match(u))continue;try{const r=await fetch(u);if(r.ok){await c.put(u,r);n++}}catch(_){}}
      return n}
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
/* v57 — "não sai nenhum som": os navegadores só liberam o áudio depois de um toque na tela.
   Se o primeiro som (ex.: o piado do Pyri ao entrar no Cuidar) criava o áudio fora de um toque, ele ficava "suspenso"
   para sempre e nenhum bipe ou piado tocava mais. Agora, a cada toque/clique/tecla, o áudio é acordado (resume),
   e no primeiro toque toca um silêncio curtinho, que destrava o áudio no iPhone. */
let AUDIO_DESTRAVADO=false;
function acordarAudio(){
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
    if(!AUDIO_DESTRAVADO){const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0);AUDIO_DESTRAVADO=true}
  }catch(_){}
}
for(const ev of ["pointerdown","touchend","click","keydown"])document.addEventListener(ev,acordarAudio,{capture:true,passive:true});
function alternarSom(){S.cfg.som=!S.cfg.som;if(!S.cfg.som)pararSom();else bip([660,880]);   /* v57: ao ligar, um bipe curto mostra que o som está funcionando */
  save();atualizarSomBtn();if(tela==="prof")render()}
atualizarSomBtn();
