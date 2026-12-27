const $=s=>document.querySelector(s), app=$("#app");
const IMG=id=>id===PYRI_ID?PYRI_FOTO:id===PYRON_ID?PYRON_FOTO:id>=PYRI_ID?PYRI_IMG:`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
const POOL={comum:[10,13,16,19,21,41,43,46,52,54,60,66,72,74,79,92,96,116,129,161],
  raro:[1,4,7,25,37,39,58,63,133,143,147,152,155,158],lendario:[144,145,146,150,243,244,245]};
const ALL=[...POOL.comum,...POOL.raro,...POOL.lendario], INICIAIS=[1,4,7,25,133,152,155,158,252,255,258,387,390,393,495,498,501,650,653,656,722,725,728,810,813,816,906,909,912];
const TP={normal:"Normal",fire:"Fogo",water:"Água",electric:"Elétrico",grass:"Planta",ice:"Gelo",fighting:"Lutador",poison:"Veneno",ground:"Terra",flying:"Voador",psychic:"Psíquico",bug:"Inseto",rock:"Pedra",ghost:"Fantasma",dragon:"Dragão",dark:"Sombrio",steel:"Aço",fairy:"Fada"};
const DICAS={2:"É o dobro: 2 × 6 é 6 + 6.",3:"É o dobro mais mais um grupo: 3 × 7 = 14 + 7.",4:"É o dobro do dobro.",5:"Termina em 0 ou 5. É metade da tabuada do 10.",6:"Use a do 5 e some mais um grupo: 6 × 7 = 35 + 7.",7:"Decore: 7 × 8 = 56 (5, 6, 7, 8).",8:"É o dobro do dobro do dobro.",9:"Os algarismos do resultado somam 9: 9 × 7 = 63 (6 + 3).",10:"É só acrescentar um zero.",11:"Até 11 × 9 o algarismo se repete: 11 × 4 = 44.",12:"Use a do 10 e some o dobro: 12 × 4 = 40 + 8."};
const KEY=window.PM_KEY||"tabuada-pokemon-v1";   // com a nuvem, cada criança tem a sua cópia local
const PADRAO={cfg:{tempo:60,meta:10,max:10,teto:40,tetoXP:30,moedaAcerto:2,bonusMeta:15,bonusDiario:20,bonusRepet:25,capDia:2,capSemana:7,dificuldade:"medio",som:true,lembrete:false,hora:"17:00",reduzir:false,tz:(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch{return "America/Fortaleza"}})()},
  coins:0,streak:0,last:null,inicio:null,legFor:null,pendLeg:false,perdeu:false,feitas:{dia:null,n:0},coinsHoje:{dia:null,n:0},caught:{},comp:null,stats:{},hist:{},inv:{},acc:null,uso:{},cap:{dia:null,n:0,tab:{}}};
let S;
try{const j=JSON.parse(localStorage.getItem(KEY));S=j?{...PADRAO,...j,cfg:{...PADRAO.cfg,...j.cfg}}:JSON.parse(JSON.stringify(PADRAO))}catch{S=JSON.parse(JSON.stringify(PADRAO))}
const save=()=>{if(typeof carimbarDesde==="function")carimbarDesde();if(window.Nuvem)Nuvem.antes(S);try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}if(window.Nuvem)Nuvem.depois()};
let tela="inicio",Q=null;

function hoje(){try{return new Date().toLocaleDateString("sv-SE",{timeZone:S.cfg.tz})}catch{return new Date().toLocaleDateString("sv-SE")}}
const dif=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5);
if(S.last&&dif(S.last,hoje())>1){if(S.streak>0)S.perdeu=true;S.streak=0;save()}
const feitasHoje=()=>S.feitas.dia===hoje()?S.feitas.n:0;
function toast(t){const d=document.createElement("div");d.className="toast";d.style.top=14+document.querySelectorAll(".toast").length*48+"px";d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3500)}
function ganhar(n){const h=hoje();if(S.coinsHoje.dia!==h)S.coinsHoje={dia:h,n:0};const g=Math.max(0,Math.min(n,S.cfg.teto-S.coinsHoje.n));S.coins+=g;S.coinsHoje.n+=g;return g}
async function dados(id){try{const j=await(await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)).json();return{nome:j.name[0].toUpperCase()+j.name.slice(1),tipos:j.types.map(t=>TP[t.type.name]||t.type.name)}}catch{return{nome:"Pokémon #"+id,tipos:[]}}}
const embaralhar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- navegação ---------- */
function ir(v){if(v==="prof")v="inicio";   // v69: a área do professor saiu do app da criança (fica na página do responsável)
  if(typeof fecharFolha==="function")fecharFolha();if(v!=="fases"&&typeof sairFases==="function")sairFases();if(Q){clearInterval(Q.timer);Q=null}if(v!=="prof")profOk=false;const veio=tela;tela=v;render();if(v==="cuidar"&&veio!=="cuidar"&&typeof falarComp==="function")setTimeout(()=>falarComp(typeof estadoVital==="function"&&estadoVital()==="fome"?"fome":"companheiro"),300)}
function render(){
  app.innerHTML=({inicio,fases,estudar,cuidar,loja,dex,prof}[tela])();
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.t===tela));
  document.body.classList.toggle("reduzir",!!S.cfg.reduzir||sysReduz);
  if(tela==="estudar")aprender();if(tela==="fases")posFases();
  if(tela==="inicio"){entregas();garantirEvo()}
  if(tela==="cuidar"&&typeof ativar3DCuidar==="function")ativar3DCuidar();
  if(typeof ativarPyriCuidar==="function"){if(tela==="cuidar")ativarPyriCuidar();else pararPyri()}   // v65: Pyri animado
  if(tela==="loja"&&typeof ativar3DVitrine==="function")ativar3DVitrine();   // v64: vitrine premium   // v63: companheiro premium/bestiário em 3D
  if(typeof atualizarSomBtn==="function")atualizarSomBtn();
  if(tela==="dex"&&typeof guardarGritos==="function")guardarGritos();   // v56: guarda os gritos da Pokédex no aparelho
}

/* ---------- início ---------- */
function inicio(){
  if(!S.comp&&typeof garantirPyri==="function")garantirPyri();
  if(!S.comp)return `<h2>Escolha seu primeiro companheiro</h2><div class="grade">${INICIAIS.map(i=>`<div class="card"><img src="${IMG(i)}" alt=""><button class="mini" onclick="escolher(${i})">Escolher</button></div>`).join("")}</div>`;
  const aceso=S.last===hoje(),n=Math.min(feitasHoje(),S.cfg.meta);
  return `<div class="topo"><div class="fogo ${aceso?"on":""}">🔥<b>${S.streak}</b><small>${S.streak===1?"dia":"dias"}</small></div><div class="moedas">🪙 ${S.coins}</div></div>
  ${S.perdeu&&!aceso?`<p class="aviso">Vamos recomeçar? Cada dia novo é uma chance de acender o foguinho de novo. Seus Pokémon e moedas continuam todos aqui.</p>`:""}
  <div class="tela"><button class="pet" id="pet" onclick="carinho()"><img src="${IMG(S.comp)}" alt="Seu companheiro"></button>
  <div class="nome">${S.caught[S.comp]?.nome||""}</div>${S.comp!==PYRI_ID?`<button class="mini" onclick="comp(PYRI_ID)">Voltar a ter o Pyri como companheiro</button>`:""}<div id="fala">${aceso?"Foguinho aceso! Você está arrasando.":"Seu companheiro está pronto para mais uma aventura de tabuada!"}</div></div>
  <div class="info"><p><b>Meta de hoje:</b> ${n} de ${S.cfg.meta} contas</p><div class="barra"><i style="width:${n/S.cfg.meta*100}%"></i></div></div>${typeof htmlOfensivaBaus==="function"?htmlOfensivaBaus():""}
  <div class="info">${painelXP()}</div>${S.diario===hoje()?`<p class="aviso">⚔️ Batalha do dia vencida ✔ Volte amanhã para enfrentar um novo rival!</p>`:`<button class="grande batalhaBtn" onclick="iniciar('diario',0)">⚔️ Batalha do dia <small>(desafio diário · XP extra)</small></button>`}<button class="grande" onclick="ir('fases')">Estudar agora</button><p style="opacity:.7;font-size:.8rem;text-align:center">💾 O progresso fica salvo neste aparelho.</p>`;
}
async function escolher(id){const d=await dados(id);S.caught[id]={nome:d.nome,n:1,nivel:1,xp:0,rar:"raro"};S.comp=id;save();render()}
function comp(id){S.comp=id;save();ir("inicio")}
function carinho(){$("#pet").classList.remove("pulo");void $("#pet").offsetWidth;$("#pet").classList.add("pulo");$("#fala").textContent=agrado()}

/* ---------- estudar ---------- */
function estudar(){return htmlTabTrilha()+`<details class="livre"><summary>🎯 Livre: aprender, treinar e desafio</summary>${estudarLivre()}</details>`}
function estudarLivre(){
  const o=Array.from({length:S.cfg.max},(_,i)=>`<option value="${i+1}">Tabuada do ${i+1}</option>`).join("");
  return `<h2>Aprender</h2><div class="info"><select id="ta" onchange="aprender()">${o}</select><div id="apr"></div></div>
  <h2>Treinar, sem pressa</h2><div class="info"><select id="tt"><option value="0">Mistura (mais as contas difíceis)</option>${o}</select><button class="sec" onclick="iniciar('treino',+$('#tt').value)">Começar treino</button></div>
  <h2>Desafio de captura</h2><div class="info"><p>Acerte a tabuada toda em ${S.cfg.tempo} segundos, sem errar, e capture um Pokémon.</p><select id="td">${o}</select><button class="sec" onclick="iniciar('desafio',+$('#td').value)">Aceitar desafio</button></div>`;
}
function aprender(){const a=+$("#ta").value;$("#apr").innerHTML=`<p>${DICAS[a]||"A tabuada do 1 é o próprio número."}</p>`+Array.from({length:10},(_,i)=>`<button class="lin" onclick="arr(${a},${i+1})">${a} × ${i+1} = ${a*(i+1)}</button>`).join("")+`<div id="arr"></div>`}
function arr(a,b){$("#arr").innerHTML=`<p>${b} linhas de ${a} bolinhas = ${a*b}</p><div class="arr" style="grid-template-columns:repeat(${a},16px)">${"<i></i>".repeat(a*b)}</div>`}

/* ---------- perguntas ---------- */
const chave=(a,b)=>a+"x"+b;
function reg(a,b,ok){const k=chave(Math.min(a,b),Math.max(a,b)),s=S.stats[k]||(S.stats[k]={ok:0,err:0});ok?s.ok++:s.err++;const h=hoje(),d=(S.hist2=S.hist2||{})[h]||(S.hist2[h]={ok:0,err:0});ok?d.ok++:d.err++}
function iniciar(modo,t){
  let f=[];
  if(modo==="diario")f=montarDiario();else if(t){for(let b=1;b<=10;b++)f.push([t,b])}
  else{for(let a=2;a<=S.cfg.max;a++)for(let b=1;b<=10;b++)f.push([a,b]);
    f=f.map(x=>[x,Math.random()*(1+(S.stats[chave(Math.min(...x),Math.max(...x))]?.err||0)*3)]).sort((p,q)=>q[1]-p[1]).slice(0,10).map(x=>x[0])}
  f=embaralhar(f).map(([a,b])=>Math.random()<.5?[a,b]:[b,a]);
  Q={modo,t,f,i:0,tent:0,certas:0,ganho:0,fim:Date.now()+S.cfg.tempo*1000};
  if(modo==="diario"&&typeof prepararBatalha==="function")prepararBatalha(Q);   // v61: desafio diário em batalha
  if(modo==="desafio")Q.timer=setInterval(tick,250);
  perguntar();
}
function tick(){if(!Q)return;const r=Math.ceil((Q.fim-Date.now())/1000),e=$("#tm");if(e)e.textContent="⏱ "+Math.max(r,0)+"s";if(r<=0)fim(false,"O tempo acabou! Respire fundo e tente de novo.")}
let balao="Vamos lá! Eu torço por você.",pulaPet=false;
const pick=l=>l[Math.floor(Math.random()*l.length)];
function efeito(t){const d=document.createElement("div");d.className="flutua";d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1000)}
function acertoMsg(){
  Q.seq=Q.tent===0?(Q.seq||0)+1:0;
  if(Q.seq>=3&&Q.seq%3===0)return `${Q.seq} seguidas de primeira! 🔥`;
  return Q.tent===0?pick(["Mandou bem!","Isso aí!","Acertou de primeira!","Boa, treinadora!","Você está craque nessa!"]):pick(["Conseguiu! Errar faz parte de aprender.","Isso! Agora você já sabe essa."]);
}
const erroMsg=()=>pick(["Quase! Vamos ver como chegar nessa resposta.","Sem problema, errar ajuda a aprender.","Calma, você consegue! Olha a explicação.","Boa tentativa! Vamos de novo."]);
function msgFim(q){const t=q.f.length,c=q.certas;return c>=t-1?"Uau! Quase perfeito, você está dominando!":c>=t*0.6?"Muito bem! A cada treino você fica mais rápida.":"Você está aprendendo a cada tentativa. Continue assim!"}
function opcoes(a,b){
  const c=a*b,n=S.cfg.dificuldade==="facil"?3:4;
  const m=embaralhar([...new Set([c+a,c-a,c+b,c-b,a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,a+b,c+10,c-10,c+1,c-1])].filter(x=>x>0&&x!==c)).slice(0,n-1);
  while(m.length<n-1){const x=c+1+Math.floor(Math.random()*20);if(x!==c&&!m.includes(x))m.push(x)}
  return embaralhar([c,...m]);
}
function dicaTexto(a,b){return `💡 ${a} × ${b} é o ${a} somado ${b} ${b===1?"vez":"vezes"}: ${Array(b).fill(a).join(" + ")}`}
function perguntar(){
  const [a,b]=Q.f[Q.i],d=S.cfg.dificuldade,escolher=d!=="dificil";Q.tent=0;
  app.innerHTML=`<div class="info"><div class="topq"><span>${Q.i+1} de ${Q.f.length}</span><span id="tm">${Q.modo==="desafio"?"":"Sem pressa"}</span></div><div class="barra"><i style="width:${Q.i/Q.f.length*100}%"></i></div></div>
  ${Q.bat&&typeof htmlArena==="function"?htmlArena(Q.bat):`<div class="bal"><button class="pet pq ${pulaPet?"pulo":""}" aria-label="Seu companheiro"><img src="${IMG(S.comp)}" alt=""></button><div class="fala" id="balao">${balao}</div></div>`}
  <div class="tela"><div class="conta">${a} × ${b}</div>
  ${escolher?`<div class="ops">${opcoes(a,b).map(o=>`<button class="op" data-v="${o}" onclick="responder(${o})">${o}</button>`).join("")}</div>`
   :`<input id="r" type="number" inputmode="numeric" autocomplete="off" aria-label="Sua resposta"><button class="grande" onclick="responder()">Responder</button>`}
  <div id="fb">${botaoLampada(`abrirLampadaTab(${a},${b})`,true)}</div></div>
  <button class="sec" onclick="ir('estudar')">Sair</button>`;
  pulaPet=false;
  if($("#r")){$("#r").focus();$("#r").onkeydown=e=>{if(e.key==="Enter")responder()}}
  if(Q.modo==="desafio")tick();
  if(Q.bat&&typeof animarBatalha==="function")animarBatalha(Q);
}
function conta(){
  const h=hoje();if(S.feitas.dia!==h)S.feitas={dia:h,n:0};S.feitas.n++;S.hist[h]=(S.hist[h]||0)+1;
  if(S.last!==h&&S.feitas.n>=S.cfg.meta){
    S.streak=(S.last&&dif(S.last,h)===1)?S.streak+1:1;if(S.streak===1)S.inicio=h;
    S.last=h;S.perdeu=false;S.coins+=S.cfg.bonusMeta;toast(`🔥 Foguinho aceso! ${S.streak} ${S.streak===1?"dia":"dias"} seguidos. +${S.cfg.bonusMeta} moedas`);
    /* v52: o lendário sorteado dos 7 dias acabou (lendário é o prêmio do fim do ano, v51); a ofensiva agora dá baús */
    if(typeof ganharBausOfensiva==="function"){const nv=ganharBausOfensiva();if(nv.length)setTimeout(()=>toast(`🎁 Você ganhou um ${BAU_TIPOS[S.baus[nv[nv.length-1]].tipo].nome}! Abra na tela inicial.`),600)}
  }
  save();
}
function responder(val){
  const [a,b]=Q.f[Q.i],v=val!==undefined?String(val):$("#r").value;if(v==="")return;
  if(Q.modo==="desafio"&&Date.now()>Q.fim)return fim(false,"O tempo acabou! Respire fundo e tente de novo.");
  if(+v===a*b){bip([660,880]);balao=acertoMsg();pulaPet=true;
    if(Q.tent===0){Q.certas++;reg(a,b,true);const g=ganhar(S.cfg.moedaAcerto);Q.ganho+=g;ganharXP(1);efeito(g>0?"+"+g+" 🪙":"⭐")}
    if(Q.bat&&typeof batalhaAcerto==="function")batalhaAcerto(Q);
    conta();Q.i++;if(Q.i>=Q.f.length)return fim(true);perguntar();
  }else{
    bip([220]);balao=erroMsg();const bl=$("#balao");if(bl)bl.textContent=balao;document.querySelectorAll(".op").forEach(x=>{if(x.dataset.v===String(v))x.disabled=true});if(Q.tent===0)reg(a,b,false);
    if(Q.bat&&typeof batalhaErro==="function")batalhaErro(Q);
    const ex=`${a} × ${b} é ${b} grupos de ${a}: ${Array(b).fill(a).join(" + ")} = ${a*b}.`;
    if(Q.modo==="desafio")return fim(false,"Errou "+a+" × "+b+". "+ex);
    Q.tent++;save();$("#fb").innerHTML=`<p class="erro">${ex} Agora tente de novo.</p>`;if($("#r")){$("#r").value="";$("#r").focus()}
  }
}
async function fim(ok,ex){
  clearInterval(Q.timer);const q=Q;Q=null;save();
  const m=q.modo==="desafio",rec=recompensaDiaria(q,ok)+(ok?" "+msgFim(q):"");
  const venceu=ok&&q.bat&&typeof htmlFimBatalha==="function";   // v61: o rival desmaia
  app.innerHTML=`${venceu?htmlFimBatalha(q):""}<div class="tela"><div class="nome">${ok?(m?"Tabuada perfeita!":venceu?"Vitória!":"Treino concluído!"):"Ainda não foi desta vez"}</div>
  <p>${ok?`Você acertou de primeira ${q.certas} de ${q.f.length} e ganhou 🪙 ${q.ganho}. ${rec}`:ex+" Cada tentativa ajuda você a aprender. Vamos de novo?"}</p>
  <button class="grande" onclick="ir('estudar')">Continuar</button></div>`;
  if(ok&&m&&!q.mot){const h=hoje();S.cap={dia:h,n:(S.cap.dia===h?S.cap.n:0)+1,tab:{...S.cap.tab,[q.t]:h}};save();await capturar("Você capturou um Pokémon!")}
  await entregas();
}

/* ---------- captura ---------- */
/* v52: quem tinha um lendário dos 7 dias pendente (versão antiga) recebe um baú de madeira no lugar */
async function entregas(){if(S.pendLeg){S.pendLeg=false;S.baus=S.baus||{};const k="antigo:"+(S.legFor||hoje())+":madeira";if(!S.baus[k])S.baus[k]={tipo:"madeira",dia:7,ganho:hoje(),aberto:null};save();if(tela==="inicio")render()}}
async function capturar(tit,rar){
  const sorteio=await sortear(rar);rar=sorteio.rar;
  const id=sorteio.id,d=await dados(id),dup=!!S.caught[id];
  if(dup){S.caught[id].n++;S.coins+=S.cfg.bonusRepet}else S.caught[id]={nome:d.nome,n:1,nivel:1,xp:0,rar};
  save();await revelar(id,d,tit,dup,rar);
}
const esp=ms=>new Promise(r=>setTimeout(r,(S.cfg.reduzir||sysReduz)?150:ms));
/* v62 — sorteio com pokébolas: a criança toca na pokébola que quiser (se ficar parada, uma é escolhida sozinha);
   a escolhida é lançada, balança 3 vezes ("1… 2… 3… clique!"), solta estrelinhas e abre com um feixe de luz. */
const ESCOLHA_AUTO=()=>(S.cfg.reduzir||sysReduz)?1200:15000;
function escolherPokebola(ov){
  return new Promise(ok=>{const bs=[...ov.querySelectorAll(".ball")];let feito=false;
    const vai=i=>{if(feito)return;feito=true;clearTimeout(t);ok(i)};
    bs.forEach((b,i)=>b.addEventListener("click",()=>vai(i)));
    const t=setTimeout(()=>vai(Math.floor(Math.random()*bs.length)),ESCOLHA_AUTO());});
}
function estrelinhas(ov,n=8){if(S.cfg.reduzir||sysReduz)return 0;for(let k=0;k<n;k++){const e=document.createElement("i");e.className="estrela";const a=Math.PI*2*k/n;e.style.cssText=`--dx:${Math.cos(a)*70}px;--dy:${Math.sin(a)*70}px`;ov.querySelector(".palcoBola").append(e);setTimeout(()=>e.remove(),900)}return n}
async function revelar(id,d,tit,dup,rar){
  const ov=document.createElement("div");ov.className="ov sorteioOv";
  ov.innerHTML=`<h2>${tit}</h2><p class="contaBola" aria-live="polite">Escolha uma pokébola!</p><div class="palcoBola"><div class="balls">${Array.from({length:5},(_,i)=>`<button class="ball" aria-label="Pokébola ${i+1}"><i class="t"></i><i class="b"></i></button>`).join("")}</div></div>`;
  document.body.append(ov);
  const falaP=typeof falaCaptura==="function"?falaCaptura(id,d.nome):Promise.resolve("");
  const bs=[...ov.querySelectorAll(".ball")],e=await escolherPokebola(ov),txt=ov.querySelector(".contaBola");
  ov.classList.add("escolhida");bs.forEach((b,i)=>{b.disabled=true;if(i!==e)b.classList.add("fora")});bs[e].classList.add("lanca");bip([523,784]);
  await esp(900);bs[e].classList.remove("lanca");
  for(const n of ["1…","2…","3…"]){txt.textContent=n;bs[e].classList.remove("bal1");void bs[e].offsetWidth;bs[e].classList.add("bal1");bip([392]);await esp(650)}
  txt.textContent="Clique! ✨";estrelinhas(ov);bip([784,1046]);await esp(500);
  bs[e].classList.add("abre");ov.querySelector(".palcoBola").insertAdjacentHTML("beforeend","<div class='feixe'></div>");bip([523,659,784,1046]);await esp(700);ov.insertAdjacentHTML("beforeend","<div class='flash'></div>");
  await esp(350);
  const fala=await falaP,grito=typeof gritoDe==="function"?await gritoDe(id):"";if(typeof tocarGrito==="function")tocarGrito(id);
  ov.innerHTML=`<div class="reveal"><img src="${IMG(id)}" alt="${d.nome}"><div class="nome">${d.nome}</div>${grito?`<div class="onoma">${grito}</div>`:""}${fala?`<div class="falaCap">“${fala}”</div>`:""}<div>${d.tipos.map(t=>`<span class="tipo">${t}</span>`).join("")}</div>
  ${dup?"":`<div class="carimbo" role="status">📖 Registrado na Pokédex!</div>`}
  <p>${dup?"Você já tinha este Pokémon! Ganhou 🪙 "+S.cfg.bonusRepet+" de bônus.":"Novo na sua Pokédex! Parabéns, treinadora!"} (${rar})</p>
  <button class="grande" onclick="this.closest('.ov').remove();render()">Continuar</button></div>`;
  if(typeof ativar3DGanhar==="function")ativar3DGanhar(ov,id);   // v63
}

/* ---------- XP, nível e evolução ---------- */
const EVO={10:[11,7],11:[12,10],13:[14,7],14:[15,10],16:[17,18],17:[18,36],19:[20,20],21:[22,20],41:[42,22],42:[169,"amizade"],43:[44,21],44:[45,"Pedra Folha"],46:[47,24],52:[53,28],54:[55,33],60:[61,25],61:[62,"Pedra d'Água"],66:[67,28],67:[68,"troca"],72:[73,30],74:[75,25],75:[76,"troca"],79:[80,37],92:[93,25],93:[94,"troca"],96:[97,26],116:[117,32],129:[130,20],161:[162,15],1:[2,16],2:[3,32],4:[5,16],5:[6,36],7:[8,16],8:[9,36],25:[26,"Pedra do Trovão"],37:[38,"Pedra de Fogo"],39:[40,"Pedra da Lua"],58:[59,"Pedra de Fogo"],63:[64,16],64:[65,"troca"],133:[null,"pedras ou amizade (várias formas)"],147:[148,30],148:[149,55],152:[153,16],153:[154,32],155:[156,14],156:[157,36],158:[159,18],159:[160,30]};
const K={comum:1,raro:1.5,lendario:2.5,premium:2};   // v52: premium (Pikachu, Lucario, Haxorus) dos baús de 90 dias
const raridadeDe=id=>Object.keys(POOL).find(r=>POOL[r].includes(id))||"comum";
function ent(id){const c=S.caught[id];if(!c)return null;c.nivel=c.nivel||1;c.xp=c.xp||0;c.amizade=c.amizade||0;c.rar=c.rar||raridadeDe(id);return c}
const precisa=c=>Math.round(K[c.rar]*(20+2*c.nivel));
const ids=()=>[...ALL,...Object.keys(S.caught).map(Number).filter(i=>!ALL.includes(i))];
function ganharXP(n,livre){
  const c=ent(S.comp);if(!c)return 0;
  if(!livre){const h=hoje();if(S.xpHoje?.dia!==h)S.xpHoje={dia:h,n:0};n=Math.max(0,Math.min(n,S.cfg.tetoXP-S.xpHoje.n));S.xpHoje.n+=n}
  c.xp+=n;let subiu=0;
  while(c.xp>=precisa(c)){c.xp-=precisa(c);c.nivel++;subiu++}
  if(subiu)bip([523,659,784]),toast(`⬆️ ${c.nome} subiu para o nível ${c.nivel}!`);
  save();return n;
}
function regra(id){
  const c=ent(id),e=EVO[id];if(!e)return null;
  if(id===133){const h=new Date().getHours();return{alvo:h>=6&&h<18?196:197,ok:c.amizade>=80,item:null,txt:`Evolui com amizade alta (${c.amizade} de 80): Espeon de dia e Umbreon à noite.`}}
  const [alvo,r]=e;
  if(r==="breve")return{alvo,ok:false,item:null,txt:"A evolução do Pyri chega em uma próxima versão!"};
  if(typeof r==="number"){const f=r-c.nivel;return{alvo,ok:f<=0,item:null,txt:f<=0?"Pronto para evoluir!":`Evolui no nível ${r}. Faltam ${f} ${f===1?"nível":"níveis"}.`}}
  if(r==="amizade")return{alvo,ok:c.amizade>=80,item:null,txt:`Evolui com amizade alta (${c.amizade} de 80). Cuide dele na aba Cuidar.`};
  if(r==="especial")return{alvo,ok:false,item:null,txt:"Esta evolução tem uma condição especial (local, golpe ou horário) que o app ainda não tem."};
  const it=r==="troca"?"Cabo de Troca":r,tem=(S.inv[it]||0)>0;
  return{alvo,ok:tem,item:it,txt:`Evolui com: ${it}. ${tem?"Você tem o item!":"Compre na aba Loja."}`};
}
function requisito(id){const c=ent(id),r=regra(id);if(!r&&!(id in EVO))return "Verificando a evolução... (precisa de internet)";return r?r.txt:`Este Pokémon não tem evolução. Ele continua subindo de nível e ganhando estrelas (${"⭐".repeat(Math.floor(c.nivel/5))||"nenhuma ainda"}).`}
function painelXP(){
  const c=ent(S.comp);if(!c)return "";const p=precisa(c),r=regra(S.comp);
  return `<p><b>Nível ${c.nivel}</b> · ${c.xp} de ${p} XP · faltam ${p-c.xp} XP para o nível ${c.nivel+1}</p><div class="barra"><i style="width:${c.xp/p*100}%"></i></div><p>❤ Amizade: ${c.amizade} de 100</p><p>${requisito(S.comp)}</p>${r&&r.ok?`<button class="grande" onclick="evoluir()">✨ Evoluir!</button>`:""}`;
}
const TROCAS_EVO=[520,440,360,290,230,180,140,110,90,75,65,55];
async function trocarFormas(ov){
  const p=ov.querySelector(".evoPalco");if(!p)return 0;let n=0;
  if(S.cfg.reduzir||sysReduz){p.classList.add("nova");await esp(600);return 0}
  for(const ms of TROCAS_EVO){p.classList.toggle("nova");n++;await esp(ms)}
  p.classList.add("nova");p.classList.add("fim");await esp(500);return n;
}
async function evoluir(){
  const id=S.comp,r=regra(id),c=ent(id);if(!r||!r.ok)return;
  const d=await dados(r.alvo),antes=c.nome,ja=S.caught[r.alvo];
  if(r.item)S.inv[r.item]--;
  S.caught[r.alvo]={nome:d.nome,n:ja?ja.n:1,nivel:c.nivel,xp:c.xp,amizade:c.amizade,rar:c.rar};
  S.comp=r.alvo;save();bip([392,523,659,784]);
  /* v62 — evolução como no anime: a silhueta troca entre a forma antiga e a nova, cada vez mais rápido, com raios de luz; depois o clarão */
  const ov=document.createElement("div");ov.className="ov evoOv";
  ov.innerHTML=`<h2>${antes} está evoluindo!</h2><div class="evoPalco"><div class="raios"></div><img class="evoA" src="${IMG(id)}" alt=""><img class="evoB" src="${IMG(r.alvo)}" alt=""></div>`;
  document.body.append(ov);
  await trocarFormas(ov);ov.insertAdjacentHTML("beforeend","<div class='flash'></div>");await esp(350);
  const gEv=typeof gritoDe==="function"?await gritoDe(r.alvo):"",fEv=typeof falaPokemon==="function"?await falaPokemon(r.alvo,"evolui",d.nome):"";if(typeof tocarGrito==="function")tocarGrito(r.alvo);
  ov.innerHTML=`<div class="reveal"><img src="${IMG(r.alvo)}" alt="${d.nome}"><div class="nome">${d.nome}</div>${gEv?`<div class="onoma">${gEv}</div>`:""}${fEv?`<div class="falaCap">“${fEv}”</div>`:""}<div>${d.tipos.map(t=>`<span class="tipo">${t}</span>`).join("")}</div><p>${antes} evoluiu para ${d.nome}! 🎉</p><button class="grande" onclick="this.closest('.ov').remove();render()">Continuar</button></div>`;
}
function montarDiario(){
  const k=p=>Math.min(...p)+"x"+Math.max(...p),f=[],tem=p=>f.some(q=>k(q)===k(p));
  const st=Object.entries(S.stats).map(([c,v])=>({p:c.split("x").map(Number),err:v.err}));
  st.filter(x=>x.err).sort((a,b)=>b.err-a.err).slice(0,5).forEach(x=>f.push(x.p));
  const todas=[];for(let a=2;a<=S.cfg.max;a++)for(let b=1;b<=10;b++)todas.push([a,b]);
  const vistas=st.map(x=>x.p);
  for(const p of [...embaralhar(vistas),...embaralhar(todas)]){if(f.length>=10)break;if(!tem(p))f.push(p)}
  return f;
}
function recompensaDiaria(q,ok){
  if(!ok)return "";
  if(q.modo==="desafio"){ganharXP(20,true);q.mot=motivoSemCaptura(q.t);
    if(q.mot){S.coins+=S.cfg.bonusRepet;save();return `+20 XP para seu companheiro! ${q.mot} Desta vez o prêmio é 🪙 ${S.cfg.bonusRepet}. Tente outra tabuada ou volte amanhã.`}
    return "+20 XP para seu companheiro!"}
  if(q.modo==="diario"&&S.diario!==hoje()){S.diario=hoje();S.coins+=S.cfg.bonusDiario;const xp=20+2*q.certas;ganharXP(xp,true);return `Desafio diário feito! +${xp} XP e 🪙 ${S.cfg.bonusDiario}.`}
  return "";
}

/* ---------- loja, cuidados, sons e lembretes ---------- */
const pedra=(n,d)=>({id:n,nome:n,cat:"Evolução",preco:150,emoji:"💎",desc:d});
const LOJA=[
{id:"petisco",nome:"Petisco",cat:"Comida",preco:8,emoji:"🍪",desc:"+4 de amizade",amz:4},
{id:"fruta",nome:"Fruta fresca",cat:"Comida",preco:12,emoji:"🍎",desc:"+6 de amizade",amz:6},
{id:"bola",nome:"Bola de brincar",cat:"Brinquedo",preco:30,emoji:"⚽",desc:"+3 de amizade (até 3 brincadeiras por dia)",amz:3},
{id:"pelucia",nome:"Pelúcia",cat:"Brinquedo",preco:45,emoji:"🧸",desc:"+4 de amizade (até 3 brincadeiras por dia)",amz:4},
{id:"laco",nome:"Laço",cat:"Acessório",preco:50,emoji:"🎀",desc:"Para o companheiro usar"},
{id:"oculos",nome:"Óculos escuros",cat:"Acessório",preco:70,emoji:"🕶️",desc:"Para o companheiro usar"},
{id:"cartola",nome:"Cartola",cat:"Acessório",preco:90,emoji:"🎩",desc:"Para o companheiro usar"},
{id:"planta",nome:"Planta",cat:"Decoração",preco:35,emoji:"🪴",desc:"Enfeita o espaço"},
{id:"tenda",nome:"Tenda",cat:"Decoração",preco:70,emoji:"⛺",desc:"Enfeita o espaço"},
{id:"arco",nome:"Arco-íris",cat:"Decoração",preco:100,emoji:"🌈",desc:"Enfeita o espaço"},
{id:"arvore",nome:"Árvore",cat:"Decoração",preco:60,emoji:"🌳",desc:"Enfeita o espaço"},
{id:"fonte",nome:"Fonte",cat:"Decoração",preco:90,emoji:"⛲",desc:"Enfeita o espaço"},
{id:"casa",nome:"Casinha",cat:"Decoração",preco:120,emoji:"🏠",desc:"Enfeita o espaço"},
{id:"cen-praia",nome:"Cenário: praia",cat:"Cenário",preco:80,emoji:"🏖️",desc:"Muda o fundo do espaço"},
{id:"cen-noite",nome:"Cenário: noite",cat:"Cenário",preco:80,emoji:"🌙",desc:"Muda o fundo do espaço"},
{id:"cen-neve",nome:"Cenário: neve",cat:"Cenário",preco:80,emoji:"❄️",desc:"Muda o fundo do espaço"},
{id:"doce",nome:"Doce Raro",cat:"Evolução",preco:90,emoji:"🍬",desc:"+30 de XP",xp:30},
pedra("Pedra do Trovão","Evolui o Pikachu"),pedra("Pedra de Fogo","Evolui Vulpix e Growlithe"),
pedra("Pedra d'Água","Evolui o Poliwhirl"),pedra("Pedra Folha","Evolui o Gloom"),pedra("Pedra da Lua","Evolui o Jigglypuff"),pedra("Pedra do Sol","Evolui alguns Pokémon, como o Sunkern"),pedra("Pedra Brilhante","Evolui alguns Pokémon, como o Togetic"),pedra("Pedra da Noite","Evolui alguns Pokémon, como o Murkrow"),pedra("Pedra da Aurora","Evolui alguns Pokémon, como o Kirlia e o Snorunt"),
{id:"Cabo de Troca",nome:"Cabo de Troca",cat:"Evolução",preco:180,emoji:"🔌",desc:"Evolui quem evolui por troca (adaptação do app)"}
];
let msgC="Seu companheiro está feliz em ver você!";
function comprar(x){const i=LOJA[x];if(S.coins<i.preco)return;S.coins-=i.preco;S.inv[i.id]=(S.inv[i.id]||0)+1;save();bip([880,1100]);toast(i.emoji+" "+i.nome+" comprado!");render()}
function usoDia(k,max){const h=hoje();if(S.uso[k]?.dia!==h)S.uso[k]={dia:h,n:0};if(S.uso[k].n>=max)return false;S.uso[k].n++;return true}
function amizade(n){const c=ent(S.comp);if(n>0&&typeof bonusHabitat==="function")n+=bonusHabitat();c.amizade=Math.min(100,c.amizade+n);save()}   // v54: habitat que combina dá +1
function agrado(){if(usoDia("car",5)){amizade(1);return "♥ Eu gosto de estudar com você!"}return "♥ Já ganhei muito carinho hoje!"}
function reagir(){const e=$("#cena");if(e){e.classList.remove("pulo");void e.offsetWidth;e.classList.add("pulo")}}
function alimentar(x){const i=LOJA[x];if(!S.inv[i.id])return;S.inv[i.id]--;amizade(i.amz);msgC=`Nham! Adorei o ${i.nome.toLowerCase()}. ❤ +${i.amz}`+(typeof aoComer==="function"?aoComer(i):"");if(typeof falarComp==="function")setTimeout(()=>falarComp("alimentado"),50);bip([660,784]);render();reagir()}
function brincar(x){const i=LOJA[x];if(typeof podeBrincar==="function"){const m=podeBrincar();if(m){msgC=m;return render()}}if(!usoDia("brin",3)){msgC="Já brincamos bastante hoje! Amanhã tem mais.";return render()}amizade(i.amz);if(typeof aoBrincar==="function")aoBrincar();msgC=`Que divertido! ❤ +${i.amz} · ⚡ −15`;bip([523,659]);render();reagir()}
function doce(x){const i=LOJA[x];if(!S.inv[i.id])return;S.inv[i.id]--;msgC="Que energia! +"+i.xp+" XP";ganharXP(i.xp,true);render();reagir()}
const CEN={grama:"linear-gradient(#bfe6ff 0 55%,#8fd36b 55%)",praia:"linear-gradient(#bfe6ff 0 50%,#4fc3e8 50% 70%,#f2d98b 70%)",noite:"linear-gradient(#16224a 0 55%,#2d5a3d 55%)",neve:"linear-gradient(#cfe8f5 0 55%,#fff 55%)"};
const DECO={planta:[8,62,"2.4rem"],tenda:[70,46,"4rem"],arco:[28,2,"4.5rem"],arvore:[1,36,"4.5rem"],fonte:[82,66,"3rem"],casa:[58,8,"3.6rem"]};
const sysReduz=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return false}})();
function carinhoC(){msgC=agrado();bip([587]);render();reagir();if(typeof falarComp==="function")falarComp("companheiro");const r=posCena();if(r){expressao("🥰");animCena("feliz2",700);particula("💕",r.left+r.width/2,r.top+r.height*.3)}if(typeof pyriTocado==="function")pyriTocado()}
function equipCen(k){S.cen=S.cen===k?null:k;save();render()}
function equipar(id){S.acc=S.acc===id?null:id;save();render()}
function cuidar(){
  const c=ent(S.comp);if(!c)return `<p class="aviso">Escolha um companheiro na tela Início.</p>`;
  if(!c.tipos&&typeof buscarTiposComp==="function")setTimeout(buscarTiposComp,0);     // v54: tipos para o bônus do habitat
  const meus=f=>LOJA.map((i,x)=>({i,x})).filter(o=>S.inv[o.i.id]&&f(o.i));
  const lista=(l,fn)=>l.length?l.map(o=>`<button class="lin" ${fn==="alimentar"?`onpointerdown="arrastarComida(event,${o.x})" style="touch-action:none"`:`onclick="${fn}(${o.x})"`}>${o.i.emoji} ${o.i.nome}${o.i.cat==="Comida"||o.i.xp?" ×"+S.inv[o.i.id]:""}</button>`).join(""):`<p>Nada por aqui ainda. Visite a loja!</p>`;
  const acc=LOJA.find(i=>i.id===S.acc),decos=LOJA.filter(i=>i.cat==="Decoração"&&S.inv[i.id]).map(i=>i.emoji).join(" ");
  const hab=typeof htmlHabAtras==="function";   // v59: habitats em camadas
  return `<div class="tela"><div class="cena2${hab?" hab":""}" style="background:${CEN[S.cen||"grama"]||CEN.grama}"${hab?` onpointermove="habParallax(event)"`:""}>${hab?htmlHabAtras():""}${LOJA.filter(i=>i.cat==="Decoração"&&S.inv[i.id]).map(i=>{const q=DECO[i.id]||[10,10,"2.5rem"];return `<span class="dec" style="left:${q[0]}%;top:${q[1]}%;font-size:${q[2]}">${i.emoji}</span>`}).join("")}<div class="cena${typeof classeVital==="function"?classeVital():""}" id="cena" onpointerdown="carinhoDown(event)">${typeof htmlBalaoPk==="function"?htmlBalaoPk():""}<img src="${IMG(S.comp)}" alt="${c.nome}"><span class="acc">${acc?acc.emoji:""}</span></div>${hab?htmlHabFrente():""}</div>${typeof htmlBandeja==="function"?htmlBandeja():""}<div class="nome">${c.nome}</div><div class="msgC">${msgC==="Seu companheiro está feliz em ver você!"&&typeof falaVital==="function"&&falaVital()?falaVital():msgC}</div></div>
  <div class="info"><p>❤ Amizade: ${c.amizade} de 100</p><div class="barra"><i style="width:${c.amizade}%"></i></div></div>${typeof htmlVital==="function"?htmlVital():""}
  <h2>Carinho</h2><button class="lin" onclick="carinhoC()">🤚 Fazer carinho</button>
  <h2>Brincar</h2>${lista(meus(i=>i.cat==="Brinquedo"),"brincar")}
  <h2>Energia (XP)</h2>${lista(meus(i=>i.xp),"doce")}
  <h2>Habitats</h2>${typeof htmlListaHabitats==="function"?htmlListaHabitats(c.nome)+(meus(i=>i.cat==="Cenário").length?"":"<p>Compre habitats na loja para mudar o fundo.</p>"):""}
  <h2>Acessórios</h2>${meus(i=>i.cat==="Acessório").length?meus(i=>i.cat==="Acessório").map(o=>`<button class="lin" onclick="equipar('${o.i.id}')">${o.i.emoji} ${o.i.nome}${S.acc===o.i.id?" ✔":""}</button>`).join(""):"<p>Nada por aqui ainda. Visite a loja!</p>"}`;
}
function loja(){
  const cats=["Comida","Brinquedo","Acessório","Decoração","Cenário","Evolução"];
  return `<div class="topo"><h2 style="margin:0">Loja</h2><div class="moedas">🪙 ${S.coins}</div></div>`+(typeof htmlVitrine==="function"?htmlVitrine():"")+cats.map(cat=>`<h2>${cat==="Cenário"?"Habitats":cat}</h2>`+LOJA.map((i,x)=>({i,x})).filter(o=>o.i.cat===cat&&!o.i.so).map(({i,x})=>{
    const tem=S.inv[i.id]||0,unico=cat==="Acessório"||cat==="Decoração"||cat==="Cenário";
    return `<div class="item"><span style="font-size:2rem">${typeof iconeItem==="function"?iconeItem(i):i.emoji}</span><b>${i.nome}<br><small>${i.desc}${tem?" · você tem "+tem:""}</small></b>${unico&&tem?"✔":`<button onclick="comprar(${x})" ${S.coins<i.preco?"disabled":""}>🪙 ${i.preco}</button>`}</div>`}).join("")).join("");
}
let AC;
function bip(seq){if(!S.cfg.som)return;if(typeof pararSom==="function")pararSom();try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();let t=AC.currentTime;for(const f of seq){const o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.16);(window.BIP_NOS=window.BIP_NOS||[]).push(o);t+=.12}}catch{}}   // v56: um som por vez   // v57: acorda o áudio suspenso
function msgLembrete(){const ac=S.last===hoje();if(S.perdeu&&!ac)return "Vamos recomeçar? Cada dia novo é uma chance de acender o foguinho de novo.";if(S.streak>0&&!ac)return "Falta uma atividade para manter seu foguinho aceso!";return "Seu companheiro está pronto para mais uma aventura de tabuada!"}
function checarLembrete(){
  if(!S.cfg.lembrete||S.last===hoje()||S.lemb===hoje())return;
  let agora;try{agora=new Date().toLocaleTimeString("pt-BR",{timeZone:S.cfg.tz,hour:"2-digit",minute:"2-digit",hour12:false})}catch{return}
  if(agora<S.cfg.hora)return;
  S.lemb=hoje();save();const m=msgLembrete();
  try{if(Notification.permission==="granted")new Notification("Aventura da Tabuada",{body:m})}catch{}
  toast(m);
}
function pedirNotif(){try{Notification.requestPermission().then(r=>toast(r==="granted"?"Notificações ativadas!":"Sem permissão para notificações."))}catch{toast("Este navegador não permite notificações.")}}
setInterval(checarLembrete,30000);
/* v69: o lembrete agora é ligado pelo responsável. Se estiver ligado e o celular ainda não deu permissão, o app pede
   uma vez, no primeiro toque (o navegador só deixa pedir depois de um toque). */
let pediuNotif=false;
function pedirNotifSePreciso(){try{if(pediuNotif||!S.cfg.lembrete||typeof Notification==="undefined"||Notification.permission!=="default")return false;pediuNotif=true;Notification.requestPermission().catch(()=>{});return true}catch{return false}}
try{document.addEventListener("pointerdown",pedirNotifSePreciso,{capture:true})}catch{}

/* ---------- catálogo, sorteio e evolução de todas as gerações ---------- */
const LEND=[144,145,146,150,243,244,245,249,250,377,378,379,380,381,382,383,384,480,481,482,483,484,485,486,487,488,638,639,640,641,642,643,644,646,716,717,718,785,786,787,788,791,792,800,888,889,890,891,892,894,895,896,897,898,1001,1002,1003,1004,1007,1008];
const GERS=[[1,151],[152,251],[252,386],[387,493],[494,649],[650,721],[722,809],[810,905],[906,1025]];
let gerAtual=1,soTem=false;
const PTI={"fire-stone":"Pedra de Fogo","water-stone":"Pedra d'Água","thunder-stone":"Pedra do Trovão","leaf-stone":"Pedra Folha","moon-stone":"Pedra da Lua","sun-stone":"Pedra do Sol","shiny-stone":"Pedra Brilhante","dusk-stone":"Pedra da Noite","dawn-stone":"Pedra da Aurora"};
Object.assign(EVO,S.evo||{});
const EVOX={},idDe=u=>+String(u).split("/").filter(Boolean).pop();
async function carregarEvo(id){
  if(id in EVO||EVOX[id])return false;EVOX[id]=1;
  try{
    const sp=await(await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)).json();
    const ch=await(await fetch(sp.evolution_chain.url)).json();
    const achar=n=>idDe(n.species.url)===id?n:n.evolves_to.map(achar).find(Boolean);
    const ops=(achar(ch.chain)?.evolves_to||[]).map(x=>{
      const d=x.evolution_details[0]||{},alvo=idDe(x.species.url),t=d.trigger?.name;
      if(t==="level-up"&&d.min_level)return[alvo,d.min_level];
      if(t==="level-up"&&d.min_happiness)return[alvo,"amizade"];
      if(t==="use-item"&&PTI[d.item?.name])return[alvo,PTI[d.item.name]];
      if(t==="trade")return[alvo,"troca"];
      return[alvo,"especial"];
    });
    const e=ops.find(o=>o[1]!=="especial")||ops[0]||false;
    EVO[id]=e;S.evo=S.evo||{};S.evo[id]=e;save();return true;
  }catch{delete EVOX[id];return false}
}
function garantirEvo(){if(S.comp)carregarEvo(S.comp).then(n=>{if(n&&tela==="inicio")render()})}
async function sortear(rar){
  if(rar==="lendario")return{id:LEND[Math.floor(Math.random()*LEND.length)],rar};
  for(let i=0;i<8;i++){
    const id=1+Math.floor(Math.random()*1025);
    try{
      const sp=await(await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)).json();
      if(sp.is_legendary||sp.is_mythical||sp.evolves_from_species)continue;
      return{id,rar:sp.capture_rate>=120?"comum":"raro"};
    }catch{break}
  }
  const r=Math.random()<.8?"comum":"raro";return{id:POOL[r][Math.floor(Math.random()*POOL[r].length)],rar:r};
}
function motivoSemCaptura(t){
  const h=hoje(),n=S.cap.dia===h?S.cap.n:0;
  if(n>=S.cfg.capDia)return `Você já capturou ${n} Pokémon hoje.`;
  const u=S.cap.tab[t];
  if(u&&dif(u,h)<S.cfg.capSemana)return `A tabuada do ${t} já rendeu um Pokémon nos últimos ${S.cfg.capSemana} dias.`;
  return "";
}

/* ---------- área do professor: senha, gráficos e backup ---------- */
let profOk=false;
const TZS=["America/Fortaleza","America/Sao_Paulo","America/Manaus","America/Belem","America/Recife","America/Bahia","America/Cuiaba","America/Campo_Grande","America/Rio_Branco","America/Noronha"];
function telaPin(){return `<h2>Área do professor</h2><div class="info"><label>Digite a senha<input id="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="off" onkeydown="if(event.key==='Enter')entrarPin()"></label><button class="sec" onclick="entrarPin()">Entrar</button><p id="pinmsg"></p></div>`}
function entrarPin(){if($("#pin").value===S.cfg.pin){profOk=true;render()}else{$("#pinmsg").textContent="Senha incorreta.";$("#pin").value=""}}
function setPin(v){v=v.trim();if(v&&!/^\d{4,6}$/.test(v)){toast("A senha precisa ter de 4 a 6 números.");return render()}S.cfg.pin=v;save();toast(v?"Senha salva.":"Senha removida.")}
function dias(n){return [...Array(n)].map((_,i)=>{const t=new Date(Date.now()-(n-1-i)*864e5);try{return t.toLocaleDateString("sv-SE",{timeZone:S.cfg.tz})}catch{return t.toLocaleDateString("sv-SE")}})}
function grafico(vals,rot,max,cor,suf){
  const w=300/vals.length;
  return `<svg viewBox="0 0 300 120" role="img" style="width:100%;background:rgba(0,0,0,.22);border-radius:10px">${vals.map((v,i)=>{const h=v==null?0:Math.max(2,v/max*75);
    return `<rect x="${i*w+3}" y="${95-h}" width="${w-6}" height="${h}" rx="3" fill="${cor}"/><text x="${i*w+w/2}" y="${v==null?92:91-h}" font-size="8" fill="#fff" text-anchor="middle">${v==null?"":Math.round(v)+suf}</text>${i%2===0?`<text x="${i*w+w/2}" y="112" font-size="8" fill="#fff" text-anchor="middle">${rot[i]}</text>`:""}`}).join("")}</svg>`;
}
function porTabuada(){const r={};for(const [k,v] of Object.entries(S.stats)){const [a,b]=k.split("x").map(Number);for(const n of new Set([a,b])){const x=r[n]||(r[n]={ok:0,err:0});x.ok+=v.ok;x.err+=v.err}}return r}
function graficosProf(){
  const ds=dias(14),rot=ds.map(d=>d.slice(8)+"/"+d.slice(5,7));
  const pct=ds.map(d=>{const x=S.hist2?.[d];return x&&x.ok+x.err?x.ok/(x.ok+x.err)*100:null});
  const qtd=ds.map(d=>S.hist[d]||0),mx=Math.max(10,...qtd),pt=porTabuada();
  const linhas=Object.keys(pt).map(Number).sort((a,b)=>a-b).map(n=>{const x=pt[n],t=x.ok+x.err,p=Math.round(x.ok/t*100);return `<div class="stat"><span>Tabuada do ${n}</span><div class="barra"><i style="width:${p}%"></i></div><b>${p}% (${t})</b></div>`}).join("");
  return `<p><b>Acertos de primeira por dia (últimos 14 dias)</b></p>${grafico(pct,rot,100,"#ffcb05","%")}<p><b>Contas respondidas por dia</b></p>${grafico(qtd,rot,mx,"#7fb8ff","")}<p><b>Acerto de primeira por tabuada</b> (entre parênteses, as contas tentadas)</p>${linhas||"<p>Ainda sem dados.</p>"}`;
}
const backupTexto=()=>JSON.stringify({app:"tabuada-pokemon",versao:1,data:new Date().toISOString(),estado:S});
function exportar(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([backupTexto()],{type:"application/json"}));a.download=`backup-tabuada-${hoje()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Backup baixado.")}
function copiarBackup(){try{navigator.clipboard.writeText(backupTexto()).then(()=>toast("Backup copiado! Cole em um lugar seguro."),()=>toast("Não consegui copiar. Use Baixar backup."))}catch{toast("Não consegui copiar. Use Baixar backup.")}}
function aplicar(txt){
  try{const j=JSON.parse(txt),e=j.estado;
    if(j.app!=="tabuada-pokemon"||!e||typeof e.coins!=="number"||typeof e.caught!=="object"||typeof e.cfg!=="object")throw 0;
    if(!confirm("Isso vai substituir o progresso atual por este backup. Continuar?"))return;
    e._ts=Date.now();localStorage.setItem(KEY,JSON.stringify(e));if(window.Nuvem)Nuvem.depois();location.reload();
  }catch{toast("Esse conteúdo não parece um backup válido.")}
}
function importar(f){if(f)f.text().then(aplicar)}

/* ---------- expressões do Pokémon (comida, carinho) ---------- */
const semMov=()=>S.cfg.reduzir||sysReduz;
let comendo=false;
function posCena(){const e=$("#cena img");return e?e.getBoundingClientRect():null}
function dentro(ev,r,m=14){return !!r&&ev.clientX>=r.left-m&&ev.clientX<=r.right+m&&ev.clientY>=r.top-m&&ev.clientY<=r.bottom+m}
function particula(txt,x,y){const p=document.createElement("div");p.className="part";p.textContent=txt;p.style.left=x+"px";p.style.top=y+"px";document.body.append(p);setTimeout(()=>p.remove(),1100)}
function expressao(emoji){const c=$("#cena");if(!c)return;c.querySelectorAll(".expr").forEach(x=>x.remove());const e=document.createElement("span");e.className="expr";e.textContent=emoji;c.append(e);setTimeout(()=>e.remove(),1800)}
function animCena(cls,ms){const c=$("#cena");if(!c)return;c.classList.remove("nham","festa","feliz2");void c.offsetWidth;c.classList.add(cls);setTimeout(()=>c.classList.remove(cls),ms)}
/* v58: alimentar tipo Pou — sem a boca (a Joyce achou estranha). A criança arrasta a fruta da bandeja até o Pokémon;
   quando a fruta chega perto ele fica com vontade (😋 e se inclina), ao soltar a fruta encolhe e "entra" nele,
   saem migalhas, corações e o balão "alimentado". Tocar na fruta (sem arrastar) também dá a comida. */
function arrastarComida(e,x){
  e.preventDefault();const i=LOJA[x];if(comendo||!i||!S.inv[i.id])return;
  const g=document.createElement("div");g.className="ghost2"+(i.img?" fru":"");g.innerHTML=typeof iconeItem==="function"?iconeItem(i):i.emoji||"🍎";document.body.append(g);
  const x0=e.clientX,y0=e.clientY;let mov=0,perto=false;if(typeof pyriComer==="function")pyriComer("espera");
  const vontade=v=>{if(v===perto)return;perto=v;const c=$("#cena");if(c)c.classList.toggle("querComer",v);if(v)expressao("😋");if(typeof pyriComer==="function")pyriComer(v?"quer":"nao")};
  const pos=ev=>{g.style.left=ev.clientX+"px";g.style.top=ev.clientY+"px";mov=Math.max(mov,Math.hypot(ev.clientX-x0,ev.clientY-y0));if(mov>=10)vontade(dentro(ev,posCena()))};
  const fim=ev=>{
    window.removeEventListener("pointermove",pos);window.removeEventListener("pointerup",fim);window.removeEventListener("pointercancel",fim);vontade(false);
    const r=posCena();if(!r){g.remove();return}
    const alvo={x:r.left+r.width/2,y:r.top+r.height*.5};
    if(mov<10||dentro(ev,r))comer(x,g,null,alvo);
    else{g.remove();toast("Leve a comida até o Pokémon!");if(typeof pyriComer==="function")pyriComer("solta")}
  };
  pos(e);window.addEventListener("pointermove",pos);window.addEventListener("pointerup",fim);window.addEventListener("pointercancel",fim);
}
function comer(x,g,_,pt){
  const i=LOJA[x];if(comendo||!i||!S.inv[i.id]){g.remove();return}
  comendo=true;S.inv[i.id]--;amizade(i.amz);const extra=typeof aoComer==="function"?aoComer(i):"";save();bip([660,784]);
  g.style.transition="left .35s,top .35s,transform .35s,opacity .35s";g.style.left=pt.x+"px";g.style.top=pt.y+"px";g.style.transform="translate(-50%,-50%) scale(.25)";g.style.opacity=".2";
  setTimeout(()=>{g.remove();animCena("nham",1100);expressao("😋");if(typeof migalhas==="function")migalhas(pt.x,pt.y);if(typeof pyriComer==="function")pyriComer("nham")},350);
  setTimeout(()=>{
    msgC=`Nham! Adorei ${i.fruta||i.id==="fruta"?"a":"o"} ${i.nome.toLowerCase()}. ❤ +${i.amz}`+extra;if(typeof falarComp==="function")setTimeout(()=>falarComp("alimentado"),50);animCena("festa",800);expressao("😍");if(typeof pyriComer==="function")pyriComer("festa");
    particula("❤️",pt.x-20,pt.y-20);particula("✨",pt.x+24,pt.y-30);particula("💕",pt.x,pt.y-40);
    setTimeout(()=>{comendo=false;if(tela==="cuidar")render()},900);
  },1450);
}
function carinhoDown(e){
  if(e.button>0||comendo)return;e.preventDefault();const r=posCena(),c=$("#cena");if(!r||!c)return;
  const A={x:e.clientX,y:e.clientY,dist:0,mov:0,cx:r.left+r.width/2,cy:r.top+r.height/2};
  const mv=ev=>{
    const dx=ev.clientX-A.x,dy=ev.clientY-A.y,m=Math.hypot(dx,dy);A.x=ev.clientX;A.y=ev.clientY;A.mov+=m;if(A.mov<8)return;if(!A.pc){A.pc=1;if(typeof pyriCarinho==="function")pyriCarinho(true)}A.dist+=m;
    if(!semMov()){const ox=(ev.clientX-A.cx)/r.width,oy=(ev.clientY-A.cy)/r.height;c.style.transform=`translate(${ox*14}px,${oy*8}px) rotate(${ox*10}deg) scale(1.04,.97)`}
    if(A.dist>70){A.dist=0;particula("💕",ev.clientX,ev.clientY-10)}
    if(!A.rea&&A.mov>120){A.rea=1;expressao("😊");if(usoDia("car",5))amizade(1);msgC="Hmm, que gostoso! 💕";bip([587])}
  };
  const up=ev=>{
    window.removeEventListener("pointermove",mv);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",up);
    c.style.transform="";
    if(A.mov<8){animCena("feliz2",700);expressao("😊");particula("💕",ev.clientX,ev.clientY-10);if(typeof pyriTocado==="function")pyriTocado()}
    else if(A.pc&&typeof pyriCarinho==="function")pyriCarinho(false);
    else if(A.rea)setTimeout(()=>{if(tela==="cuidar"&&!comendo)render()},1200);
  };
  window.addEventListener("pointermove",mv);window.addEventListener("pointerup",up);window.addEventListener("pointercancel",up);
}

/* ---------- pokédex ---------- */
function dex(){
  const [a,b]=GERS[gerAtual-1],total=Object.keys(S.caught).length,tem=Object.keys(S.caught).filter(i=>i>=a&&i<=b).length;
  let h=`<h2>Pokédex</h2>${typeof htmlBuscaDex==="function"?htmlBuscaDex(total):""}${typeof htmlBestiario==="function"?htmlBestiario():""}${typeof htmlLendariosDex==="function"?htmlLendariosDex():""}<select onchange="gerAtual=+this.value;render()">${GERS.map((g,i)=>`<option value="${i+1}" ${gerAtual===i+1?"selected":""}>Geração ${i+1} (nº ${g[0]} a ${g[1]})</option>`).join("")}</select>
  <label><input type="checkbox" style="width:auto" ${soTem?"checked":""} onchange="soTem=this.checked;render()"> Mostrar só os conquistados</label><p>Nesta geração: ${tem} de ${b-a+1}</p><div class="grade">`;
  for(let i=a;i<=b;i++){const c=S.caught[i];if(soTem&&!c)continue;
    const vis=typeof passaFiltroDex!=="function"||passaFiltroDex(i);
    h+=`<div class="card ${c?"":"bloq"}" data-id="${i}" role="button" tabindex="0" onclick="abrirFicha(${i})"${vis?"":' style="display:none"'}><img loading="lazy" src="${IMG(i)}" alt=""><span>${c?c.nome:"nº "+i}</span>${c&&typeof zonaDoLendario==="function"&&zonaDoLendario(i)?`<small class="seloLend">🏆 Lendário do ${zonaDoLendario(i)}º ano</small>`:""}${c?`<small>Nível ${c.nivel||1}</small> `+(S.comp==i?"<small>⭐ Companheiro</small>":""):""}</div>`}
  return h+"</div>";
}

/* ---------- professor ---------- */
function setc(k,v){S.cfg[k]=v;save();if(k==="reduzir")document.body.classList.toggle("reduzir",v)}
function prof(){if(S.cfg.pin&&!profOk)return telaPin();
  const c=S.cfg,erros=Object.entries(S.stats).filter(([,v])=>v.err).sort((a,b)=>b[1].err-a[1].err).slice(0,6);
  const tot=Object.values(S.stats).reduce((s,v)=>({ok:s.ok+v.ok,err:s.err+v.err}),{ok:0,err:0});
  const dias=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-i*864e5).toLocaleDateString("sv-SE",{timeZone:c.tz});return[d.slice(5).split("-").reverse().join("/"),S.hist[d.slice(0,10)]||S.hist[d]||0]}).reverse();
  return `<h2>Acompanhamento</h2><div class="info"><p>Acertos de primeira: ${tot.ok} · Erros: ${tot.err}</p>
  <p><b>Contas com mais erros:</b> ${erros.length?erros.map(([k,v])=>k.replace("x"," × ")+` (${v.err})`).join(", "):"nenhuma ainda"}</p>
  ${graficosProf()}</div>${S.cfg.pin?"":`<p class="aviso">Dica: crie uma senha em Ajustes para a aluna não mudar as configurações.</p>`}
  <h2>Ajustes</h2><div class="info">
  <label>Tempo do desafio (segundos)<input type="number" min="10" value="${c.tempo}" onchange="setc('tempo',+this.value)"></label>
  <label>Meta diária (contas)<input type="number" min="3" value="${c.meta}" onchange="setc('meta',+this.value)"></label>
  <label>Tabuadas até<select onchange="setc('max',+this.value)"><option ${c.max===10?"selected":""}>10</option><option ${c.max===12?"selected":""}>12</option></select></label>
  <label>Limite de moedas por dia pelos acertos<input type="number" min="0" value="${c.teto}" onchange="setc('teto',+this.value)"></label>
  <label>Limite de XP por dia pelos acertos<input type="number" min="0" value="${c.tetoXP}" onchange="setc('tetoXP',+this.value)"></label>
  <label>Ano escolar liberado (até)<select onchange="setc('anoEscolar',+this.value)">${[3,4,5,6,7,8,9].map(a=>`<option value="${a}" ${cfgF("anoEscolar")===a?"selected":""}>${a}º ano</option>`).join("")}</select></label>
  <label>Tentativas de fase por dia<input type="number" min="1" value="${cfgF("tentativasFaseDia")}" onchange="setc('tentativasFaseDia',+this.value)"></label>
  <label>Questões por fase<input type="number" min="3" max="20" value="${cfgF("questoesPorFase")}" onchange="setc('questoesPorFase',+this.value)"></label>
  <label>Dificuldade das perguntas<select onchange="setc('dificuldade',this.value)">
    <option value="facil" ${c.dificuldade==="facil"?"selected":""}>Fácil: escolher entre 3 opções, com dica</option>
    <option value="medio" ${c.dificuldade==="medio"?"selected":""}>Médio: escolher entre 4 opções, dica sob pedido</option>
    <option value="dificil" ${c.dificuldade==="dificil"?"selected":""}>Difícil: digitar a resposta</option></select></label>
  <label>Moedas por acerto de primeira<input type="number" min="0" value="${c.moedaAcerto}" onchange="setc('moedaAcerto',+this.value)"></label>
  <label>Bônus por cumprir a meta do dia<input type="number" min="0" value="${c.bonusMeta}" onchange="setc('bonusMeta',+this.value)"></label>
  <label>Bônus do desafio diário<input type="number" min="0" value="${c.bonusDiario}" onchange="setc('bonusDiario',+this.value)"></label>
  <label>Moedas por Pokémon repetido (ou captura já feita)<input type="number" min="0" value="${c.bonusRepet}" onchange="setc('bonusRepet',+this.value)"></label>
  <label>Capturas por dia (máximo)<input type="number" min="1" value="${c.capDia}" onchange="setc('capDia',+this.value)"></label>
  <label>Dias para a mesma tabuada capturar de novo<input type="number" min="1" value="${c.capSemana}" onchange="setc('capSemana',+this.value)"></label>
  <label>Fuso horário<select onchange="setc('tz',this.value);render()">${[...new Set([c.tz,...TZS])].map(z=>`<option ${z===c.tz?"selected":""}>${z}</option>`).join("")}</select></label>
  <label><input type="checkbox" style="width:auto" ${c.reduzir?"checked":""} onchange="setc('reduzir',this.checked)"> Reduzir movimento (o app também segue a configuração do celular)</label>
  <label><input type="checkbox" style="width:auto" ${c.som?"checked":""} onchange="setc('som',this.checked)"> Sons ligados</label>
  <label><input type="checkbox" style="width:auto" ${c.lembrete?"checked":""} onchange="setc('lembrete',this.checked)"> Lembrete diário</label>
  <label>Horário do lembrete<input type="time" value="${c.hora}" onchange="setc('hora',this.value)"></label>
  <button class="sec" onclick="pedirNotif()">Permitir notificações</button>
  <label>Senha da área do professor (4 a 6 números; vazio = sem senha)<input type="password" inputmode="numeric" maxlength="6" value="${c.pin||""}" onchange="setPin(this.value)"></label>
  <h2>Backup do progresso</h2>
  ${window.PM_SESSAO?`<p class="aviso">O progresso fica salvo no aparelho <b>e na nuvem</b>. Se trocar de celular, é só entrar com o código, a figura e a senha. O backup abaixo é uma cópia extra.</p>`:`<p class="aviso">O progresso fica salvo <b>somente neste aparelho e neste navegador</b>, neste endereço. Se os dados do navegador forem limpos ou se trocar de celular, ele se perde. Faça um backup de vez em quando.</p>`}
  <button class="sec" onclick="exportar()">Baixar backup</button> <button class="sec" onclick="copiarBackup()">Copiar backup</button>
  <label>Restaurar de um arquivo<input type="file" accept=".json,application/json" onchange="importar(this.files[0])"></label>
  <label>Ou cole o texto do backup aqui<textarea id="colar" rows="3" style="width:100%;border:0;border-radius:10px;padding:8px"></textarea></label>
  <button class="sec" onclick="aplicar($('#colar').value)">Restaurar do texto</button>
  ${window.PM_SESSAO?"":`<button class="sec" onclick="if(confirm('Apagar todo o progresso?')){localStorage.removeItem(KEY);location.reload()}">Apagar progresso</button>`}</div>`;
}
if(!window.PM_PARAR){garantirPyri();render();checarLembrete();criarBotaoPyri();tutorialInicial()}
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
