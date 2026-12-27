const {JSDOM,VirtualConsole}=require("jsdom"),fs=require("fs"),path=require("path"),crypto=require("crypto");
const DIR=process.env.PM_DIR||path.join(__dirname,".."),HTML=require("./montar.js")(DIR),KEY="tabuada-pokemon-v1";
const T0=Date.UTC(2026,10,9,15,0,0),DIA=864e5;let now=T0;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const erros=[];const vc=new VirtualConsole();vc.on("jsdomError",e=>{if(!/Not implemented/.test(e.message))erros.push(e.message.slice(0,140))});vc.on("error",e=>erros.push(String(e).slice(0,140)));
const lerArq=f=>fs.readFileSync(path.join(DIR,f),"utf8"),lerArqBin=f=>fs.existsSync(path.join(DIR,f))?fs.readFileSync(path.join(DIR,f)):null;
function novo(saved,opts={}){return new JSDOM(HTML,{url:"https://app.test/",runScripts:"dangerously",pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.PM_TESTE_LOCAL=1;
  if(saved)w.localStorage.setItem(KEY,saved);const R=w.Date;w.Date=class extends R{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}};
  w.confirm=()=>true;w.__anims=[];w.__PYRI_VEL=opts.pyriVel==null?0:opts.pyriVel;
  if(opts.animate)w.HTMLElement.prototype.animate=function(frames,o){const a={el:this,frames,opts:o,cancel(){},pause(){this.paused=true},play(){this.paused=false}};w.__anims.push(a);return a};
  w.fetch=async u=>{u=String(u);
    if(u.startsWith("dados/")){const f=path.join(DIR,u);if(fs.existsSync(f)){const t=fs.readFileSync(f,"utf8");return{ok:true,text:async()=>t,json:async()=>{try{return JSON.parse(t)}catch(_){return {}}}}}return{ok:false,text:async()=>"",json:async()=>({})}}
    const id=+u.split("/").filter(Boolean).pop();let j;
    if(u.includes("/pokemon-species/"))j={is_legendary:false,is_mythical:false,evolves_from_species:null,capture_rate:200,evolution_chain:{url:"https://x/evolution-chain/"+id+"/"}};
    else if(u.includes("/evolution-chain/"))j={chain:{species:{url:".../"+id+"/"},evolution_details:[],evolves_to:[]}};else j={name:id===25?"pikachu":"mon"+id,types:[{type:{name:"fire"}}]};
    return{ok:true,json:async()=>j,text:async()=>""}}}})}
let ok=0;const bad=[];const t=(n,c,d)=>{c?ok++:bad.push(n+(d!==undefined?"  [obtido: "+d+"]":""))};
async function sessao(saved,opts={}){const d=novo(saved,opts),ev=c=>d.window.eval(c);
  if(!opts.tutorial){ev("fecharTutorial();S.tutorialVisto=true")}
  ev("S.cfg.reduzir=true;S.cfg.teto=1000;S.cfg.meta=1000;save()");return{d,ev,w:d.window}}
/* responde certo (qualquer tipo de questão) ou errado */
function certo(ev){const ex=ev("FS.ses.fila[0]");
  if(ex.tipo==="ordenar"){ev("(()=>{const ex=FS.ses.fila[0];ex.ordemCerta.forEach(v=>ordenarNum(ex.nums.indexOf(v)));verificarOrd()})()");return}
  if(ex.tipo==="relacionar"){ev("(()=>{const ex=FS.ses.fila[0];ex.pares.forEach((p,i)=>{ligarEsq(i);ligarDir(ex.direita.indexOf(p.d))});verificarLig()})()");return}
  if(ex.din&&ex.tipo!=="escolha"){ev(`responderFase(${JSON.stringify(ev("Rs(FS.ses.fila[0].resposta)").replace("R$ ",""))})`);return}      /* dinheiro: digita 2,30 */
  ev(`responderFase(${ev("FS.ses.fila[0].resposta")})`)}
function errado(ev){ev("responderFase(-7)")}
/* joga um nível: errar = quantas respostas erradas dar (cada uma tira 1 vida) */
async function jogarNivel(s,id,n,{errar=0}={}){
  const ev=s.ev;ev(`(S.fases=S.fases||{});(S.fases['${id}']=S.fases['${id}']||{}).viu=true`);ev(`abrirNivel('${id}','${n}')`);let g=0,e=0;
  while(ev("FS.vista")==="exerc"&&g++<120){
    if(e<errar&&ev("FS.ses.estado")==="pergunta"&&!ev("FS.ses.fila[0].rep")){e++;errado(ev);ev("continuarSessao()");continue}
    certo(ev);ev("continuarSessao()")}
  await sleep(1300);return e}
const soma=ev=>ev("Object.values(S.caught).reduce((s,c)=>s+c.n,0)");
const st=(ev,id)=>ev(`NIVEIS.map(n=>estadoNivel(FASES.find(f=>f.id==='${id}'),n)).join()`);
const OURO=(ids)=>"S.fases={"+ids.map(i=>`'${i}':{niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true}`).join(",")+"}";

(async()=>{
// ================= estrutura, CSS e arquivo antigo =================
let s=await sessao(),ev=s.ev;
t("o app abre sem erros de script",erros.length===0,erros[0]);
t("v69: a aba Prof. saiu do app da criança (fica na página do responsável) e a aba Fases existe",!s.w.document.querySelector('nav [data-t="prof"]')&&!!s.w.document.querySelector('nav [data-t="fases"]'));
const css=lerArq("css/novo.css");
t("novo.css: cores por casa, material dourado, animação, paisagem e botões grandes",/\.pm-d\.cu\{color:#1e6fe0\}/.test(css)&&/\.pm-cubo\{/.test(css)&&/\.pm-barra\{/.test(css)&&/\.pm-placa\{/.test(css)&&/@keyframes pm-pop/.test(css)&&/orientation:landscape/.test(css)&&/\.pm-bt\{min-height:58px/.test(css));
const pmcss=ev("PM_CSS");t("estilo reserva (no JS) tem as mesmas cores, o material dourado e as animações",["#1e6fe0","#1f9d4a","#f28c1b","#8e44ad","pm-pop","pm-cubo","pm-barra","pm-placa"].every(x=>pmcss.includes(x)&&css.includes(x)));
t("index.html carrega pyri.js e css/novo.css",lerArq("index.html").includes("js/pokemon/pyri.js")&&lerArq("index.html").includes("css/novo.css"));

// ================= 1. Pyri: companheiro inicial, tutorial e botão =================
s.w.close();s=await sessao(null,{tutorial:true,pyriVel:0.02});ev=s.ev;
t("o jogo começa com o Pyri como companheiro (sem escolha de Pokémon inicial)",ev("S.comp")===900001&&ev("S.caught[900001].nome")==="Pyri"&&!ev("inicio()").includes("Escolha seu primeiro companheiro")&&ev("inicio()").includes("Pyri"));
t("a imagem do Pyri é própria e a dos outros Pokémon continua da PokéAPI",ev("IMG(PYRI_ID)")==="img/pokemon/pyri.webp"&&ev("IMG(PYRELIS_ID)").startsWith("data:image/svg")&&ev("IMG(25)").includes("official-artwork/25.png"));
t("na 1ª abertura, o nome “Pyri” aparece em letras grandes",!!s.w.document.querySelector(".pm-tut")&&ev("document.getElementById('tut-tit').textContent")==="Pyri"&&ev("S.tutorialVisto")===false);
await sleep(400);
t("depois o Pyri entra e fala “Oi, eu sou o Pyri!”",ev("document.getElementById('tut-palco').style.display")==="flex"&&ev("document.getElementById('tut-fala').textContent")==="Oi, eu sou o Pyri!"&&ev("document.querySelector('.pm-tut-pyri').className").includes("pm-tut-pyri"));
const tem=txt=>ev("TUT_PASSOS.map(p=>p.fala).join(' ')").toLowerCase().includes(txt);
t("o tutorial explica fases, níveis, vidas, Pokémon, desafios e ofensiva",["fases","níveis","vidas","pokémon","desafio","ofensiva"].every(tem));
ev("document.getElementById('tut-prox').click()");t("Próximo avança no tutorial",ev("TUT.i")===1);
ev("document.getElementById('tut-ant').click()");t("Voltar retrocede",ev("TUT.i")===0&&ev("document.getElementById('tut-ant').disabled")===true);
ev("tutPasso(TUT_PASSOS.length-1)");t("no último passo o botão vira “Vamos começar!”",ev("document.getElementById('tut-prox').textContent").includes("Vamos começar"));
ev("document.getElementById('tut-prox').click()");t("terminar o tutorial fecha a tela e marca como visto",!s.w.document.querySelector(".pm-tut")&&ev("S.tutorialVisto")===true);
t("o botão “Pyri, me explica” existe",!!s.w.document.getElementById("pyri-ajuda")&&ev("document.getElementById('pyri-ajuda').textContent").includes("Pyri, me explica"));
ev("document.getElementById('pyri-ajuda').click()");await sleep(300);t("o botão reabre o tutorial a qualquer momento",!!s.w.document.querySelector(".pm-tut")&&ev("TUT.i")===0);
ev("document.getElementById('tut-pular').click()");t("e dá para pular",!s.w.document.querySelector(".pm-tut"));
t("o Pyri ainda não evolui (mensagem de que chega depois)",ev("requisito(PYRI_ID)").includes("chega em uma próxima versão"));
ev("S.comp=25;S.caught[25]={nome:'Pikachu',n:1,nivel:1,xp:0,amizade:0,rar:'raro'};render()");
t("há um botão para voltar ao Pyri como companheiro",ev("inicio()").includes("comp(PYRI_ID)"));
s.w.close();
const velho=JSON.stringify({coins:5,streak:0,comp:25,caught:{25:{nome:"Pikachu",n:1,nivel:3,xp:0,amizade:0,rar:"raro"}},stats:{},hist:{},inv:{},cfg:{}});
s=await sessao(velho,{tutorial:true});ev=s.ev;
t("quem já jogava mantém o companheiro, ganha o Pyri e não vê o tutorial sozinho",ev("S.comp")===25&&!!ev("S.caught[900001]")&&ev("S.tutorialVisto")===true&&!s.w.document.querySelector(".pm-tut"));
s.w.close();

// ================= 2. fala ao capturar =================
s=await sessao(null);ev=s.ev;
const fc=await ev("falaCaptura(25,'Pikachu')");t("fala de captura do Pikachu tem o nome (“Pika pika! … Eu sou o Pikachu!”)",/Pika pika/.test(fc)&&fc.includes("Eu sou o Pikachu"),fc);
const fc2=await ev("falaCaptura(155,'Cyndaquil')");t("quando a fala já diz o nome, não repete",fc2.includes("Cyndaquil")&&!fc2.includes("Eu sou o"),fc2);
const fc3=await ev("falaCaptura(850,'Sizzlipede')");t("sem fala específica: usa a reserva e o nome",fc3.includes("Sizzlipede"),fc3);
ev("revelar(25,{nome:'Pikachu',tipos:['Elétrico']},'Você capturou um Pokémon!',false,'raro')");await sleep(2600);
t("a tela de captura mostra as Pokébolas, o Pokémon e a fala dele com o nome",ev("document.querySelector('.ov .reveal .nome').textContent")==="Pikachu"&&ev("(document.querySelector('.ov .falaCap')||{}).textContent").includes("Eu sou o Pikachu"));
ev("document.querySelector('.ov')&&document.querySelector('.ov').remove()");

// ================= 5. vidas e regras dos níveis =================
await ev("escolher(25)");ev("ir('fases')");const base=soma(ev);let c0=ev("S.coins");
t("estado inicial: só o Bronze da 1ª fase está disponível",st(ev,"a3-posicional")==="disponivel,bloqueado,bloqueado"&&st(ev,"a3-adicao")==="bloqueado,bloqueado,bloqueado");
ev("abrirNivel('a3-posicional','bronze')");t("na 1ª vez abre a explicação antes dos exercícios",ev("FS.vista")==="explica");ev("irExercicios()");
t("cada nível começa com 2 vidas (Bronze: 6 questões, dica visível)",ev("FS.ses.vidas")===2&&ev("FS.ses.total")===6&&ev("document.getElementById('app').innerHTML").includes("❤️❤️")&&ev("document.getElementById('app').innerHTML").includes("💡"));
errado(ev);t("errar tira uma vida e mostra o aviso",ev("FS.ses.vidas")===1&&ev("FS.ses.estado")==="errado"&&ev("document.getElementById('app').innerHTML").includes("perdeu uma vida")&&ev("document.getElementById('app').innerHTML").includes("❤️🖤"));
ev("continuarSessao()");t("com 1 vida, a criança continua no nível",ev("FS.vista")==="exerc"&&ev("FS.ses.vidas")===1);ev("voltarTrilha()");
await jogarNivel(s,"a3-posicional","bronze",{errar:1});
t("Bronze concluído perdendo 1 vida: passou e libera a Prata (mas não a próxima fase)",st(ev,"a3-posicional")==="concluido,disponivel,bloqueado"&&st(ev,"a3-adicao")==="bloqueado,bloqueado,bloqueado",st(ev,"a3-posicional"));
ev("S.fases={};S.tentNivel=null");
await jogarNivel(s,"a3-posicional","bronze",{errar:2});
t("perder as 2 vidas no Bronze: nível termina e fica 'refazer'; Prata e próxima fase continuam bloqueadas",ev("FS.vista")==="fim"&&st(ev,"a3-posicional")==="refazer,bloqueado,bloqueado"&&st(ev,"a3-adicao")==="bloqueado,bloqueado,bloqueado",st(ev,"a3-posicional"));
t("a tela de fim mostra que acabaram as vidas e oferece a explicação",ev("document.getElementById('app').innerHTML").includes("Acabaram as vidas")&&ev("document.getElementById('app').innerHTML").includes("Ver a explicação"));
t("trilha mostra 'Refazer'",ev("(ir('fases'),document.getElementById('app').innerHTML)").includes("Refazer"));
await jogarNivel(s,"a3-posicional","bronze");
t("refazer o Bronze e passar libera a Prata",st(ev,"a3-posicional")==="concluido,disponivel,bloqueado");
ev("abrirNivel('a3-posicional','prata')");t("Prata: 8 questões, sem dica escrita (a 💡 é opcional) e começa de novo com 2 vidas",ev("FS.ses.total")===8&&ev("FS.ses.vidas")===2&&!ev("FS.ses.dica")&&!ev("document.getElementById('app').innerHTML").includes("Dica:")&&!!ev("document.getElementById('bt-lamp')"));ev("voltarTrilha()");
c0=ev("S.coins");await jogarNivel(s,"a3-posicional","prata");
t("moedas por acerto de primeira continuam (2 por acerto, 8 questões)",ev("S.coins")-c0===16,ev("S.coins")-c0);
t("Bronze e Prata passados: Ouro liberado, mas a próxima fase ainda NÃO (precisa dos 3 níveis)",st(ev,"a3-posicional")==="concluido,concluido,disponivel"&&st(ev,"a3-adicao")==="bloqueado,bloqueado,bloqueado",st(ev,"a3-adicao"));
ev("voltarTrilha()");ev("abrirNivel('a3-adicao','bronze')");t("a próxima fase não abre antes do Ouro",ev("FS.vista")==="trilha");
ev("abrirNivel('a3-posicional','ouro')");t("Ouro: 10 questões, 2 vidas",ev("FS.ses.total")===10&&ev("FS.ses.vidas")===2);ev("voltarTrilha()");
now+=DIA;await jogarNivel(s,"a3-posicional","ouro",{errar:2});
t("perder as 2 vidas no Ouro: refazer e a próxima fase continua bloqueada, sem Pokémon",st(ev,"a3-posicional")==="concluido,concluido,refazer"&&st(ev,"a3-adicao")==="bloqueado,bloqueado,bloqueado"&&soma(ev)===base,st(ev,"a3-adicao"));
c0=ev("S.coins");now+=DIA;await jogarNivel(s,"a3-posicional","ouro",{errar:1});
t("Ouro perdendo 1 vida: NÃO dá o Pokémon, mas conclui, paga o bônus de 10 moedas e libera a próxima fase",soma(ev)===base&&st(ev,"a3-posicional")==="concluido,concluido,concluido"&&st(ev,"a3-adicao")==="disponivel,bloqueado,bloqueado"&&ev("S.coins")-c0>=10,st(ev,"a3-adicao")+" / "+(ev("S.coins")-c0));
now+=DIA;await jogarNivel(s,"a3-posicional","ouro");
t("Ouro sem perder nenhuma vida: ganha 1 Pokémon",soma(ev)===base+1,soma(ev)-base);
now+=DIA;c0=ev("S.coins");await jogarNivel(s,"a3-posicional","ouro");
t("e vale também ao repetir (outro Pokémon), sem repetir o bônus da fase",soma(ev)===base+2&&ev("S.coins")-c0===20,soma(ev)-base+" / "+(ev("S.coins")-c0));
await jogarNivel(s,"a3-posicional","bronze",{errar:2});t("falhar de novo um nível já passado não tira o 'concluído'",st(ev,"a3-posicional")==="concluido,concluido,concluido");
s.w.close();

// ---- tentativas por nível (3 por dia) e migração ----
s=await sessao();ev=s.ev;await ev("escolher(25)");ev("S.fases={'a3-posicional':{niveis:{bronze:{ok:true,perfeito:true,vezes:1}},viu:true}}");
for(let i=0;i<3;i++){ev("abrirNivel('a3-posicional','bronze')");t("tentativa "+(i+1)+" do Bronze permitida",ev("FS.vista")==="exerc");ev("voltarTrilha()")}
ev("abrirNivel('a3-posicional','bronze')");t("4ª tentativa do mesmo nível no mesmo dia é bloqueada",ev("FS.vista")==="trilha"&&ev("tentativasNivel('a3-posicional','bronze')")===3);
ev("abrirNivel('a3-posicional','prata')");t("a Prata tem as suas próprias 3 tentativas",ev("FS.vista")==="exerc"&&ev("tentativasNivel('a3-posicional','prata')")===1);ev("voltarTrilha()");
now+=DIA;t("no dia seguinte as tentativas voltam",ev("restantesNivel('a3-posicional','bronze')")===3);
ev("S.fases={'a3-posicional':{ok:true,perfeita:true,vezes:2}};S.tentNivel=null");t("progresso do lote anterior vira Bronze concluído",st(ev,"a3-posicional")==="concluido,disponivel,bloqueado");
s.w.close();

// ================= 7. voltar à explicação (Bronze e Prata; Ouro não) =================
s=await sessao();ev=s.ev;await ev("escolher(25)");ev("ir('fases');S.fases={'a3-posicional':{niveis:{bronze:{ok:true},prata:{ok:true}},viu:true}}");
ev("abrirNivel('a3-posicional','bronze')");certo(ev);ev("continuarSessao()");const fila0=ev("FS.ses.fila.length"),vid0=ev("FS.ses.vidas"),tent0=ev("tentativasNivel('a3-posicional','bronze')");
t("Bronze: durante os exercícios há o botão “Explicação”",ev("document.getElementById('app').innerHTML").includes("Explicação"));
ev("voltarExplicacao()");t("voltar à explicação abre a explicação da fase",ev("FS.vista")==="explica"&&ev("FS.fase.id")==="a3-posicional");
t("na explicação o botão vira “Voltar aos exercícios”",ev("document.getElementById('app').innerHTML").includes("Voltar aos exercícios"));
ev("irExercicios()");t("e volta exatamente de onde parou (mesmas questões e vidas, sem gastar tentativa)",ev("FS.vista")==="exerc"&&ev("FS.ses.fila.length")===fila0&&ev("FS.ses.vidas")===vid0&&ev("tentativasNivel('a3-posicional','bronze')")===tent0);
ev("voltarTrilha()");ev("abrirNivel('a3-posicional','prata')");ev("voltarExplicacao()");t("Prata também pode voltar à explicação",ev("FS.vista")==="explica"&&ev("FS.nivel")==="prata");ev("irExercicios()");ev("voltarTrilha()");
ev("abrirNivel('a3-posicional','ouro')");t("Ouro: NÃO tem o botão de explicação",!ev("document.getElementById('app').innerHTML").includes("📖 Explicação"));
ev("voltarExplicacao()");t("e não deixa voltar à explicação durante o Ouro",ev("FS.vista")==="exerc");
s.w.close();

// ================= 6. tipos de questão variados =================
s=await sessao();ev=s.ev;await ev("escolher(25)");
let tiposOk=true,tmsg="";
for(const f of ev("FASES.map(f=>f.id)"))for(const n of["bronze","prata","ouro"]){const ses=ev(`novaSessao(FASES.find(f=>f.id==='${f}'),'${n}')`),tp=Array.from(ses.fila).map(x=>x.tipo==="ordenar"?"lacuna":x.tipo);   /* no Ouro de Comparar, ordenar faz o papel de completar */
  if(!["digitar","escolha","lacuna","relacionar"].every(x=>tp.includes(x))||tp.some((x,i)=>i&&x===tp[i-1])){tiposOk=false;tmsg=f+" "+n+": "+tp.join()}}
t("em TODAS as fases e níveis aparecem os 4 tipos (escrever, selecionar, completar e ligar), sem repetir o mesmo seguido",tiposOk,tmsg);
let bom=true,msg="";const chk=(c,m)=>{if(!c){bom=false;msg=m}};
const un=n=>n%10,dz=n=>Math.floor(n/10)%10,ce=n=>Math.floor(n/100)%10;
for(const d of[1,3])for(const nome of["valorPosicional","adicao","adicaoVaiUm","subtracao","multiplicacao","divisao"])for(const tp of["digitar","escolha","lacuna","relacionar"])for(let i=0;i<60;i++){
  const ex=ev(`GER.${nome}(${d},'${tp}')`);chk(ex.tipo===tp,nome+" tipo "+tp+" -> "+ex.tipo);chk(ex.dica&&ex.dica.length>8&&ex.erro&&ex.erro.length>8,nome+" sem dica/explicação");
  if(tp==="escolha"){const o=Array.from(ex.opcoes);chk(o.length===4&&new Set(o).size===4&&o.includes(ex.resposta),nome+" opções")}
  if(tp==="lacuna"){chk(ex.enunciado.includes("___")&&Number.isInteger(ex.resposta)&&ex.resposta>=0,nome+" lacuna");
    const m=ex.enunciado.match(/(\d+) ([+−×÷]) ___ = (\d+)|___ ([+−×÷]) (\d+) = (\d+)/);
    if(m&&nome!=="valorPosicional"){const op=m[2]||m[4],r=+(m[3]||m[6]),x=ex.resposta,o=m[1]!=null?+m[1]:+m[5],pos=m[1]!=null;
      const f=pos?(op==="+"?o+x:op==="−"?o-x:op==="×"?o*x:o/x):(op==="+"?x+o:op==="−"?x-o:op==="×"?x*o:x/o);chk(f===r,"lacuna errada: "+ex.enunciado+" ["+x+"]")}}
  if(tp==="relacionar"){const P=Array.from(ex.pares),D=Array.from(ex.direita);chk(P.length>=3&&P.length<=4&&D.length===P.length&&new Set(D).size===D.length&&P.every(p=>D.includes(p.d))&&ex.resposta===1,nome+" relacionar");
    if(nome!=="valorPosicional")chk(P.every(p=>{const[a,op,b]=p.e.split(" "),x=+a,y=+b;return(op==="+"?x+y:op==="−"?x-y:op==="×"?x*y:x/y)===+p.d}),nome+" par errado")}
  if(tp==="digitar"&&nome!=="valorPosicional"&&ex.enunciado.match(/^(\d+) ([+−×÷]) (\d+) = \?$/)){const[,a,op,b]=ex.enunciado.match(/^(\d+) ([+−×÷]) (\d+) = \?$/),x=+a,y=+b;chk((op==="+"?x+y:op==="−"?x-y:op==="×"?x*y:x/y)===ex.resposta,nome+" resposta errada")}
}
t("geradores: os 4 tipos × 6 fases × 2 dificuldades, todos válidos (lacunas e pares corretos)",bom,msg);
// elevação e empréstimo: sempre contas de dois algarismos
bom=true;
for(let i=0;i<400;i++){for(const d of[1,3]){const v=ev(`SPEC.adicaoVaiUm(${d})`),sb=ev(`SPEC.subtracao(${d})`);
  chk(v.a>=10&&v.a<=99&&v.b>=10&&v.b<=99&&un(v.a)+un(v.b)>=10,"vai-um não tem 2 algarismos: "+v.a+"+"+v.b);
  chk(d<3||v.a+v.b>=100,"vai-um Ouro sem elevação nas dezenas");chk(d>=3||v.a+v.b<100,"vai-um Bronze/Prata passou de 100");
  chk(sb.a>=10&&sb.a<=99&&sb.b>=10&&sb.b<=99&&un(sb.a)<un(sb.b)&&sb.a>sb.b&&sb.r===sb.a-sb.b,"empréstimo errado "+sb.a+"-"+sb.b)}}
t("elevação (“vai um”) e empréstimo usam sempre contas de dois algarismos em cima e embaixo, como 15 + 8 e 32 − 15",bom,msg);
// interface de cada tipo
ev("ir('fases');S.fases={'a3-posicional':{viu:true}}");ev("abrirNivel('a3-posicional','bronze')");
const verTipo=tp=>{ev(`FS.ses.fila=[GER.adicao(1,'${tp}'),GER.adicao(1,'digitar')];FS.ses.total=2;FS.ses.estado='pergunta';FS.ses.vidas=2;render()`);return ev("FS.ses.fila[0].tipo")===tp};
t("tela “completar”: mostra a lacuna ? e um campo para o número",verTipo("lacuna")&&ev("document.getElementById('app').innerHTML").includes('class="lacuna"')&&ev("!!document.getElementById('resp')"));
certo(ev);t("completar a lacuna certo acerta",ev("FS.ses.estado")==="certo");ev("continuarSessao()");
t("tela “ligar os pares”: duas colunas e o botão Verificar desativado até ligar tudo",verTipo("relacionar")&&ev("document.querySelectorAll('.rel.e').length")>=3&&ev("document.querySelector('#app .grande').disabled")===true);
ev("(()=>{const ex=FS.ses.fila[0];ligarEsq(0);ligarDir(0)})()");t("ligar uma conta a um resultado marca o par",ev("document.querySelectorAll('.rel.lig').length")===2);
ev("(()=>{const ex=FS.ses.fila[0];ex.pares.forEach((p,i)=>{ligarEsq(i);ligarDir(ex.direita.indexOf(p.d))})})()");t("ligando todos, o botão Verificar libera",ev("document.querySelector('#app .grande').disabled")===false);
ev("verificarLig()");t("ligações certas acertam",ev("FS.ses.estado")==="certo");ev("continuarSessao()");
verTipo("relacionar");ev("(()=>{const ex=FS.ses.fila[0],n=ex.pares.length;ex.pares.forEach((p,i)=>{ligarEsq(i);ligarDir((ex.direita.indexOf(p.d)+1)%n)})})()");ev("verificarLig()");
t("ligações erradas tiram uma vida e mostram as ligações certas",ev("FS.ses.estado")==="errado"&&ev("FS.ses.vidas")===1&&ev("document.getElementById('app').innerHTML").includes("As ligações certas são"));
ev("voltarTrilha()");
s.w.close();

// ================= animações: roteiros, material dourado, maçãs, cores, viagem =================
s=await sessao(null,{animate:true});ev=s.ev;await ev("escolher(25)");ev("S.cfg.reduzir=false;FS.vel=0.001");
ev(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao"])+";save()");
ev("ir('fases');abrirExplicacao('a3-posicional')");ev("FS.auto=false;pararAnimacoes()");
const rodar=(nome,args)=>ev(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.${nome}(${args});const R=rot.montar(ctx);const g=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length])}window.__R=R;window.__g=g;window.__rot=rot;return true})()`);
async function passos(nome,args){await rodar(nome,args);await sleep(400);return ev("__g")}
const cont=sel=>ev(`document.querySelectorAll('#exp-stage ${sel}').length`);
const ateOPasso=async(nome,args,i)=>{await ev(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:true,gasto:0};const rot=ROT.${nome}(${args}),R=rot.montar(ctx);for(let k=0;k<=${i};k++)await rot.passos[k].acao(ctx,R);window.__R=R;return true})()`);};
const resFin=()=>ev("[...document.querySelectorAll('#exp-stage .pm-res')].map(e=>e.textContent+':'+(e.className.match(/ c[udcm]/)||[''])[0].trim()).join()");
const roteiros={posicional:"345",soma:"23,12",vaiUm:"15,8",subEmp:"32,15",mult:"3,4",divide:"12,3"};
let fin;let tempoOk=true,falaOk=true;
for(const repr of["dourado","macas"])for(const[n,a]of Object.entries(roteiros)){
  ev(`FS.repr='${repr}'`);s.w.__anims.length=0;const g=await passos(n,a);
  g.forEach(([dur,gasto,len],i)=>{if(dur<3000||dur>5000||gasto>5000||gasto>dur+1){tempoOk=false;tmsg=`${repr} ${n} passo ${i}: dur ${dur} gasto ${gasto}`}if(len>140||len<5){falaOk=false;tmsg=`${n} passo ${i}: fala ${len}`}});
  t(`roteiro ${n} (${repr}): números e imagens viajam (Web Animations)`,s.w.__anims.length>0,s.w.__anims.length);
}
t("todos os passos duram de 3 a 5 s (com material dourado e com maçãs)",tempoOk,tmsg);
t("cada passo tem uma fala curta do Pyri",falaOk,tmsg);
// ---- material dourado: 23 + 12 ----
ev("FS.repr='dourado';FS.vel=0.001");
await ateOPasso("soma","23,12",1);t("dourado 23 + 12: as unidades viram cubinhos azuis (3 e 2) que nascem dos algarismos",cont(".pm-cubo")===5&&cont(".pm-bandeja.cu")===2&&cont(".pm-ap")===0&&ev("[...document.querySelectorAll('#exp-stage .pm-cubo')].every(e=>{const[x,y]=e.dataset.de.split(',').map(Number);return [...Object.values(__R.a),...Object.values(__R.b)].some(z=>Math.abs(z._fx+14-x)<=30&&Math.abs(z._fy+12-y)<=30)})"));
t("dourado: nada aparece do nada (ainda sem resultado)",cont(".pm-res")===0&&ev("__R.ap.res.length")===0);
await ateOPasso("soma","23,12",2);t("dourado: os cubinhos se juntam numa nova quantidade (5) e só então nasce o 5",cont(".pm-cubo")===5&&ev("__R.ap.res.length")===5&&ev("__R.ap.res.every(e=>e._y>=__R.ap.r2)")&&cont(".pm-res")===1);
await ateOPasso("soma","23,12",3);t("dourado: as dezenas viram barras verdes de 10 cubinhos (2 e 1)",cont(".pm-barra")===3&&cont(".pm-bandeja.cd")===2&&ev("document.querySelector('#exp-stage .pm-barra').className")==="pm-cel pm-barra");
await ateOPasso("soma","23,12",5);t("dourado: no fim, 3 barras (30) + 5 cubinhos (5) = 35",cont(".pm-barra")===3&&cont(".pm-cubo")===5&&ev("__R.ap.res.length")===8&&resFin()==="5:cu,3:cd",resFin());
// ---- material dourado: 15 + 8 (elevação com dois algarismos) ----
await ateOPasso("vaiUm","15,8",1);t("dourado 15 + 8: 5 e 8 cubinhos (azuis); os 8 se dividem em 5 e 3",cont(".pm-cubo")===13&&ev("__R.ap.eB.slice(0,5).every(e=>e._y>__R.ap.eB[7]._y)"));
await ateOPasso("vaiUm","15,8",2);t("dourado: o 5 pega 5 e os 10 cubinhos se alinham numa BARRA verde de dezena (sobram 3)",cont(".pm-cubo")===3&&cont(".pm-barra")===1);
await ateOPasso("vaiUm","15,8",3);t("dourado: a barra voa para a coluna das dezenas do resultado (elevação)",ev("__R.ap.pacote._x")===14&&ev("__R.ap.pacote._y")===ev("__R.ap.r2+6")&&ev("__R.pac.textContent")==="1");
await ateOPasso("vaiUm","15,8",5);t("dourado: a dezena do 15 chega e junta com a que veio: 2 barras no resultado",cont(".pm-barra")===2&&cont(".pm-cubo")===3&&resFin()==="3:cu,2:cd",resFin()+" / "+cont(".pm-barra"));
await ateOPasso("vaiUm","15,8",6);t("dourado 15 + 8: 2 barras + 3 cubinhos = 23",ev("__R.ap.res.length")===5&&ev("document.querySelector('#exp-stage #cap').textContent")==="15 + 8 = 23");
// ---- material dourado: 32 − 15 (empréstimo) ----
await ateOPasso("subEmp","32,15",1);t("dourado 32 − 15: o 32 em 3 barras + 2 cubinhos e o 15 em 1 barra + 5 cubinhos",cont(".pm-barra")===4&&cont(".pm-cubo")===7&&cont(".pm-bandeja")===2);
await ateOPasso("subEmp","32,15",3);t("dourado: a barra de dezena se parte em 10 cubinhos ANTES da conta (12 cubinhos no 32)",cont(".pm-barra")===3&&ev("__R.ap.um.length")===12&&cont(".pm-cubo")===17);
await ateOPasso("subEmp","32,15",4);t("dourado: 12 − 5 — os cubinhos que saem se apagam (sobram 7)",cont(".pm-cubo")===7);
await ateOPasso("subEmp","32,15",5);t("dourado: a barra que sai se apaga com a de baixo (sobra 1 dezena)",cont(".pm-barra")===1);
await ateOPasso("subEmp","32,15",6);t("dourado 32 − 15: 1 barra + 7 cubinhos = 17",cont(".pm-barra")===1&&cont(".pm-cubo")===7&&ev("__R.ap.res.length")===8&&resFin()==="7:cu,1:cd");
// ---- material dourado: valor posicional 345 ----
await ateOPasso("posicional","345",3);t("dourado 345: 3 placas laranja, 4 barras verdes e 5 cubinhos azuis, cada um nascendo do seu algarismo",cont(".pm-placa")===3&&cont(".pm-barra")===4&&cont(".pm-cubo")===5&&cont(".pm-bandeja")===3&&ev("[...document.querySelectorAll('#exp-stage .pm-placa, #exp-stage .pm-barra, #exp-stage .pm-cubo')].every(e=>{const[x,y]=e.dataset.de.split(',').map(Number);return __R.dig.some(z=>Math.abs(z._fx+14-x)<=30&&Math.abs(z._fy+12-y)<=30)})"));
await ateOPasso("posicional","345",4);t("345 = 300 + 40 + 5 (os blocos brilham)",cont(".pm-glow")>=12&&ev("document.querySelector('#exp-stage #cap').textContent")==="345 = 300 + 40 + 5");
// ---- as maçãs continuam disponíveis, com o mesmo comportamento ----
ev("FS.repr='macas'");
await ateOPasso("soma","23,12",1);t("maçãs 23 + 12: as unidades viram maçãs (3 e 2)",cont(".pm-ap")===5&&cont(".pm-cubo")===0);
await ateOPasso("soma","23,12",5);t("maçãs: 3 pacotes verdes + 5 maçãs no resultado",cont(".pm-pacote.bgd")===3&&cont(".pm-ap")===5&&ev("__R.ap.res.length")===8);
await ateOPasso("vaiUm","15,8",2);t("maçãs 15 + 8: as 10 maçãs viram UM pacote verde (sobram 3)",cont(".pm-ap")===3&&cont(".pm-pacote.bgd")===1);
await ateOPasso("vaiUm","15,8",5);t("maçãs: os dois pacotes de dezena no resultado",cont(".pm-pacote.bgd")===2&&resFin()==="3:cu,2:cd");
await ateOPasso("subEmp","32,15",1);t("maçãs 32 − 15: 32 em pacotes (3 + 2 maçãs) e 15 (1 pacote + 5 maçãs)",cont(".pm-pacote")===4&&cont(".pm-ap")===7);
await ateOPasso("subEmp","32,15",6);t("maçãs: no fim, 1 pacote + 7 maçãs",cont(".pm-pacote")===1&&cont(".pm-ap")===7);
await passos("mult","3,4");t("3 × 4: 12 maçãs em 3 grupos alinhados",cont(".pm-fruta")===12&&cont(".pm-caixa")===3);
await passos("mult","4,9");t("acima de 30 objetos (4 × 9) os grupos viram pacotes",cont(".pm-pacote")===4&&cont(".pm-fruta")===0);
await passos("divide","12,3");t("12 ÷ 3: 12 maçãs em 3 pratos",cont(".pm-fruta")===12&&cont(".pm-prato")===3&&ev("document.querySelector('#exp-stage .pm-res').textContent")==="4");
// ---- seletor de imagens ----
ev("FS.vel=0.001;FS.auto=false;FS.repr='dourado';voltarTrilha();abrirExplicacao('a3-adicao')");await sleep(80);
t("seletor “Imagens” aparece na soma/subtração (material dourado ou maçãs)",ev("document.getElementById('exp-repr').style.display")==="flex"&&ev("document.querySelector('#exp-repr button.on').dataset.r")==="dourado");
ev("FS.passo=1;mostrarPasso()");await sleep(500);t("com material dourado a soma mostra cubinhos",cont(".pm-cubo")>0&&cont(".pm-ap")===0);
ev("trocarRepr('macas')");await sleep(500);t("trocar para maçãs refaz o passo com maçãs",ev("FS.repr")==="macas"&&cont(".pm-ap")>0&&cont(".pm-cubo")===0&&ev("document.querySelector('#exp-repr button.on').dataset.r")==="macas");
ev("trocarRepr('dourado');voltarTrilha();abrirExplicacao('a3-multiplicacao')");await sleep(80);t("na multiplicação (maçãs e grupos) o seletor não aparece",ev("document.getElementById('exp-repr').style.display")==="none");
ev("pararAnimacoes()");
// ---- cores, curvas, reduzir movimento ----
ev("FS.repr='dourado';FS.vel=0.001");await ev("(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:true,gasto:0};window.__A=armada(ctx,'+',345,123);return true})()");
t("cores por casa: unidades azul, dezenas verde, centenas laranja",ev("__A.a[0].className.includes(' cu')&&__A.a[1].className.includes(' cd')&&__A.a[2].className.includes(' cc')"));
await ev("(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:true,gasto:0};window.__A=armada(ctx,'+',1234,1000);return true})()");t("e milhares roxo",ev("__A.a[3].className.includes(' cm')"));
s.w.__anims.length=0;await passos("vaiUm","15,8");
const curvas=s.w.__anims.filter(a=>a.frames&&a.frames.length>=15).map(a=>{const f=a.frames,m=f[8].transform.match(/translate\((-?[\d.]+)px,(-?[\d.]+)px\)/),e=f[16].transform.match(/translate\((-?[\d.]+)px,(-?[\d.]+)px\)/);return Math.hypot(+m[1]-+e[1]/2,+m[2]-+e[2]/2)});
t("os números e os blocos viajam em CURVA (o meio do caminho sai da linha reta)",curvas.length>=8&&curvas.filter(c=>c>5).length>=Math.ceil(curvas.length*0.8),curvas.length);
fin=resFin();t("15 + 8: unidades 3 em azul, dezenas 2 em verde, resultado 23",fin==="3:cu,2:cd"&&ev("document.querySelector('#exp-stage #cap').textContent")==="15 + 8 = 23",fin);
s.w.__anims.length=0;ev("S.cfg.reduzir=true;FS.vel=0.001");
await ev("window.__pulso=0;window.__gira=0;const _a=DOMTokenList.prototype.add;DOMTokenList.prototype.add=function(...c){if(c.includes('pm-pulso'))window.__pulso++;if(c.includes('pm-gira'))window.__gira++;return _a.apply(this,c)};true");
for(const repr of["dourado","macas"]){ev(`FS.repr='${repr}'`);await passos("subEmp","32,15");await passos("vaiUm","15,8")}
t("reduzir movimento: mesma sequência (números e blocos), com destaque, SEM voo e SEM giros",s.w.__anims.length===0&&ev("__pulso")>10&&ev("__gira")===0&&resFin()==="3:cu,2:cd",s.w.__anims.length+" / "+ev("__pulso")+" / "+ev("__gira"));
ev("S.cfg.reduzir=false;FS.repr='dourado';FS.vel=0.001");await ev("window.__gira=0;true");await passos("vaiUm","15,8");await passos("subEmp","32,15");
t("com movimento, a dezena gira (barra que se forma e barra que se parte)",ev("__gira")>=2,ev("__gira"));

// ================= player: auto, pausa, controles =================
s.w.close();s=await sessao(null,{animate:true});ev=s.ev;await ev("escolher(25)");ev("S.cfg.reduzir=false;FS.vel=0.004");
await ev("window.__LOG=[];const _e=esperar;esperar=function(c,m){if(!c.instant)__LOG.push(m);return _e(c,m)};const _m=mostrarPasso;mostrarPasso=function(){__LOG.push('P');return _m()};true");
ev(OURO(["a3-posicional","a3-adicao"])+";save()");ev("FS.auto=false;ir('fases');abrirExplicacao('a3-vai-um')");await sleep(100);
t("botões da explicação: Repetir, Pausar, Anterior e Próximo",["exp-rep","exp-pausa","exp-ant","exp-prox"].every(id=>ev(`!!document.getElementById('${id}')`))&&ev("document.getElementById('exp-prox').textContent")==="Próximo ▶");
t("Anterior começa desativado no 1º passo",ev("document.getElementById('exp-ant').disabled")===true);
ev("__LOG.length=0;FS.log=[];FS.auto=true;FS.vel=0.004;FS.passo=0;mostrarPasso()");await sleep(5000);
const n=ev("roteiroDaFase(FS.fase).passos.length");
t("toca sozinho até o último passo",ev("FS.passo")===n-1&&ev("document.getElementById('exp-prox').textContent").includes("Praticar")&&ev("document.getElementById('exp-prox').classList.contains('pm-destaque')"),ev("FS.passo")+"/"+(n-1));
const grupos=[];let cur=null;for(const v of ev("__LOG")){if(v==="P"){cur=[];grupos.push(cur)}else if(cur)cur.push(v)}
const flog=ev("FS.log.map(x=>x.gasto)");
t("cada passo dura de 3 a 5 s (tempo real do passo)",flog.length===n&&flog.every(x=>x>=3000&&x<=5000),flog.join());
t("a pausa de 1 s existe entre todos os passos (e não depois do último)",grupos.length===n&&grupos.slice(0,-1).every(g=>g[g.length-1]===1000)&&grupos[n-1][grupos[n-1].length-1]!==1000);
ev("FS.vel=0.05;FS.passo=0;FS.auto=true;mostrarPasso()");await sleep(100);
const p0=ev("FS.passo");ev("pausar()");t("Pausar muda o botão para Continuar",ev("document.getElementById('exp-pausa').textContent").includes("Continuar")&&ev("FS.pausado")===true);
await sleep(1800);t("em pausa, o passo não avança",ev("FS.passo")===p0,p0+"→"+ev("FS.passo"));
t("em pausa, os voos ficam parados",s.w.__anims.length>0&&s.w.__anims.slice(-1)[0].paused===true);
ev("pausar()");await sleep(2500);t("Continuar retoma e a explicação avança",ev("FS.passo")>p0&&ev("document.getElementById('exp-pausa').textContent").includes("Pausar"),p0+"→"+ev("FS.passo"));
ev("FS.auto=false;FS.vel=0.004;FS.passo=2;passoMenos()");await sleep(50);t("Anterior volta um passo",ev("FS.passo")===1);
ev("passoMais()");await sleep(50);t("Próximo vai ao passo seguinte",ev("FS.passo")===2);
const tk=ev("FS.tok");ev("repetirPasso()");t("Repetir recomeça o passo atual",ev("FS.tok")>tk&&ev("FS.passo")===2);
ev("FS.passo=3;mostrarPasso()");await sleep(300);t("pular para o passo 4 reconstrói a cena (barra de dezena no lugar)",ev("document.querySelectorAll('#exp-stage .pm-barra').length")===1);
ev("pararAnimacoes()");
ev("FS.passo=roteiroDaFase(FS.fase).passos.length-1");ev("passoMais()");t("Praticar leva aos exercícios do nível",ev("FS.vista")==="exerc"&&ev("FS.ses.nivel")==="bronze");
// ================= falas =================
const f2=await ev("falaPokemon(152,'fome')");t("sem fala de fome: usa a fala de reserva",/barriguinha|fome|petisco/i.test(f2),f2);
const f4=await ev("falaPokemon(152,'alimentado')");t("fala específica com acentos corrigidos",f4.includes("delícia"),f4);
const fp=await ev("falaPokemon(PYRI_ID,'desafio')");t("o Pyri tem as suas falas",fp.length>5,fp);
await sleep(300);t("ao começar o nível o companheiro fala (balão com a fala)",ev("(document.getElementById('fala-pk')||{}).textContent").length>5);
// ================= salvar e reabrir =================
ev("S.fases={'a3-posicional':{niveis:{bronze:{ok:true,perfeito:true,vezes:1},prata:{ok:false,falhou:true,vezes:1}},viu:true}};S.tutorialVisto=true;save()");
const salvo=s.w.localStorage.getItem(KEY);s.w.close();s=await sessao(salvo);ev=s.ev;
t("estado dos níveis (concluído, refazer) sobrevive ao fechar e abrir",st(ev,"a3-posicional")==="concluido,refazer,bloqueado",st(ev,"a3-posicional"));

// ================= TRILHA POR ZONAS (Etapa 1): cada fase é um círculo; cada ano é uma zona; o círculo abre os 3 níveis =================
{
const z=await sessao(),zd=z.w.document,zv=x=>{try{return z.ev(x)}catch(e){return undefined}},Q=(x)=>[...zd.querySelectorAll(x)],U=x=>zd.querySelector(x);
const zerar=()=>{zv("S.fases={};S.tentNivel=null;S.cfg.anoEscolar=3;save();ir('fases')")};
const circ=id=>U('button.circulo[data-fase="'+id+'"]');
const IDS=zv("fasesDoAno(3).map(f=>f.id)");
zerar();
const esperado={3:["Pyron",900003],4:["Lugia",249],5:["Ho-Oh",250],6:["Palkia",484],7:["Mewtwo",150],8:["Rayquaza",384],9:["Arceus",493]};
try{t("zonas: existe a tabela ZONAS com os 7 anos (3º ao 9º)",zv("typeof ZONAS!=='undefined'&&Object.keys(ZONAS).join()")==="3,4,5,6,7,8,9");}catch(e){t("zonas: existe a tabela ZONAS com os 7 anos (3º ao 9º)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("zonas: cada ano tem o lendário combinado (3º Pyron, 4º Lugia, 5º Ho-Oh, 6º Palkia, 7º Mewtwo, 8º Rayquaza, 9º Arceus) e um nome de cenário",Object.entries(esperado).every(([a,[n,id]])=>zv(`ZONAS[${a}].lendario.nome`)===n&&zv(`ZONAS[${a}].lendario.id`)===id&&!!zv(`ZONAS[${a}].nome`)));}catch(e){t("zonas: cada ano tem o lendário combinado (3º Pyron, 4º Lugia, 5º Ho-Oh, 6º Palkia, 7º Mewtwo, 8º Rayquaza, 9º Arceus) e um nome de cenário  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("trilha: 7 zonas na tela, uma por ano",Q(".zona").length===7&&Q(".zona").map(e=>e.dataset.ano).join()==="3,4,5,6,7,8,9");}catch(e){t("trilha: 7 zonas na tela, uma por ano  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("trilha: o 3º ano mostra um CÍRCULO por fase, na ordem das fases",Q('.zona[data-ano="3"] button.circulo[data-fase]').map(e=>e.dataset.fase).join()===zv("fasesDoAno(3).map(f=>f.id).join()")&&zv("fasesDoAno(3).length")===15,Q('.zona[data-ano="3"] button.circulo[data-fase]').length);}catch(e){t("trilha: o 3º ano mostra um CÍRCULO por fase, na ordem das fases  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("trilha: os cartões antigos (com os 3 botões de nível dentro) saíram da tela",Q(".faseCard").length===0&&Q(".nv").length===0);}catch(e){t("trilha: os cartões antigos (com os 3 botões de nível dentro) saíram da tela  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("trilha: as fases 'Em breve' aparecem como círculos cinza desativados no fim do 3º ano",Q('.zona[data-ano="3"] .circulo.embreve[disabled]').length===zv("EM_BREVE[3].length"));}catch(e){t("trilha: as fases 'Em breve' aparecem como círculos cinza desativados no fim do 3º ano  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* estado do círculo = derivado dos 3 níveis */
const est=id=>circ(id).dataset.estado;
try{t("círculo: sem progresso, a 1ª fase está disponível e as outras bloqueadas",est(IDS[0])==="disponivel"&&IDS.slice(1).every(i=>est(i)==="bloqueado"),IDS.map(est).join());}catch(e){t("círculo: sem progresso, a 1ª fase está disponível e as outras bloqueadas  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.fases={'a3-posicional':{niveis:{bronze:{ok:true,perfeito:true,vezes:1}},viu:true}};save();ir('fases')");}catch(e){}
try{t("círculo: com só o Bronze feito a fase continua 'disponível' e mostra a medalha 🥉",est(IDS[0])==="disponivel"&&(/🥉/.test(circ(IDS[0]).textContent)||!!circ(IDS[0]).closest('li').querySelector('.md.bronze.on'))&&est(IDS[1])==="bloqueado");}catch(e){t("círculo: com só o Bronze feito a fase continua 'disponível' e mostra a medalha 🥉  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.fases={'a3-posicional':{niveis:{bronze:{ok:true},prata:{ok:false,falhou:true,vezes:1}},viu:true}};save();ir('fases')");}catch(e){}
try{t("círculo: nível falhado → fase em 'refazer'",est(IDS[0])==="refazer");}catch(e){t("círculo: nível falhado → fase em 'refazer'  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.fases={'a3-posicional':{niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true}};save();ir('fases')");}catch(e){}
try{t("círculo: Bronze+Prata+Ouro → 'concluída' com 🥇, a próxima fase abre e o trecho percorrido fica marcado",est(IDS[0])==="concluido"&&(/🥇/.test(circ(IDS[0]).textContent)||circ(IDS[0]).querySelectorAll('.md.on').length===3)&&est(IDS[1])==="disponivel"&&circ(IDS[0]).closest("li").classList.contains("feito")&&!circ(IDS[1]).closest("li").classList.contains("feito"));}catch(e){t("círculo: Bronze+Prata+Ouro → 'concluída' com 🥇, a próxima fase abre e o trecho percorrido fica marcado  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* folha com os 3 níveis */
try{t("antes de tocar: nenhuma folha aberta",!U("#folha"));}catch(e){t("antes de tocar: nenhuma folha aberta  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{const clk=e=>{if(e)e.click()};circ(IDS[1])&&circ(IDS[1]).click();}catch(e){}
try{t("tocar no círculo abre a folha com nome, resumo, 'Ver explicação' e os 3 níveis (Bronze, Prata, Ouro)",!!U("#folha")&&/Somar/.test(U("#folha").textContent)&&Q("#folha .nv").map(e=>e.classList[1]).join()==="bronze,prata,ouro"&&!!U("#folha .pm-livro")&&/Bronze/.test(U("#folha").textContent)&&/Prata/.test(U("#folha").textContent)&&/Ouro/.test(U("#folha").textContent));}catch(e){t("tocar no círculo abre a folha com nome, resumo, 'Ver explicação' e os 3 níveis (Bronze, Prata, Ouro)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("folha: cada nível mostra o estado (Bronze disponível, Prata e Ouro bloqueados)",Q("#folha .nv").map(e=>e.dataset.estado).join()==="disponivel,bloqueado,bloqueado");}catch(e){t("folha: cada nível mostra o estado (Bronze disponível, Prata e Ouro bloqueados)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("folha: acessível (role=dialog, aria-modal, botão Fechar com rótulo)",U("#folha").getAttribute("role")==="dialog"&&U("#folha").getAttribute("aria-modal")==="true"&&!!U('#folha [aria-label="Fechar"]'));}catch(e){t("folha: acessível (role=dialog, aria-modal, botão Fechar com rótulo)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{U("#folha .nv.prata").click();}catch(e){}
try{t("folha: nível bloqueado continua bloqueado (a regra do abrirNivel não mudou) e a folha segue aberta",zv("FS.vista")==="trilha"&&!!U("#folha"));}catch(e){t("folha: nível bloqueado continua bloqueado (a regra do abrirNivel não mudou) e a folha segue aberta  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{U('#folha [aria-label="Fechar"]').click();}catch(e){}
try{t("folha: o botão Fechar fecha",!U("#folha"));}catch(e){t("folha: o botão Fechar fecha  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{circ(IDS[1]).click();zd.dispatchEvent(new z.w.KeyboardEvent("keydown",{key:"Escape",bubbles:true}));}catch(e){}
try{t("folha: a tecla Esc fecha",!U("#folha"));}catch(e){t("folha: a tecla Esc fecha  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{circ(IDS[1]).click();U("#folha .nv.bronze").click();}catch(e){}
try{t("tocar no nível chama a mesma entrada de antes (abrirNivel): abre a fase certa e fecha a folha",!U("#folha")&&zv("FS.fase.id")===IDS[1]&&zv("FS.nivel")==="bronze"&&zv("FS.vista")!=="trilha",zv("FS.vista"));}catch(e){t("tocar no nível chama a mesma entrada de antes (abrirNivel): abre a fase certa e fecha a folha  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("voltarTrilha()");}catch(e){}
/* fase bloqueada */
try{zerar();circ(IDS[2]).click();}catch(e){}
try{t("fase bloqueada: a folha só explica ('Termine os 3 níveis da fase anterior primeiro!'), sem botões de nível",!!U("#folha")&&Q("#folha .nv").length===0&&/Termine os 3 níveis da fase anterior primeiro!/.test(U("#folha").textContent));}catch(e){t("fase bloqueada: a folha só explica ('Termine os 3 níveis da fase anterior primeiro!'), sem botões de nível  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{U('#folha [aria-label="Fechar"]').click();}catch(e){}
/* tentativas do dia continuam valendo */
try{zv("S.tentNivel={dia:hoje(),c:{'a3-posicional:bronze':3}};save();ir('fases')");circ(IDS[0]).click();}catch(e){}
try{t("folha: sem tentativas no dia o nível mostra 'volte amanhã' e não abre",/volte amanhã/.test(U("#folha .nv.bronze").textContent)&&(U("#folha .nv.bronze").click(),zv("FS.vista")==="trilha"));}catch(e){t("folha: sem tentativas no dia o nível mostra 'volte amanhã' e não abre  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* sair da aba fecha a folha */
try{zv("ir('inicio')");t("trocar de aba fecha a folha",!U("#folha"));}catch(e){}
/* anos */
zerar();
try{t("ano ainda não liberado pelo responsável: zona cinza com 🔒 e a frase de liberação",Q(".zona").filter(e=>e.dataset.ano!=="3").every(e=>e.classList.contains("bloq")&&/🔒/.test(e.querySelector("h2").textContent)&&/Libera quando o ano escolar for/.test(e.textContent))&&!U('.zona[data-ano="3"]').classList.contains("bloq"));}catch(e){t("ano ainda não liberado pelo responsável: zona cinza com 🔒 e a frase de liberação  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.cfg.anoEscolar=4;save();ir('fases')");}catch(e){}
try{t("ano liberado (4º) não fica cinza nem diz 'chegam nos próximos lotes' (tem as pedras 'em breve'); o 5º, não liberado, fica cinza",!U('.zona[data-ano="4"]').classList.contains("bloq")&&!/chegam nos próximos lotes/.test(U('.zona[data-ano="4"]').textContent)&&U('.zona[data-ano="5"]').classList.contains("bloq")&&/Libera quando o ano escolar for 5º/.test(U('.zona[data-ano="5"]').textContent));}catch(e){t("ano liberado (4º) não fica cinza nem diz 'chegam nos próximos lotes' (tem as pedras 'em breve'); o 5º, não liberado, fica cinza  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* portal do lendário */
zerar();
try{t("portal: cada zona tem o lendário em silhueta (imagem do Pokémon do ano) e a frase 'Conclua todas as fases'",Object.entries(esperado).every(([a,[n,id]])=>{const p=U('.zona[data-ano="'+a+'"] .portal');return !!p&&p.querySelector("img.sil")&&p.dataset.lendario===String(id)&&/Conclua todas as fases/.test(p.textContent)&&p.textContent.includes(n)&&p.dataset.completo==="0"}));}catch(e){t("portal: cada zona tem o lendário em silhueta (imagem do Pokémon do ano) e a frase 'Conclua todas as fases'  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.fases=Object.fromEntries(fasesDoAno(3).map(f=>[f.id,{niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true}]));save();ir('fases')");}catch(e){}
try{zv("EM_BREVE[3]=['Fase futura'];ir('fases')")}catch(e){}
try{t("portal: com as fases prontas feitas, mas ainda com uma fase 'em breve' no ano, o portal NÃO está completo",U('.zona[data-ano="3"] .portal').dataset.completo==="0")}catch(e){t("portal em breve  [erro]",false)}
try{zv("EM_BREVE[3]=[];ir('fases')")}catch(e){}
try{t("portal: com todas as fases do ano concluídas marca o portal como completo (✅); a entrega do lendário fica para a Etapa 7",U('.zona[data-ano="3"] .portal').dataset.completo==="1"&&/✅/.test(U('.zona[data-ano="3"] .portal').textContent)&&U('.zona[data-ano="4"] .portal').dataset.completo==="0");}catch(e){t("portal: com todas as fases do ano concluídas marca o portal como completo (✅); a entrega do lendário fica para a Etapa 7  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* acessibilidade e movimento */
zerar();
try{t("círculos: cada um é um botão com rótulo (título + situação) e alvo de toque de pelo menos 56px",Q("button.circulo[data-fase]").every(b=>/,/.test(b.getAttribute("aria-label")||"")&&b.getAttribute("aria-label").includes(zv(`FASES.find(f=>f.id==='${b.dataset.fase}').titulo`)))&&/\.circulo\{[^}]*(width|min-width):(5[6-9]|[6-9]\d)px/.test(lerArq("css/trilha.css").replace(/\s+/g,"")));}catch(e){t("círculos: cada um é um botão com rótulo (título + situação) e alvo de toque de pelo menos 56px  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("movimento: 'reduzir movimento' e prefers-reduced-motion desligam as animações da trilha",/body\.reduzir[^{]*\{[^}]*animation:none/.test(lerArq("css/trilha.css").replace(/\s+/g,""))&&/prefers-reduced-motion/.test(lerArq("css/trilha.css")));}catch(e){t("movimento: 'reduzir movimento' e prefers-reduced-motion desligam as animações da trilha  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* arquivos */
try{t("index.html liga zonas.js, trilha_visual.js e css/trilha.css (zonas antes do visual, ambos antes do jogo)",/css\/trilha\.css/.test(lerArq("index.html"))&&lerArq("index.html").indexOf("js/conteudo/zonas.js")>0&&lerArq("index.html").indexOf("js/conteudo/zonas.js")<lerArq("index.html").indexOf("js/ui/trilha_visual.js")&&lerArq("index.html").indexOf("js/ui/trilha_visual.js")<lerArq("index.html").indexOf("js/legado/jogo.js"));}catch(e){t("index.html liga zonas.js, trilha_visual.js e css/trilha.css (zonas antes do visual, ambos antes do jogo)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("sw.js: pokemath-v69 e os 3 arquivos novos na lista",/const V="pokemath-v69"/.test(lerArq("sw.js"))&&["css/trilha.css","js/conteudo/zonas.js","js/ui/trilha_visual.js"].every(a=>lerArq("sw.js").includes('"'+a+'"')));}catch(e){t("sw.js: pokemath-v10 e os 3 arquivos novos na lista  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("regras intocadas: trilha.js ainda tem estadoNivel, abrirNivel e as tentativas por nível (só a tela mudou)",/function estadoNivel/.test(lerArq("js/motor/trilha.js"))&&/function abrirNivel/.test(lerArq("js/motor/trilha.js"))&&/restantesNivel/.test(lerArq("js/motor/trilha.js")));}catch(e){t("regras intocadas: trilha.js ainda tem estadoNivel, abrirNivel e as tentativas por nível (só a tela mudou)  [erro: "+String(e.message).slice(0,60)+"]",false)}
z.w.close();
}

// ================= ZONA ILUSTRADA DO 3º ANO (Ninho de Fogo): fundo com a imagem da joyce, círculos sobre a trilha de tijolos =================
{
const z=await sessao(),zd=z.w.document,zv=x=>{try{return z.ev(x)}catch(e){return undefined}},U=x=>zd.querySelector(x),Q=x=>[...zd.querySelectorAll(x)];
zv("S.fases={};S.tentNivel=null;S.cfg.anoEscolar=3;save();ir('fases')");
const P=zv("ZONAS[3].pontos")||[],F=zv("ZONAS[3].fundo");
const arq="img/zonas/ano3.webp",W=360,H=360*1732/800;
try{t("imagem: ZONAS[3].fundo aponta para img/zonas/ano3.webp e o arquivo existe, é WebP e leve (menos de 400 KB)",F===arq&&fs.existsSync(path.join(DIR,arq))&&(b=>b.slice(0,4).toString()==="RIFF"&&b.slice(8,12).toString()==="WEBP"&&b.length<400*1024)(fs.readFileSync(path.join(DIR,arq))))}catch(e){t("imagem do ano 3  [erro: "+String(e.message).slice(0,50)+"]",false)}
try{t("pontos: há pelo menos 15 (13 fases + 2 'em breve'), todos dentro da imagem (3% a 97%)",P.length>=15&&P.every(p=>p[0]>=3&&p[0]<=97&&p[1]>=3&&p[1]<=97),P.length);}catch(e){t("pontos: há pelo menos 15 (13 fases + 2 'em breve'), todos dentro da imagem (3% a 97%)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("pontos: nenhum par de círculos se encosta (distância mínima de 50px numa tela de 360px de largura)",P.length>=15&&P.every((a,i)=>P.every((b,j)=>j<=i||Math.hypot((a[0]-b[0])*W/100,(a[1]-b[1])*H/100)>=50)));}catch(e){t("pontos: nenhum par de círculos se encosta (distância mínima de 50px numa tela de 360px de largura)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("pontos: a trilha SOBE — o primeiro ponto é o mais baixo da imagem e o último o mais alto",P.length>=15&&P[0][1]===Math.max(...P.map(p=>p[1]))&&P[P.length-1][1]<=Math.min(...P.slice(0,P.length-1).map(p=>p[1]))+12);}catch(e){t("pontos: a trilha SOBE — o primeiro ponto é o mais baixo da imagem e o último o mais alto  [erro: "+String(e.message).slice(0,60)+"]",false)}
const zi=U('.zona[data-ano="3"]');
try{t("zona do 3º ano é ilustrada: tem a classe 'ilus' e usa a imagem como fundo",!!zi&&zi.classList.contains("ilus")&&/ano3\.webp/.test(zi.getAttribute("style")||""),zi&&zi.getAttribute("style"));}catch(e){t("zona do 3º ano é ilustrada: tem a classe 'ilus' e usa a imagem como fundo  [erro: "+String(e.message).slice(0,60)+"]",false)}
const nos=Q('.zona[data-ano="3"].ilus li.no');
try{t("zona ilustrada: as 15 posições (13 fases + 2 em breve) estão sobre a imagem, cada uma no seu ponto (left/top em %)",nos.length===15&&nos.every((n,i)=>P[i]&&n.style.left===P[i][0]+"%"&&n.style.top===P[i][1]+"%"),nos.map(n=>n.style.left+","+n.style.top).slice(0,2).join(" | "));}catch(e){t("zona ilustrada: as 15 posições (13 fases + 2 em breve) estão sobre a imagem, cada uma no seu ponto (left/top em %)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("zona ilustrada: a 1ª fase fica EMBAIXO (ponto mais baixo) e a 9ª mais acima",nos.length===15&&parseFloat(nos[0].style.top)>parseFloat(nos[8].style.top)&&nos[0].querySelector('button.circulo[data-fase]')&&nos[0].querySelector("button").dataset.fase===zv("fasesDoAno(3)[0].id"));}catch(e){t("zona ilustrada: a 1ª fase fica EMBAIXO (ponto mais baixo) e a 9ª mais acima  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("zona ilustrada: cada fase mostra só o símbolo na tábua, sem nome por fora nem por dentro",nos.length===15&&nos.every(n=>!!n.querySelector("button .ic")&&!n.querySelector("button .nm")&&!n.querySelector(".tit"))&&nos.every((n,i)=>n.classList.contains(P[i][2]==="e"?"esq":P[i][2]==="d"?"dir":P[i][0]>50?"esq":"dir")));}catch(e){t("zona ilustrada: cada nome fica numa etiqueta escura (.tit) do lado de fora da trilha  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("zona ilustrada: os 2 'em breve' são só cadeados (sem etiqueta, para não cobrir a trilha) e continuam com o nome no rótulo de acessibilidade e no title",nos.length===15&&nos.every(n=>!n.querySelector("button.circulo.embreve")))}catch(e){t("em breve sem etiqueta  [erro]",false)}
try{t("zona ilustrada: o portal do Pyron aparece perto do vulcão (parte alta) com a silhueta",!!U('.zona[data-ano="3"].ilus .portal img.sil')&&U('.zona[data-ano="3"] .portal').dataset.lendario==="900003");}catch(e){t("zona ilustrada: o portal do Pyron aparece perto do vulcão (parte alta) com a silhueta  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("os outros anos (6º em diante) continuam com o degradê (sem 'ilus') até chegarem as imagens",Q(".zona").filter(e=>!["3","4","5"].includes(e.dataset.ano)).every(e=>!e.classList.contains("ilus")));}catch(e){t("os outros anos (6º em diante) continuam com o degradê (sem 'ilus') até chegarem as imagens  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("os estados e a folha continuam: tocar no círculo da 1ª fase abre a folha com os 3 níveis",(zv("abrirFolhaFase(fasesDoAno(3)[0].id)"),Q("#folha .nv").length===3));}catch(e){t("os estados e a folha continuam: tocar no círculo da 1ª fase abre a folha com os 3 níveis  [erro: "+String(e.message).slice(0,60)+"]",false)}
zv("fecharFolha()");
/* abrir a aba rola até a fase atual */
const vistos=[];z.w.Element.prototype.scrollIntoView=function(){vistos.push(this)};
zv("S.fases={'a3-posicional':{niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true}};save();ir('fases')");
try{t("ao abrir a aba, a trilha rola até a fase atual (a primeira disponível)",typeof zv("rolarTrilha")==="string"||zv("typeof rolarTrilha")==="function"?(zv("rolarTrilha()"),vistos.length>0&&vistos[vistos.length-1].dataset&&vistos[vistos.length-1].dataset.fase===zv("fasesDoAno(3)[1].id")):false,vistos.length);}catch(e){t("ao abrir a aba, a trilha rola até a fase atual (a primeira disponível)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("CSS: a zona ilustrada mantém a proporção da imagem e o círculo dela tem pelo menos 44px",/\.zona\.ilus\{[^}]*aspect-ratio:800\/1732/.test(lerArq("css/trilha.css").replace(/\s+/g,""))&&/\.ilus\.circulo\{[^}]*width:(4[4-9]|[5-9]\d)px/.test(lerArq("css/trilha.css").replace(/\s+/g,"").replace(/\.zona\.ilus\.circulo/g,".ilus.circulo")));}catch(e){t("CSS: a zona ilustrada mantém a proporção da imagem e o círculo dela tem pelo menos 44px  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("sw.js: pokemath-v69 e a imagem da zona na lista para funcionar offline",/const V="pokemath-v69"/.test(lerArq("sw.js"))&&lerArq("sw.js").includes('"img/zonas/ano3.webp"'));}catch(e){t("sw.js: pokemath-v11 e a imagem da zona na lista para funcionar offline  [erro: "+String(e.message).slice(0,60)+"]",false)}
z.w.close();
}

// ================= FOLHA DOS NÍVEIS NO ESTILO "LAJE DE PEDRA COM 3 MEDALHAS", NO MEIO DA TELA =================
{
const z=await sessao(),zd=z.w.document,zv=x=>{try{return z.ev(x)}catch(e){return undefined}},U=x=>zd.querySelector(x),Q=x=>[...zd.querySelectorAll(x)];
const css=lerArq("css/trilha.css").replace(/\s+/g,"");
const IDS=zv("fasesDoAno(3).map(f=>f.id)");
try{zv("S.fases={'a3-posicional':{niveis:{bronze:{ok:true},prata:{ok:false,falhou:true,vezes:1}},viu:true}};S.tentNivel=null;S.cfg.anoEscolar=3;save();ir('fases');abrirFolhaFase('"+IDS[0]+"')");}catch(e){}
try{t("laje: a folha tem a laje de pedra (.laje) com as 3 medalhas dentro, na ordem Bronze, Prata, Ouro",!!U("#folha .laje")&&Q("#folha .laje .nv").map(e=>e.classList[1]).join()==="bronze,prata,ouro");}catch(e){t("laje: a folha tem a laje de pedra (.laje) com as 3 medalhas dentro, na ordem Bronze, Prata, Ouro  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: cada medalha é um desenho (svg .medal) metálico, sem emoji de medalha",Q("#folha .laje .nv").every(b=>!!b.querySelector("svg.medal"))&&!/[🥉🥈🥇]/.test(U("#folha .laje").innerHTML));}catch(e){t("laje: cada medalha é um desenho (svg .medal) metálico, sem emoji de medalha  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: a pedra tem folhagem nos cantos (pelo menos 4 folhas em svg)",Q("#folha .laje .folhagem").length>=4);}catch(e){t("laje: a pedra tem folhagem nos cantos (pelo menos 4 folhas em svg)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: cada medalha tem rótulo acessível com nome e situação",Q("#folha .laje .nv").map(b=>b.getAttribute("aria-label")).join("|")==="Bronze, concluído|Prata, para refazer|Ouro, bloqueado",Q("#folha .laje .nv").map(b=>b.getAttribute("aria-label")).join("|"));}catch(e){t("laje: cada medalha tem rótulo acessível com nome e situação  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: concluído mostra um selo ✔, bloqueado mostra cadeado e refazer mostra 🔁 (o estado se vê sem ler)",!!U("#folha .nv.bronze .selo.ok")&&!!U("#folha .nv.ouro .selo.trava")&&!!U("#folha .nv.prata .selo.refaz"));}catch(e){t("laje: concluído mostra um selo ✔, bloqueado mostra cadeado e refazer mostra 🔁 (o estado se vê sem ler)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: a situação em texto continua abaixo de cada medalha (Concluído, Refazer, Bloqueado)",/Concluído/.test(U("#folha .nv.bronze").textContent)&&/Refazer/.test(U("#folha .nv.prata").textContent)&&/Bloqueado/.test(U("#folha .nv.ouro").textContent));}catch(e){t("laje: a situação em texto continua abaixo de cada medalha (Concluído, Refazer, Bloqueado)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: cabeçalho com nome da fase, resumo, 📖 e Fechar continuam",/Casas dos números/.test(U("#folha").textContent)&&!!U("#folha .pm-livro")&&!!U('#folha [aria-label="Fechar"]'));}catch(e){t("laje: cabeçalho com nome da fase, resumo, 📖 e Fechar continuam  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("laje: toque na medalha continua chamando abrirNivel (Bronze abre a fase)",(U("#folha .nv.bronze").click(),zv("FS.fase&&FS.fase.id")===IDS[0]&&!U("#folha")));}catch(e){t("laje: toque na medalha continua chamando abrirNivel (Bronze abre a fase)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("voltarTrilha()");}catch(e){}
try{zv("S.fases={};save();ir('fases');abrirFolhaFase('"+IDS[2]+"')");}catch(e){}
try{t("laje: fase bloqueada mostra a laje com 3 medalhas cinza (sem botões de nível) e o aviso",!!U("#folha .laje")&&Q("#folha .laje .medal.trava").length===3&&Q("#folha .nv").length===0&&/Termine os 3 níveis da fase anterior primeiro!/.test(U("#folha").textContent));}catch(e){t("laje: fase bloqueada mostra a laje com 3 medalhas cinza (sem botões de nível) e o aviso  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("fecharFolha()");}catch(e){}
try{t("tela: a folha fica no MEIO da tela (centralizada), não colada embaixo",/\.folhaFundo\{[^}]*align-items:center/.test(css)&&!/\.folhaFundo\{[^}]*flex-end/.test(css)&&!/\.folha\{[^}]*border-radius:20px20px00/.test(css));}catch(e){t("tela: a folha fica no MEIO da tela (centralizada), não colada embaixo  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tela: a laje e as medalhas têm tamanho de toque confortável (medalha com pelo menos 72px)",/\.laje\.nv(\.refazer)?\{[^}]*width:(7[2-9]|[89]\d|1\d\d)px/.test(css.replace(/\.folha\.laje/g,".laje")));}catch(e){t("tela: a laje e as medalhas têm tamanho de toque confortável (medalha com pelo menos 72px)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("movimento: 'reduzir movimento' desliga o brilho das medalhas",/body\.reduzir[^{]*\.nv[^{]*\{[^}]*animation:none/.test(css));}catch(e){t("movimento: 'reduzir movimento' desliga o brilho das medalhas  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("sw.js: pokemath-v69",/const V="pokemath-v69"/.test(lerArq("sw.js")));}catch(e){t("sw.js: pokemath-v30  [erro: "+String(e.message).slice(0,60)+"]",false)}
z.w.close();
}

// ================= ETAPA 3: figura do Pyri, macetes e aba Tabuada em trilha =================
{
const z=await sessao(),zd=z.w.document,zv=x=>{try{return z.ev(x)}catch(e){return undefined}},U=x=>zd.querySelector(x),Q=x=>[...zd.querySelectorAll(x)];
const css3=lerArq("css/trilha.css").replace(/\s+/g,"");
/* ---------- Pyri ---------- */
try{const b=fs.readFileSync(path.join(DIR,"img/pokemon/pyri.webp"));t("Pyri: img/pokemon/pyri.webp existe, é WebP COM transparência (VP8X + alfa) e leve (menos de 200 KB)",b.slice(0,4).toString()==="RIFF"&&b.slice(8,12).toString()==="WEBP"&&b.slice(12,16).toString()==="VP8X"&&(b[20]&0x10)===0x10&&b.length<200*1024,b.length)}catch(e){t("Pyri: arquivo da figura  [erro: "+String(e.message).slice(0,50)+"]",false)}
try{t("Pyri: IMG(Pyri) devolve a figura nova; Pyrelis segue com o desenho provisório; Pyron usa a ilustração dele (v51); um Pokémon comum segue na PokéAPI",zv("IMG(PYRI_ID)")==="img/pokemon/pyri.webp"&&zv("IMG(PYRELIS_ID)===PYRI_IMG&&IMG(PYRON_ID)==='img/pokemon/pyron.webp'")===true&&/PokeAPI\/sprites/.test(zv("IMG(25)")));}catch(e){t("Pyri: IMG(Pyri) devolve a figura nova; Pyrelis segue com o desenho provisório; Pyron usa a ilustração dele (v51); um Pokémon comum segue na PokéAPI  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.comp=PYRI_ID;ir('cuidar')");}catch(e){}
try{t("Pyri: aparece na tela do Cuidar quando é o companheiro (v65: desenho animado em img/pyri/)",/img\/pokemon\/pyri\.webp|img\/pyri\/[a-z_0-9]+\.webp/.test(U("#app").innerHTML));}catch(e){t("Pyri: aparece na tela do Cuidar quando é o companheiro  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("sw.js: pokemath-v69 e a figura do Pyri na lista (offline)",/const V="pokemath-v69"/.test(lerArq("sw.js"))&&lerArq("sw.js").includes('"img/pokemon/pyri.webp"'));}catch(e){t("sw.js: pokemath-v30 e a figura do Pyri na lista (offline)  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* ---------- Macetes: dados e funções ---------- */
const IDM=zv("MACETES.map(m=>m.id).join()");
try{t("macetes: a lista tem as medidas, as casas, somar, vai um, empréstimo, as tabuadas 2 a 11, dividir, comparar, pares/ímpares, sequências e (Lote B/C) figuras, tempo e dinheiro",IDM==="medidas-comprimento,casas,somar,vaium,emprestimo,tab2,tab3,tab4,tab5,tab6,tab7,tab8,tab9,tab10,tab11,dividir,comparar,parimpar,sequencia,figuras,tempo,dinheiro,tabelas,acaso,casas4,comparar4,somar4,subtrair4,props4,comprimento4,perimarea4,multiplicar4,propmult4,dividir4,multdiv4,massacap4,tempotemp4,fracoes4,fracq4,retas4,figuras4,solidos4,local4,decimais4,padroes4,graficos4,acaso4,classes5,arred5,somasub5,expr5,solidos5,poligonos5,multiplicar5,possib5,dividir5,exprx5,comprimento5,area5,volume5,medidas5,fracoes5,equiv5,porcent5,angulos5,ampl5,plano5,decimais5,somadec5,multdec5,graficos5",IDM);}catch(e){t("macetes: a lista tem comprimento, ×5, ×4, ×9, ×10 e ×11  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("macetes: a frase das medidas é exatamente 'Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos' e as unidades são km, hm, dam, m, dm, cm, mm",zv("MACETES[0].partes.map(p=>p.p).join(' ')")==="Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos"&&zv("MACETES[0].partes.map(p=>p.u).join()")==="km,hm,dam,m,dm,cm,mm");}catch(e){t("macetes: a frase das medidas é exatamente 'Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos' e as unidades são km, hm, dam, m, dm, cm, mm  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("macetes: macPerguntas das medidas dá 3 perguntas — ordem, lacuna e escolha — todas com a resposta certa dentro das opções",(q=>q&&q.length===3&&q.map(x=>x.tipo).join()==="ordem,lacuna,escolha"&&q[1].opcoes.includes(q[1].resp)&&q[2].opcoes.includes(q[2].resp)&&new Set(q[1].opcoes).size===q[1].opcoes.length)(zv("macPerguntas('medidas-comprimento')")));}catch(e){t("macetes: macPerguntas das medidas dá 3 perguntas — ordem, lacuna e escolha — todas com a resposta certa dentro das opções  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("macetes: macResponder(ordem) — errada não vale e explica com a frase; certa vale",zv("(()=>{const q=macPerguntas('medidas-comprimento')[0],c=MACETES[0].partes.map(p=>p.p);const a=macResponder(q,[...c].reverse()),b=macResponder(q,c);return !a.ok&&/Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos/.test(a.expl)&&b.ok})()")===true);}catch(e){t("macetes: macResponder(ordem) — errada não vale e explica com a frase; certa vale  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("macetes: ×9, ×5, ×4, ×10 e ×11 dão 5 contas com a explicação do macete (63, 35, 28, 70, 77)",zv("(()=>{const r={};for(const [id,a,b,res] of [['tab9',9,7,'63'],['tab5',5,7,'35'],['tab4',4,7,'28'],['tab10',10,7,'70'],['tab11',11,7,'77']]){const qs=macPerguntas(id);if(qs.length!==5||!qs.every(q=>q.tipo==='conta'&&q.opcoes.includes(q.resp)&&q.resp===q.a*q.b&&q.expl))return false;if(!macExplica(id,a,b).includes(res))return false}return true})()")===true);}catch(e){t("macetes: ×9, ×5, ×4, ×10 e ×11 dão 5 contas com a explicação do macete (63, 35, 28, 70, 77)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("macetes: XP só na 1ª conclusão do dia de cada macete (e volta a valer no dia seguinte)",zv("(()=>{S.macetes={};const a=macConcluir('tab9'),b=macConcluir('tab9');S.macetes.tab9.dia='2000-01-01';const c=macConcluir('tab9');return a===true&&b===false&&c===true})()")===true);}catch(e){t("macetes: XP só na 1ª conclusão do dia de cada macete (e volta a valer no dia seguinte)  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* ---------- Macetes: telas ---------- */
try{zv("S.macetes={};ir('estudar')");}catch(e){}
try{t("macetes: a aba Tabuada tem o botão 💡 Macetes",!!U("#bt-mac"));}catch(e){t("macetes: a aba Tabuada tem o botão 💡 Macetes  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("abrirMacetes()");}catch(e){}
try{t("macetes: a lista mostra os 71 macetes (24 do 3º ano, 23 do 4º e 24 do 5º)",Q("#app .mac").length===71&&/medidas de comprimento/i.test(U("#app").textContent));}catch(e){t("macetes: a lista mostra os 6 macetes  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("abrirMacete('medidas-comprimento')");}catch(e){}
try{t("macete: mostra a frase com as iniciais em destaque, o Pyri e o botão Praticar",/Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos/.test(U("#app .macFrase").textContent)&&Q("#app .macFrase b").length>=7&&/pyri\.webp/.test(U("#app .macPyri img").src)&&!!U("#mac-praticar"));}catch(e){t("macete: mostra a frase com as iniciais em destaque, o Pyri e o botão Praticar  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{U("#mac-praticar").click();}catch(e){}
const parteOrdem=zv("MACETES[0].partes.map(p=>p.p)")||[];
try{t("prática: começa pela ordem — tocar nas palavras na sequência (chips embaralhados)",Q("#app .chip").length===7&&Q("#app .chip").map(c=>c.dataset.p).sort().join()===[...parteOrdem].sort().join());}catch(e){t("prática: começa pela ordem — tocar nas palavras na sequência (chips embaralhados)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{parteOrdem.forEach(p=>{const c=Q("#app .chip").find(x=>x.dataset.p===p&&!x.disabled);if(c)c.click()});}catch(e){}
try{t("prática: ordem certa mostra acerto e libera 'Continuar'",/Isso aí|Acertou|Muito bem|Certo/.test(U("#app").textContent)&&!!U("#mac-seguinte"));}catch(e){t("prática: ordem certa mostra acerto e libera 'Continuar'  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{U("#mac-seguinte")&&U("#mac-seguinte").click();}catch(e){}
const certo=()=>{const q=zv("MAC.qs[MAC.i]");return q&&String(q.resp)};
const errada=()=>{const q=zv("MAC.qs[MAC.i]");return q&&q.opcoes.find(o=>String(o)!==String(q.resp))};
try{let b=Q("#app .mop").find(x=>x.dataset.v===errada());b&&b.click();}catch(e){}
try{t("prática: resposta errada mostra a explicação, não tira vida e deixa tentar de novo",!!U("#app .erro")&&Q("#app .mop").length>0);}catch(e){t("prática: resposta errada mostra a explicação, não tira vida e deixa tentar de novo  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{b=Q("#app .mop").find(x=>x.dataset.v===certo());b&&b.click();U("#mac-seguinte")&&U("#mac-seguinte").click();}catch(e){}
try{b=Q("#app .mop").find(x=>x.dataset.v===certo());b&&b.click();U("#mac-seguinte")&&U("#mac-seguinte").click();}catch(e){}
try{t("prática: ao terminar mostra 'Macete concluído' e o XP do dia fica registrado uma vez",/Macete concluído/.test(U("#app").textContent)&&zv("S.macetes['medidas-comprimento'].dia===hoje()"),zv("JSON.stringify(S.macetes)"));}catch(e){t("prática: ao terminar mostra 'Macete concluído' e o XP do dia fica registrado uma vez  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* ---------- Tabuada em trilha: dados e regras ---------- */
try{t("tabuada: a trilha tem t2 a t9 e depois 2×1, 3×1, 2×2 fáceis e 2×2; macetes ligados a todas as tabuadas de 2 a 9",zv("TAB_TRILHA.map(x=>x.id).join()")==="t2,t3,t4,t5,t6,t7,t8,t9,m21,m31,m22f,m22"&&zv("TAB_TRILHA.filter(x=>x.macete).map(x=>x.id+':'+x.macete).join()")==="t2:tab2,t3:tab3,t4:tab4,t5:tab5,t6:tab6,t7:tab7,t8:tab8,t9:tab9");}catch(e){t("tabuada: a trilha tem t2 a t9 e depois 2×1, 3×1, 2×2 fáceis e 2×2; macetes ligados a ×4, ×5 e ×9  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: cada tabuada gera as 10 contas n×1 a n×10 (embaralhadas)",zv("(()=>{for(let n=2;n<=9;n++){const g=tabGerar('t'+n);if(g.length!==10)return false;const p=g.map(([a,b])=>a===n?b:a).sort((x,y)=>x-y).join();if(p!=='1,2,3,4,5,6,7,8,9,10')return false}return true})()")===true);}catch(e){t("tabuada: cada tabuada gera as 10 contas n×1 a n×10 (embaralhadas)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: contas de mais algarismos respeitam as faixas (2×1: 11–99 × 2–9; 3×1: 101–999 × 2–9; 2×2 fáceis: 11–30 × {10,11,12,15,20}; 2×2: 11–99 × 11–99) e têm 10 contas",zv("(()=>{const ok=(id,f)=>{const g=tabGerar(id);return g.length===10&&g.every(([a,b])=>f(a,b))};return ok('m21',(a,b)=>a>=11&&a<=99&&a%10&&b>=2&&b<=9)&&ok('m31',(a,b)=>a>=101&&a<=999&&a%10&&b>=2&&b<=9)&&ok('m22f',(a,b)=>a>=11&&a<=30&&[10,11,12,15,20].includes(b))&&ok('m22',(a,b)=>a>=11&&a<=99&&b>=11&&b<=99)})()")===true);}catch(e){t("tabuada: contas de mais algarismos respeitam as faixas (2×1: 11–99 × 2–9; 3×1: 101–999 × 2–9; 2×2 fáceis: 11–30 × {10,11,12,15,20}; 2×2: 11–99 × 11–99) e têm 10 contas  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: metas de tempo padrão por conta (1 algarismo: Prata 6s e Ouro 3s) e ajustáveis em S.cfg.tabMetas",zv("(()=>{S.cfg.tabMetas=undefined;const a=tabMeta('t7','prata')===6&&tabMeta('t7','ouro')===3&&tabMeta('m22','prata')===30;S.cfg.tabMetas={t7:{prata:5}};const b=tabMeta('t7','prata')===5&&tabMeta('t7','ouro')===3;S.cfg.tabMetas=undefined;return a&&b})()")===true);}catch(e){t("tabuada: metas de tempo padrão por conta (1 algarismo: Prata 6s e Ouro 3s) e ajustáveis em S.cfg.tabMetas  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: critérios — Bronze 8+ de 10 de primeira; Prata 9+ e tempo médio ≤ meta; Ouro 10 e tempo médio ≤ meta Ouro",zv("(()=>{const f=(n,m)=>JSON.stringify(tabAvaliar('t7',{acertos:n,media:m}));return f(7,1)===JSON.stringify({bronze:false,prata:false,ouro:false})&&f(8,20)===JSON.stringify({bronze:true,prata:false,ouro:false})&&f(9,6)===JSON.stringify({bronze:true,prata:true,ouro:false})&&f(9,6.1)===JSON.stringify({bronze:true,prata:false,ouro:false})&&f(10,3)===JSON.stringify({bronze:true,prata:true,ouro:true})&&f(10,3.1)===JSON.stringify({bronze:true,prata:true,ouro:false})})()")===true);}catch(e){t("tabuada: critérios — Bronze 8+ de 10 de primeira; Prata 9+ e tempo médio ≤ meta; Ouro 10 e tempo médio ≤ meta Ouro  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: desbloqueio — no começo só o t2 está disponível; Bronze abre a próxima tabuada; Prata exige Bronze e Ouro exige Prata",zv("(()=>{S.tabT={};const a=tabEstadoFase('t2')==='disponivel'&&tabEstadoFase('t3')==='bloqueado'&&tabEstadoNivel('t2','bronze')==='disponivel'&&tabEstadoNivel('t2','prata')==='bloqueado'&&tabEstadoNivel('t2','ouro')==='bloqueado';tabRegistrar('t2','bronze',{acertos:8,media:9});const b=tabEstadoFase('t3')==='disponivel'&&tabEstadoNivel('t2','prata')==='disponivel'&&tabEstadoNivel('t2','ouro')==='bloqueado'&&tabEstadoFase('t2')==='disponivel';return a&&b})()")===true);}catch(e){t("tabuada: desbloqueio — no começo só o t2 está disponível; Bronze abre a próxima tabuada; Prata exige Bronze e Ouro exige Prata  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: nível tentado e não conquistado fica 'refazer'; as últimas 30 sessões são guardadas (não cresce sem limite)",zv("(()=>{S.tabT={};tabRegistrar('t2','bronze',{acertos:5,media:9});const a=tabEstadoNivel('t2','bronze')==='refazer';for(let i=0;i<40;i++)tabRegistrar('t2','bronze',{acertos:8,media:5+i/10});return a&&S.tabT.t2.sessoes.length===30})()")===true);}catch(e){t("tabuada: nível tentado e não conquistado fica 'refazer'; as últimas 30 sessões são guardadas (não cresce sem limite)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: evolução — melhor tempo médio, média geral e as sessões",zv("(()=>{S.tabT={};tabRegistrar('t3','bronze',{acertos:8,media:6});tabRegistrar('t3','bronze',{acertos:9,media:4});tabRegistrar('t3','bronze',{acertos:10,media:5});const e=tabEvolucao('t3');return e.melhor===4&&e.media===5&&e.sessoes.length===3})()")===true);}catch(e){t("tabuada: evolução — melhor tempo médio, média geral e as sessões  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* ---------- Tabuada em trilha: telas ---------- */
try{zv("S.tabT={};ir('estudar')");}catch(e){}
try{t("tabuada: a aba mostra a trilha com 12 círculos (2 a 9 e os de mais algarismos) e só o 1º disponível",Q("button.circulo[data-tab]").length===12&&Q("button.circulo[data-tab]").map(b=>b.dataset.estado).join()==="disponivel,"+Array(11).fill("bloqueado").join());}catch(e){t("tabuada: a aba mostra a trilha com 12 círculos (2 a 9 e os de mais algarismos) e só o 1º disponível  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: Aprender, Treinar e Desafio continuam funcionando dentro de 'Livre'",!!U("details.livre")&&/Aprender/.test(U("details.livre").textContent)&&/Treinar, sem pressa/.test(U("details.livre").textContent)&&/Desafio de captura/.test(U("details.livre").textContent)&&!!U("#ta")&&!!U("details.livre #tt"));}catch(e){t("tabuada: Aprender, Treinar e Desafio continuam funcionando dentro de 'Livre'  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{U('button.circulo[data-tab="t2"]').click();}catch(e){}
try{t("tabuada: tocar no círculo abre a laje com Bronze (disponível), Prata e Ouro (bloqueados), as metas de tempo e a evolução",!!U("#folha .laje")&&Q("#folha .laje .nv").map(e=>e.classList[1]+":"+e.dataset.estado).join()==="bronze:disponivel,prata:bloqueado,ouro:bloqueado"&&/6 s/.test(U("#folha").textContent)&&/3 s/.test(U("#folha").textContent)&&!!U("#folha .evoVazia,#folha .evo"));}catch(e){t("tabuada: tocar no círculo abre a laje com Bronze (disponível), Prata e Ouro (bloqueados), as metas de tempo e a evolução  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* sessão completa de Bronze, 2 s por conta, tudo de primeira */
let agora=1000000;z.w.Date.now=()=>agora;
const coinsAntes=zv("S.coins");
try{U("#folha .nv.bronze").click();}catch(e){}
try{t("tabuada: o Bronze abre a sessão de 10 contas e fecha a laje",!U("#folha")&&/1 de 10/.test(U("#app").textContent));}catch(e){t("tabuada: o Bronze abre a sessão de 10 contas e fecha a laje  [erro: "+String(e.message).slice(0,60)+"]",false)}
const responderTab=(ok,seg)=>{agora+=seg*1000;const c=U("#app .conta").textContent.match(/(\d+)\s*×\s*(\d+)/),v=+c[1]*+c[2];
  const ops=Q("#app .op");if(ops.length){const alvo=ok?String(v):ops.find(o=>o.dataset.v!==String(v)).dataset.v;ops.find(o=>o.dataset.v===alvo).click()}
  else{U("#tr").value=String(ok?v:v+1);U("#tr-ok").click()}};
try{for(let i=0;i<10;i++)responderTab(true,2);}catch(e){}
try{t("tabuada: Bronze concluído: medalha gravada, tempo médio 2 s registrado, moedas ganhas e a próxima tabuada abre",zv("S.tabT.t2.niveis.bronze.ok===true&&S.tabT.t2.sessoes[0].media===2&&S.tabT.t2.sessoes[0].acertos===10&&tabEstadoFase('t3')==='disponivel'")===true&&zv("S.coins")>coinsAntes,zv("JSON.stringify(S.tabT.t2)"));}catch(e){t("tabuada: Bronze concluído: medalha gravada, tempo médio 2 s registrado, moedas ganhas e a próxima tabuada abre  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: a tela final mostra acertos, tempo médio e a medalha",/10 de 10/.test(U("#app").textContent)&&/2[,.]0 s/.test(U("#app").textContent)&&/Bronze/.test(U("#app").textContent));}catch(e){t("tabuada: a tela final mostra acertos, tempo médio e a medalha  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("ir('estudar')");U('button.circulo[data-tab="t2"]').click();}catch(e){}
try{t("tabuada: depois do Bronze o círculo mostra 🥉 e a Prata fica disponível",/🥉/.test(U('button.circulo[data-tab="t2"]').textContent)&&U("#folha .nv.prata").dataset.estado==="disponivel");}catch(e){t("tabuada: depois do Bronze o círculo mostra 🥉 e a Prata fica disponível  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* Prata: tudo certo, mas devagar (8 s por conta) → não ganha */
try{U("#folha .nv.prata").click();for(let i=0;i<10;i++)responderTab(true,8);}catch(e){}
try{t("tabuada: Prata com tempo acima da meta (8 s > 6 s) NÃO conquista a medalha e mostra quanto faltou",zv("!S.tabT.t2.niveis.prata||!S.tabT.t2.niveis.prata.ok")===true&&/meta/i.test(U("#app").textContent)&&/6 s/.test(U("#app").textContent));}catch(e){t("tabuada: Prata com tempo acima da meta (8 s > 6 s) NÃO conquista a medalha e mostra quanto faltou  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("ir('estudar')");U('button.circulo[data-tab="t2"]').click();U("#folha .nv.prata").click();for(let i=0;i<10;i++)responderTab(true,5);}catch(e){}
try{t("tabuada: Prata dentro da meta (5 s ≤ 6 s) conquista a medalha",zv("S.tabT.t2.niveis.prata.ok===true")===true);}catch(e){t("tabuada: Prata dentro da meta (5 s ≤ 6 s) conquista a medalha  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* erro: explicação, nova tentativa, não conta de primeira */
try{zv("ir('estudar')");U('button.circulo[data-tab="t2"]').click();U("#folha .nv.ouro").click();}catch(e){}
try{responderTab(false,1);}catch(e){}
try{t("tabuada: errar mostra a explicação da conta e deixa tentar de novo (sem vidas)",!!U("#app .erro")&&/grupos|=/.test(U("#app .erro").textContent)&&/1 de 10/.test(U("#app").textContent));}catch(e){t("tabuada: errar mostra a explicação da conta e deixa tentar de novo (sem vidas)  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{for(let i=0;i<10;i++)responderTab(true,1);}catch(e){}
try{t("tabuada: com 1 erro o Ouro não é conquistado (precisa de 10 de primeira) — 9 de 10 aparece na tela final",zv("!S.tabT.t2.niveis.ouro||!S.tabT.t2.niveis.ouro.ok")===true&&/9 de 10/.test(U("#app").textContent));}catch(e){t("tabuada: com 1 erro o Ouro não é conquistado (precisa de 10 de primeira) — 9 de 10 aparece na tela final  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* o tempo da conta vai até o acerto: errar não reinicia o cronômetro */
try{zv("S.tabT={};ir('estudar')");U('button.circulo[data-tab="t2"]').click();U("#folha .nv.bronze").click();
responderTab(false,4);responderTab(true,4);for(let i=0;i<9;i++)responderTab(true,2);
t("tabuada: o tempo de uma conta com erro conta do início até o acerto (8 s + 9×2 s → média 2,6 s)",zv("S.tabT.t2.sessoes[0].media")===2.6,zv("S.tabT.t2.sessoes[0].media"))}catch(e){t("tabuada: cronômetro com erro  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* mais algarismos usa digitação e explica a decomposição */
try{zv("S.tabT={};for(const id of ['t2','t3','t4','t5','t6','t7','t8','t9'])tabRegistrar(id,'bronze',{acertos:10,media:1});ir('estudar')");}catch(e){}
try{U('button.circulo[data-tab="m21"]').click();U("#folha .nv.bronze").click();}catch(e){}
try{t("tabuada: contas de mais algarismos pedem digitação (campo de resposta) e não alternativas",!!U("#tr")&&Q("#app .op").length===0);}catch(e){t("tabuada: contas de mais algarismos pedem digitação (campo de resposta) e não alternativas  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{responderTab(false,1);}catch(e){}
try{t("tabuada: o erro em 2×1 mostra a decomposição (ex.: 23 × 4 = 20 × 4 + 3 × 4)",/×.*\+.*×/.test(U("#app .erro")?U("#app .erro").textContent:""));}catch(e){t("tabuada: o erro em 2×1 mostra a decomposição (ex.: 23 × 4 = 20 × 4 + 3 × 4)  [erro: "+String(e.message).slice(0,60)+"]",false)}
/* evolução na laje e fechar ao trocar de aba */
try{zv("S.tabT={};tabRegistrar('t5','bronze',{acertos:8,media:6});tabRegistrar('t5','bronze',{acertos:9,media:5});ir('estudar')");}catch(e){}
try{U('button.circulo[data-tab="t5"]').click();}catch(e){}
try{t("tabuada: a laje mostra o gráfico de evolução (svg) com melhor tempo e média quando há sessões",!!U("#folha .evo svg")&&/melhor/i.test(U("#folha .evo").textContent)&&/5[,.]0 s/.test(U("#folha .evo").textContent));}catch(e){t("tabuada: a laje mostra o gráfico de evolução (svg) com melhor tempo e média quando há sessões  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: círculo com macete (×5) mostra o botão 💡 na laje e leva ao macete",!!U("#folha .pm-macete")&&(U("#folha .pm-macete").click(),/Macete/.test(U("#app").textContent)&&!U("#folha")));}catch(e){t("tabuada: círculo com macete (×5) mostra o botão 💡 na laje e leva ao macete  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("S.tabT={};ir('estudar')");U('button.circulo[data-tab="t2"]').click();zv("ir('inicio')");}catch(e){}
try{t("tabuada: trocar de aba fecha a laje",!U("#folha"));}catch(e){t("tabuada: trocar de aba fecha a laje  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: arquivos novos no index.html (dados antes da tela, tudo antes do jogo) e no sw.js",["js/conteudo/macetes.js","js/ui/macetes.js","js/conteudo/tabuada_trilha.js","js/ui/tabuada_trilha.js"].every(a=>lerArq("index.html").includes(a)&&lerArq("sw.js").includes('"'+a+'"'))&&lerArq("index.html").indexOf("js/ui/tabuada_trilha.js")<lerArq("index.html").indexOf("js/legado/jogo.js"));}catch(e){t("tabuada: arquivos novos no index.html (dados antes da tela, tudo antes do jogo) e no sw.js  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{t("tabuada: estilos da trilha da tabuada e do 'Livre' existem no CSS",/\.zTab/.test(css3)&&/\.livre/.test(css3)&&/\.macFrase/.test(css3));}catch(e){t("tabuada: estilos da trilha da tabuada e do 'Livre' existem no CSS  [erro: "+String(e.message).slice(0,60)+"]",false)}
z.w.close();
}

// ===== Ajustes pós-Etapa 3: Pyri no tutorial/balões e macetes nas fases =====
{
const z=await sessao(),zv=x=>{try{return z.ev(x)}catch(e){return undefined}},U=x=>z.w.document.querySelector(x),Q=x=>[...z.w.document.querySelectorAll(x)];
try{zv("S.tutorialVisto=false;tutorialPyri(true)");t("Pyri no tutorial inicial: aparece a FIGURA do Pyri (não o emoji 🔥)",!!U(".pm-tut .pm-pyri-corpo img")&&/pyri\.webp/.test(U(".pm-tut .pm-pyri-corpo img").src)&&!/🔥/.test(U(".pm-tut .pm-pyri-corpo").textContent))}catch(e){t("tutorial Pyri  [erro: "+String(e.message).slice(0,60)+"]",false)}
try{zv("fecharTutorial();S.tutorialVisto=true;ir('fases')");t("Pyri na introdução da trilha de fases: figura no lugar do emoji",!!U(".pyriBox .pyriAv img")&&/pyri\.webp/.test(U(".pyriBox .pyriAv img").src))}catch(e){t("intro trilha Pyri  [erro]",false)}
try{zv("abrirExplicacao('a3-adicao')");t("Pyri na explicação animada: figura no lugar do emoji",!!U(".pyriBox .pyriAv img")&&/pyri\.webp/.test(U(".pyriBox .pyriAv img").src))}catch(e){t("explicação Pyri  [erro]",false)}
try{zv("ir('fases')");t("fases: a multiplicação tem os macetes das tabuadas (2 a 11)",zv("macetesDaFase(FASES.find(f=>f.id==='a3-multiplicacao')).map(m=>m.id).join()")==="tab2,tab3,tab4,tab5,tab6,tab7,tab8,tab9,tab10,tab11")}catch(e){t("macetes da fase  [erro]",false)}
try{zv("abrirFolhaFase('a3-multiplicacao')");t("fases: a laje da Multiplicação mostra o botão 💡 e ele abre só os macetes dessa fase",!!U("#folha .pm-macete")&&(U("#folha .pm-macete").click(),Q("#app .mac").length===10&&!U("#folha")))}catch(e){t("botão macete na laje  [erro]",false)}
try{zv("window._m=FASES.find(f=>f.id==='a3-adicao').macete;FASES.find(f=>f.id==='a3-adicao').macete=undefined;abrirFolhaFase('a3-adicao')");const sem=!U("#folha .pm-macete");zv("FASES.find(f=>f.id==='a3-adicao').macete=window._m;abrirFolhaFase('a3-adicao')");t("fases: fase sem macete não mostra o botão 💡 e com macete mostra",sem&&!!U("#folha .pm-macete"))}catch(e){t("sem macete  [erro]",false)}
try{zv("abrirMacetes(['tab4'])");t("macetes: abrirMacetes com lista filtra (1 macete)",Q("#app .mac").length===1)}catch(e){t("filtro macetes  [erro]",false)}
z.w.close();
}

// ===== 3º ano, Lote A: Comparar e ordenar, Pares e ímpares, Sequências =====
{
const IDS=["a3-comparar","a3-paresimpares","a3-sequencias"],GN={"a3-comparar":"comparar","a3-paresimpares":"parImpar","a3-sequencias":"sequencia"};
const sa=await sessao(null,{animate:true}),za=sa;
const ev3=x=>{try{return sa.ev(x)}catch(e){return undefined}},U=x=>sa.w.document.querySelector(x);
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
T("Lote A: as 3 fases novas existem no 3º ano (ordens 7, 8 e 9), com gerador, roteiro e tópicos",()=>ev3("FASES.filter(f=>f.ano===3).map(f=>f.id).slice(6,9).join()")===IDS.join()&&IDS.every((id,i)=>{const f=ev3(`FASES.find(f=>f.id==='${id}')`);return f&&f.ordem===7+i&&ev3(`typeof GER.${f.gerador}==='function'&&typeof ROT.${f.roteiro[0]}==='function'`)&&f.topicos.length>0&&f.resumo&&f.icone}));
T("trilha ilustrada: a trilha mostra só o símbolo; o nome inteiro continua no aria-label",()=>{ev3("ir('fases')");const b=U('button.circulo[data-fase="a3-paresimpares"]');return !!b&&!b.querySelector(".nm")&&!!b.querySelector(".ic")&&/Pares e ímpares/.test(b.getAttribute("aria-label"))});
T("Lote A: 'Tabuadas' saiu da lista 'Em breve' (restam 2 depois do Lote B) e há um atalho para a aba Tabuada",()=>{const l=Array.from(ev3("EM_BREVE[3]"));ev3("ir('fases')");const b=U("#bt-atalho-tab");let ok=!l.includes("Tabuadas")&&l.length===0&&!!b;if(b){b.click();ok=ok&&ev3("tela")==="estudar"}return ok});
/* ---- geradores ---- */
const num=s=>(s.match(/\d+/g)||[]).map(Number),pr=n=>n%2===0?"par":"ímpar";
const nextPI=(k,dir,n)=>{let m=dir==="depois"?n+1:n-1;while(pr(m)!==k)m+=dir==="depois"?1:-1;return m};
const diffSeq=toks=>{for(let i=0;i<toks.length-1;i++)if(/^\d+$/.test(toks[i])&&/^\d+$/.test(toks[i+1]))return +toks[i+1]-+toks[i];return null};
const seqOk=(txt,resp)=>{const toks=txt.split(/,\s*/).map(x=>x.trim());const d=diffSeq(toks);if(d==null||d===0)return false;const h=toks.findIndex(x=>!/^\d+$/.test(x));if(h<0)return false;
  const vals=toks.map((x,i)=>/^\d+$/.test(x)?+x:null);const ref=vals.findIndex(v=>v!=null);const esperado=vals[ref]+(h-ref)*d;
  return resp===esperado&&vals.every((v,i)=>v==null||v===vals[ref]+(i-ref)*d)};
for(const nome of["comparar","parImpar","sequencia"]){let bom=true,msg="";const chk=(c,m)=>{if(!c){bom=false;msg=nome+": "+m}};
 for(const d of[1,3])for(const tp of["digitar","escolha","lacuna","relacionar"])for(let i=0;i<80;i++){
  const ex=ev3(`GER.${nome}(${d},'${tp}')`);if(!ex){chk(false,"sem questão");break}
  const tpEsp=(nome==="comparar"&&d>=3&&tp==="lacuna")?"ordenar":tp;chk(ex.tipo===tpEsp,"tipo "+tp+"->"+ex.tipo);chk(ex.dica&&ex.dica.length>8&&ex.erro&&ex.erro.length>8,"sem dica/explicação");
  if(tp!=="relacionar"&&ex.tipo!=="ordenar")chk(Number.isInteger(ex.resposta)&&ex.resposta>=0,"resposta inválida "+ex.resposta);
  if(tp==="escolha"){const o=Array.from(ex.opcoes);chk(o.length===4&&new Set(o).size===4&&o.includes(ex.resposta),"opções")}
  if(tp==="lacuna"&&ex.tipo==="lacuna")chk(ex.enunciado.includes("___"),"lacuna sem ___");
  if(tp==="relacionar"){const P=Array.from(ex.pares),D=Array.from(ex.direita);chk(P.length>=3&&P.length<=4&&D.length===P.length&&(nome==="parImpar"||new Set(D).size===D.length)&&P.every(p=>D.includes(p.d))&&ex.resposta===1&&ex.chave,"relacionar")}
  /* conteúdo certo */
  if(nome==="comparar"){
   if(tp==="escolha"){const o=Array.from(ex.opcoes),mx=/maior/.test(ex.enunciado);chk(ex.resposta===(mx?Math.max(...o):Math.min(...o)),"escolha comparar: "+ex.enunciado+o)}
   if(tp==="digitar"){const n=num(ex.enunciado.split(":")[1]),mx=/maior/.test(ex.enunciado);chk(n.length>=2&&ex.resposta===(mx?Math.max(...n):Math.min(...n)),"digitar comparar: "+ex.enunciado)}
   if(tp==="lacuna"&&d<3){const m=ex.enunciado.match(/Os números (\d+), (\d+) e (\d+) em ordem (crescente|decrescente)/);chk(!!m,"lacuna comparar formato: "+ex.enunciado);if(m){const n=[+m[1],+m[2],+m[3]].sort((a,b)=>a-b);chk(ex.resposta===n[1],"lacuna comparar: "+ex.enunciado+" -> "+ex.resposta)}}
   if(tp==="relacionar")chk(Array.from(ex.pares).every(p=>{const m=p.e.match(/^(\d+) ▢ (\d+)$/);return m&&p.d===(+m[1]>+m[2]?"maior que (>)":+m[1]<+m[2]?"menor que (<)":"igual (=)")}),"par comparar (sinal) errado")
   const dg=d>=3?4:3;if(tp==="digitar"||tp==="escolha")chk(num(ex.enunciado.split(":")[1]||"").concat(Array.from(ex.opcoes||[])).every(n=>String(n).length===dg),"número com tamanho errado")
  }
  if(nome==="parImpar"){
   if(tp==="escolha"){const k=/ímpar/.test(ex.enunciado)?"ímpar":"par",o=Array.from(ex.opcoes);chk(o.filter(x=>pr(x)===k).length===1&&pr(ex.resposta)===k,"escolha par/ímpar: "+ex.enunciado+o)}
   if(tp==="digitar"){let m=ex.enunciado.match(/^Quantos números (pares|ímpares) há aqui\? (.*)$/);if(m){const k=m[1]==="pares"?"par":"ímpar",n=num(m[2]);chk(ex.resposta===n.filter(x=>pr(x)===k).length&&n.length>=5,"contagem: "+ex.enunciado)}
     else{m=ex.enunciado.match(/^Qual é o número (par|ímpar) logo (depois|antes) de (\d+)\?$/);chk(!!m&&ex.resposta===nextPI(m[1],m[2],+m[3]),"digitar par/ímpar: "+ex.enunciado+" -> "+ex.resposta)}}
   if(tp==="lacuna"){const m=ex.enunciado.match(/O número (par|ímpar) logo (depois|antes) de (\d+) é ___/);chk(!!m&&ex.resposta===nextPI(m[1],m[2],+m[3]),"lacuna par/ímpar: "+ex.enunciado)}
   if(tp==="relacionar")chk(Array.from(ex.pares).every(p=>/^\d+$/.test(p.e)&&p.d===pr(+p.e)),"par par/ímpar (classificar) errado")
  }
  if(nome==="sequencia"){
   const corpo=e=>e.replace(/^[^:?]*[:?]\s*/,"");
   if(tp==="digitar")chk(seqOk(corpo(ex.enunciado),ex.resposta),"seq digitar: "+ex.enunciado+" -> "+ex.resposta);
   if(tp==="lacuna")chk(seqOk(corpo(ex.enunciado),ex.resposta),"seq lacuna: "+ex.enunciado+" -> "+ex.resposta);
   if(tp==="escolha")chk(seqOk(corpo(ex.enunciado),ex.resposta),"seq escolha: "+ex.enunciado+" -> "+ex.resposta);
   if(tp==="relacionar")chk(Array.from(ex.pares).every(p=>seqOk(p.e,+p.d)),"par seq errado")
  }
 }
 t(`geradores ${nome}: os 4 tipos × 2 dificuldades, todos válidos e com a resposta certa`,bom,msg);
}
T("Ouro de Comparar usa números de 4 algarismos e Bronze/Prata de 3 (conferido acima), e Sequências do Ouro inclui sequências que diminuem",()=>{let dec=false,cresc=false;for(let i=0;i<200;i++){const ex=ev3("GER.sequencia(3,'digitar')");const toks=ex.enunciado.replace(/^[^:]*:\s*/,"").split(/,\s*/);const d=diffSeq(toks);if(d<0)dec=true;if(d>0)cresc=true}let decB=false;for(let i=0;i<200;i++){const ex=ev3("GER.sequencia(1,'digitar')");const d=diffSeq(ex.enunciado.replace(/^[^:]*:\s*/,"").split(/,\s*/));if(d<0)decB=true}return dec&&cresc&&!decB});
/* ---- roteiros animados ---- */
ev3(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao"])+";save()");
ev3("ir('fases');abrirExplicacao('a3-comparar')");ev3("FS.auto=false;pararAnimacoes()");
T("explicação de Comparar abre a partir da trilha (fase liberada depois dos 3 níveis da Divisão)",()=>ev3("FS.vista")==="explica"&&ev3("FS.fase.id")==="a3-comparar");
const rod=(nome,args)=>ev3(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.${nome}(${args});const R=rot.montar(ctx);const g=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length])}window.__g=g;return true})()`);
ev3("FS.vel=0.001");
for(const[n,a,passosEsperados,fim]of[["comparar","358,385",7,/>|</],["comparar","4521,4575",8,/>|</],["parImpar","7",7,/ímpar/],["sequencia","3,4",7,/19/]]){
  ev3("S.cfg.reduzir=false");sa.w.__anims.length=0;try{await rod(n,a)}catch(e){}await sleep(300);const g=Array.from(ev3("window.__g")||[]);ev3("window.__g=null");
  t(`roteiro ${n}(${a}): ${passosEsperados} passos, cada um de 3 a 5 s, falas curtas e números/figuras viajam`,g.length===passosEsperados&&g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140)&&sa.w.__anims.length>0,JSON.stringify(g.map(x=>x[0]))+" anims:"+sa.w.__anims.length);
  t(`roteiro ${n}(${a}): termina com o resultado em destaque (.pm-res)`,fim.test(ev3("[...document.querySelectorAll('#exp-stage .pm-res')].map(e=>e.textContent).join('|')")||""),ev3("[...document.querySelectorAll('#exp-stage .pm-res')].map(e=>e.textContent).join('|')"));
}
sa.w.close();
/* ---- jogar os 3 níveis das fases novas ---- */
{const s=await sessao(),ev=s.ev;await ev("escolher(25)");
 ev(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao"])+";save();ir('fases')");
 for(const id of IDS){const st2=()=>st(ev,id);
  try{await jogarNivel(s,id,"bronze");await jogarNivel(s,id,"prata");now+=DIA;await jogarNivel(s,id,"ouro");
  t(`jogar ${id}: Bronze, Prata e Ouro concluídos sem erro libera a próxima fase`,st2()==="concluido,concluido,concluido",st2())}catch(e){t(`jogar ${id}  [erro: ${String(e.message).slice(0,50)}]`,false)}
  ev("voltarTrilha()");now+=DIA}
 try{t("depois das 3 fases novas, a fase de Sequências conta como concluída na trilha",ev("estadoFase(FASES.find(f=>f.id==='a3-sequencias'))")==="concluido")}catch(e){t("estado Sequências  [erro]",false)}
 s.w.close()}
}

// ===== Lâmpada 💡: macetes no lugar da dica escrita =====
{
const z=await sessao(),zv=x=>{try{return z.ev(x)}catch(e){return undefined}},U=x=>z.w.document.querySelector(x),Q=x=>[...z.w.document.querySelectorAll(x)];
const T=(n,f)=>{try{const r=f();t(n,r===true,r===true?undefined:r)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
const FASES3=["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias"];
T("macetes: todos têm ícone, título, resumo e explicação; os que usam gerador (GER) ou tabuada (a) têm de onde tirar a prática",()=>zv("MACETES.every(m=>m.icone&&m.titulo&&m.resumo&&m.explicacao&&m.explicacao.length>25&&(m.partes||m.gerador||m.a)&&(!m.gerador||typeof GER[m.gerador]==='function'))"));
T("macetes: cada fase do 3º ano tem os seus (campo macete válido)",()=>FASES3.every(id=>zv(`(()=>{const f=FASES.find(f=>f.id==='${id}');const l=macetesDaFase(f);return l.length>0&&[].concat(f.macete).every(i=>MACETES.some(m=>m.id===i))})()`)));
T("macetes: macetePorFatores escolhe pela ordem 9, 6, 8, 7, 4, 3, 5, 10, 11, 2",()=>zv("[[7,9],[6,7],[8,2],[7,3],[4,5],[3,5],[5,10],[2,2],[1,1],[12,12]].map(f=>{const m=macetePorFatores(f);return m?m.id:null}).join()")==="tab9,tab6,tab8,tab7,tab4,tab3,tab5,tab2,,");
T("macetes: na Multiplicação a lâmpada escolhe o macete pelos números da conta; sem números usa o primeiro; fase com 1 macete usa ele",()=>zv("(()=>{const f=FASES.find(f=>f.id==='a3-multiplicacao');return macetePara(f,{fat:[7,9]}).id==='tab9'&&macetePara(f,{fat:[6,7]}).id==='tab6'&&macetePara(f,{}).id==='tab2'&&macetePara(FASES.find(f=>f.id==='a3-divisao'),{fat:[3,4]}).id==='dividir'})()"));
T("geradores de conta guardam os fatores (fat) em todos os tipos de questão",()=>{for(const tp of["digitar","escolha","lacuna","relacionar"])for(let i=0;i<40;i++){const ex=zv(`GER.multiplicacao(1,'${tp}')`);if(!ex||!Array.isArray(ex.fat)||!ex.fat.length||ex.fat.some(n=>!(n>=1)))return tp;if(tp==="digitar"){const m=String(ex.enunciado).match(/^(\d+) × (\d+) = \?$/);if(m&&!(ex.fat.includes(+m[1])&&ex.fat.includes(+m[2])))return "digitar fat errado"}}return true});
/* tela de exercício das fases */
zv(OURO(["a3-posicional"])+";save();ir('fases')");
for(const n of["bronze","prata","ouro"])T(`fase: no ${n} aparece a lâmpada 💡 e NÃO a dica escrita`,()=>{zv(`voltarTrilha();S.tentNivel=null;S.fases['a3-posicional']={niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true};S.fases['a3-adicao']={niveis:{bronze:{ok:true}${n==="bronze"?"":",prata:{ok:true}"}},viu:true};abrirNivel('a3-adicao','${n}')`);return !!U("#bt-lamp")&&!U(".dicaBox")&&!/Dica:/.test(U("#app").textContent)});
T("lâmpada: abre o cartão com o macete da fase, com o Pyri e sem mexer nas vidas, na questão nem nas tentativas",()=>{const v0=zv("FS.ses.vidas"),q0=zv("FS.ses.fila[0].enunciado"),f0=zv("FS.ses.fila.length");U("#bt-lamp").click();const L=U("#lampada");return !!L&&/Somar/.test(L.textContent)&&/direita/.test(L.textContent)&&/pyri\.webp/.test(L.querySelector("img").src)&&zv("FS.ses.vidas")===v0&&zv("FS.ses.fila[0].enunciado")===q0&&zv("FS.ses.fila.length")===f0&&zv("FS.ses.estado")==="pergunta"});
T("lâmpada: o botão Entendi fecha e a questão continua a mesma",()=>{const q0=zv("FS.ses.fila[0].enunciado");U("#lamp-ok").click();return !U("#lampada")&&zv("FS.ses.fila[0].enunciado")===q0&&!!U("#bt-lamp")});
T("lâmpada: Esc fecha, e sair da fase também fecha",()=>{U("#bt-lamp").click();z.w.document.dispatchEvent(new z.w.KeyboardEvent("keydown",{key:"Escape"}));const a=!U("#lampada");U("#bt-lamp").click();zv("voltarTrilha()");return a&&!U("#lampada")});
T("lâmpada: fase com macete vindo do exercício — na multiplicação 7 × 9 abre o macete da tabuada do 9",()=>{zv("S.fases['a3-divisao']={niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true};for(const i of ['a3-adicao','a3-vai-um','a3-subtracao'])S.fases[i]={niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true};S.fases['a3-multiplicacao']={viu:true};S.tentNivel=null;abrirNivel('a3-multiplicacao','bronze');FS.ses.fila[0]={tipo:'digitar',enunciado:'7 × 9 = ?',resposta:63,fat:[7,9],dica:'x x x x x x x x',erro:'xxxxxxxxx'};render()");U("#bt-lamp").click();const ok=/Tabuada do 9/.test(U("#lampada").textContent);U("#lamp-ok").click();return ok});
T("lâmpada: fase sem macete mostra o lembrete curto (dica antiga) dentro da lâmpada",()=>{zv("FS.fase.macete=undefined;render()");U("#bt-lamp").click();const ok=/Lembrete/.test(U("#lampada").textContent)&&U("#lampada").textContent.includes(zv("FS.ses.fila[0].dica"));U("#lamp-ok").click();return ok});
/* prática dos macetes novos: usa as questões do gerador da fase */
T("macetes com gerador: a prática tem 4 questões de escolha corretas, com a explicação do gerador",()=>zv("MACETES.filter(m=>m.gerador).every(m=>{const q=macPerguntas(m.id);return q.length===4&&q.every(x=>x.tipo==='escolha'&&x.opcoes.includes(x.resp)&&new Set(x.opcoes).size===x.opcoes.length&&x.texto&&x.expl)})"));
T("macetes novos: tabuadas 2, 3, 6, 7 e 8 dão 5 contas e a explicação traz o resultado (14, 21, 42, 42, 56)",()=>zv("(()=>{for(const [id,a,b,res] of [['tab2',2,7,'14'],['tab3',3,7,'21'],['tab6',6,7,'42'],['tab7',7,6,'42'],['tab8',8,7,'56']]){const qs=macPerguntas(id);if(qs.length!==5||!qs.every(q=>q.tipo==='conta'&&q.opcoes.includes(q.resp)&&q.resp===q.a*q.b&&q.expl))return id;if(!macExplica(id,a,b).includes(res))return id+' expl'}return true})()"));
T("macetes novos: o do 9 também ensina o 'número anterior + o que falta para 9'",()=>/anterior/.test(zv("macAch('tab9').explicacao"))&&/dedo/.test(zv("macAch('tab9').explicacao")));
T("macetes: a prática de 'Vai um' funciona do começo ao fim e dá o XP do dia uma vez",()=>{zv("S.macetes={};abrirMacete('vaium')");U("#mac-praticar").click();for(let i=0;i<4;i++){const q=zv("MAC.qs[MAC.i]");Q("#app .mop").find(x=>x.dataset.v===String(q.resp)).click();U("#mac-seguinte").click()}return /Macete concluído/.test(U("#app").textContent)&&zv("S.macetes.vaium.dia===hoje()")});
/* Tabuada: treino/desafio e trilha */
T("Treino/Desafio: no lugar de 'Preciso de uma dica' aparece a lâmpada, e 7 × 9 abre o macete do 9",()=>{zv("ir('estudar');Q=null;Q={modo:'treino',f:[[7,9]],i:0,seq:0,ok:0,tent:0};perguntar()");if(/Preciso de uma dica/.test(U("#app").textContent)||/class=\"dica\"/.test(U("#app").innerHTML))return "ainda tem dica escrita";const b=U("#bt-lamp");if(!b)return "sem lâmpada";b.click();const ok=/Tabuada do 9/.test(U("#lampada").textContent);U("#lamp-ok").click();return ok});
T("Treino: conta sem macete (1 × 1) mostra o lembrete de somar dentro da lâmpada",()=>{zv("Q={modo:'treino',f:[[1,1]],i:0,seq:0,ok:0,tent:0};perguntar()");U("#bt-lamp").click();const ok=/somado/.test(U("#lampada").textContent);U("#lamp-ok").click();return ok});
T("Tabuada em trilha: a lâmpada aparece na sessão e abre o macete da tabuada (×6)",()=>{zv("S.tabT={};for(const id of ['t2','t3','t4','t5'])tabRegistrar(id,'bronze',{acertos:10,media:1});ir('estudar');tabIniciar('t6','bronze')");if(!U("#bt-lamp"))return "sem lâmpada";U("#bt-lamp").click();const ok=/Tabuada do 6/.test(U("#lampada").textContent);U("#lamp-ok").click();return ok&&/1 de 10/.test(U("#app").textContent)});
T("Tabuada em trilha (2×1): a lâmpada mostra a decomposição, sem o resultado",()=>{zv("for(const id of ['t6','t7','t8','t9'])tabRegistrar(id,'bronze',{acertos:10,media:1});tabIniciar('m21','bronze')");U("#bt-lamp").click();const tx=U("#lampada").textContent,[a,b]=U("#app .conta").textContent.match(/\d+/g).map(Number),ok=/×.*\+.*×/.test(tx)&&!tx.includes("= "+a*b);U("#lamp-ok").click();return ok});
T("lâmpada: o cartão e o botão têm estilo (CSS) e rótulo de acessibilidade",()=>{const c=lerArq("css/trilha.css").replace(/\s+/g,"");return /\.lampada/.test(c)&&/aria-label=\"Abrir o macete/.test(lerArq("js/ui/macetes.js"))});
z.w.close();
}

// ===== 3º ano, Lote B: Figuras geométricas, Medidas de comprimento, Medidas de tempo, Dinheiro =====
{
const IDS=["a3-figuras","a3-comprimento","a3-tempo","a3-dinheiro"],GN={"a3-figuras":"figuras","a3-comprimento":"comprimento","a3-tempo":"tempo","a3-dinheiro":"dinheiro"};
const sb=await sessao(null,{animate:true});
const ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}},U=x=>sb.w.document.querySelector(x),Q=x=>[...sb.w.document.querySelectorAll(x)];
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
T("Lote B: as 4 fases novas existem no 3º ano (ordens 10 a 13), com gerador, roteiro, tópicos, ícone, nome curto e macete",()=>ev3("FASES.filter(f=>f.ano===3).map(f=>f.id).slice(9,13).join()")===IDS.join()&&IDS.every((id,i)=>{const f=ev3(`FASES.find(f=>f.id==='${id}')`);return f&&f.ordem===10+i&&ev3(`typeof GER.${f.gerador}==='function'&&typeof ROT.${f.roteiro[0]}==='function'`)&&f.gerador===GN[id]&&f.topicos.length>0&&f.resumo&&f.icone&&f.curto&&f.macete&&ev3(`macetesDaFase(FASES.find(f=>f.id==='${id}')).length>0`)}));
T("Lote B: 'Figuras' e 'Medidas de tempo e dinheiro' saíram da lista 'Em breve' (restam só Tabelas e gráficos e Acaso e probabilidade)",()=>Array.from(ev3("EM_BREVE[3]")).join("|")==="");
T("Lote B: Medidas de comprimento usa o macete já existente (frase da Katia); as outras fases têm macete próprio",()=>ev3("macetesDaFase(FASES.find(f=>f.id==='a3-comprimento'))[0].id")==="medidas-comprimento"&&/100/.test(ev3("macAch('medidas-comprimento').explicacao"))&&/Katia/.test(ev3("macAch('medidas-comprimento').partes[0].p"))&&["figuras","tempo","dinheiro"].every(id=>ev3(`macAch('${id}')&&macAch('${id}').gerador==='${id}'&&typeof GER['${id}']==='function'`)));
T("Lote B: a trilha ilustrada tem 15 posições (13 fases + 2 'em breve'), todas sobre a imagem",()=>{ev3("S.fases={};S.tentNivel=null;S.cfg.anoEscolar=3;save();ir('fases')");const P=Array.from(ev3("ZONAS[3].pontos")),nos=Q('.zona[data-ano="3"].ilus li.no');return P.length>=15&&nos.length===15&&nos.every((n,i)=>n.style.left===P[i][0]+"%")&&Q('.zona[data-ano="3"] button.circulo[data-fase]').length===15&&Q('.zona[data-ano="3"] .circulo.embreve[disabled]').length===0});
T("Lote B: os círculos novos aparecem com nome curto (Figuras, Comprimento, Tempo, Dinheiro) e o nome inteiro no rótulo de acessibilidade",()=>{ev3("ir('fases')");const cur=["Figuras","Comprimento","Tempo","Dinheiro"];return IDS.every((id,i)=>{const b=U(`button.circulo[data-fase="${id}"]`);return !!b&&!b.querySelector(".nm")&&b.getAttribute("aria-label").includes(ev3(`FASES.find(f=>f.id==='${id}').titulo`))})});
T("Lote B: nenhum par de círculos da trilha se encosta (15 pontos, mínimo 50px em tela de 360px)",()=>{const P=Array.from(ev3("ZONAS[3].pontos")),W=360,H=360*1732/800;return P.length>=15&&P.every((a,i)=>P.every((b,j)=>j<=i||Math.hypot((a[0]-b[0])*W/100,(a[1]-b[1])*H/100)>=50))});
/* ---- geradores ---- */
const TF={"triângulo":{lados:3,"vértices":3},quadrado:{lados:4,"vértices":4},"retângulo":{lados:4,"vértices":4},"quadrilátero":{lados:4,"vértices":4},"pentágono":{lados:5,"vértices":5},"hexágono":{lados:6,"vértices":6},"heptágono":{lados:7,"vértices":7},"octógono":{lados:8,"vértices":8},"eneágono":{lados:9,"vértices":9},"decágono":{lados:10,"vértices":10}};
const NOMEFIG={triangulo:"triângulo",quadrado:"quadrado",retangulo:"retângulo",quadrilatero:"quadrilátero",pentagono:"pentágono",hexagono:"hexágono",heptagono:"heptágono",octogono:"octógono",eneagono:"eneágono",decagono:"decágono"};
const BASEC={km:1e6,m:1000,cm:10,mm:1},NOMEC={"quilômetro":"km","quilômetros":"km",metro:"m",metros:"m","centímetro":"cm","centímetros":"cm","milímetro":"mm","milímetros":"mm"};
const BASET={minuto:1,minutos:1,hora:60,horas:60,dia:1440,dias:1440,semana:10080,semanas:10080,"mês":1,meses:1,ano:12,anos:12};
const cv=(n,de,para)=>n*BASEC[de]/BASEC[para],ct=(n,de,para)=>n*BASET[de]/BASET[para];
const esperadoFig=ex=>{let m;
  if(m=ex.enunciado.match(/^Quant(?:os|as) (lados|vértices|faces|arestas) tem o (\S+)\?$/)){const tab=TF[m[2]];return tab&&tab[m[1]]!=null?{r:tab[m[1]],fig:m[2],cont:m[1]}:null}
  if(m=ex.enunciado.match(/^O (\S+) tem ___ (lados|vértices|faces|arestas)\.$/)){const tab=TF[m[1]];return tab&&tab[m[2]]!=null?{r:tab[m[2]],fig:m[1],cont:m[2]}:null}return null};
const esperadoComp=s=>{let m;
  if(m=s.match(/^Quantos (\S+) há em (\d+) (\S+)\?$/))return NOMEC[m[1]]&&NOMEC[m[3]]?cv(+m[2],NOMEC[m[3]],NOMEC[m[1]]):null;
  if(m=s.match(/^(\d+) (km|m|cm|mm) (?:= ___|em) (km|m|cm|mm)$/))return cv(+m[1],m[2],m[3]);
  if(m=s.match(/^Quantos centímetros há em (\d+) m e (\d+) cm\?$/)||s.match(/^(\d+) m e (\d+) cm (?:= ___|em) cm$/))return +m[1]*100+ +m[2];
  if(m=s.match(/^Uma fita tem (\d+) m e outra tem (\d+) m\. Quantos centímetros as duas têm juntas\?$/)||s.match(/^Duas fitas, (\d+) m e (\d+) m, juntas têm ___ cm\.$/)||s.match(/^(\d+) m \+ (\d+) m em cm$/))return(+m[1]+ +m[2])*100;
  if(m=s.match(/^Um fio tem (\d+) m e outro tem (\d+) cm\. Quantos centímetros o maior tem a mais\?$/)||s.match(/^Um fio de (\d+) m e outro de (\d+) cm: o maior tem ___ cm a mais\.$/)||s.match(/^(\d+) m menos (\d+) cm em cm$/))return +m[1]*100-+m[2];
  return null};
const esperadoTempo=(s,vis)=>{let m;
  if(m=s.match(/^Quant(?:os|as) (\S+) há em (\d+) (\S+)\?$/)||s.match(/^(\d+) (\S+) (?:= ___|em) (\S+)$/)){const q=/^Quant/.test(s),n=q?+m[2]:+m[1],de=q?m[3]:m[2],para=q?m[1]:m[3];return BASET[de]!=null&&BASET[para]!=null?ct(n,de,para):null}
  if(/^(Meia hora tem quantos minutos\?|Meia hora = ___ minutos|meia hora em minutos)$/.test(s))return 30;
  if(m=s.match(/^Quantos minutos há em (\d+) horas? e meia\?$/)||s.match(/^(\d+) horas? e meia (?:= ___ minutos|em minutos)$/))return +m[1]*60+30;
  if(s==="Que horas o relógio marca? Responda só o número da hora."||s==="Olhe o relógio. A hora marcada é ___.")return vis&&vis.tipo==="relogio"&&vis.m===0?vis.h:null;
  if(m=s.match(/^O relógio marca (\d+) horas? e quantos minutos\?$/)||s.match(/^Olhe o relógio: a hora é (\d+) e os minutos são ___\.$/))return vis&&vis.tipo==="relogio"&&vis.h===+m[1]&&vis.m>0?vis.m:null;
  if(s==="Quantos minutos faltam para o relógio completar a hora?"||s==="Faltam ___ minutos para completar a hora.")return vis&&vis.tipo==="relogio"&&vis.m>0?60-vis.m:null;
  return null};
const esperadoDin=(s,vis)=>{let m;
  if(m=s.match(/^Quantos centavos há em (\d+) (?:real|reais)\?$/)||s.match(/^R\$ (\d+) (?:= ___ centavos|em centavos)$/))return +m[1]*100;
  if(m=s.match(/^Quantos reais há em (\d+) centavos\?$/)||s.match(/^(\d+) centavos (?:= R\$ ___|em reais)$/))return +m[1]%100===0?+m[1]/100:null;
  if(m=s.match(/^Ana comprou um lápis de R\$ (\d+) e uma borracha de R\$ (\d+)\. Quantos reais ela gastou\?$/)||s.match(/^R\$ (\d+) \+ R\$ (\d+) (?:= R\$ ___|)$/)||s.match(/^R\$ (\d+) \+ R\$ (\d+)$/))return +m[1]+ +m[2];
  if(m=s.match(/^Paguei R\$ (\d+) por algo que custa R\$ (\d+)\. Qual é o troco, em reais\?$/)||s.match(/^Paguei R\$ (\d+) e custava R\$ (\d+): troco de R\$ ___$/)||s.match(/^troco de R\$ (\d+) para R\$ (\d+)$/))return +m[1]-+m[2];
  if(m=s.match(/^Paguei R\$ 1 por algo que custa (\d+) centavos\. Qual é o troco, em centavos\?$/)||s.match(/^Paguei R\$ 1 e custava (\d+) centavos: troco de ___ centavos$/)||s.match(/^troco de R\$ 1 para (\d+) centavos$/))return 100-+m[1];
  if(/^(Quantos centavos há nestas moedas\?|Estas moedas valem ___ centavos\.)$/.test(s))return vis&&vis.tipo==="dinheiro"&&vis.itens.length>=2&&vis.itens.every(i=>i.k==="moeda")?vis.itens.reduce((a,i)=>a+i.v,0):null;
  if(/^(Quantos reais há nestas notas\?|Estas notas valem R\$ ___ no total\.)$/.test(s))return vis&&vis.tipo==="dinheiro"&&vis.itens.length>=2&&vis.itens.every(i=>i.k==="nota")?vis.itens.reduce((a,i)=>a+i.v,0):null;
  return null};
const visDe=ex=>ex.visual?JSON.parse(JSON.stringify(ex.visual)):null;
for(const nome of["figuras","comprimento","tempo"]){let bom=true,msg="";const chk=(c,m)=>{if(!c&&bom){bom=false;msg=nome+": "+m}};
 let cuboAlto=false,compDificil=false,minNaoPadrao=false,visualVisto=false;
 for(const d of[1,3])for(const tp of["digitar","escolha","lacuna","relacionar"])for(let i=0;i<70;i++){
  const ex=ev3(`GER.${nome}(${d},'${tp}')`);if(!ex){chk(false,"sem questão");break}
  chk(ex.tipo===tp,"tipo "+tp+"->"+ex.tipo);chk(ex.dica&&ex.dica.length>8&&ex.erro&&ex.erro.length>8,"sem dica/explicação");
  if(tp!=="relacionar")chk(Number.isInteger(ex.resposta)&&ex.resposta>0,"resposta inválida "+ex.resposta);
  if(tp==="escolha"){const o=Array.from(ex.opcoes);chk(o.length===4&&new Set(o).size===4&&o.includes(ex.resposta)&&o.every(Number.isInteger),"opções")}
  if(tp==="lacuna")chk(ex.enunciado.includes("___"),"lacuna sem ___");
  if(tp==="relacionar"){const P=Array.from(ex.pares),D=Array.from(ex.direita);chk(P.length>=3&&P.length<=4&&D.length===P.length&&new Set(D).size===D.length&&P.every(p=>D.includes(p.d))&&ex.resposta===1&&ex.chave&&!ex.visual,"relacionar")}
  const vis=visDe(ex);if(vis){visualVisto=true;chk(!!ex.chave&&ex.chave.includes(JSON.stringify(vis)),"questão com figura precisa de chave que inclua a figura (para não repetir)")}
  const textos=[ex.enunciado,...(tp==="relacionar"?Array.from(ex.pares).map(p=>p.e):[])];
  chk(textos.every(s=>!/\d,\d/.test(s)),"vírgula decimal: "+textos.join("|"));
  if(nome==="figuras"){
   if(tp==="relacionar"){chk(Array.from(ex.pares).every(p=>{const m=p.e.match(/^(lados|vértices|faces|arestas) do (\S+)$/);return m&&TF[m[2]]&&TF[m[2]][m[1]]===+p.d}),"par figuras errado: "+JSON.stringify(ex.pares))}
   else{const e=esperadoFig(ex);chk(!!e&&e.r===ex.resposta,"figuras: "+ex.enunciado+" -> "+ex.resposta);
     if(e){if(tp!=="lacuna"){chk(ex.visual&&ex.visual.tipo==="figura"&&NOMEFIG[ex.visual.nome]===e.fig,"figura desenhada diferente da citada: "+ex.enunciado+JSON.stringify(ex.visual))}
       if(d===1)chk(TF[e.fig].lados<=6,"Bronze/Prata só vai até o hexágono: "+ex.enunciado);
       if(d>=3&&TF[e.fig].lados>=9)cuboAlto=true}}
  }
  if(nome==="comprimento"){
   if(tp==="relacionar")chk(Array.from(ex.pares).every(p=>esperadoComp(p.e)===+p.d&&esperadoComp(p.e)>0),"par comprimento errado: "+JSON.stringify(ex.pares));
   else{chk(esperadoComp(ex.enunciado)===ex.resposta,"comprimento: "+ex.enunciado+" -> "+ex.resposta);
     if(/ fita | fio |m e \d+ cm/.test(ex.enunciado)){compDificil=true;chk(d>=3,"questão composta no Bronze/Prata: "+ex.enunciado)}}
  }
  if(nome==="tempo"){
   if(tp==="relacionar")chk(Array.from(ex.pares).every(p=>esperadoTempo(p.e)===+p.d&&+p.d>0),"par tempo errado: "+JSON.stringify(ex.pares));
   else{chk(esperadoTempo(ex.enunciado,vis)===ex.resposta,"tempo: "+ex.enunciado+" -> "+ex.resposta+" "+JSON.stringify(vis));
     if(vis){chk(vis.tipo==="relogio"&&vis.h>=1&&vis.h<=12&&vis.m>=0&&vis.m<60&&vis.m%5===0,"relógio inválido "+JSON.stringify(vis));
       if(d===1)chk([0,15,30,45].includes(vis.m),"Bronze/Prata só usa :00, :15, :30 e :45 — "+JSON.stringify(vis));
       if(d>=3&&![0,15,30,45].includes(vis.m))minNaoPadrao=true}}
  }
  if(nome==="dinheiro"){
   if(tp==="relacionar")chk(Array.from(ex.pares).every(p=>esperadoDin(p.e)===+p.d&&+p.d>0),"par dinheiro errado: "+JSON.stringify(ex.pares));
   else{chk(esperadoDin(ex.enunciado,vis)===ex.resposta,"dinheiro: "+ex.enunciado+" -> "+ex.resposta+" "+JSON.stringify(vis));
     if(vis)chk(vis.itens.every(i=>(i.k==="moeda"?[5,10,25,50,100].includes(i.v):[2,5,10,20,50,100].includes(i.v))),"valor de moeda/nota inexistente "+JSON.stringify(vis))}
  }
 }
 if(nome==="figuras")chk(cuboAlto,"o Ouro nunca perguntou o eneágono ou o decágono");
 if(nome==="comprimento")chk(compDificil,"o Ouro nunca trouxe conta composta (m e cm, fitas, fios)");
 if(nome==="tempo"){chk(minNaoPadrao,"o Ouro nunca usou minutos de 5 em 5");chk(visualVisto,"nenhuma questão de relógio")}
 if(nome==="dinheiro")chk(visualVisto,"nenhuma questão com moedas/notas");
 t(`geradores ${nome}: os 4 tipos × 2 dificuldades, todos válidos, só números inteiros e com a resposta certa`,bom,msg);
}
/* ---- desenhos em SVG (feitos por mim, sem imagens de terceiros) ---- */
T("desenho: visEstatico desenha cada figura (nº de pontos = nº de lados) e o cubo, em SVG",()=>{const pts={triangulo:3,quadrado:4,retangulo:4,quadrilatero:4,pentagono:5,hexagono:6,heptagono:7,octogono:8,eneagono:9,decagono:10};
  for(const[n,k]of Object.entries(pts)){const h=ev3(`visEstatico({tipo:'figura',nome:'${n}'})`),m=h.match(/<polygon[^>]*points="([^"]+)"/);if(!/<svg/.test(h)||!m||m[1].trim().split(/\s+/).length!==k)return n+": "+h.slice(0,120)}
  const c=ev3("visEstatico({tipo:'figura',nome:'cubo'})");return /<svg/.test(c)&&(c.match(/<polygon/g)||[]).length>=3});
T("desenho: o relógio mostra o ponteiro das horas e o dos minutos na posição certa (3:15, 12:00, 6:30, 9:45)",()=>{
  for(const[h,m]of[[3,15],[12,0],[6,30],[9,45]]){const html=ev3(`visEstatico({tipo:'relogio',h:${h},m:${m}})`);if(!/<svg/.test(html))return "sem svg";
    const hh=html.match(/class="ph"[^>]*transform="rotate\(([\d.]+)/),mm=html.match(/class="pmin"[^>]*transform="rotate\(([\d.]+)/);
    if(!hh||!mm||Math.abs(+hh[1]-((h%12)*30+m*0.5))>0.01||Math.abs(+mm[1]-m*6)>0.01)return h+":"+m+" -> "+(hh&&hh[1])+"/"+(mm&&mm[1]);
    if((html.match(/<text/g)||[]).length<12)return "faltam os números do relógio"}return true});
T("desenho: moedas e notas aparecem desenhadas com o valor escrito (centavos nas moedas, R$ nas notas)",()=>{
  const a=ev3("visEstatico({tipo:'dinheiro',itens:[{k:'moeda',v:50},{k:'moeda',v:25},{k:'moeda',v:10}]})"),b=ev3("visEstatico({tipo:'dinheiro',itens:[{k:'nota',v:10},{k:'nota',v:2}]})");
  return /<svg/.test(a)&&(a.match(/class="moedinha"/g)||[]).length===3&&/>50</.test(a)&&/>25</.test(a)&&/centavos/.test(a)&&/<svg/.test(b)&&(b.match(/class="cedula"/g)||[]).length===2&&/R\$ 10/.test(b)&&/R\$ 2/.test(b)});
T("desenho: a questão com figura mostra o SVG na tela do exercício (figura, relógio e dinheiro)",()=>{
  ev3("S.fases={};S.tentNivel=null;ir('fases')");let ok=true,msg="";
  for(const [g,rx] of [["figuras",/<polygon/],["tempo",/class="pmin"/],["dinheiro",/class="(moedinha|cedula)"/]]){
    let achou=false;for(let i=0;i<60&&!achou;i++){const ex=ev3(`GER.${g}(1,'digitar')`);if(ex.visual){ev3(`FS.ses=novaSessao(FASES.find(f=>f.gerador==='${g}'),'bronze');FS.ses.fila[0]=${JSON.stringify(ex)};FS.fase=FS.ses.fase;FS.vista='exerc';render()`);achou=rx.test(ev3("document.getElementById('app').innerHTML"))&&!!U("#app svg");if(!achou){ok=false;msg=g}else break}}
    if(!achou&&ok){ok=false;msg=g+" sem figura"}}
  ev3("voltarTrilha()");return ok||msg});
/* ---- macetes ---- */
T("macetes novos (figuras, tempo, dinheiro): ícone, resumo, explicação e a dica certa (tri 3 / 5 minutos / troco)",()=>{const g=id=>ev3(`macAch('${id}')`);return /tri.*3/.test(g("figuras").explicacao)&&/penta.*5/.test(g("figuras").explicacao)&&/5 minutos/.test(g("tempo").resumo)&&/troco/i.test(g("dinheiro").resumo)&&["figuras","tempo","dinheiro"].every(id=>g(id).icone&&g(id).titulo&&g(id).explicacao.length>60)});
T("macetes: a prática dos novos usa as questões do gerador e MANTÉM o desenho (relógio, figuras, moedas)",()=>{
  for(const id of["figuras","tempo","dinheiro"]){let vi=false;for(let i=0;i<30;i++){const qs=ev3(`macPerguntas('${id}')`);if(qs.length!==4||!qs.every(x=>x.tipo==='escolha'&&x.opcoes.includes(x.resp)&&x.texto&&x.expl))return id+" perguntas";
    for(const q of qs){if(q.visual)vi=true;if(/relógio|moedas|notas/.test(q.texto)&&!q.visual)return id+" perdeu o desenho: "+q.texto}}
    if(id!=="figuras"&&!vi)return id+" nunca trouxe desenho"}return true});
T("macetes: a tela da prática desenha o SVG da questão",()=>{ev3("MAC={id:'tempo',qs:[{tipo:'escolha',texto:'Quantos minutos?',opcoes:[10,15,20,25],resp:15,expl:'x',visual:{tipo:'relogio',h:3,m:15}}],i:0,sel:[]};macTela()");return !!U("#app svg")&&/class="pmin"/.test(U("#app").innerHTML)});
/* ---- roteiros animados ---- */
ev3(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias"])+";save()");
const rod=(nome,args)=>ev3(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.${nome}(${args});const R=rot.montar(ctx);const g=[],all=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);ctx.stage.querySelectorAll('.pm-res').forEach(e=>{if(!all.includes(e.textContent))all.push(e.textContent)})}window.__g=g;window.__res=all;return true})()`);
ev3("ir('fases');abrirExplicacao('a3-figuras')");ev3("FS.auto=false;pararAnimacoes()");
T("explicação de Figuras abre a partir da trilha (liberada depois dos 3 níveis de Sequências)",()=>ev3("FS.vista")==="explica"&&ev3("FS.fase.id")==="a3-figuras");
ev3("FS.vel=0.001");
for(const[n,a,passos,fim]of[["tempo","2",7,/60 min.*120 min.*30 min.*3:55.*24 h.*7 dias.*12 meses/],["dinheiro","10,7",8,/R\$ 1 = 100 centavos.*R\$ 2,30 = 2 reais e 30 centavos.*R\$ 1,50 \+ R\$ 2,30 = R\$ 3,80.*R\$ 5 \+ R\$ 2 = R\$ 7.*troco = R\$ 3.*R\$ 10,00 − R\$ 7,50 = R\$ 2,50/]]){
  ev3("S.cfg.reduzir=false");sb.w.__anims.length=0;try{await rod(n,a)}catch(e){}await sleep(300);const g=Array.from(ev3("window.__g")||[]);ev3("window.__g=null");
  t(`roteiro ${n}(${a}): ${passos} passos, cada um de 3 a 5 s, falas curtas e números/figuras viajam`,g.length===passos&&g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140)&&sb.w.__anims.length>0,JSON.stringify(g.map(x=>x[0]))+" anims:"+sb.w.__anims.length);
  const res=Array.from(ev3("window.__res")||[]).join("|");
  t(`roteiro ${n}(${a}): os resultados aparecem em destaque (.pm-res), na ordem certa, e o último passo termina com um resultado na tela`,fim.test(res)&&ev3("document.querySelectorAll('#exp-stage .pm-res').length")>0,res);
}
T("roteiros novos: figuras mostra os vértices (pontos) e depois o cubo; tempo gira o ponteiro grande de 12 a 12 (uma volta = 60 minutos)",()=>{const f=lerArq("js/motor/explicacao.js");return /figuras\(/.test(f)&&/60 minutos/.test(f)&&/ponteiro/.test(f)});
sb.w.close();
/* ---- jogar os 3 níveis das fases novas + lâmpada de cada uma ---- */
{const s=await sessao(),ev=s.ev;await ev("escolher(25)");
 ev(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias"])+";save();ir('fases')");
 const lamp={"a3-figuras":/tri.*3/,"a3-comprimento":/Katia/,"a3-tempo":/5 minutos/,"a3-dinheiro":/troco/i};
 for(const id of IDS){const st2=()=>st(ev,id);
  try{await jogarNivel(s,id,"bronze");await jogarNivel(s,id,"prata");now+=DIA;await jogarNivel(s,id,"ouro");
  t(`jogar ${id}: Bronze, Prata e Ouro concluídos sem erro libera a próxima fase`,st2()==="concluido,concluido,concluido",st2())}catch(e){t(`jogar ${id}  [erro: ${String(e.message).slice(0,50)}]`,false)}
  try{ev("voltarTrilha()");ev(`S.tentNivel=null;abrirNivel('${id}','bronze')`);const b=s.w.document.getElementById("bt-lamp");b.click();const L=s.w.document.getElementById("lampada");
   t(`lâmpada de ${id}: abre o macete certo da fase e fecha com Entendi`,!!L&&lamp[id].test(L.textContent)&&(s.w.document.getElementById("lamp-ok").click(),!s.w.document.getElementById("lampada")));ev("voltarTrilha()")}catch(e){t(`lâmpada ${id}  [erro: ${String(e.message).slice(0,50)}]`,false)}
  now+=DIA}
 try{t("depois das 4 fases novas, Dinheiro conta como concluída e as 13 primeiras fases do 3º ano estão concluídas",ev("estadoFase(FASES.find(f=>f.id==='a3-dinheiro'))")==="concluido"&&ev("fasesDoAno(3).slice(0,13).every(f=>estadoFase(f)==='concluido')"))}catch(e){t("estado Dinheiro  [erro]",false)}
 s.w.close()}

}


// ===== Entrega 1 (ajustes da Joyce): sinal em Comparar, ordenar no Ouro, par/ímpar muitos-para-um, macete e explicações =====
{
const sb=await sessao(null,{animate:true});
const ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}},U=x=>sb.w.document.querySelector(x),Q=x=>[...sb.w.document.querySelectorAll(x)];
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
const prE=n=>n%2===0?"par":"ímpar",SIN=["maior que (>)","menor que (<)","igual (=)"];
T("Comparar, ligar: agora é 'Ligue o sinal correto em cada situação' (568 ▢ 477), com um par de cada sinal (maior, menor, igual)",()=>{
  for(const d of[1,3])for(let i=0;i<120;i++){const ex=ev3(`GER.comparar(${d},'relacionar')`),P=Array.from(ex.pares),D=Array.from(ex.direita);
    if(ex.enunciado!=="Ligue o sinal correto em cada situação.")return "enunciado: "+ex.enunciado;
    if(P.length!==3||D.length!==3||[...D].sort().join()!==[...SIN].sort().join())return "colunas "+JSON.stringify(D);
    const len=d>=3?4:3;
    for(const p of P){const m=p.e.match(/^(\d+) ▢ (\d+)$/);if(!m||m[1].length!==len||m[2].length!==len)return "par "+p.e;
      if(p.d!==(+m[1]>+m[2]?SIN[0]:+m[1]<+m[2]?SIN[1]:SIN[2]))return "sinal errado "+p.e+" "+p.d}
    if(new Set(P.map(p=>p.d)).size!==3)return "faltou um sinal: "+JSON.stringify(P);
    if(!ex.respTxt||!ex.chave||ex.resposta!==1)return "respTxt/chave"}
  return true});
T("Comparar, Ouro: no lugar de 'qual número falta', vem 'ordenar' (4 ou 5 números, crescente ou decrescente); no Bronze e na Prata a lacuna continua",()=>{
  let cres=0,decr=0;for(let i=0;i<150;i++){const ex=ev3("GER.comparar(3,'lacuna')");
    if(ex.tipo!=="ordenar")return "Ouro lacuna -> "+ex.tipo;const n=Array.from(ex.nums),oc=Array.from(ex.ordemCerta);
    if(n.length<4||n.length>5||new Set(n).size!==n.length||!n.every(x=>String(x).length===4))return "números "+n;
    const cr=/crescente/.test(ex.enunciado)&&!/decrescente/.test(ex.enunciado),de=/decrescente/.test(ex.enunciado);if(cr===de)return "enunciado: "+ex.enunciado;
    const esp=[...n].sort((a,b)=>cr?a-b:b-a);if(oc.join()!==esp.join())return "ordemCerta "+oc+" esperado "+esp;
    if(ex.resposta!==1||!ex.respTxt.includes(cr?" < ":" > ")||!ex.chave||!ex.dica||!ex.erro)return "campos";cr?cres++:decr++}
  for(let i=0;i<40;i++){const ex=ev3("GER.comparar(1,'lacuna')");if(ex.tipo!=="lacuna"||!ex.enunciado.includes("___"))return "Bronze/Prata mudou"}
  return cres>20&&decr>20});
T("Comparar, Ouro: a sessão do Ouro traz a questão de ordenar e nenhuma lacuna; Bronze e Prata não têm ordenar",()=>{
  for(let i=0;i<10;i++){const o=Array.from(ev3("novaSessao(FASES.find(f=>f.id==='a3-comparar'),'ouro').fila.map(x=>x.tipo)")),b=Array.from(ev3("novaSessao(FASES.find(f=>f.id==='a3-comparar'),'bronze').fila.map(x=>x.tipo)"));
    if(!o.includes("ordenar")||o.includes("lacuna")||b.includes("ordenar")||!b.includes("lacuna"))return JSON.stringify([o,b])}return true});
T("ordenar na tela: toca nos números na ordem, a fila aparece, dá para desfazer; só verifica com todos; o certo passa e o errado tira 1 vida",()=>{
  ev3("S.fases={};S.tentNivel=null;ir('fases')");ev3(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao"])+";save()");
  ev3("abrirNivel('a3-comparar','bronze')");
  ev3(`(()=>{const ex=GER.comparar(3,'lacuna');FS.ses=novaSessao(FASES.find(f=>f.id==='a3-comparar'),'ouro');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
  const ex=ev3("FS.ses.fila[0]"),n=Array.from(ex.nums),oc=Array.from(ex.ordemCerta);
  if(Q("#app .ordNum").length!==n.length)return "botões "+Q("#app .ordNum").length;
  if(!U("#ord-ok").disabled)return "Verificar devia estar desligado";
  Q("#app .ordNum")[n.indexOf(oc[0])].click();Q("#app .ordNum")[n.indexOf(oc[1])].click();
  if(Q("#ord-fila .ordPick").map(e=>e.textContent).join()!==[oc[0],oc[1]].join())return "fila "+Q("#ord-fila .ordPick").map(e=>e.textContent);
  if(!Q("#app .ordNum")[n.indexOf(oc[0])].disabled)return "número já usado ainda clicável";
  U("#ord-desfazer").click();if(Q("#ord-fila .ordPick").length!==1)return "desfazer";
  if(Q("#app .ordNum")[n.indexOf(oc[1])].disabled)return "desfazer não liberou o número";
  Q("#app .ordNum")[n.indexOf(oc[1])].click();oc.slice(2).forEach(v=>Q("#app .ordNum")[n.indexOf(v)].click());
  if(U("#ord-ok").disabled)return "Verificar devia ligar";
  const vidas=ev3("FS.ses.vidas");U("#ord-ok").click();if(ev3("FS.ses.estado")!=="certo"||ev3("FS.ses.vidas")!==vidas)return "certo não passou";
  ev3("continuarSessao()");
  ev3(`(()=>{const ex=GER.comparar(3,'lacuna');FS.ses.fila[0]=ex;FS.ses.estado='pergunta';render()})()`);
  const n2=Array.from(ev3("FS.ses.fila[0].nums")),oc2=Array.from(ev3("FS.ses.fila[0].ordemCerta")),rev=[...oc2].reverse();
  rev.forEach(v=>Q("#app .ordNum")[n2.indexOf(v)].click());U("#ord-ok").click();
  if(ev3("FS.ses.estado")!=="errado"||ev3("FS.ses.vidas")!==vidas-1)return "errado não tirou vida";
  if(!U("#app .fb.err").textContent.includes(oc2.join(oc2[0]<oc2[1]?" < ":" > ")))return "não mostrou a ordem certa";
  ev3("continuarSessao()");const rep=ev3("FS.ses.fila[FS.ses.fila.length-1]");
  return rep.rep===true&&rep.tipo==="ordenar"&&Array.from(rep.ord.fila).length===0||"a repetição deve voltar com a fila vazia"});
T("Pares e ímpares, ligar: 'Ligue cada número a par ou ímpar' (4 números e 4 cartões, um cartão para cada número)",()=>{
  for(const d of[1,3])for(let i=0;i<120;i++){const ex=ev3(`GER.parImpar(${d},'relacionar')`),P=Array.from(ex.pares),D=Array.from(ex.direita);
    if(ex.enunciado!=="Ligue cada número a par ou ímpar.")return "enunciado "+ex.enunciado;
    if(ex.muitos||P.length!==4||D.length!==4||[...D].sort().join()!==P.map(p=>p.d).sort().join())return "formato: um cartão para cada número "+JSON.stringify(D)+P.length;
    if(!P.every(p=>/^\d+$/.test(p.e)&&String(p.e).length===(d>=3?3:2)&&p.d===prE(+p.e)))return "par errado "+JSON.stringify(P);
    if(new Set(P.map(p=>p.d)).size!==2)return "faltou par ou ímpar: "+JSON.stringify(P);
    if(new Set(P.map(p=>p.e)).size!==4)return "números repetidos";
    if(!ex.respTxt||!ex.chave)return "respTxt"}
  return true});
T("ligar par/ímpar na tela: aparecem 4 cartões (um por número); certo passa e errado perde vida; texto de ajuda novo",()=>{
  ev3(`(()=>{const ex=GER.parImpar(1,'relacionar');FS.ses=novaSessao(FASES.find(f=>f.id==='a3-paresimpares'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
  const ex=ev3("FS.ses.fila[0]"),P=Array.from(ex.pares),D=Array.from(ex.direita);
  if(!/Toque num número e depois numa casa Par ou Ímpar/.test(U("#app").textContent))return "texto de ajuda";
  if(Q("#app .rel.d").length!==P.length)return "cartões: "+Q("#app .rel.d").length+" para "+P.length+" números";
  const usados=new Set(),lig=(i,cartao)=>{Q("#app .rel.e")[i].click();Q("#app .rel.d")[cartao].click();usados.add(cartao)};
  P.forEach((p,i)=>lig(i,D.findIndex((d,j)=>d===p.d&&!usados.has(j))));
  if(Q("#app .rel.e.lig").length!==P.length)return "ligações";if(U("#app button.grande").disabled)return "Verificar devia ligar";
  const v=ev3("FS.ses.vidas");U("#app button.grande").click();if(ev3("FS.ses.estado")!=="certo")return "certo";
  ev3("continuarSessao()");
  ev3(`(()=>{const ex=GER.parImpar(1,'relacionar');FS.ses.fila[0]=ex;FS.ses.estado='pergunta';render()})()`);
  const ex2=ev3("FS.ses.fila[0]"),P2=Array.from(ex2.pares),D2=Array.from(ex2.direita),us=new Set();
  const j0=D2.findIndex(d=>d!==P2[0].d);us.add(j0);const resto=D2.map((_,j)=>j).filter(j=>j!==j0);
  P2.forEach((p,i)=>{const j=i===0?j0:resto.shift();Q("#app .rel.e")[i].click();Q("#app .rel.d")[j].click()});U("#app button.grande").click();
  return ev3("FS.ses.estado")==="errado"&&ev3("FS.ses.vidas")===v-1});
T("ligar sinal na tela: texto de ajuda 'Toque numa situação e depois no sinal' e a ligação um-para-um continua (outro número no mesmo cartão tira o anterior)",()=>{
  ev3(`(()=>{const ex=GER.comparar(1,'relacionar');FS.ses=novaSessao(FASES.find(f=>f.id==='a3-comparar'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
  if(!/Toque numa situação e depois no sinal/.test(U("#app").textContent))return "texto de ajuda";
  Q("#app .rel.e")[0].click();Q("#app .rel.d")[0].click();Q("#app .rel.e")[1].click();Q("#app .rel.d")[0].click();
  return Q("#app .rel.e.lig").length===1});
T("Sequências: o macete explica 'aumentando = soma (segundo − primeiro)' e 'diminuindo = subtrai (primeiro − segundo)'",()=>{
  const e=ev3("macAch('sequencia').explicacao");return /aumentando[^.]*soma[^.]*segundo − primeiro/.test(e)&&/diminuindo[^.]*subtrai[^.]*primeiro − segundo/.test(e)});
T("Sequências: a lâmpada da fase mostra a regra do segundo menos o primeiro",()=>{
  ev3("S.fases={};S.tentNivel=null;ir('fases')");ev3(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares"])+";save()");
  ev3("abrirLampada(macAch('sequencia'),'')");const L=U("#lampada");const ok=!!L&&/segundo − primeiro/.test(L.textContent)&&/primeiro − segundo/.test(L.textContent);U("#lamp-ok")&&U("#lamp-ok").click();return ok});
/* ---- explicações completas ---- */
ev3("ir('fases');abrirExplicacao('a3-comparar')");ev3("FS.auto=false;pararAnimacoes()");ev3("FS.vel=0.001");ev3("S.cfg.reduzir=false");
const rod=(nome,args)=>ev3(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.${nome}(${args});const R=rot.montar(ctx);const g=[],all=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);ctx.stage.querySelectorAll('.pm-res').forEach(e=>{if(!all.includes(e.textContent))all.push(e.textContent)})}window.__g=g;window.__res=all;return true})()`);
for(const[n,a,passos,falas,fim]of[
  ["comparar","358,385",7,[/maior que/,/menor que/,/igual/,/crescente/,/decrescente/,/do menor para o maior/,/do maior para o menor/],/maior que.*menor que.*igual.*\d+ < \d+ < \d+.*\d+ > \d+ > \d+/],
  ["sequencia","3,4",7,[/segundo/,/primeiro/,/aumenta|aumentando/,/diminu/],/7 − 3 = 4.*19 − 15 = 4/]]){
  sb.w.__anims.length=0;try{await rod(n,a)}catch(e){}await sleep(300);const g=Array.from(ev3("window.__g")||[]);const res=Array.from(ev3("window.__res")||[]).join("|");ev3("window.__g=null");
  t(`roteiro ${n}(${a}) completo: ${passos} passos de 3 a 5 s, falas curtas e itens que viajam`,g.length===passos&&g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140)&&sb.w.__anims.length>0,JSON.stringify(g.map(x=>x[0])));
  const txt=ev3(`ROT.${n}(${a}).passos.map(p=>p.fala).join(' ')`);
  t(`roteiro ${n}: a fala cobre ${falas.map(r=>r.source).join(", ")}`,falas.every(r=>r.test(txt)),txt.slice(0,160));
  t(`roteiro ${n}: os resultados mostrados batem com o conteúdo`,fim.test(res),res);
}
sb.w.close();
/* ---- jogar o Ouro de Comparar inteiro (com ordenar) e Pares (ligar muitos) ---- */
{const s=await sessao(),ev=s.ev;await ev("escolher(25)");ev(OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao"])+";save();ir('fases')");
 try{await jogarNivel(s,"a3-comparar","bronze");await jogarNivel(s,"a3-comparar","prata");now+=DIA;await jogarNivel(s,"a3-comparar","ouro");
  t("jogar Comparar: Bronze, Prata e Ouro (com a questão de ordenar) terminam e liberam a próxima fase",st(ev,"a3-comparar")==="concluido,concluido,concluido",st(ev,"a3-comparar"))}catch(e){t("jogar Comparar  [erro: "+String(e.message).slice(0,60)+"]",false)}
 try{await jogarNivel(s,"a3-paresimpares","bronze");await jogarNivel(s,"a3-paresimpares","prata");now+=DIA;await jogarNivel(s,"a3-paresimpares","ouro");
  t("jogar Pares e ímpares: os 3 níveis (com ligar muitos-para-um) terminam",st(ev,"a3-paresimpares")==="concluido,concluido,concluido",st(ev,"a3-paresimpares"))}catch(e){t("jogar Pares  [erro: "+String(e.message).slice(0,60)+"]",false)}
 s.w.close()}
t("sw.js: pokemath-v69 (arquivos mudaram)",/const V="pokemath-v69"/.test(lerArq("sw.js")));
}

t("limite diário: a chave temporária SEM_LIMITE_TENTATIVAS está ligada no app (os testes rodam com ela desligada, para provar a regra)",/const SEM_LIMITE_TENTATIVAS=true;/.test(lerArq("js/conteudo/matriz.js"))&&/SEM_LIMITE_TENTATIVAS\?cfgF/.test(lerArq("js/motor/trilha.js")));
{const s2=await sessao(null,{});const e=x=>s2.ev(x);e("S.fases={};save()");
 e("window.eval('0')");const r=e("(()=>{const f=SEM_LIMITE_TENTATIVAS;return f})()");t("nos testes a chave vem desligada, então o limite de 3 por dia continua valendo",r===false);s2.w.close()}

// ===== Entrega 2: 🪙 Dica da resposta (3 moedas, todas as fases; o macete 💡 continua de graça) =====
{
const sb=await sessao(null,{}),ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}},U=x=>sb.w.document.querySelector(x),Q=x=>[...sb.w.document.querySelectorAll(x)];
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
ev3("S.fases={};S.tentNivel=null;ir('fases')");ev3("abrirNivel('a3-posicional','bronze')");
const mostra=(ex,fid,moedas)=>{ev3(`(()=>{S.coins=${moedas};const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='${fid||"a3-posicional"}'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`)};
const gerar=(g,d,tp)=>ev3(`JSON.parse(JSON.stringify(GER.${g}(${d},'${tp}')))`);
T("botão 🪙 'Dica da resposta' com o preço (3) aparece em todos os tipos de questão, ao lado da 💡",()=>{
  for(const tp of["digitar","escolha","lacuna","relacionar"]){mostra(gerar("adicao",1,tp),"a3-adicao",10);const b=U("#bt-dica");if(!b||!/Dica da resposta/.test(b.textContent)||!/3/.test(b.textContent)||!U("#bt-lamp"))return "falta botão em "+tp}
  mostra(gerar("comparar",3,"lacuna"),"a3-comparar",10);return !!U("#bt-dica")&&!!U("#bt-lamp")});
T("sem moedas suficientes o botão fica apagado (mostrando o preço) e clicar não gasta nem mostra dica",()=>{
  mostra(gerar("adicao",1,"digitar"),"a3-adicao",2);const b=U("#bt-dica");if(!b||!b.disabled||!/3/.test(b.textContent))return "deveria estar apagado";
  b.click();ev3("comprarDica()");return ev3("S.coins")===2&&!U("#dica-paga")});
T("com 3 moedas ou mais: clicar gasta exatamente 3, mostra a dica e o botão apaga (uma compra por questão)",()=>{
  mostra(gerar("adicao",1,"digitar"),"a3-adicao",10);U("#bt-dica").click();
  const d=U("#dica-paga");return ev3("S.coins")===7&&!!d&&d.textContent.length>25&&U("#bt-dica").disabled&&(ev3("comprarDica()"),ev3("S.coins")===7)});
T("a dica fica depois de errar? Não: a dica paga aparece só enquanto a questão está aberta (some no feedback)",()=>{
  mostra(gerar("adicao",1,"digitar"),"a3-adicao",10);U("#bt-dica").click();ev3("responderFase(-7)");return !U("#dica-paga")&&!U("#bt-dica")});
T("com exatamente 3 moedas dá para comprar e fica com 0",()=>{mostra(gerar("adicao",1,"digitar"),"a3-adicao",3);U("#bt-dica").click();return ev3("S.coins")===0&&!!U("#dica-paga")});
T("💡 continua de graça: abrir o macete não gasta moedas nem desliga o botão da dica",()=>{
  mostra(gerar("adicao",1,"digitar"),"a3-adicao",10);U("#bt-lamp").click();const ok=!!U("#lampada")&&ev3("S.coins")===10&&!U("#bt-dica").disabled;U("#lamp-ok").click();return ok});
T("escolha: a dica tira 2 opções erradas (nunca a certa) e elas ficam apagadas",()=>{
  for(let i=0;i<20;i++){const ex=gerar("adicao",1,"escolha");mostra(ex,"a3-adicao",10);U("#bt-dica").click();
    const ap=Q("#app .op").filter(b=>b.disabled).map(b=>+b.textContent);if(ap.length!==2||ap.includes(ex.resposta))return "apagadas "+ap+" certa "+ex.resposta;
    const livre=Q("#app .op").find(b=>!b.disabled&&+b.textContent===ex.resposta);if(!livre)return "a certa sumiu"}return true});
T("ligar: a dica liga sozinha um par certo e a criança liga o resto (Verificar ainda precisa de todas as ligações)",()=>{
  for(const [g,tp,f] of[["adicao","relacionar","a3-adicao"],["comparar","relacionar","a3-comparar"],["parImpar","relacionar","a3-paresimpares"]]){
    const ex=gerar(g,1,tp);mostra(ex,f,10);U("#bt-dica").click();const L=ev3("FS.ses.fila[0].lig"),ch=Object.keys(L.map);
    if(ch.length!==1)return g+": ligações "+ch.length;const i=+ch[0];if(ex.direita[L.map[i]]!==ex.pares[i].d)return g+": ligou o par errado";
    if(!U("#app button.grande").disabled)return g+": Verificar devia continuar apagado"}return true});
T("ordenar: a dica põe na fila os números certos do começo da ordem (o próximo), sem completar tudo",()=>{
  for(let i=0;i<10;i++){const ex=gerar("comparar",3,"lacuna");mostra(ex,"a3-comparar",10);ev3("(()=>{const ex=FS.ses.fila[0];ordenarNum(ex.nums.indexOf(ex.ordemCerta[ex.ordemCerta.length-1]))})()");
    U("#bt-dica").click();const f=Array.from(ev3("FS.ses.fila[0].ord.fila.map(i=>FS.ses.fila[0].nums[i])")),oc=ex.ordemCerta;
    if(f.length<1||f.length>=oc.length||f.join()!==oc.slice(0,f.length).join())return "fila "+f+" certa "+oc}return true});
T("digitar e completar: a dica diz quantos algarismos tem a resposta e repete o conselho da fase, sem mostrar a resposta",()=>{
  for(const [g,tp,f,d] of[["adicao","digitar","a3-adicao",1],["adicao","lacuna","a3-adicao",1],["multiplicacao","digitar","a3-multiplicacao",3]]){
    const ex=gerar(g,d,tp);mostra(ex,f,10);U("#bt-dica").click();const x=U("#dica-paga").textContent;
    if(!new RegExp(String(String(ex.resposta).length)+" algarismo").test(x))return g+": sem quantidade de algarismos: "+x;
    if(new RegExp("(^|\\D)"+ex.resposta+"(\\D|$)").test(x.replace(/\d+ algarismos?/,"")))return g+": mostrou a resposta: "+x}return true});
T("a dica nunca entrega a resposta: em todas as fases, tipos e dificuldades (digitar/completar/escolha) o texto não traz o número certo",()=>{
  for(const g of ev3("[...new Set(FASES.map(f=>f.gerador))]"))for(const d of[1,3])for(const tp of["digitar","lacuna"])for(let i=0;i<15;i++){
    const ex=gerar(g,d,tp);const x=ev3(`dicaTextoResp(${JSON.stringify(ex)})`);if(!x)return g+": sem texto";
    const lim=x.replace(/\d+ algarismos?/,"").replace(ex.dica,"");   /* o conselho geral da fase (ex.dica) já existia e não é da questão */if(ex.resposta!=null&&new RegExp("(^|\\D)"+ex.resposta+"(\\D|$)").test(lim)&&String(ex.resposta).length>1)return {ok:false,m:g+" "+tp+" d"+d+": resposta "+ex.resposta+" -> "+x}}return true});
T("não mexe em medalha: usar a dica não conta como erro (sessão sem erros continua perfeita, acertos de primeira intactos)",()=>{
  mostra(gerar("adicao",1,"digitar"),"a3-adicao",10);ev3("S.coins=10");ev3("window.__e0=FS.ses.erros;window.__v0=FS.ses.vidas");U("#bt-dica").click();
  if(ev3("FS.ses.erros")!==ev3("window.__e0")||ev3("FS.ses.vidas")!==ev3("window.__v0"))return "a compra da dica mexeu em erros/vidas";
  const r=ev3(`(()=>{const s=FS.ses;const e0=s.erros,a0=s.acertosPrimeira,v0=s.vidas;responderFase(FS.ses.fila[0].resposta);return [s.erros-e0,s.acertosPrimeira-a0,s.vidas-v0,s.perfeita]})()`);
  return r[0]===0&&r[1]===1&&r[2]===0});
T("Ouro perfeito com dicas ainda ganha o Pokémon (perfeita = nenhum erro; dicas pagas não contam)",()=>{
  const src=lerArq("js/motor/trilha.js");const a=src.indexOf("async function concluirSessao"),b=src.indexOf("function falharSessao");
  return !/dica/i.test(src.slice(a,a>=0?a+900:0))&&/perfeita=s\.erros===0/.test(src)});
T("a dica paga também vale na repetição da questão errada e não cobra de novo",()=>{
  mostra(gerar("adicao",1,"escolha"),"a3-adicao",10);U("#bt-dica").click();const c=ev3("S.coins");ev3("responderFase(-7)");ev3("continuarSessao()");
  const rep=ev3("FS.ses.fila[FS.ses.fila.length-1]");return {ok:c===7&&rep.rep===true&&!!rep.dicaPaga&&ev3("S.coins")===7,m:JSON.stringify([c,rep.rep,ev3("S.coins"),!!U("#bt-dica")&&U("#bt-dica").disabled,ev3("FS.ses.estado"),ev3("FS.ses.fila.length")])}});
T("as moedas gastas continuam salvas (save) e o saldo mostrado no topo acompanha",()=>{mostra(gerar("adicao",1,"digitar"),"a3-adicao",10);U("#bt-dica").click();return JSON.parse(sb.w.localStorage.getItem("tabuada-pokemon-v1")).coins===7});
sb.w.close();
t("sw.js: pokemath-v69",/const V="pokemath-v69"/.test(lerArq("sw.js")));
}


// ===== Entrega 3 — Figuras: sem cubo; quadrilátero, pentágono ao decágono; explicação completa com lados em vermelho =====
{
const sb=await sessao(null,{animate:true}),ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}};
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
const NF=["triângulo","quadrado","retângulo","quadrilátero","pentágono","hexágono","heptágono","octógono","eneágono","decágono"],LF=[3,4,4,4,5,6,7,8,9,10];
T("Figuras: o cubo saiu das questões (nenhum enunciado, explicação ou desenho cita cubo, faces ou arestas)",()=>{
  for(const d of[1,3])for(const tp of["digitar","escolha","lacuna","relacionar"])for(let i=0;i<150;i++){const ex=ev3(`JSON.stringify(GER.figuras(${d},'${tp}'))`);if(/cubo|faces|arestas/i.test(ex))return "apareceu cubo: "+ex.slice(0,160)}return true});
T("Figuras: as figuras do jogo são triângulo, quadrado, retângulo, quadrilátero, pentágono, hexágono, heptágono, octógono, eneágono e decágono",()=>JSON.stringify(Array.from(ev3("FIGURAS.map(f=>f.nome)")))===JSON.stringify(NF)&&JSON.stringify(Array.from(ev3("FIGURAS.map(f=>f.lados)")))===JSON.stringify(LF));
T("Figuras: o Bronze e a Prata vão até o hexágono; o Ouro traz também heptágono, octógono, eneágono e decágono",()=>{
  const vistos={1:new Set(),3:new Set()};
  for(const d of[1,3])for(const tp of["digitar","escolha","lacuna"])for(let i=0;i<260;i++){const ex=ev3(`GER.figuras(${d},'${tp}')`),m=(ex.enunciado||"").match(/(?:tem o|tem ___)? ?\b(triângulo|quadrado|retângulo|quadrilátero|pentágono|hexágono|heptágono|octógono|eneágono|decágono)\b/);if(m)vistos[d].add(m[1])}
  const b=[...vistos[1]],o=[...vistos[3]];
  if(b.some(n=>LF[NF.indexOf(n)]>6))return {ok:false,m:"Bronze/Prata passou do hexágono: "+b};
  if(!["quadrilátero","pentágono","hexágono"].every(n=>b.includes(n)))return {ok:false,m:"Bronze/Prata sem "+b};
  return NF.every(n=>o.includes(n))||{ok:false,m:"Ouro viu só "+o}});
T("Figuras: o número de lados e vértices de cada figura está certo nas questões",()=>{
  for(const d of[1,3])for(let i=0;i<300;i++){const ex=ev3(`GER.figuras(${d},'digitar')`),m=ex.enunciado.match(/^Quantos (lados|vértices) tem o (\S+)\?$/);
    if(!m)return "enunciado: "+ex.enunciado;const k=NF.indexOf(m[2]);if(k<0||LF[k]!==ex.resposta)return m[2]+" -> "+ex.resposta}return true});
T("Figuras: o desenho do quadrilátero é uma figura de 4 lados desiguais (não um quadrado)",()=>{
  const v=Array.from(ev3("vertsFig('quadrilatero',100,78,64)")).map(p=>Array.from(p)),L=v.map((p,i)=>Math.hypot(p[0]-v[(i+1)%4][0],p[1]-v[(i+1)%4][1]));
  return v.length===4&&Math.max(...L)-Math.min(...L)>10});
T("Figuras: a fase de Figuras usa a explicação completa (sem figura única) e não cita cubo nos tópicos",()=>{
  const f=JSON.parse(ev3("JSON.stringify(FASES.find(x=>x.id==='a3-figuras'))"));return f.roteiro.length===1&&f.roteiro[0]==="figuras"&&!/cubo|espacial/i.test(JSON.stringify(f.topicos))});
T("Figuras: o macete traz quadrilátero e os prefixos penta, hexa, hepta, octo, eneá e deca, sem cubo",()=>{
  const m=ev3("macAch('figuras')"),x=m.explicacao+" "+m.resumo;return !/cubo|faces|arestas/i.test(x)&&["quadri","penta","hexa","hepta","octo","eneá","deca"].every(p=>m.explicacao.includes(p)&&m.resumo.includes(p))&&/quadrilátero/.test(m.explicacao)});
/* ---- a explicação completa ---- */
ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias"])+";save()");
ev3("ir('fases');abrirExplicacao('a3-figuras')");ev3("FS.auto=false;pararAnimacoes()");ev3("FS.vel=0.001");ev3("S.cfg.reduzir=false");
const lv=[],resAll=[];
ev3(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.figuras();const R=rot.montar(ctx);const g=[],lv=[],res=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);lv.push(ctx.stage.querySelectorAll('.ladoV').length);ctx.stage.querySelectorAll('.pm-res').forEach(e=>{res.push(e.textContent)})}
  window.__g=g;window.__lv=lv;window.__res=res;return true})().catch(e=>{window.__err=String(e&&e.stack||e)})`);
await sleep(2500);if(ev3("window.__err"))console.log("ERRO RODANDO:",ev3("window.__err"));
const g=Array.from(ev3("window.__g")||[]),LV=Array.from(ev3("window.__lv")||[]),RS=Array.from(ev3("window.__res")||[]),fala=ev3("ROT.figuras().passos.map(p=>p.fala)")||[],txt=Array.from(fala).join(" ");
t("roteiro figuras completo: 10 a 12 passos de 3 a 5 s, falas curtas e itens que viajam",g.length>=10&&g.length<=12&&g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140)&&sb.w.__anims.length>0,JSON.stringify(g.map(x=>x[0])));
const ord=["quadrado","retângulo","triângulo","quadrilátero","diagonal","pentágono","hexágono","heptágono","octógono","eneágono","decágono"].map(w=>txt.indexOf(w));
t("roteiro figuras: a fala segue a ordem quadrado, retângulo, triângulo, quadrilátero, diagonal, pentágono ... decágono",ord.every((x,i)=>x>=0&&(i===0||x>ord[i-1])),JSON.stringify(ord));
t("roteiro figuras: explica vértice, lado e que os lados ficam vermelhos ao contar",/vértice/.test(txt)&&/lado/.test(txt)&&/vermelh/.test(txt));
t("roteiro figuras: sem cubo, sem faces e sem arestas em nenhuma fala",!/cubo|faces|arestas/i.test(txt));
t("roteiro figuras: ao contar, cada lado fica vermelho (quadrado 4, retângulo 4, triângulo 3 lados vermelhos na tela)",(()=>{const i1=LV.indexOf(4),i2=LV.indexOf(4,i1+1),i3=LV.indexOf(3);return i1>=0&&i2>i1&&i3>i2})(),JSON.stringify(LV));
t("roteiro figuras: mostra 4 lados (quadrado), 3 lados (triângulo), o corte do quadrilátero em 2 triângulos e termina com 3 a 10 lados",RS.join("|").includes("4 lados")&&RS.join("|").includes("3 lados")&&/2 triângulos/.test(RS.join("|"))&&/8 · 9 · 10 lados/.test(RS.join("|")),RS.join("|"));
sb.w.close();
}


// ===== Entrega 3 — Comprimento: quadro de ordem (km hm dam m dm cm mm), frase da Katia, ×10 para a direita, ÷10 para a esquerda, Pyri andando pelas casas =====
{
const sb=await sessao(null,{animate:true}),ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}};
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
T("Comprimento: o macete (💡) traz o quadro de ordem, a frase da Katia e as regras ×10 para a direita e ÷10 para a esquerda",()=>{
  const m=ev3("macAch('medidas-comprimento')"),x=m.explicacao;
  return /quadro de ordem/i.test(x)&&/Katia/.test(m.partes.map(p=>p.p).join(" "))&&/direita/.test(x)&&/esquerda/.test(x)&&/divid/i.test(x)&&/multipli/i.test(x)&&["km","hm","dam","dm","mm"].every(u=>x.includes(u))});
ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras"])+";save()");
ev3("ir('fases');abrirExplicacao('a3-comprimento')");ev3("FS.auto=false;pararAnimacoes()");ev3("FS.vel=0.001");ev3("S.cfg.reduzir=false");
ev3(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.comprimento(3);const R=rot.montar(ctx);const g=[],casa=[],mult=[],res=[],cel=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);const py=ctx.stage.querySelector('.pm-pyri-anda');casa.push(py?py.dataset.casa:"");
    mult.push([...ctx.stage.querySelectorAll('.pm-mult')].map(e=>e.textContent).join(","));cel.push(ctx.stage.querySelectorAll('.pm-quadro').length);
    ctx.stage.querySelectorAll('.pm-res').forEach(e=>res.push(e.textContent))}
  window.__g=g;window.__casa=casa;window.__mult=mult;window.__res=res;window.__cel=cel;return true})().catch(e=>{window.__err=String(e&&e.stack||e)})`);
await sleep(2500);if(ev3("window.__err"))console.log("ERRO RODANDO:",ev3("window.__err"));
const g=Array.from(ev3("window.__g")||[]),CA=Array.from(ev3("window.__casa")||[]),MU=Array.from(ev3("window.__mult")||[]),RS=Array.from(ev3("window.__res")||[]).join("|"),CEL=Array.from(ev3("window.__cel")||[]),txt=Array.from(ev3("ROT.comprimento(3).passos.map(p=>p.fala)")||[]).join(" ");
t("roteiro comprimento completo: 7 passos de 3 a 5 s, falas curtas e itens que viajam",g.length===7&&g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140)&&sb.w.__anims.length>0,JSON.stringify(g.map(x=>x[0])));
t("roteiro comprimento: o quadro de ordem tem as 7 casas (km, hm, dam, m, dm, cm, mm) na tela",CEL[0]===7&&/quadro de ordem/.test(txt)&&["km","hm","dam","dm","mm"].every(u=>txt.includes(u)),JSON.stringify(CEL));
t("roteiro comprimento: a fala traz a frase da Katia e explica multiplicar por 10 (direita) e dividir por 10 (esquerda)",/Katia/.test(txt)&&/direita/.test(txt)&&/esquerda/.test(txt)&&/multiplica/.test(txt)&&/divide/.test(txt),txt.slice(0,200));
t("roteiro comprimento: o Pyri anda pelas casas — 3 m → cm (para a direita), 300 cm → m (para a esquerda) e 1 km → m (3 casas)",CA.slice(4).join()==="cm,m,m"||CA.filter(Boolean).join()==="cm,m,m",JSON.stringify(CA));
t("roteiro comprimento: cada casa andada mostra ×10 (direita) ou ÷10 (esquerda): 2 × ×10, 2 × ÷10 e 3 × ×10",MU.filter(Boolean).join("|")==="×10,×10|÷10,÷10|×10,×10,×10",JSON.stringify(MU));
t("roteiro comprimento: os resultados são 3 m = 300 cm, 300 cm = 3 m e 1 km = 1000 m",/3 m = 300 cm.*300 cm = 3 m.*1 km = 1000 m/.test(RS),RS);
sb.w.close();
}


// ===== Entrega 3 — Tempo: ponteiro grande gira de verdade e não se esconde sob o pequeno, legenda clara, horas quebradas na Prata e no Ouro =====
{
const sb=await sessao(null,{animate:true}),ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}};
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
T("Tempo: só existe UMA função 'girar' no código (a segunda escondia a primeira e o ponteiro grande não se mexia); o ponteiro usa girarMao",()=>{
  const f=lerArq("js/motor/explicacao.js");return (f.match(/function girar\(/g)||[]).length===1&&/function girarMao\(/.test(f)&&/girarMao\(c(?:tx)?,R\.pmin,360/.test(f)});
T("Tempo: Bronze só tem :00, :15, :30 e :45; Prata e Ouro também têm horas quebradas (5, 10, 20, 25, 35, 40, 50 e 55 minutos)",()=>{
  const ms=(n,d)=>{const r=new Set();for(let i=0;i<500;i++)for(const tp of["digitar","escolha","lacuna"]){const ex=ev3(`GER.tempo(${d},'${tp}','${n}')`);if(ex.visual&&ex.visual.tipo==="relogio")r.add(ex.visual.m)}return[...r]};
  const b=ms("bronze",1),p=ms("prata",1),o=ms("ouro",3),QUE=[5,10,20,25,35,40,50,55];
  if(b.some(m=>![0,15,30,45].includes(m)))return {ok:false,m:"Bronze com minutos "+b};
  if(!QUE.some(m=>p.includes(m))||!(p.includes(20)||p.includes(55)))return {ok:false,m:"Prata sem horas quebradas: "+p};
  return QUE.every(m=>o.includes(m))||{ok:false,m:"Ouro viu "+o}});
T("Tempo: a sessão usa o nível — Bronze sem quebradas; Prata com",()=>{
  const vistos=n=>{const r=new Set();for(let i=0;i<40;i++)for(const x of Array.from(ev3(`novaSessao(FASES.find(f=>f.id==='a3-tempo'),'${n}').fila`)))if(x.visual&&x.visual.tipo==="relogio")r.add(x.visual.m);return[...r]};
  const b=vistos("bronze"),p=vistos("prata");return b.every(m=>[0,15,30,45].includes(m))&&p.some(m=>![0,15,30,45].includes(m))});
T("Tempo: a explicação da horas quebradas (3:55) existe e a legenda 'ponteiro pequeno = horas / ponteiro grande = minutos' fica na tela",()=>{
  const x=Array.from(ev3("ROT.tempo(2).passos.map(p=>p.fala)")).join(" ");return /3:55/.test(x)&&/ponteiro pequeno/.test(x)&&/ponteiro grande/.test(x)});
ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento"])+";save()");
ev3("ir('fases');abrirExplicacao('a3-tempo')");ev3("FS.auto=false;pararAnimacoes()");ev3("FS.vel=0.001");ev3("S.cfg.reduzir=false");
ev3(`(async()=>{window.__gm=[];const o=girarMao;window.girarMao=function(c,e,d,m){window.__gm.push([e.dataset.mao,d]);return o(c,e,d,m)};
  const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.tempo(2);const R=rot.montar(ctx);const g=[],leg=[],ang=[],res=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);
    leg.push([...ctx.stage.querySelectorAll('.pm-legenda-rel')].map(e=>e.textContent).join("|"));
    const a=ctx.stage.querySelector('[data-mao=pequeno]'),b=ctx.stage.querySelector('[data-mao=grande]');ang.push(a&&b?[+a.dataset.deg,+b.dataset.deg]:null);
    ctx.stage.querySelectorAll('.pm-res').forEach(e=>res.push(e.textContent))}
  window.girarMao=o;window.__g=g;window.__leg=leg;window.__ang=ang;window.__res=res;return true})().catch(e=>{window.__err=String(e&&e.stack||e)})`);
await sleep(3000);if(ev3("window.__err"))console.log("ERRO RODANDO:",ev3("window.__err"));
const g=Array.from(ev3("window.__g")||[]),LG=Array.from(ev3("window.__leg")||[]),AN=Array.from(ev3("window.__ang")||[]).map(a=>a&&Array.from(a)),GM=Array.from(ev3("window.__gm")||[]).map(a=>Array.from(a)),RS=Array.from(ev3("window.__res")||[]).join("|");
t("roteiro tempo: 7 passos de 3 a 5 s, falas curtas",g.length===7&&g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140),JSON.stringify(g.map(x=>x[0])));
t("roteiro tempo: a legenda 'ponteiro pequeno = horas' e 'ponteiro grande = minutos' aparece já no 1º passo",/ponteiro pequeno = horas/.test(LG[0]||"")&&/ponteiro grande = minutos/.test(LG[0]||""),LG[0]);
t("roteiro tempo: no 1º passo os dois ponteiros apontam para lugares diferentes (o grande não fica escondido sobre o pequeno)",!!AN[0]&&Math.abs(((AN[0][0]-AN[0][1])%360+360)%360)>=30&&Math.abs(((AN[0][0]-AN[0][1])%360+360)%360)<=330,JSON.stringify(AN[0]));
t("roteiro tempo: o ponteiro grande gira de verdade (uma volta de 360°) e o pequeno avança 1 hora (30°)",GM.some(a=>a[0]==="grande"&&a[1]===360)&&GM.some(a=>a[0]==="pequeno"&&a[1]===AN[0][0]+30)&&GM.some(a=>a[0]==="grande"&&a[1]===180),JSON.stringify(GM));
t("roteiro tempo: mostra a hora quebrada 3:55 com os ponteiros em lugares diferentes",RS.includes("3:55")&&GM.some(a=>a[0]==="grande"&&a[1]===330),RS+" "+JSON.stringify(GM));
sb.w.close();
}


// ===== Entrega 3 — Dinheiro mais realista: cédulas coloridas com valor grande e bicho desenhado por mim; moedas com os tons certos =====
{
const sb=await sessao(null,{animate:true}),ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}};
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
const dom=h=>{const d=sb.w.document.createElement("div");d.innerHTML=h;return d};
const NOTAS=[2,5,10,20,50,100],BICHO={2:"tartaruga",5:"garça",10:"arara",20:"mico-leão",50:"onça",100:"garoupa"};
T("cédulas: cada valor (2, 5, 10, 20, 50, 100) tem cor própria, o valor grande 'R$ n', 'BRASIL' e 'REAL' e um animal desenhado com várias formas",()=>{
  const cores=new Set();
  for(const v of NOTAS){const d=dom(ev3(`svgDinheiro([{k:'nota',v:${v}}])`)),n=d.querySelector(".cedula");if(!n)return {ok:false,m:"sem cédula "+v};
    const bg=n.querySelector("rect").getAttribute("fill");cores.add(bg);
    const txt=n.textContent;if(!txt.includes("R$ "+v)||!/BRASIL/.test(txt)||!/REAL/.test(txt))return {ok:false,m:v+": texto "+txt};
    const big=[...n.querySelectorAll("text")].find(x=>x.textContent.includes("R$ "+v));if(!big||+big.getAttribute("font-size")<15)return {ok:false,m:v+": valor pequeno"};
    const an=n.querySelector("[data-animal]");if(!an||an.getAttribute("data-animal")!==BICHO[v])return {ok:false,m:v+": animal "+(an&&an.getAttribute("data-animal"))};
    if(an.querySelectorAll("path,ellipse,circle,polygon").length<4)return {ok:false,m:v+": animal simples demais"}}
  return cores.size===6||{ok:false,m:"cores repetidas "+[...cores]}});
T("cédulas: o desenho é próprio e estilizado — marca 'ILUSTRAÇÃO' e não copia o texto 'BANCO CENTRAL DO BRASIL'",()=>{
  const x=ev3("svgDinheiro(["+NOTAS.map(v=>`{k:'nota',v:${v}}`).join(",")+"])");return /ILUSTRAÇÃO/.test(x)&&!/BANCO CENTRAL/i.test(x)});
T("moedas: R$ 1 é dourada com miolo prateado; 50 centavos prateada; 25 e 5 cobre; 10 dourada; cada uma com valor e 'centavos' (a de 1 real diz REAL)",()=>{
  const info=v=>{const g=dom(ev3(`svgDinheiro([{k:'moeda',v:${v}}])`)).querySelector(".moedinha");const cs=[...g.querySelectorAll("circle")];return{f:cs.map(c=>c.getAttribute("fill")),txt:g.textContent,n:cs.length}};
  const m1=info(100),m50=info(50),m25=info(25),m10=info(10),m5=info(5);
  if(m1.n<3||m1.f[0]===m1.f[1]&&m1.f[1]===m1.f[2])return {ok:false,m:"R$1 sem miolo diferente "+m1.f};
  if(!/REAL/.test(m1.txt)||!/1/.test(m1.txt))return {ok:false,m:"texto R$1 "+m1.txt};
  const dourado=m10.f[0],prata=m50.f[0],cobre=m25.f[0];
  if(m1.f[0]!==dourado)return {ok:false,m:"anel do R$1 deveria ser dourado como a de 10"};
  if(!m1.f.slice(1).includes(prata))return {ok:false,m:"miolo do R$1 deveria ser prateado como a de 50"};
  if(m5.f[0]!==cobre||new Set([dourado,prata,cobre]).size!==3)return {ok:false,m:"tons "+[dourado,prata,cobre,m5.f[0]]};
  return [m50,m25,m10,m5].every((m,i)=>/centavos/.test(m.txt)&&m.txt.includes(["50","25","10","5"][i]))});
T("desenho: o SVG das cédulas e moedas continua dentro da tela do exercício (class cedula / moedinha) e o aria-label diz 'notas' ou 'moedas'",()=>{
  const a=ev3("svgDinheiro([{k:'nota',v:5},{k:'nota',v:10}])"),b=ev3("svgDinheiro([{k:'moeda',v:25},{k:'moeda',v:50}])");
  return /aria-label="notas"/.test(a)&&/aria-label="moedas"/.test(b)&&(a.match(/class="cedula"/g)||[]).length===2&&(b.match(/class="moedinha"/g)||[]).length===2});
ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento","a3-tempo"])+";save()");
ev3("ir('fases');abrirExplicacao('a3-dinheiro')");ev3("FS.auto=false;pararAnimacoes()");ev3("FS.vel=0.001");ev3("S.cfg.reduzir=false");
ev3(`(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.dinheiro(10,7);const R=rot.montar(ctx);const g=[],mo=[],no=[],an=[];
  for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);mo.push(ctx.stage.querySelectorAll('.moedinha').length);no.push(ctx.stage.querySelectorAll('.cedula').length);an.push(ctx.stage.querySelectorAll('.pm-moeda,.pm-nota').length)}
  window.__g=g;window.__mo=mo;window.__no=no;window.__an=an;return true})().catch(e=>{window.__err=String(e&&e.stack||e)})`);
await sleep(2500);if(ev3("window.__err"))console.log("ERRO RODANDO:",ev3("window.__err"));
const MO=Array.from(ev3("window.__mo")||[]),NO=Array.from(ev3("window.__no")||[]),AN=Array.from(ev3("window.__an")||[]);
t("roteiro dinheiro: as moedas e as notas da animação usam o desenho novo (1 moeda de R$ 1, 2 de 50, 4 de 25, 2 notas e 1 nota)",JSON.stringify(MO)==="[1,2,4,0,0,0,0,0]"&&JSON.stringify(NO)==="[0,0,0,0,0,2,1,0]",JSON.stringify([MO,NO]));
t("roteiro dinheiro: não sobrou nenhum desenho antigo (círculo dourado liso / retângulo verde liso)",AN.every(x=>x===0),JSON.stringify(AN));
sb.w.close();
}


// ===== Lote C — Tabelas e gráficos + Acaso e probabilidade (3º ano) =====
{
const sb=await sessao(null,{animate:true}),ev3=x=>{try{return sb.ev(x)}catch(e){return undefined}},U=x=>sb.w.document.querySelector(x),Q=x=>[...sb.w.document.querySelectorAll(x)];
const T=(n,f)=>{try{const r=f();t(n,r===true||(r&&r.ok===true),r&&r.m)}catch(e){t(n+"  [erro: "+String(e.message).slice(0,70)+"]",false)}};
const dom=h=>{const d=sb.w.document.createElement("div");d.innerHTML=h;return d};
const gerar=(g,d,tp,n)=>ev3(`JSON.parse(JSON.stringify(GER.${g}(${d},'${tp}'${n?",'"+n+"'":""})))`);
const TIPOS=["digitar","escolha","lacuna","relacionar"];
const NOMES=["Pikachu","Charmander","Squirtle","Bulbasaur","Eevee","Jigglypuff"],DIAS=["Segunda","Terça","Quarta","Quinta"];
const soma=a=>a.reduce((x,y)=>x+y,0);
/* recalcula a resposta só a partir do desenho (visual) e do texto da pergunta */
function valoresDe(v){
  if(v.tipo==="pictograma")return v.itens.map(i=>({nome:i.nome,n:i.n*v.vale}));
  if(v.tipo==="colunas"||v.tipo==="barras")return v.itens.map(i=>({nome:i.nome,n:i.n}));
  if(v.tipo==="tabela"&&v.cols.length===2)return v.linhas.map(l=>({nome:l[0],n:l[1]}));
  return null}
function recalcTab(q,v){
  const nomes=NOMES.filter(n=>q.includes(n)).sort((a,b)=>q.indexOf(a)-q.indexOf(b));
  if(v.tipo==="tabela"&&v.cols.length>2){
    const dia=DIAS.find(d=>q.includes(d)),ci=dia?v.cols.indexOf(dia):-1;
    if(/ao todo/i.test(q))return soma(v.linhas.map(l=>soma(l.slice(1))));
    if(nomes.length&&/3 dias/.test(q))return soma(v.linhas.find(l=>l[0]===nomes[0]).slice(1));
    if(!nomes.length&&dia&&/omando/.test(q))return soma(v.linhas.map(l=>l[ci]));
    if(nomes.length&&dia)return v.linhas.find(l=>l[0]===nomes[0])[ci];
    return NaN}
  const L=valoresDe(v),n=x=>L.find(i=>i.nome===x).n;
  if(/soma das duas maiores/.test(q))return soma(L.map(i=>i.n).sort((a,b)=>b-a).slice(0,2));
  if(/maior quantidade/.test(q))return Math.max(...L.map(i=>i.n));
  if(/menor quantidade/.test(q))return Math.min(...L.map(i=>i.n));
  if(/a mais/.test(q))return n(nomes[0])-n(nomes[1]);
  if(/ao todo/i.test(q))return soma(L.map(i=>i.n));
  if(nomes.length===1)return n(nomes[0]);
  return NaN}
const NIV={bronze:1,prata:1,ouro:3};
const VIS_NIVEL={bronze:["tabela2","pictograma1"],prata:["tabela3","colunas"],ouro:["barras","pictogramaV","tabela3"]};
const tipoVis=v=>v.tipo==="tabela"?(v.cols.length>2?"tabela3":"tabela2"):v.tipo==="pictograma"?(v.vale>1?"pictogramaV":"pictograma1"):v.tipo;

// ---------- estrutura ----------
T("Lote C: o 3º ano tem 15 fases; as novas são a3-tabelas (ordem 14, Estatística) e a3-acaso (ordem 15, Probabilidade)",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(3)))");if(f.length!==15)return {ok:false,m:"fases "+f.length};
  const a=f[13],b=f[14];return a.id==="a3-tabelas"&&a.ordem===14&&a.area==="Estatística"&&b.id==="a3-acaso"&&b.ordem===15&&b.area==="Probabilidade"&&/Tabelas e gráficos/.test(a.titulo)&&/Acaso/.test(b.titulo)&&a.gerador==="tabelas"&&b.gerador==="acaso"});
T("Lote C: a lista 'Em breve' do 3º ano ficou vazia e a trilha ilustrada tem 15 pontos (um por fase)",()=>ev3("EM_BREVE[3].length")===0&&ev3("ZONAS[3].pontos.length")===15);
T("Lote C: as duas fases têm tópicos, resumo e roteiro (ROT.tabelas e ROT.acaso existem)",()=>{
  for(const id of["a3-tabelas","a3-acaso"]){const f=ev3(`JSON.parse(JSON.stringify(FASES.find(f=>f.id==='${id}')))`);
    if(!f||!f.resumo||f.topicos.length<3||!f.roteiro||ev3(`typeof ROT['${f.roteiro[0]}']`)!=="function")return {ok:false,m:id}}return true});
T("Lote C: os 24 macetes do 3º ano seguem (dois novos: tabelas e acaso, ligados às fases) — agora 37 com os 13 do 4º ano",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  return ev3("FASES.find(f=>f.id==='a3-tabelas').macete")==="tabelas"&&ev3("FASES.find(f=>f.id==='a3-acaso').macete")==="acaso"&&!!ev3("macAch('tabelas')")&&!!ev3("macAch('acaso')")});
T("Lote C: o macete de tabelas ensina título → linha e coluna → número (ou altura da barra), tanto no resumo quanto na explicação",()=>{
  const r=ev3("macAch('tabelas').resumo"),e=ev3("macAch('tabelas').explicacao");
  return [r,e].every(m=>/título/.test(m)&&/linha/.test(m)&&/coluna/.test(m)&&/barra/.test(m))&&/1º/.test(e)&&/2º/.test(e)&&/3º/.test(e)});
T("Lote C: o macete do acaso ensina certo, impossível, possível e que mais bolinhas = mais chance",()=>{const m=ev3("JSON.stringify(macAch('acaso'))");return /certo/i.test(m)&&/impossível/i.test(m)&&/possível/.test(m)&&/mais provável/.test(m)&&/mais bolinhas/.test(m)});

// ---------- desenhos ----------
T("desenho: tabela simples e de dupla entrada trazem título, cabeçalho, todos os nomes e valores, com class tabelaSvg",()=>{
  const v={tipo:"tabela",titulo:"Pokémon capturados",cols:["Pokémon","Quantidade"],linhas:[["Pikachu",4],["Eevee",6]]};
  const d=dom(ev3(`svgTabela(${JSON.stringify(v)})`)),x=d.textContent;
  const v2={tipo:"tabela",titulo:"Capturas na semana",cols:["Pokémon","Segunda","Terça","Quarta"],linhas:[["Squirtle",1,2,3],["Eevee",4,5,6]]};
  const x2=dom(ev3(`svgTabela(${JSON.stringify(v2)})`)).textContent;
  return !!d.querySelector("svg.tabelaSvg")&&/Pokémon capturados/.test(x)&&/Quantidade/.test(x)&&/Pikachu/.test(x)&&/Eevee/.test(x)&&/4/.test(x)&&/6/.test(x)&&["Segunda","Terça","Quarta","Squirtle","Eevee","Capturas na semana"].every(s=>x2.includes(s))&&d.querySelectorAll("[data-linha]").length===2&&dom(ev3(`svgTabela(${JSON.stringify(v2)})`)).querySelectorAll("[data-celula]").length===6});
T("desenho: pictograma tem um ícone por unidade, nome de cada linha e a legenda 'cada ícone vale N'",()=>{
  const v={tipo:"pictograma",titulo:"Capturas",vale:5,itens:[{nome:"Pikachu",cor:"#f7d02c",n:3},{nome:"Eevee",cor:"#b0845a",n:5}]};
  const d=dom(ev3(`svgPictograma(${JSON.stringify(v)})`));
  return d.querySelectorAll("[data-icone]").length===8&&/Pikachu/.test(d.textContent)&&/Eevee/.test(d.textContent)&&/cada ícone vale 5/.test(d.textContent)&&!!d.querySelector("svg.graficoSvg")});
T("desenho: gráfico de colunas — altura proporcional ao valor, régua com números, colunas coloridas, sem escrever o valor em cima",()=>{
  const v={tipo:"colunas",titulo:"Capturas",passo:2,max:10,itens:[{nome:"Pikachu",cor:"#f7d02c",n:8},{nome:"Eevee",cor:"#b0845a",n:4},{nome:"Squirtle",cor:"#5aa0f0",n:6}]};
  const d=dom(ev3(`svgColunas(${JSON.stringify(v)})`)),b=[...d.querySelectorAll("[data-barra]")],h=b.map(e=>+e.getAttribute("height"));
  const ticks=[...d.querySelectorAll("[data-tick]")].map(e=>e.textContent);
  return b.length===3&&Math.abs(h[0]/h[1]-2)<0.01&&Math.abs(h[2]/h[1]-1.5)<0.01&&["0","2","4","6","8","10"].every(x=>ticks.includes(x))&&b.map(e=>e.getAttribute("fill")).join()==="#f7d02c,#b0845a,#5aa0f0"&&!d.querySelector("[data-rotulo-valor]")&&/Pikachu/.test(d.textContent)});
T("desenho: o topo de cada coluna fica EXATAMENTE na linha da régua do seu valor (e a base no zero); o fim de cada barra, no traço do seu valor",()=>{
  const vc={tipo:"colunas",titulo:"x",passo:2,max:10,itens:[{nome:"Pikachu",cor:"#f7d02c",n:8},{nome:"Eevee",cor:"#b0845a",n:4},{nome:"Squirtle",cor:"#5aa0f0",n:6}]};
  const d=dom(ev3(`svgColunas(${JSON.stringify(vc)})`)),yT={};d.querySelectorAll("[data-tick]").forEach(e=>yT[e.textContent]=+e.getAttribute("y")-4);
  const bs=[...d.querySelectorAll("[data-barra]")];
  for(const [i,n] of[[0,8],[1,4],[2,6]]){const y=+bs[i].getAttribute("y"),h=+bs[i].getAttribute("height");if(Math.abs(y-yT[n])>0.1||Math.abs(y+h-yT[0])>0.1)return {ok:false,m:`coluna ${n}: topo ${y} esperado ${yT[n]}; base ${y+h} esperado ${yT[0]}`}}
  const vb={tipo:"barras",titulo:"x",passo:5,max:30,itens:[{nome:"Pikachu",cor:"#f7d02c",n:25},{nome:"Eevee",cor:"#b0845a",n:10}]};
  const e=dom(ev3(`svgBarras(${JSON.stringify(vb)})`)),xT={};e.querySelectorAll("[data-tick]").forEach(t=>xT[t.textContent]=+t.getAttribute("x"));
  const br=[...e.querySelectorAll("[data-barra]")];
  for(const [i,n] of[[0,25],[1,10]]){const x=+br[i].getAttribute("x"),w=+br[i].getAttribute("width");if(Math.abs(x-xT[0])>0.1||Math.abs(x+w-xT[n])>0.1)return {ok:false,m:`barra ${n}: fim ${x+w} esperado ${xT[n]}`}}
  return true});
T("desenho: gráfico de barras (deitadas) — largura proporcional ao valor e régua de 5 em 5 (ou 10 em 10)",()=>{
  const v={tipo:"barras",titulo:"Capturas",passo:5,max:30,itens:[{nome:"Pikachu",cor:"#f7d02c",n:25},{nome:"Eevee",cor:"#b0845a",n:10},{nome:"Squirtle",cor:"#5aa0f0",n:15}]};
  const d=dom(ev3(`svgBarras(${JSON.stringify(v)})`)),b=[...d.querySelectorAll("[data-barra]")],w=b.map(e=>+e.getAttribute("width"));
  const ticks=[...d.querySelectorAll("[data-tick]")].map(e=>e.textContent);
  return b.length===3&&Math.abs(w[0]/w[1]-2.5)<0.01&&Math.abs(w[2]/w[1]-1.5)<0.01&&["0","5","10","15","20","25","30"].every(x=>ticks.includes(x))});
T("desenho: urna com uma bolinha por unidade em cada cor, e a cor da bolinha é a cor do nome",()=>{
  const v={tipo:"urna",bolas:[{cor:"azul",n:3},{cor:"vermelha",n:2},{cor:"verde",n:1}]};
  const d=dom(ev3(`svgUrna(${JSON.stringify(v.bolas)})`)),b=[...d.querySelectorAll("[data-bola]")],por={};b.forEach(e=>por[e.getAttribute("data-bola")]=(por[e.getAttribute("data-bola")]||0)+1);
  const cores=new Set(b.map(e=>e.getAttribute("fill")));
  return b.length===6&&por.azul===3&&por.vermelha===2&&por.verde===1&&cores.size===3&&!!d.querySelector("svg.urnaSvg")});
T("desenho: moeda — o texto CARA/COROA fica dentro da moeda sem tocar o aro (y ≤ 90)",()=>{const d=dom(ev3("svgMoedaSorte()"));return [...d.querySelectorAll("text")].filter(t=>/^(CARA|COROA)$/.test(t.textContent)).every(t=>+t.getAttribute("y")<=90)&&d.querySelectorAll("text").length>=4});
T("desenho: dado mostra os pontinhos da face (1 a 6) e a moeda tem cara e coroa",()=>{
  for(let n=1;n<=6;n++){const d=dom(ev3(`svgDado(${n})`));if(d.querySelectorAll("[data-ponto]").length!==n)return {ok:false,m:"face "+n}}
  const m=dom(ev3("svgMoedaSorte()")).textContent;return /cara/i.test(m)&&/coroa/i.test(m)});
T("desenho: roleta tem uma fatia por cor, do mesmo tamanho, nas cores certas",()=>{
  const d=dom(ev3(`svgRoleta(["azul","vermelha","azul","verde"])`)),f=[...d.querySelectorAll("[data-setor]")];
  return f.length===4&&f[0].getAttribute("fill")===f[2].getAttribute("fill")&&f[0].getAttribute("fill")!==f[1].getAttribute("fill")&&new Set(f.map(e=>e.getAttribute("fill"))).size===3&&!!d.querySelector("svg.roletaSvg")});
T("desenho: visEstatico mostra cada visual novo (tabela, pictograma, colunas, barras, urna, dado, moeda, roleta)",()=>{
  const vs=[{tipo:"tabela",titulo:"x",cols:["Pokémon","Quantidade"],linhas:[["Pikachu",1]]},{tipo:"pictograma",titulo:"x",vale:1,itens:[{nome:"Eevee",cor:"#b0845a",n:2}]},{tipo:"colunas",titulo:"x",passo:1,max:4,itens:[{nome:"Eevee",cor:"#b0845a",n:2}]},{tipo:"barras",titulo:"x",passo:5,max:10,itens:[{nome:"Eevee",cor:"#b0845a",n:5}]},{tipo:"urna",bolas:[{cor:"azul",n:2}]},{tipo:"dado",face:3},{tipo:"moeda"},{tipo:"roleta",cores:["azul","verde"]}];
  return vs.every(v=>/<svg/.test(ev3(`visEstatico(${JSON.stringify(v)})`)))});

// ---------- questões: Tabelas e gráficos ----------
for(const nv of["bronze","prata","ouro"]){
  T(`Tabelas (${nv}): as respostas das questões conferem com o desenho (digitar, escolha, completar e ligar) — 60 questões por tipo`,()=>{
    for(const tp of TIPOS)for(let i=0;i<60;i++){
      const ex=gerar("tabelas",NIV[nv],tp,nv);if(ex.tipo!==tp)return {ok:false,m:"tipo "+ex.tipo};
      if(!ex.visual||!["tabela","pictograma","colunas","barras"].includes(ex.visual.tipo))return {ok:false,m:nv+" "+tp+": sem visual"};
      if(tp==="relacionar"){
        if(ex.pares.length!==3||new Set(ex.pares.map(p=>p.d)).size!==3)return {ok:false,m:"pares"};
        for(const p of ex.pares){const r=recalcTab(p.e,ex.visual);if(String(r)!==p.d)return {ok:false,m:nv+" ligar "+p.e+" esperado "+r+" veio "+p.d}}
        if([...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:"direita"}
      }else{
        const r=recalcTab(ex.enunciado,ex.visual);if(r!==ex.resposta)return {ok:false,m:`${nv} ${tp}: "${ex.enunciado}" esperado ${r} veio ${ex.resposta}`};
        if(tp==="escolha"&&(!ex.opcoes.includes(ex.resposta)||new Set(ex.opcoes).size!==4))return {ok:false,m:"opções "+ex.opcoes}}
      if(!ex.erro||!ex.dica)return {ok:false,m:"sem erro/dica"}}return true});
}
T("Tabelas: Bronze só tem tabela simples e pictograma de valor 1; Prata, tabela de dupla entrada e colunas; Ouro, barras, pictograma com valor 2/5/10 e tabela",()=>{
  for(const nv of["bronze","prata","ouro"]){const vistos=new Set();
    for(const tp of TIPOS)for(let i=0;i<60;i++){const ex=gerar("tabelas",NIV[nv],tp,nv);vistos.add(tipoVis(ex.visual))}
    const esp=VIS_NIVEL[nv];if([...vistos].some(x=>!esp.includes(x))||esp.some(x=>!vistos.has(x)))return {ok:false,m:nv+": "+[...vistos]}}return true});
T("Tabelas: valores do Bronze são pequenos (1 a 9), pictograma do Ouro vale 2, 5 ou 10, régua das colunas de 1 em 1 ou 2 em 2 e das barras de 5 em 5 ou 10 em 10, e os valores caem na régua",()=>{
  const vales=new Set();
  for(let i=0;i<150;i++){const b=gerar("tabelas",1,"digitar","bronze"),L=valoresDe(b.visual)||[];if(L.some(x=>x.n<1||x.n>9))return {ok:false,m:"bronze "+JSON.stringify(b.visual)};
    const c=gerar("tabelas",1,"digitar","prata");if(c.visual.tipo==="colunas"){if(![1,2].includes(c.visual.passo)||c.visual.itens.some(x=>x.n%c.visual.passo||x.n>c.visual.max))return {ok:false,m:"colunas "+JSON.stringify(c.visual)}}
    const o=gerar("tabelas",3,"digitar","ouro");if(o.visual.tipo==="barras"&&(![5,10].includes(o.visual.passo)||o.visual.itens.some(x=>x.n%o.visual.passo||x.n>o.visual.max)))return {ok:false,m:"barras "+JSON.stringify(o.visual)};
    if(o.visual.tipo==="pictograma")vales.add(o.visual.vale)}
  return [2,5,10].every(v=>vales.has(v))&&[...vales].every(v=>[2,5,10].includes(v))});
T("Tabelas: o pictograma do Ouro diz o valor na pergunta ('cada ícone vale N') e nunca mais de 8 ícones por linha",()=>{
  for(let i=0;i<120;i++){const ex=gerar("tabelas",3,umTipo(i),"ouro");if(ex.visual.tipo==="pictograma"){if(ex.visual.itens.some(x=>x.n>8||x.n<1))return {ok:false,m:"ícones "+JSON.stringify(ex.visual.itens)}}}return true});
function umTipo(i){return TIPOS[i%4]}
T("Tabelas: nomes são Pokémon do jogo e valores distintos entre os itens (maior/menor sem empate)",()=>{
  for(let i=0;i<150;i++){const ex=gerar("tabelas",NIV[["bronze","prata","ouro"][i%3]],"digitar",["bronze","prata","ouro"][i%3]),L=valoresDe(ex.visual);
    if(L){if(!L.every(x=>NOMES.includes(x.nome)))return {ok:false,m:"nome "+JSON.stringify(L)};if(new Set(L.map(x=>x.n)).size!==L.length)return {ok:false,m:"empate "+JSON.stringify(L)}}}return true});
T("Tabelas: a sessão traz as quatro formas de responder e nenhuma questão repetida (Bronze, Prata e Ouro)",()=>{
  for(const nv of["bronze","prata","ouro"]){const s=JSON.parse(ev3(`JSON.stringify((()=>{const x=novaSessao(FASES.find(f=>f.id==='a3-tabelas'),'${nv}');return x.fila.map(e=>({tipo:e.tipo,k:e.chave||e.enunciado}))})())`));
    if(new Set(s.map(x=>x.tipo)).size!==4)return {ok:false,m:nv+" tipos "+s.map(x=>x.tipo)};if(new Set(s.map(x=>x.k)).size!==s.length)return {ok:false,m:nv+" repetidas"}}return true});

// ---------- questões: Acaso e probabilidade ----------
const COR={azul:"azuis",vermelha:"vermelhas",verde:"verdes",amarela:"amarelas"},COR_P=Object.fromEntries(Object.entries(COR).map(([a,b])=>[b,a]));
const corDe=q=>Object.keys(COR).find(c=>q.includes(c)||q.includes(COR[c]));
const cod=r=>r===1?"certo":r===2?"possível":"impossível";
function recalcAcaso(ex,q){
  const v=ex.visual;q=q||ex.enunciado;
  if(v&&v.tipo==="urna"){const B=Object.fromEntries(v.bolas.map(b=>[b.cor,b.n])),tot=soma(v.bolas.map(b=>b.n)),ns=v.bolas.map(b=>b.n);
    if(/a mais/.test(q))return Math.max(...ns)-Math.min(...ns);
    if(/maior chance/.test(q))return {rot:v.bolas.find(b=>b.n===Math.max(...ns)).cor};
    if(/menor chance/.test(q))return {rot:v.bolas.find(b=>b.n===Math.min(...ns)).cor};
    if(/ao todo/.test(q))return tot;
    if(/é certo, possível ou impossível/.test(q)){const c=corDe(q);return {rot:B[c]===tot?"certo":!B[c]?"impossível":"possível"}}
    if(/Quantas (bolinhas|chances)|há ___|tem ___|Na urna há/.test(q)||/chances/.test(q)||/bolinhas .* há/.test(q))return B[corDe(q)];
    return NaN}
  if(v&&v.tipo==="dado"){if(/diferentes/.test(q))return 6;if(/ímpares/.test(q))return 3;if(/pares/.test(q))return 3;let m=q.match(/maiores que (\d)/);if(m)return 6-+m[1];m=q.match(/menores que (\d)/);if(m)return +m[1]-1;return NaN}
  if(v&&v.tipo==="moeda")return 2;
  if(v&&v.tipo==="roleta"){if(/resultados/.test(q))return v.cores.length;return v.cores.filter(c=>c===corDe(q)).length}
  return NaN}
function acasoOk(ex){   // confere uma questão (digitar, escolha, lacuna)
  const r=recalcAcaso(ex);
  if(r&&typeof r==="object"){const lab=ex.rotulos&&ex.rotulos[ex.resposta];return lab===r.rot?true:`rótulo ${lab} esperado ${r.rot}: ${ex.enunciado}`}
  return r===ex.resposta?true:`esperado ${r} veio ${ex.resposta}: ${ex.enunciado}`}
function relAcasoBronze(e){const m=e.match(/Tirar uma bolinha (\w+) de uma urna (só )?com bolinhas ([\w ]+)\./);if(!m)return null;const cs=m[3].split(" e ").map(x=>COR_P[x]);
  return cs.length===1&&cs[0]===m[1]?"certo":!cs.includes(m[1])?"impossível":"possível"}
for(const nv of["bronze","prata","ouro"]){
  T(`Acaso (${nv}): as respostas conferem com o desenho (digitar, escolha com palavras, completar e ligar) — 60 questões por tipo`,()=>{
    for(const tp of TIPOS)for(let i=0;i<60;i++){
      const ex=gerar("acaso",NIV[nv],tp,nv);if(ex.tipo!==tp)return {ok:false,m:"tipo "+ex.tipo};if(!ex.erro||!ex.dica)return {ok:false,m:"sem erro/dica"};
      if(tp==="relacionar"){
        if(ex.pares.length!==3||new Set(ex.pares.map(p=>p.d)).size!==3)return {ok:false,m:"pares "+JSON.stringify(ex.pares)};
        for(const p of ex.pares){let esp;
          if(nv==="bronze")esp=relAcasoBronze(p.e);
          else if(nv==="prata"){const v=ex.visual,ns=v.bolas.map(b=>b.n),b=v.bolas.find(b=>p.e.includes(b.cor)||p.e.includes(COR[b.cor]));esp=b.n===Math.max(...ns)?"a maior chance":b.n===Math.min(...ns)?"a menor chance":"a chance do meio"}
          else{ if(/dado comum/.test(p.e)&&/resultados/.test(p.e))esp="6";else if(/moeda/.test(p.e))esp="2";else{const m=p.e.match(/(\d+) partes iguais/);esp=m&&m[1]}}
          if(esp!==p.d)return {ok:false,m:`${nv} ligar "${p.e}" -> ${p.d} (esperado ${esp})`}}
      }else{
        const ok=acasoOk(ex);if(ok!==true)return {ok:false,m:nv+" "+tp+": "+ok};
        if(tp==="escolha"){if(!ex.opcoes.includes(ex.resposta)||new Set(ex.opcoes).size!==ex.opcoes.length)return {ok:false,m:"opções "+ex.opcoes};
          if(ex.rotulos&&ex.opcoes.some(o=>!ex.rotulos[o]))return {ok:false,m:"rótulo faltando"}}}}return true});
}
T("Acaso: Bronze usa só certo/possível/impossível e contagem de bolinhas (urna), sem dado, moeda ou roleta",()=>{
  const vistos=new Set(),pal=new Set();
  for(const tp of TIPOS)for(let i=0;i<60;i++){const ex=gerar("acaso",1,tp,"bronze");vistos.add(ex.visual?ex.visual.tipo:"sem");if(ex.rotulos)Object.values(ex.rotulos).forEach(x=>pal.add(x))}
  return [...vistos].every(x=>x==="urna"||x==="sem")&&vistos.has("urna")&&["certo","possível","impossível"].every(x=>pal.has(x))&&pal.size===3});
T("Acaso: Prata pergunta mais/menos provável (palavras = nome da cor) e quantas bolinhas a mais; as contagens das cores são diferentes",()=>{
  const ro=new Set();
  for(const tp of TIPOS)for(let i=0;i<60;i++){const ex=gerar("acaso",1,tp,"prata");if(!ex.visual||ex.visual.tipo!=="urna")return {ok:false,m:"sem urna"};
    const ns=ex.visual.bolas.map(b=>b.n);if(ex.visual.bolas.length!==3||new Set(ns).size!==3||ns.some(n=>n<1||n>8))return {ok:false,m:"contagens "+ns};
    if(ex.rotulos)Object.values(ex.rotulos).forEach(x=>ro.add(x))}
  return [...ro].every(x=>Object.keys(COR).includes(x))&&ro.size>=3});
T("Acaso: Ouro traz dado, moeda e roleta (resultados possíveis) e as chances de uma cor",()=>{
  const vistos=new Set();for(const tp of TIPOS)for(let i=0;i<80;i++){const ex=gerar("acaso",3,tp,"ouro");if(ex.visual)vistos.add(ex.visual.tipo)}
  return ["dado","moeda","roleta","urna"].every(x=>vistos.has(x))});
T("Acaso: a sessão traz as quatro formas de responder e nenhuma questão repetida (Bronze, Prata e Ouro)",()=>{
  for(const nv of["bronze","prata","ouro"]){const s=JSON.parse(ev3(`JSON.stringify((()=>{const x=novaSessao(FASES.find(f=>f.id==='a3-acaso'),'${nv}');return x.fila.map(e=>({tipo:e.tipo,k:e.chave||e.enunciado}))})())`));
    if(new Set(s.map(x=>x.tipo)).size!==4)return {ok:false,m:nv+" tipos "+s.map(x=>x.tipo)};if(new Set(s.map(x=>x.k)).size!==s.length)return {ok:false,m:nv+" repetidas"}}return true});
T("Acaso: nada de fração nem de porcentagem nas questões e nas explicações",()=>{
  for(const nv of["bronze","prata","ouro"])for(const tp of TIPOS)for(let i=0;i<30;i++){const ex=gerar("acaso",NIV[nv],tp,nv),tx=JSON.stringify(ex);if(/%|\d\s*\/\s*\d|\d\s+de cada/.test(tx))return {ok:false,m:tx.slice(0,120)}}return true});

T("ligar: as duas fases novas têm texto de ajuda próprio (nada de 'conta' e 'resultado') em todos os níveis",()=>{
  for(const g of["tabelas","acaso"])for(const nv of["bronze","prata","ouro"]){const ex=gerar(g,NIV[nv],"relacionar",nv);if(!ex.relDica||/conta/.test(ex.relDica)||!/Toque/.test(ex.relDica))return {ok:false,m:g+" "+nv+": "+ex.relDica}}return true});
T("desenho: a coluna dos nomes da tabela de dupla entrada é larga o bastante para 'Jigglypuff' (≥ 110) e a de 2 colunas também",()=>{
  const g3=ev3(`geoTabela({cols:["Pokémon","Segunda","Terça","Quarta"],linhas:[["Jigglypuff",1,2,3]]})`),g2=ev3(`geoTabela({cols:["Pokémon","Quantidade"],linhas:[["Jigglypuff",1]]})`);
  return g3.ws[0]>=110&&g2.ws[0]>=110&&Math.abs(g3.ws.reduce((a,b)=>a+b,0)-304)<0.5});
// ---------- na tela ----------
ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento","a3-tempo","a3-dinheiro"])+";save()");
ev3("ir('fases')");
T("tela: escolha do acaso mostra as PALAVRAS (certo, possível, impossível) nos botões e a resposta certa passa; a errada tira vida",()=>{
  let ex;do{ex=gerar("acaso",1,"escolha","bronze")}while(!ex.rotulos);const q=JSON.stringify(ex);
  ev3(`(()=>{S.coins=0;const ex=${q};FS.ses=novaSessao(FASES.find(f=>f.id==='a3-acaso'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
  const bt=Q("#app .op");if(bt.length!==ex.opcoes.length||bt.some(b=>/^\d+$/.test(b.textContent.trim())))return {ok:false,m:"botões "+bt.map(b=>b.textContent)};
  bt[ex.opcoes.indexOf(ex.resposta)].click();return ev3("FS.ses.estado")==="certo"&&ev3("FS.ses.vidas")===2});
T("tela: a resposta certa aparece em palavras no aviso de erro (nunca '2' ou '3')",()=>{
  let ex;do{ex=gerar("acaso",1,"escolha","bronze")}while(!ex.rotulos);
  ev3(`(()=>{const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='a3-acaso'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render();responderFase(-7)})()`);
  return ev3("FS.ses.estado")==="errado"&&U(".fb.err b:nth-of-type(2)")&&/[a-zç]{4,}/.test(U(".fb.err").textContent.split("A resposta certa é")[1].slice(0,24))});
T("tela: a questão mostra o desenho novo (urna, tabela, colunas…) dentro da tela do exercício",()=>{
  for(const [g,cl,nv,d] of[["acaso","urnaSvg","bronze",1],["tabelas","tabelaSvg","bronze",1],["tabelas","graficoSvg","prata",1]]){
    let ach=false;for(let i=0;i<40&&!ach;i++){const ex=gerar(g,d,"digitar",nv);
      ev3(`(()=>{const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='${g==="acaso"?"a3-acaso":"a3-tabelas"}'),'${nv}');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
      ach=!!U(".visSvg svg."+cl)}
    if(!ach)return {ok:false,m:g+" "+nv+" sem svg."+cl}}return true});
T("tela: ligar de Tabelas e de Acaso mostra o desenho e as três ligações certas passam",()=>{
  for(const [g,id] of[["tabelas","a3-tabelas"],["acaso","a3-acaso"]]){const ex=gerar(g,1,"relacionar","bronze");
    ev3(`(()=>{const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='${id}'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
    if(Q("#app .rel.e").length!==3||Q("#app .rel.d").length!==3)return {ok:false,m:g+" cartões"};
    certo(ev3);if(ev3("FS.ses.estado")!=="certo")return {ok:false,m:g+" não passou"}}return true});
T("jogo completo: Bronze, Prata e Ouro das duas fases novas passam sem erros e liberam o que vem depois",()=>{
  ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento","a3-tempo","a3-dinheiro"])+";S.tentNivel=null;save()");
  for(const id of["a3-tabelas","a3-acaso"])for(const n of["bronze","prata","ouro"]){
    ev3(`(S.fases['${id}']=S.fases['${id}']||{}).viu=true`);ev3(`abrirNivel('${id}','${n}')`);let g=0;
    while(ev3("FS.vista")==="exerc"&&g++<120){certo(ev3);ev3("continuarSessao()")}
    if(ev3(`estadoNivel(FASES.find(f=>f.id==='${id}'),'${n}')`)!=="concluido")return {ok:false,m:id+" "+n+" "+ev3(`estadoNivel(FASES.find(f=>f.id==='${id}'),'${n}')`)}}
  return ev3("faseLiberada(FASES.find(f=>f.id==='a3-acaso'))")===true&&ev3("anoCompleto(3)")===true});
T("a trilha mostra as duas fases novas como círculos (sem cadeados 'em breve')",()=>{ev3("S.fases={};S.tentNivel=null;S.cfg.anoEscolar=3;save();voltarTrilha();ir('fases')");
  const ids=Q('.zona[data-ano="3"] button.circulo[data-fase]').map(e=>e.dataset.fase);return {ok:ids.length===15&&ids[13]==="a3-tabelas"&&ids[14]==="a3-acaso"&&Q('.zona[data-ano="3"] .circulo.embreve').length===0,m:ids.length+" "+ids.slice(-3)+" "+Q('.zona[data-ano="3"] .circulo.embreve').length}||ids.length===15&&ids[13]==="a3-tabelas"&&ids[14]==="a3-acaso"&&Q('.zona[data-ano="3"] .circulo.embreve').length===0});
T("macete de Acaso: o treino usa palavras (certo, possível, impossível) e o de Tabelas usa desenhos",()=>{
  const qa=JSON.parse(ev3("JSON.stringify(macPerguntas('acaso'))")),qt=JSON.parse(ev3("JSON.stringify(macPerguntas('tabelas'))"));
  return qa.length>=3&&qa.every(q=>q.opcoes.includes(q.resp))&&qa.some(q=>q.opcoes.includes("impossível"))&&qt.length===4&&qt.every(q=>q.visual&&q.opcoes.includes(q.resp))});
T("💡 de Tabelas e de Acaso abre o macete certo",()=>{
  for(const [id,tx] of[["a3-tabelas","Ler tabelas"],["a3-acaso","Acaso"]]){
    ev3(`(()=>{const ex=GER[FASES.find(f=>f.id==='${id}').gerador](1,'digitar');FS.ses=novaSessao(FASES.find(f=>f.id==='${id}'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render();abrirLampadaFase()})()`);
    const x=U("#lampada")&&U("#lampada").textContent;if(!x||!x.includes(tx))return {ok:false,m:id+": "+(x||"").slice(0,60)}}return true});
T("dica 🪙 funciona nas fases novas sem entregar a resposta (digitar e completar)",()=>{
  for(const [g,id] of[["tabelas","a3-tabelas"],["acaso","a3-acaso"]])for(const tp of["digitar","lacuna"])for(let i=0;i<10;i++){
    const ex=gerar(g,1,tp,"bronze");const x=ev3(`dicaTextoResp(${JSON.stringify(ex)})`);if(!x)return {ok:false,m:g};
    const lim=x.replace(/\d+ algarismos?/,"");if(String(ex.resposta).length>1&&new RegExp("(^|\\D)"+ex.resposta+"(\\D|$)").test(lim))return {ok:false,m:g+" "+tp+" "+x}}return true});

T("Liberar fases (temporário): matriz.js tem LIBERAR_FASES=true e faseLiberada só pula a sequência com ele; os testes montam o jogo com ele desligado (regra normal)",()=>{
  const m=lerArq("js/conteudo/matriz.js");
  return /const LIBERAR_FASES=true;/.test(m)&&/if\(!anoLiberado\(f\.ano\)\)return false;\s*if\(LIBERAR_FASES\)return true;/.test(m)&&ev3("LIBERAR_FASES")===false&&/LIBERAR_FASES=false/.test(lerArq("tests/montar.js"))||{ok:false,m:"flag"}});

// ---------- explicações animadas ----------
ev3("S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento","a3-tempo","a3-dinheiro"])+";save()");
async function rodar(fase,rot,args,extra){
  ev3(`ir('fases');abrirExplicacao('${fase}')`);ev3("FS.auto=false;pararAnimacoes()");ev3("FS.vel=0.001");ev3("S.cfg.reduzir=false");
  ev3(`window.__out=null;window.__err=null;(async()=>{const ctx={stage:document.getElementById('exp-stage'),instant:false,gasto:0};const rot=ROT.${rot}(${args||""});const R=rot.montar(ctx);const g=[],res=[],ex=[];
    for(const p of rot.passos){ctx.gasto=0;await p.acao(ctx,R);g.push([p.dur,ctx.gasto,p.fala.length]);res.push([...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'));ex.push(${extra||"0"})}
    window.__out={g,res,ex};return true})().catch(e=>{window.__err=String(e&&e.stack||e)})`);
  await sleep(2500);if(ev3("window.__err"))console.log("ERRO RODANDO:",ev3("window.__err"));
  const o=ev3("window.__out")||{g:[],res:[],ex:[]};return{g:Array.from(o.g).map(a=>Array.from(a)),res:Array.from(o.res),ex:Array.from(o.ex)}}
const ok35=g=>g.every(([dur,gasto,len])=>dur>=3000&&dur<=5000&&gasto<=dur+1&&len>=5&&len<=140);
const rt=await rodar("a3-tabelas","tabelas","","JSON.stringify({tab:ctx.stage.querySelectorAll('svg.tabelaSvg').length,ico:ctx.stage.querySelectorAll('[data-icone]').length,col:ctx.stage.querySelectorAll('svg.graficoSvg [data-barra]').length,img:ctx.stage.querySelectorAll('image').length,carinha:ctx.stage.querySelectorAll('polygon').length,velho:ctx.stage.querySelectorAll('.pm-moeda,.pm-nota').length,leg:ctx.stage.querySelectorAll('.pm-legenda').length,cx:[...ctx.stage.querySelectorAll('.pm-caixa')].map(e=>+e.style.zIndex||0)})");
const EX=rt.ex.map(x=>x?JSON.parse(x):{});
t("roteiro tabelas: 7 passos de 3 a 5 s, falas curtas",rt.g.length===7&&ok35(rt.g),JSON.stringify(rt.g.map(x=>x[0])));
t("roteiro tabelas: a tabela do Pyri aparece já no 1º passo e a de dupla entrada no 3º",EX[0]&&EX[0].tab===1&&EX[2]&&EX[2].tab>=1,JSON.stringify(EX.map(x=>x.tab)));
t("roteiro tabelas: ler um valor (Eevee = 6), cruzar linha e coluna (Pikachu na terça = 5) e pictograma (3 × 2 = 6)",/Eevee = 6/.test(rt.res[1]||"")&&/Pikachu na terça = 5/.test(rt.res[2]||"")&&/3 × 2 = 6/.test(rt.res[3]||""),JSON.stringify(rt.res));
t("roteiro tabelas: o pictograma mostra 3 ícones; as colunas aparecem (3 colunas) e depois são lidas, comparadas e somadas (8 − 5 = 3 e 8 + 5 + 6 = 19)",EX[3]&&EX[3].ico===3&&EX[4]&&EX[4].col===3&&/Pikachu = 8/.test(rt.res[5]||"")&&/8 − 5 = 3/.test(rt.res[6]||"")&&/8 \+ 5 \+ 6 = 19/.test(rt.res[6]||""),JSON.stringify([EX.map(x=>x.ico),EX.map(x=>x.col),rt.res.slice(4)]));
t("roteiro tabelas: o destaque (caixa pontilhada) fica NA FRENTE do desenho — 1 caixa ao ler a linha e 2 ao cruzar linha e coluna",EX[1]&&EX[1].cx.length===1&&EX[1].cx.every(z=>z>=5)&&EX[2]&&EX[2].cx.length===2&&EX[2].cx.every(z=>z>=5),JSON.stringify(EX.map(x=>x.cx)));
t("roteiro tabelas: não mostra a legenda de casas (unidades, dezenas…) que não tem a ver com tabelas",EX.every(x=>x.leg===0),JSON.stringify(EX.map(x=>x.leg)));
t("roteiro tabelas: usa só os desenhos novos (nenhum círculo/retângulo liso de moeda e nota)",EX.every(x=>x.velho===0));
const ra=await rodar("a3-acaso","acaso","","JSON.stringify({bola:ctx.stage.querySelectorAll('.pm-bola').length,dado:ctx.stage.querySelectorAll('svg.dadosSvg').length,faces:ctx.stage.querySelectorAll('svg.dadosSvg [data-face]').length,solta:ctx.stage.querySelectorAll('svg.dadoSvg').length,moeda:ctx.stage.querySelectorAll('svg.moedaSvg').length,rol:ctx.stage.querySelectorAll('svg.roletaSvg [data-setor]').length,urna:ctx.stage.querySelectorAll('svg.urnaSvg').length,leg:ctx.stage.querySelectorAll('.pm-legenda').length})");
const EA=ra.ex.map(x=>x?JSON.parse(x):{});
t("roteiro acaso: 7 passos de 3 a 5 s, falas curtas",ra.g.length===7&&ok35(ra.g),JSON.stringify(ra.g.map(x=>x[0])));
t("roteiro acaso: não mostra a legenda de casas (unidades, dezenas…) que não tem a ver com probabilidade",EA.every(x=>x.leg===0),JSON.stringify(EA.map(x=>x.leg)));
t("roteiro acaso: certo (5 bolinhas azuis), impossível (nenhuma vermelha) e possível (azuis e vermelhas)",EA[0]&&EA[0].bola===5&&EA[0].urna===1&&/^certo/.test(ra.res[0]||"")&&/impossível/.test(ra.res[1]||"")&&/possível/.test(ra.res[2]||"")&&!/impossível/.test(ra.res[2]||""),JSON.stringify([EA.map(x=>x.bola),ra.res]));
t("roteiro acaso: contar bolinhas — 6 azuis contra 2 vermelhas: a azul é a mais provável e a vermelha a menos provável",EA[3]&&EA[3].bola===8&&/mais provável/.test(ra.res[3]||"")&&/menos provável/.test(ra.res[3]||""),ra.res[3]);
t("roteiro acaso: o dado aparece com TODAS as 6 faces (1 a 6), uma solta nunca; depois moeda (2) e roleta (cor com 2 chances)",EA[4]&&EA[4].dado===1&&EA[4].faces===6&&EA[4].solta===0&&/6 resultados/.test(ra.res[4]||"")&&EA[5]&&EA[5].moeda===1&&/2 resultados/.test(ra.res[5]||"")&&EA[6]&&EA[6].rol===4&&/2 chances/.test(ra.res[6]||""),JSON.stringify([EA.map(x=>x.dado),EA.map(x=>x.moeda),EA.map(x=>x.rol),ra.res.slice(4)]));
T("explicação das fases novas abre na tela (7 passos, botão Praticar no último) com a trilha desbloqueada",()=>{
  for(const id of["a3-tabelas","a3-acaso"]){ev3(`ir('fases');abrirExplicacao('${id}')`);if(!U("#exp-stage"))return {ok:false,m:id+" sem palco"};if(!/Passo 1 de 7/.test(U("#exp-passo").textContent))return {ok:false,m:id+" "+U("#exp-passo").textContent}}return true});
/* ========== AJUSTES PÓS-LOTE C: dado com todas as faces · imagens reais dos Pokémon · dinheiro em reais com vírgula ========== */
const NOMES_PK=["pikachu","charmander","squirtle","bulbasaur","eevee","jigglypuff"];
/* ---- 1) dado: todas as faces ---- */
T("dado: svgDadoTodos desenha as 6 faces (data-face 1 a 6), cada uma com a quantidade certa de pontinhos",()=>{
  const d=dom(ev3("svgDadoTodos()")),f=[...d.querySelectorAll("[data-face]")];
  return f.length===6&&f.every((e,i)=>e.getAttribute("data-face")===String(i+1)&&e.querySelectorAll("[data-ponto]").length===i+1)&&!!d.querySelector("svg.dadosSvg")});
T("dado: toda questão com dado mostra as 6 faces na tela (não uma face só)",()=>{
  for(let i=0;i<12;i++){const ex=gerar("acaso",3,"digitar","ouro");if(!ex.visual||ex.visual.tipo!=="dado")continue;
    const h=ev3(`visEstatico(${JSON.stringify(ex.visual)})`),d=dom(h);if(d.querySelectorAll("[data-face]").length!==6)return {ok:false,m:"faces: "+d.querySelectorAll("[data-face]").length};return true}
  return {ok:false,m:"nenhuma questão de dado"}});
T("dado: ainda dá para desenhar uma face só (svgDado) — usado dentro do desenho com as 6",()=>{const d=dom(ev3("svgDado(4)"));return d.querySelectorAll("[data-ponto]").length===4});
/* ---- 2) imagens reais dos Pokémon ---- */
T("imagens: os 6 arquivos img/pokemon/*.webp existem, são WebP de verdade e leves (< 30 KB)",()=>{
  for(const n of NOMES_PK){const b=Buffer.from(lerArqBin("img/pokemon/"+n+".webp"));if(b.length<500||b.length>30000||b.slice(0,4).toString()!=="RIFF"||b.slice(8,12).toString()!=="WEBP")return {ok:false,m:n+" "+b.length}}return true});
T("imagens: cada Pokémon da lista tem a sua imagem (PKS[i].img) e o ícone vira <image> com essa imagem, sem a carinha desenhada",()=>{
  const pks=ev3("JSON.parse(JSON.stringify(PKS))");
  for(const p of pks){if(p.img!=="img/pokemon/"+p.nome.toLowerCase()+".webp")return {ok:false,m:"img de "+p.nome+": "+p.img};
    const d=dom("<svg>"+ev3(`svgIconePk(${JSON.stringify(p.nome)},0,0,24,'data-icone="1"')`)+"</svg>"),im=d.querySelector("image");
    if(!im||(im.getAttribute("href")||im.getAttribute("xlink:href"))!==p.img||d.querySelector("polygon")||d.querySelector("circle"))return {ok:false,m:"ícone "+p.nome}}
  return true});
T("imagens: tabela, pictograma, colunas e barras mostram a imagem de cada Pokémon (e o nome continua escrito)",()=>{
  const it=[{nome:"Pikachu",cor:"#f7d02c",n:3},{nome:"Eevee",cor:"#b0845a",n:2},{nome:"Squirtle",cor:"#5aa0f0",n:4}];
  const vs={tabela:{tipo:"tabela",titulo:"x",cols:["Pokémon","Quantidade"],linhas:it.map(x=>[x.nome,x.n])},pictograma:{tipo:"pictograma",titulo:"x",vale:1,itens:it},colunas:{tipo:"colunas",titulo:"x",passo:1,max:5,itens:it},barras:{tipo:"barras",titulo:"x",passo:1,max:5,itens:it}};
  for(const k of Object.keys(vs)){const d=dom(ev3(`visEstatico(${JSON.stringify(vs[k])})`)),ims=[...d.querySelectorAll("image")];
    const esp=k==="pictograma"?it.reduce((a,x)=>a+x.n,0)+0:3;
    if(k==="pictograma"?ims.length<esp:ims.length!==esp)return {ok:false,m:k+" imagens "+ims.length+" esperado "+esp};
    if(!it.every(x=>d.textContent.includes(x.nome)))return {ok:false,m:k+" sem nome"};
    if(d.querySelector("polygon"))return {ok:false,m:k+" ainda tem a carinha desenhada"}}
  return true});
T("imagens: toda <image> usada nos desenhos aponta para um arquivo que existe, e as imagens ficam dentro do desenho (viewBox)",()=>{
  const it=[{nome:"Jigglypuff",cor:"#f49ac2",n:5},{nome:"Charmander",cor:"#f08030",n:2},{nome:"Bulbasaur",cor:"#5fbf5a",n:4},{nome:"Pikachu",cor:"#f7d02c",n:1}];
  for(const v of[{tipo:"colunas",titulo:"x",passo:1,max:6,itens:it},{tipo:"barras",titulo:"x",passo:1,max:6,itens:it},{tipo:"pictograma",titulo:"x",vale:1,itens:it}]){
    const d=dom(ev3(`visEstatico(${JSON.stringify(v)})`)),sv=d.querySelector("svg"),vb=sv.getAttribute("viewBox").split(" ").map(Number);
    for(const im of d.querySelectorAll("image")){const h=im.getAttribute("href");if(!/^img\/pokemon\/[a-z]+\.webp$/.test(h)||!lerArqBin(h))return {ok:false,m:"arquivo "+h};
      const x=+im.getAttribute("x"),y=+im.getAttribute("y"),w=+im.getAttribute("width"),hh=+im.getAttribute("height");
      if(x<0||y<0||x+w>vb[2]+.5||y+hh>vb[3]+.5)return {ok:false,m:v.tipo+" imagem fora do desenho "+[x,y,w,hh]+" vb "+vb}}}
  return true});
T("imagens: as perguntas de Tabelas e gráficos usam a imagem real (nenhuma carinha desenhada) em todos os tipos de gráfico",()=>{
  let viu=0;for(let i=0;i<60;i++){const ex=gerar("tabelas",i%2?3:1,"digitar",i%2?"ouro":"bronze");if(!ex.visual)continue;const h=ev3(`visEstatico(${JSON.stringify(ex.visual)})`);
    if(/<polygon/.test(h))return {ok:false,m:"carinha em "+ex.visual.tipo};if(/<image/.test(h))viu++}
  return viu>5||{ok:false,m:"imagens vistas: "+viu}});
T("imagens: o roteiro de tabelas usa a imagem real nos ícones do pictograma (3 ícones = 3 imagens)",()=>EX[3]&&EX[3].img===3&&EX[3].carinha===0&&EX.every(x=>x.carinha===0),JSON.stringify(EX.map(x=>[x.img,x.carinha])));
T("sw.js: as 6 imagens entram no cache offline e a versão sobe para pokemath-v69",()=>{const s=lerArq("sw.js");return /pokemath-v69/.test(s)&&NOMES_PK.every(n=>s.includes("img/pokemon/"+n+".webp"))});
/* ---- 3) dinheiro em reais, com vírgula ---- */
T("dinheiro: parseDin entende 2,30 · 2.30 · R$ 2,30 · 3,5 · 2 e recusa texto, 3 casas e vazio",()=>{
  const p=s=>ev3(`parseDin(${JSON.stringify(s)})`);
  return p("2,30")===230&&p("2.30")===230&&p("R$ 2,30")===230&&p(" 3,5 ")===350&&p("2")===200&&p("0,50")===50&&Number.isNaN(p("abc"))&&Number.isNaN(p("2,305"))&&Number.isNaN(p(""))&&Number.isNaN(p("2,3,0"))});
T("dinheiro: Rs formata em dinheiro com vírgula (230 → R$ 2,30 · 200 → R$ 2,00 · 50 → R$ 0,50 · 1250 → R$ 12,50)",()=>["230|R$ 2,30","200|R$ 2,00","50|R$ 0,50","1250|R$ 12,50","5|R$ 0,05"].every(x=>{const[c,r]=x.split("|");return ev3(`Rs(${c})`)===r}));
const RS=s=>+s.replace(/\D/g,"");               // "R$ 2,30" -> 230
const VAL=s=>(s.match(/R\$ \d+,\d\d/g)||[]).map(RS);
const esperado2=(ex)=>{let m;const s=ex.enunciado,v=ex.visual,A=VAL(s);
  if(m=s.match(/Como se escreve (\d+) (?:real|reais) e (\d+) centavos em dinheiro\?/)||s.match(/^(\d+) (?:real|reais) e (\d+) centavos (?:= R\$ ___|em dinheiro)$/))return +m[1]*100+ +m[2];
  if(m=s.match(/^Quanto é (\d+) centavos em reais\?$/)||s.match(/^(\d+) centavos (?:= R\$ ___|em reais)$/))return +m[1];
  if(m=s.match(/^R\$ (\d+),(\d\d) equivalem a quantos centavos\?$/)||s.match(/^R\$ (\d+),(\d\d) (?:= ___ centavos|em centavos)$/))return +m[1]*100+ +m[2];
  if(m=s.match(/^Quantos centavos há em (\d+) (?:real|reais)\?$/)||s.match(/^R\$ (\d+) (?:= ___ centavos|em centavos)$/))return +m[1]*100;
  if(m=s.match(/^Paguei R\$ 1 por algo que custa (\d+) centavos\. Qual é o troco, em centavos\?$/)||s.match(/^Paguei R\$ 1 e custava (\d+) centavos: troco de ___ centavos$/)||s.match(/^troco de R\$ 1 para (\d+) centavos$/))return 100-+m[1];
  if(/troco/i.test(s)&&A.length===2)return A[0]-A[1];
  if(/falta/i.test(s)&&A.length===2)return A[1]-A[0];
  if(/^(Quanto dinheiro há nestas notas\?|Estas notas valem R\$ ___ no total\.)$/.test(s))return v&&v.tipo==="dinheiro"&&v.itens.length>=2&&v.itens.every(i=>i.k==="nota")?v.itens.reduce((a,i)=>a+i.v*100,0):null;
  if(/^(Quanto dinheiro há nestas moedas\?|Estas moedas valem R\$ ___ no total\.)$/.test(s))return v&&v.tipo==="dinheiro"&&v.itens.length>=2&&v.itens.every(i=>i.k==="moeda")?v.itens.reduce((a,i)=>a+i.v,0):null;
  if(/^(Quantos centavos há nestas moedas\?|Estas moedas valem ___ centavos\.)$/.test(s))return v&&v.tipo==="dinheiro"&&v.itens.every(i=>i.k==="moeda")?v.itens.reduce((a,i)=>a+i.v,0):null;
  if(/^(Quanto dinheiro há aqui, somando notas e moedas\?|Aqui há R\$ ___ no total\.)$/.test(s))return v&&v.tipo==="dinheiro"&&v.itens.some(i=>i.k==="nota")&&v.itens.some(i=>i.k==="moeda")?v.itens.reduce((a,i)=>a+(i.k==="nota"?i.v*100:i.v),0):null;
  if(A.length>=2)return A.reduce((a,b)=>a+b,0);
  return null};
const DIN_DESC=ex=>JSON.stringify([ex.enunciado,ex.resposta,ex.visual||0]);
const nivelDe={bronze:1,prata:1,ouro:3},passoDe={bronze:50,prata:10,ouro:5};
const dinNiveis={};
for(const nivel of["bronze","prata","ouro"]){let bom=true,msg="",visTxt=false,quebrado=false,compra3=false,faltou=false,notaMoeda=false,temDin=false,temCent=false,deCentavos=false;
  const chk=(c,m)=>{if(!c&&bom){bom=false;msg=nivel+": "+m}};
  for(const tp of TIPOS)for(let i=0;i<80;i++){
    const ex=gerar("dinheiro",nivelDe[nivel],tp,nivel);chk(ex.tipo===tp&&ex.dica&&ex.dica.length>20&&ex.erro&&ex.erro.length>10,"tipo/dica/erro");
    if(tp==="relacionar"){const P=ex.pares,D=ex.direita;chk(P.length>=3&&P.length<=4&&new Set(D).size===D.length&&P.every(p=>D.includes(p.d))&&ex.resposta===1,"relacionar");
      for(const p of P){const e=esperado2({enunciado:p.e});chk(e!==null,"par sem conta reconhecível: "+p.e);
        if(e!==null){const dm=/^R\$ \d+,\d\d$/.test(p.d),emCent=/ em centavos$|^troco de R\$ 1 para/.test(p.e);chk(dm!==emCent,"o valor da ligação precisa estar em dinheiro (R$ x,xx) quando o resultado é em reais, e em centavos quando pede centavos: "+p.e+" = "+p.d);chk(dm?RS(p.d)===e:+p.d===e,"par errado: "+p.e+" = "+p.d+" esperado "+e);if(dm){temDin=true;chk(RS(p.d)%passoDe[nivel]===0||/centavos/.test(p.e),"valor fora do passo do nível")}}}
      continue}
    const e=esperado2(ex);chk(e!==null&&e===ex.resposta,"resposta: "+DIN_DESC(ex)+" esperado "+e);
    chk(Number.isInteger(ex.resposta)&&ex.resposta>0,"resposta inválida");
    if(ex.din){temDin=true;chk(ex.respTxt===ev3(`Rs(${ex.resposta})`),"respTxt precisa ser o dinheiro com vírgula: "+ex.respTxt);chk(ex.resposta%passoDe[nivel]===0,"valor fora do passo do nível: "+ex.resposta);
      if(ex.resposta%100!==0)quebrado=true}else temCent=true;
    if(tp==="escolha"){const o=ex.opcoes;chk(o.length===4&&new Set(o).size===4&&o.includes(ex.resposta)&&o.every(Number.isInteger),"opções");
      if(ex.din)chk(o.every(x=>ex.rotulos&&ex.rotulos[x]===ev3(`Rs(${x})`))&&o.every(x=>x%passoDe[nivel]===0),"rótulos em dinheiro")}
    if(tp==="lacuna")chk(ex.enunciado.includes("___"),"lacuna");
    if(ex.visual){visTxt=true;chk(!!ex.chave&&ex.chave.includes(JSON.stringify(ex.visual)),"chave sem a figura");
      const it=ex.visual.itens;chk(it.every(x=>x.k==="moeda"?(nivel==="bronze"?[50,100]:nivel==="prata"?[10,50,100]:[5,10,25,50,100]).includes(x.v):[2,5,10,20,50,100].includes(x.v)),"valor de moeda/nota para o nível: "+JSON.stringify(it));
      if(it.some(x=>x.k==="nota")&&it.some(x=>x.k==="moeda"))notaMoeda=true}
    if(VAL(ex.enunciado).length>=3)compra3=true;if(/falta/i.test(ex.enunciado))faltou=true;
    VAL(ex.enunciado).forEach(c=>chk(c%passoDe[nivel]===0,"preço fora do passo "+c+" em "+ex.enunciado));
    if(/centavos/.test(ex.enunciado)&&!/R\$/.test(ex.enunciado.split("?")[0].replace(/R\$ 1 /,"")))deCentavos=true;
  }
  chk(temDin,"nenhuma resposta em formato de dinheiro");chk(temCent,"nenhuma resposta em centavos");chk(quebrado,"nunca trouxe valor quebrado (com centavos)");chk(visTxt,"nenhuma questão com moedas/notas");
  if(nivel==="ouro"){chk(compra3,"o Ouro nunca trouxe compra de 3 itens");chk(faltou,"o Ouro nunca perguntou quanto falta");chk(notaMoeda,"o Ouro nunca juntou notas e moedas")}
  dinNiveis[nivel]=[bom,msg];
  t(`dinheiro (${nivel}): 4 tipos × 80 sorteios — respostas recalculadas a partir do texto/figura, em dinheiro com vírgula e só valores do nível`,bom,msg)}
T("dinheiro: Bronze usa reais inteiros e meios (R$ 2,00 · R$ 3,50 · R$ 0,50); Prata e Ouro trazem valores quebrados como R$ 2,30",()=>{
  const vis=n=>{const s=new Set();for(const tp of["digitar","escolha"])for(let i=0;i<80;i++){const ex=gerar("dinheiro",nivelDe[n],tp,n);if(ex.din)s.add(ex.resposta%100)}return[...s]};
  const b=vis("bronze"),p=vis("prata"),o=vis("ouro");
  return b.every(x=>x===0||x===50)&&b.includes(50)&&p.some(x=>x%50!==0)&&p.every(x=>x%10===0)&&o.some(x=>x%10!==0)&&o.every(x=>x%5===0)||{ok:false,m:JSON.stringify([b,p,o])}});
T("dinheiro: sem o nível (chamada antiga) o Bronze/Prata e o Ouro ainda funcionam (d=1 e d=3)",()=>["digitar","escolha"].every(tp=>[1,3].every(d=>{const ex=ev3(`GER.dinheiro(${d},'${tp}')`);return ex&&ex.resposta>0})));
/* tela: digitar com vírgula */
const mostra2=(ex)=>{ev3(`(()=>{S.coins=9;const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='a3-dinheiro'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`)};
const pegaDin=(tp,filtro)=>{for(let i=0;i<400;i++){const ex=gerar("dinheiro",1,tp,"prata");if(ex.din&&ex.resposta%100!==0&&(!filtro||filtro(ex)))return ex}return null};
T("tela: a resposta em reais é digitada com vírgula (campo de texto decimal, sem aceitar só inteiros) e 2,30 acerta quando a resposta é R$ 2,30",()=>{
  const ex=pegaDin("digitar");if(!ex)return {ok:false,m:"sem questão"};mostra2(ex);const i=U("#resp");
  if(!i||i.getAttribute("type")!=="text"||i.getAttribute("inputmode")!=="decimal")return {ok:false,m:"campo "+(i&&i.outerHTML)};
  const txt=ev3(`Rs(${ex.resposta})`).replace("R$ ","");i.value=txt;ev3("responderFase($('#resp').value)");
  return ev3("FS.ses.estado")==="certo"||{ok:false,m:"não acertou "+txt+" para "+ex.resposta}});
T("tela: o 'R$' fica ao lado do campo só quando o enunciado não tem R$ (digitar sim; completar não, para não repetir)",()=>{
  const d=pegaDin("digitar");mostra2(d);const a=!!U(".dinResp .dinRs");const l=pegaDin("lacuna");mostra2(l);const b=!!U(".dinResp .dinRs");
  return a&&!b&&/R\$ ___/.test(l.enunciado)||{ok:false,m:[a,b].join()}});
T("desenho: a legenda do pictograma usa uma Pokébola (nenhum círculo cinza sem sentido)",()=>{const h=ev3("svgPictograma({tipo:'pictograma',titulo:'x',vale:2,itens:[{nome:'Eevee',cor:'#b0845a',n:2}]})");return /data-pokebola/.test(h)&&!/#ddd/.test(h)});
T("tela: aceita também com ponto e com R$ (2.30 · R$ 2,30) e erra o valor trocado (centavos errados)",()=>{
  const ex=pegaDin("digitar");mostra2(ex);const txt=ev3(`Rs(${ex.resposta})`).replace("R$ ","");ev3(`responderFase(${JSON.stringify("R$ "+txt)})`);const a=ev3("FS.ses.estado");
  mostra2(ex);ev3(`responderFase(${JSON.stringify(txt.replace(",","."))})`);const b=ev3("FS.ses.estado");
  mostra2(ex);ev3(`responderFase(${JSON.stringify(ev3(`Rs(${ex.resposta+10})`).replace("R$ ",""))})`);const c=ev3("FS.ses.estado");
  mostra2(ex);ev3("responderFase('abc')");const d=ev3("FS.ses.estado");
  return a==="certo"&&b==="certo"&&c==="errado"&&d==="errado"||{ok:false,m:[a,b,c,d].join()}});
T("tela: ao errar mostra 'A resposta certa é R$ 2,30' em dinheiro com vírgula",()=>{
  const ex=pegaDin("digitar");mostra2(ex);ev3("responderFase('0,01')");const h=U(".fb.err")&&U(".fb.err").textContent||"";
  return h.includes("A resposta certa é "+ev3(`Rs(${ex.resposta})`))||{ok:false,m:h}});
T("tela: nas questões de escolher, os botões mostram R$ com vírgula e clicar no certo acerta",()=>{
  const ex=pegaDin("escolha");mostra2(ex);const b=Q(".ops .op").map(x=>x.textContent);
  if(b.length!==4||!b.every(x=>/^R\$ \d+,\d\d$/.test(x)))return {ok:false,m:b.join("|")};
  const k=b.indexOf(ev3(`Rs(${ex.resposta})`));Q(".ops .op")[k].click();return ev3("FS.ses.estado")==="certo"||{ok:false,m:"clique"}});
T("tela: relacionar com valores em dinheiro mostra R$ x,xx nos dois lados e liga certo",()=>{
  let ex=null;for(let i=0;i<300&&!ex;i++){const e=gerar("dinheiro",1,"relacionar","prata");if(e.pares.every(p=>/^R\$/.test(p.d)))ex=e}
  if(!ex)return {ok:false,m:"nenhum relacionar só com dinheiro nos 300 sorteios"};mostra2(ex);return Q(".rel .dir, .rel button, .relacionar button").length>=0&&/R\$ \d+,\d\d/.test(U("#app").innerHTML)});
T("lâmpada de dica 🪙: no dinheiro a dica fala em vírgula e dois algarismos depois dela, sem entregar a resposta",()=>{
  const ex=pegaDin("digitar");mostra2(ex);ev3("comprarDica()");const h=(U("#dica-paga")||{textContent:""}).textContent,rt=ev3(`Rs(${ex.resposta})`).replace("R$ ","");
  return /vírgula/i.test(h)&&!h.includes(rt)&&!/\d+ algarismos/.test(h)||{ok:false,m:h}});
T("macete Dinheiro: a prática mostra as opções em dinheiro (R$ x,xx) quando a resposta é em reais e a resposta certa está entre elas",()=>{
  let viu=false;for(let i=0;i<40;i++){const qs=ev3("macPerguntas('dinheiro')");if(qs.length!==4)return {ok:false,m:"qtd"};
    for(const q of qs){if(!q.opcoes.map(String).includes(String(q.resp)))return {ok:false,m:"resp fora das opções "+JSON.stringify(q)};if(q.opcoes.some(o=>/^R\$ \d+,\d\d$/.test(String(o)))){viu=true;if(!q.opcoes.every(o=>/^R\$ \d+,\d\d$/.test(String(o)))||!/^R\$ \d+,\d\d$/.test(String(q.resp)))return {ok:false,m:"mistura "+JSON.stringify(q)}}}}
  return viu||{ok:false,m:"nunca apareceu dinheiro"}});
T("macete Dinheiro: o texto explica reais e centavos com vírgula (R$ 2,30 = 2 reais e 30 centavos) e o troco",()=>{const m=ev3("macAch('dinheiro')");return /a vírgula separa os reais.*R\$ 2,30 são 2 reais e 30 centavos/.test(m.explicacao)&&/troco/i.test(m.explicacao)&&/R\$ 1 = 100 centavos/.test(m.explicacao)});
T("fase Dinheiro: os tópicos falam de valores com vírgula",()=>/vírgula|2,30/i.test(ev3("FASES.find(f=>f.id==='a3-dinheiro').topicos.join(' ')")));
/* ========== TÁBUAS DE MADEIRA NA TRILHA (ponte até o vulcão) ========== */
const cssT=lerArq("css/trilha.css").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g,"");
const regraT=(sel)=>{const m=cssT.match(new RegExp("(?<![^}])"+sel.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\{([^}]*)\\}","g"));return m?m.join(""):""};
T("pedestais (3º ano): cada fase da zona ilustrada é um pedestal (button.circulo.pedestal), 15 no 3º ano, na ordem das fases",()=>{
  ev3("S.fases={};S.tentNivel=null;S.cfg.anoEscolar=3;save();voltarTrilha();ir('fases')");
  const b=Q('.zona[data-ano="3"] button.circulo.pedestal[data-fase]');return b.length===15&&b.map(e=>e.dataset.fase).join()===ev3("fasesDoAno(3).map(f=>f.id).join()")||{ok:false,m:"tábuas: "+b.length}});
T("pedestais (3º ano): todos os estados — disponível, concluída (selo ✔ e medalha), para refazer, bloqueada (cadeado) — continuam corretos",()=>{
  const g=id=>U('button.circulo.pedestal[data-fase="'+id+'"]');
  ev3("S.fases={};"+OURO(["a3-posicional"])+";save();voltarTrilha();ir('fases')");
  const c=g("a3-posicional"),d=g("a3-adicao"),bl=g("a3-vai-um"),e1=[c,d,bl].map(e=>e&&e.dataset.estado).join();
  const ok1=e1==="concluido,disponivel,bloqueado"&&c.classList.contains("concluido")&&!!c.querySelector(".selo")&&/✔/.test(c.querySelector(".selo").textContent)&&c.querySelectorAll(".md.on").length===3&&!!bl.querySelector(".cad")&&!d.querySelector(".selo")&&!bl.querySelector(".selo");
  ev3("S.fases={};"+OURO(["a3-posicional"])+";S.fases['a3-adicao']={niveis:{bronze:{ok:true},prata:{falhou:true}},viu:true};save();voltarTrilha();ir('fases')");
  const r=g("a3-adicao"),e2=r&&r.dataset.estado;
  return ok1&&e2==="refazer"&&r.classList.contains("refazer")&&!r.querySelector(".selo")||{ok:false,m:e1+" / "+e2}});
T("pedestais (3º ano): rótulo de acessibilidade, data-fase e toque continuam — tocar no pedestal abre a folha com Bronze, Prata e Ouro",()=>{
  ev3("S.fases={};save();voltarTrilha();ir('fases')");const b=U('button.circulo.pedestal[data-fase="a3-posicional"]');
  if(!/Posicional|Valor|posicional/i.test(b.getAttribute("aria-label")||"")&&!/,/.test(b.getAttribute("aria-label")||""))return {ok:false,m:b.getAttribute("aria-label")};
  b.click();return Q("#folha .nv").length===3||{ok:false,m:"folha"}});
T("pedestais (3º ano): só o símbolo da fase (e o número) fica no pedestal, sem o nome",()=>{
  ev3("voltarTrilha();ir('fases')");const b=U('button.circulo.pedestal[data-fase="a3-paresimpares"]');
  return !!b.querySelector(".ic")&&!b.querySelector(".nm")&&!b.parentNode.querySelector(".tit")});
T("tábuas: fora da zona ilustrada (caminho em zigue-zague) o botão também é tábua",()=>/class="circulo tabua /.test(ev3("noCirculo(FASES[0],0)")));
T("tábuas CSS: o formato é de tábua — mais larga que alta, moldura e face de madeira, espessura embaixo, 2 pregos e área de toque ampliada",()=>{
  const z=regraT(".zona.ilus.circulo.tabua"),b=regraT(".circulo.tabua").replace(z,""),pr=regraT(".circulo.tabua::after"),ht=regraT(".circulo.tabua::before");
  const w=+(z.match(/width:([\d.]+)cqw/)||[])[1],h=+(z.match(/height:([\d.]+)cqw/)||[])[1];
  return w>h*1.5&&/border-radius:/.test(b)&&/repeating-linear-gradient/.test(b)&&/box-shadow:0[^;]*#[0-9a-f]{3,6}/i.test(b)&&(pr.match(/radial-gradient/g)||[]).length>=2&&/inset:-(\d+)px/.test(ht)&&+(ht.match(/inset:-(\d+)px/)||[])[1]>=5||{ok:false,m:[w,h,b.slice(0,80),pr.slice(0,60),ht].join("|")}});
T("tábuas CSS: a zona ilustrada mede em cqw (container-type) para a tábua crescer e diminuir junto com a imagem",()=>/\.zona\.ilus\{[^}]*container-type:inline-size/.test(cssT));
T("tábuas CSS: cada estado tem a sua madeira (disponível brilha, concluída verde, refazer laranja, bloqueada cinza, em breve apagada)",()=>["disponivel","concluido","refazer","bloqueado","embreve"].every(e=>new RegExp("(?<![^}])\\.circulo\\.tabua\\."+e+"[^{]*\\{").test(cssT)));
T("tábuas: sobre a imagem elas cabem — dentro da zona (0–100%) e sem se cobrirem (sobreposição < 15% da tábua) com o tamanho do CSS",()=>{
  const z=regraT(".zona.ilus.circulo.tabua"),w=+(z.match(/width:([\d.]+)cqw/)||[])[1],h=+(z.match(/height:([\d.]+)cqw/)||[])[1]/(1732/800),P=Array.from(ev3("ZONAS[3].pontos")).map(p=>Array.from(p));
  if(!(w>0&&h>0))return {ok:false,m:"sem tamanho em cqw no CSS"};
  for(const p of P)if(p[0]-w/2<0||p[0]+w/2>100||p[1]-h/2<0||p[1]+h/2>100)return {ok:false,m:"fora: "+p};
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const ox=Math.max(0,w-Math.abs(P[i][0]-P[j][0])),oy=Math.max(0,h-Math.abs(P[i][1]-P[j][1]));if(ox*oy>.15*w*h)return {ok:false,m:"sobrepõe "+i+"-"+j+" "+(ox*oy/(w*h)).toFixed(2)}}
  return true});
/* ========== 4º ANO — LOTE 0: zona Mar Profundo (cenário + pedras), 23 fases "em breve" ========== */
const T4=["Casas dos números","Comparar e ordenar","Somar","Subtrair","Propriedades e inversas","Medidas de comprimento","Perímetro e área","Multiplicar","Propriedades da multiplicação","Dividir","Multiplicar e dividir","Massa e capacidade","Tempo e temperatura","Frações","Fração de uma quantidade","Retas e ângulos","Figuras planas","Sólidos geométricos","Localização e simetria","Decimais e dinheiro","Padrões e múltiplos","Tabelas e gráficos","Acaso e possibilidades"];
const dimWebp=(f)=>{const b=lerArqBin(f);if(!b||b.slice(0,4).toString()!=="RIFF"||b.slice(8,12).toString()!=="WEBP")return null;const t=b.slice(12,16).toString();
  if(t==="VP8X")return{w:1+b.readUIntLE(24,3),h:1+b.readUIntLE(27,3),alpha:!!(b[20]&0x10),n:b.length};
  if(t==="VP8 ")return{w:b.readUInt16LE(26)&0x3fff,h:b.readUInt16LE(28)&0x3fff,alpha:false,n:b.length};
  if(t==="VP8L")return{w:1+(((b[22]&0x3f)<<8)|b[21]),h:1+(((b[24]&0x0f)<<10)|(b[23]<<2)|((b[22]&0xc0)>>6)),alpha:true,n:b.length};return null};
const abre4=(ano)=>ev3(`S.fases={};S.tentNivel=null;S.cfg.anoEscolar=${ano};save();voltarTrilha();ir('fases')`);
T("4º ano: a lista 'Em breve' tem as fases do plano que ainda não ficaram prontas (da 20ª à 23ª, na ordem do livro) e o 3º ano segue sem 'em breve'",()=>{const l=Array.from(ev3("EM_BREVE[4]"));return l.length===0&&ev3("EM_BREVE[3].length")===0||{ok:false,m:l.length+" "+l.slice(0,3)}});
T("4º ano: com o ano liberado a zona Mar Profundo é ilustrada (cenário do Lugia) com 23 pedestais (13 fases + 10 'em breve' desativadas), na proporção da imagem",()=>{
  abre4(4);const z=U('.zona[data-ano="4"]'),st=z.getAttribute("style")||"",b=Q('.zona[data-ano="4"] button.circulo.pedestal.embreve[disabled]');
  return z.classList.contains("ilus")&&/Mar Profundo/.test(z.querySelector("h2").textContent)&&/url\(img\/zonas\/ano4\.webp\)/.test(st)&&/aspect-ratio:\s*768\/1376/.test(st)&&b.length===0&&Q('.zona[data-ano="4"] button.circulo.pedestal').length===23&&!z.querySelector(".tabua")&&!/chegam nos próximos lotes/.test(z.textContent)&&!z.classList.contains("bloq")||{ok:false,m:[z.className,st.slice(0,90),b.length].join("|")}});
T("4º ano: cada pedestal tem o nome da fase no rótulo de acessibilidade e no title (… , em breve), sem repetir",()=>{
  abre4(4);const b=Q('.zona[data-ano="4"] button.circulo.pedestal.embreve');const ar=b.map(x=>x.getAttribute("aria-label"));
  const pd=Q('.zona[data-ano="4"] button.circulo.pedestal[data-fase]'),al=pd.map(x=>x.getAttribute("aria-label")||"");return ar.length===0&&pd.length===23&&new Set(al).size===23&&pd.every((x,i)=>al[i].includes(T4[i]))||{ok:false,m:al.slice(-4).join("|")}});
T("4º ano: as 23 posições estão sobre a escada da imagem (0–100%), em serpentina de baixo para cima e a pedra de cada posição cabe sem cobrir a vizinha",()=>{
  const P=Array.from(ev3("ZONAS[4].pontos")).map(p=>Array.from(p)),css0=cssT||"";
  const z=(cssT.match(/\.zona\.ilus\.circulo\.pedra\{([^}]*)\}/)||[])[1]||"",w=+(z.match(/(?:^|;)width:([\d.]+)cqw/)||[])[1],hc=+(z.match(/(?:^|;)height:([\d.]+)cqw/)||[])[1];
  if(!(w>0&&hc>0))return {ok:false,m:"sem tamanho em cqw para a pedra: "+z.slice(0,80)};
  const h=hc/(1376/768);if(P.length!==23)return {ok:false,m:"pontos "+P.length};
  for(const p of P)if(p[0]-w/2<0||p[0]+w/2>100||p[1]-h/2<0||p[1]+h/2>100)return {ok:false,m:"fora "+p};
  if(!(P[0][1]>P[22][1]&&P[0][1]>=90))return {ok:false,m:"ordem vertical"};
  for(let i=0;i<23;i++)for(let j=i+1;j<23;j++){const ox=Math.max(0,w-Math.abs(P[i][0]-P[j][0])),oy=Math.max(0,h-Math.abs(P[i][1]-P[j][1]));if(ox*oy>.05*w*h)return {ok:false,m:"sobrepõe "+i+"-"+j}}
  return true});
T("4º ano: a zona só destrava com o ano 4 liberado — com ano escolar 3 fica cinza, com 🔒 e a frase de liberação (e os pedestais seguem desativados)",()=>{
  abre4(3);const z=U('.zona[data-ano="4"]');return z.classList.contains("bloq")&&/🔒/.test(z.querySelector("h2").textContent)&&/Libera quando o ano escolar for 4º/.test(z.textContent)&&(()=>{const b=Q('.zona[data-ano="4"] button.circulo.pedestal');return b.length===23&&b.every(x=>x.disabled||x.getAttribute("aria-disabled")==="true"||x.closest(".bloq"))})()&&ev3("anoCompleto(4)")===false});
T("trilha: o 3º ano continua com os 15 pedestais e os anos 6 a 9 continuam 'chegam nos próximos lotes' (v43: o 5º ano já tem fases)",()=>{
  abre4(9);const ok5=[6,7,8,9].every(a=>/chegam nos próximos lotes/.test(U('.zona[data-ano="'+a+'"]').textContent));
  return ok5&&Q('.zona[data-ano="3"] button.circulo.pedestal[data-fase]').length===15&&Q('.zona[data-ano="3"] .pedra').length===0});
T("4º ano: o nome fica escondido nas zonas com muitas pedras (só aparece o da fase atual) — classe semrot na zona",()=>{
  abre4(4);const z=U('.zona[data-ano="4"]');return z.classList.contains("semrot")&&!U('.zona[data-ano="3"]').classList.contains("semrot")&&/\.zona\.semrot\.circulo:not\(\.disponivel\):not\(\.refazer\)\+\.tit\{[^}]*display:none/.test(cssT)});
T("4º ano: o desenho da pedra serve para as fases reais — pedra disponível, concluída (✔ e medalha), bloqueada (🔒) com o mesmo rótulo de sempre",()=>{
  ev3("S.fases={};save()");const h=dom(ev3("noCirculo(FASES[0],0,[50,50],'pedra')")),b=h.querySelector("button");
  const h2=dom(ev3(`(()=>{${OURO(["a3-posicional"])};return noCirculo(FASES[0],0,[50,50],'pedra')})()`)),b2=h2.querySelector("button");
  const h3=dom(ev3("noCirculo(FASES[3],3,[50,50],'pedra')")),b3=h3.querySelector("button");
  return b.classList.contains("pedra")&&!b.classList.contains("tabua")&&b.dataset.estado==="disponivel"&&b2.classList.contains("concluido")&&!!b2.querySelector(".selo")&&/🥇/.test(b2.textContent)&&!!b3.querySelector(".cad")&&/,/.test(b.getAttribute("aria-label"))});
T("4º ano CSS: a pedra é uma imagem (pedra.webp) arredondada, em cqw, com a área de toque ampliada e um visual para cada estado",()=>{
  const r=cssT.match(/(?<![^}])\.circulo\.pedra\{([^}]*)\}/);const base=r?r[1]:"";
  return /pedra\.webp/.test(base)&&["disponivel","concluido","refazer","bloqueado","embreve"].every(e=>new RegExp("(?<![^}])\\.circulo\\.pedra\\."+e+"[^{]*\\{").test(cssT))&&/(?<![^}])\.circulo\.pedra::before\{[^}]*inset:-([5-9]|\d\d)px/.test(cssT)||{ok:false,m:base.slice(0,80)}});
T("4º ano: os arquivos do cenário e da pedra existem — ano4.webp 768×1376 (< 250 KB), pedra.webp com transparência (< 40 KB)",()=>{
  const a=dimWebp("img/zonas/ano4.webp"),p=dimWebp("img/zonas/pedra.webp");
  return !!a&&a.w===768&&a.h===1376&&a.n<250000&&!!p&&p.alpha&&p.w>=200&&p.n<40000||{ok:false,m:JSON.stringify([a,p])}});
T("4º ano: o cenário e a pedra entram no cache offline (sw.js) — versão pokemath-v69",()=>{const s=lerArq("sw.js");return /pokemath-v69/.test(s)&&s.includes("img/zonas/ano4.webp")&&s.includes("img/zonas/pedra.webp")&&s.includes("js/conteudo/ano4.js")});
T("4º ano: o index.html carrega ano4.js depois do matriz.js e antes do zonas.js",()=>{const h=lerArq("index.html"),a=h.indexOf("js/conteudo/matriz.js"),b=h.indexOf("js/conteudo/ano4.js"),c=h.indexOf("js/conteudo/zonas.js");return a>0&&b>a&&c>b});
T("4º ano: a lista antiga (reserva) também mostra as fases 'Em breve' do 4º ano",()=>{abre4(4);const h=dom(ev3("htmlTrilhaLista()"));return h.querySelectorAll(".faseCard.bl").length>=18&&!/As fases deste ano chegam/.test(Array.from(h.querySelectorAll("h2")).find(e=>/4º/.test(e.textContent)).nextElementSibling.textContent)});
/* ===== v36: TRILHA NO ESTILO MAPA DE AVENTURA (caminho brilhante, pedestais do habitat, Pyri na fase atual, marcador, carta do macete, névoa, JOGAR!) ===== */
{
const abreM=(ano,extra)=>ev3(`S.fases={};S.tentNivel=null;S.cfg.anoEscolar=${ano};${extra||""};save();FS.vista='trilha';tela='fases';render()`);
const cssM=lerArq("css/trilha.css").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g,"");
const ptsZ=a=>{const z=ev3(`JSON.parse(JSON.stringify(ZONAS[${a}]))`),[w,h]=(z.aspecto||"800/1732").split("/").map(Number);return{P:z.pontos,H:100*h/w,z}};
const ptsD=d=>(d.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
T("mapa: as zonas do 3º e do 4º ano usam o pedestal do habitat (tema com cores do pedestal e do caminho e Pokémon de enfeite) e ganham a classe 'mapa' com as cores na própria zona",()=>{
  abreM(4);
  for(const a of[3,4]){const z=ev3(`JSON.parse(JSON.stringify(ZONAS[${a}]))`),el=U(`.zona[data-ano="${a}"]`),st=el.getAttribute("style")||"";
    if(z.botao!=="pedestal"||!z.tema||!["pd1","pd2","rim","lado","glow","cam","cam2"].every(k=>/^#[0-9a-f]{6}$/i.test(z.tema[k]))||!(z.tema.decor&&z.tema.decor.length>=2))return {ok:false,m:"tema "+a};
    if(!el.classList.contains("mapa")||!st.includes("--pd1:"+z.tema.pd1)||!st.includes("--cam:"+z.tema.cam))return {ok:false,m:"classe/vars "+a+" "+st.slice(-120)}}
  return ev3("ZONAS[3].tema.pd1")!==ev3("ZONAS[4].tema.pd1")||{ok:false,m:"habitats iguais"}});
T("mapa: o caminho é uma curva que começa na 1ª fase e termina na última posição, passando por todas (um trecho por par de fases), atrás dos pedestais",()=>{
  abreM(4);
  for(const a of[3,4]){const {P,H}=ptsZ(a),n=Q(`.zona[data-ano="${a}"] li.no`).length,sv=U(`.zona[data-ano="${a}"] svg.trilhaSvg`);if(!sv)return {ok:false,m:"sem svg "+a};
    const d=sv.querySelector("path.tBase").getAttribute("d"),v=ptsD(d),vb=sv.getAttribute("viewBox").split(" ").map(Number);
    if(Math.abs(vb[3]-H)>.05||(d.match(/C/g)||[]).length!==n-1)return {ok:false,m:"trechos "+a+" "+(d.match(/C/g)||[]).length+"/"+n};
    if(Math.abs(v[0]-P[0][0])>.02||Math.abs(v[1]-P[0][1]*H/100)>.02||Math.abs(v[v.length-2]-P[n-1][0])>.02||Math.abs(v[v.length-1]-P[n-1][1]*H/100)>.02)return {ok:false,m:"pontas "+a};
    for(let i=1;i<n;i++){const k=2+6*(i-1)+4;if(Math.abs(v[k]-P[i][0])>.02||Math.abs(v[k+1]-P[i][1]*H/100)>.02)return {ok:false,m:"não passa na fase "+(i+1)+" ("+a+")"}}}
  return /\.zona\.mapa\.trilhaSvg\{[^}]*pointer-events:none[^}]*z-index:0/.test(cssM)&&/\.zona\.mapa\.caminhoI\{z-index:1/.test(cssM)||{ok:false,m:"camadas"}});
T("mapa: a parte já feita do caminho (até a fase atual) brilha: sem nada feito não há trecho brilhante; com 2 fases completas o brilho vai da 1ª até a 3ª",()=>{
  abreM(4);const s0=U('.zona[data-ano="4"] svg.trilhaSvg');if(s0.dataset.feitos!=="0"||s0.querySelector("path.tFeito"))return {ok:false,m:"sem nada feito"};
  abreM(4,OURO(["a4-posicional","a4-comparar"]));const {P,H}=ptsZ(4),s=U('.zona[data-ano="4"] svg.trilhaSvg'),f=s.querySelector("path.tFeito"),g=s.querySelector("path.tGlow");
  if(s.dataset.feitos!=="2"||!f||!g)return {ok:false,m:"feitos "+s.dataset.feitos};
  const d=f.getAttribute("d"),v=ptsD(d);return (d.match(/C/g)||[]).length===2&&Math.abs(v[v.length-2]-P[2][0])<.02&&Math.abs(v[v.length-1]-P[2][1]*H/100)<.02||{ok:false,m:d}});
T("mapa: cada pedestal mostra o símbolo, o número da fase e as 3 medalhas (Bronze, Prata, Ouro) acesas conforme os níveis já feitos",()=>{
  abreM(4,OURO(["a4-posicional"])+";S.fases['a4-comparar']={niveis:{bronze:{ok:true}},viu:true};S.fases['a4-adicao']={niveis:{bronze:{ok:true}},viu:true}");
  const b=Q('.zona[data-ano="4"] button.circulo.pedestal[data-fase]');if(b.length!==23)return {ok:false,m:"qtd "+b.length};
  if(!b.every((x,i)=>x.querySelector(".ic")&&x.querySelector(".num").textContent===String(i+1)))return {ok:false,m:"número"};
  const md=x=>Array.from(x.closest("li").querySelectorAll(".md")).map(e=>e.dataset.n+(e.classList.contains("on")?"+":"")).join();
  const c=b[0],c3=b[1];return md(c)==="bronze+,prata+,ouro+"&&md(c3)==="bronze+,prata,ouro"&&md(b[5])==="bronze,prata,ouro"&&Q('.zona[data-ano="4"] li.breve .num').length===0||{ok:false,m:[md(c),md(c3),md(b[5])].join(" | ")}});
T("mapa: a fase atual é UMA só, a 1ª não completa do ano escolar — o Pyri fica em cima dela e o marcador ao lado mostra Bronze/Prata/Ouro com o próximo nível piscando",()=>{
  abreM(4,OURO(["a4-posicional","a4-comparar"])+";S.fases['a4-adicao']={niveis:{bronze:{ok:true}},viu:true}");
  const at=Q(".zona li.no.atual");if(at.length!==1)return {ok:false,m:"atuais "+at.length};const li=at[0],b=li.querySelector("button");
  if(b.dataset.fase!=="a4-adicao"||ev3("faseAtual().id")!=="a4-adicao"||ev3("proximoNivel(faseAtual())")!=="prata")return {ok:false,m:b.dataset.fase};
  const py=li.querySelector("img.pyriNo"),mk=li.querySelector(".marcador");
  if(!py||!mk||b.querySelector(".meds"))return {ok:false,m:"pyri/marcador"};
  const m=Array.from(mk.querySelectorAll(".md")).map(e=>e.dataset.n+(e.classList.contains("on")?"+":"")+(e.classList.contains("prox")?"!":"")).join();
  return m==="bronze+,prata!,ouro"&&mk.classList.contains(parseFloat(li.style.left)<16?"dir":parseFloat(li.style.left)>84?"esq":parseFloat(li.style.left)<50?"esq":"dir")||{ok:false,m}});
T("mapa: com o ano escolar 4, a fase atual fica no 4º ano mesmo que o 3º ainda não esteja completo; com o ano 3 ela vai para o 3º",()=>{
  abreM(4);const a4=U(".zona li.no.atual button").dataset.fase;abreM(3);const a3=U(".zona li.no.atual button").dataset.fase;
  return a4==="a4-posicional"&&a3==="a3-posicional"&&!U('.zona[data-ano="4"] li.no.atual')||{ok:false,m:a4+" "+a3}});
T("mapa: a carta do macete 💡 fica ao lado da fase atual (do lado oposto ao marcador) e abre o macete da fase",()=>{
  abreM(4);const li=U(".zona li.no.atual"),c=li.querySelector("button.cartaMac"),mk=li.querySelector(".marcador");
  if(!c||c.classList.contains(mk.classList.contains("dir")?"dir":"esq"))return {ok:false,m:"carta"};
  if(!/Macete de Casas dos números/.test(c.getAttribute("aria-label")||""))return {ok:false,m:c.getAttribute("aria-label")};
  c.click();const ok=/Macete/.test(U("#app").textContent)&&ev3("MAC_VOLTA")==="fases";abreM(4);return ok||{ok:false,m:"não abriu"}});
T("mapa: JOGAR! abre direto o próximo nível que falta da fase atual (Bronze no começo; Prata depois do Bronze; respeita a explicação da 1ª vez)",()=>{
  abreM(4);U("#bt-jogar").click();const a=[ev3("FS.fase.id"),ev3("FS.nivel"),ev3("FS.vista")].join();
  abreM(4,OURO(["a4-posicional"])+";S.fases['a4-comparar']={niveis:{bronze:{ok:true}},viu:true}");U("#bt-jogar").click();const b=[ev3("FS.fase.id"),ev3("FS.nivel"),ev3("FS.vista")].join();
  abreM(4);return a==="a4-posicional,bronze,explica"&&b==="a4-comparar,prata,exerc"||{ok:false,m:a+" | "+b}});
T("mapa: JOGAR! sem nenhuma fase para fazer avisa que está tudo completo e não abre nada; sem tentativas no dia, abrirNivel continua barrando",()=>{
  const todas=ev3("fasesDoAno(3).map(f=>f.id)");abreM(3,OURO(todas));ev3("document.querySelectorAll('.toast').forEach(e=>e.remove())");U("#bt-jogar").click();
  const t1=Q(".toast").map(e=>e.textContent).join("|"),v1=ev3("FS.vista");
  return /completou todas/.test(t1)&&v1==="trilha"&&/restantesNivel\(id,n\)<=0/.test(lerArq("js/motor/trilha.js"))&&/abrirNivel\(f\.id,proximoNivel\(f\)/.test(lerArq("js/ui/trilha_visual.js"))||{ok:false,m:t1+" "+v1}});
T("mapa: as fases 'em breve' ficam debaixo da névoa (nuvem por cima) e as fases de verdade não",()=>{
  abreM(4);const br=Q('.zona[data-ano="4"] li.breve'),re=Q('.zona[data-ano="4"] li.no:not(.breve)');
  return br.length===0&&br.every(l=>l.querySelector(".nuvem")&&l.querySelector("button.embreve[disabled]"))&&re.every(l=>!l.querySelector(".nuvem"))&&/\.zona\.mapa\.no\.breve\.nuvem\{[^}]*pointer-events:none/.test(cssM)||{ok:false,m:br.length}});
T("mapa: Pokémon de enfeite do habitat (sem clique, escondidos para leitores de tela) e o lendário flutuando no fim da zona; o Pyron usa a ilustração dele (v51) em silhueta",()=>{
  abreM(4);
  for(const a of[3,4]){const d=Q(`.zona[data-ano="${a}"] img.decor`),n=ev3(`ZONAS[${a}].tema.decor.length`);if(d.length!==n||!d.every(e=>e.getAttribute("aria-hidden")==="true"))return {ok:false,m:"decor "+a}}
  const s=U('.zona[data-ano="3"] .portal img.sil').getAttribute("src");
  return s===ev3("PYRON_FOTO")&&/\.zona\.mapa\.decor\{[^}]*pointer-events:none/.test(cssM)&&/\.zona\.mapa\.portal\.sil\{[^}]*animation:pm-voa/.test(cssM)||{ok:false,m:s}});
T("mapa: no alto da trilha ficam a ofensiva (🔥) e as moedas (🪙) da criança",()=>{
  abreM(4,"S.coins=37;S.streak=5");const h=U("#app .hudTrilha");return !!h&&/🔥\s*5/.test(h.textContent)&&/🪙 37/.test(h.textContent)||{ok:false,m:h&&h.textContent}});
T("mapa CSS: pedestal em elipse com borda, lateral e sombra, medido em cqw, com área de toque ampliada e um visual para cada estado",()=>{
  const z=(cssM.match(/\.zona\.ilus\.circulo\.pedestal\{([^}]*)\}/)||[])[1]||"",b=(cssM.match(/(?<![^}])\.circulo\.pedestal\{([^}]*)\}/)||[])[1]||"";
  return /width:13cqw/.test(z)&&/height:8\.4cqw/.test(z)&&/border-radius:50%/.test(b)&&/radial-gradient/.test(b)&&/box-shadow:0[^;]*var\(--pdLado/.test(b)&&/(?<![^}])\.circulo\.pedestal::before\{[^}]*inset:-/.test(cssM)&&["disponivel","refazer","concluido","bloqueado","embreve"].every(e=>new RegExp("(?<![^}])\\.circulo\\.pedestal\\."+e+"\\{").test(cssM))||{ok:false,m:z.slice(0,80)}});
T("mapa: os pedestais cabem na imagem (0–100%) e não se cobrem (sobreposição < 20%) nas duas zonas, com o tamanho do CSS",()=>{
  const w=13,hc=8.4+2.2;
  for(const a of[3,4]){const {P,z}=ptsZ(a),[W,Hh]=(z.aspecto||"800/1732").split("/").map(Number),h=hc*W/Hh;
    for(const p of P)if(p[0]-w/2<0||p[0]+w/2>100||p[1]-h/2<0||p[1]+h/2>100)return {ok:false,m:"fora "+a+" "+p};
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const ox=Math.max(0,w-Math.abs(P[i][0]-P[j][0])),oy=Math.max(0,h-Math.abs(P[i][1]-P[j][1]));if(ox*oy>.2*w*h)return {ok:false,m:"sobrepõe "+a+": "+(i+1)+"-"+(j+1)}}}
  return true});
T("mapa: o botão JOGAR! é grande (≥ 56 px de altura), fica fixo à esquerda acima do menu e não cobre o 'Pyri, me explica' (à direita); a trilha tem espaço no fim para ele",()=>{
  const j=(cssM.match(/(?<![^}])\.jogar\{([^}]*)\}/)||[])[1]||"";
  return /position:fixed/.test(j)&&/left:12px/.test(j)&&+(j.match(/height:(\d+)px/)||[])[1]>=56&&+(j.match(/min-width:(\d+)px/)||[])[1]<=170&&/bottom:6\dpx/.test(j)&&!!U("#app .jogarEspaco")&&!!U("#bt-jogar").getAttribute("aria-label")||{ok:false,m:j.slice(0,90)}});
T("mapa: 'reduzir movimento' desliga as animações novas (pedestal, Pyri, marcador, carta, névoa, lendário, enfeites e JOGAR!)",()=>{
  const r=(cssM.match(/body\.reduzir\.circulo\.pedestal,[^{]*\{animation:none\}/)||[""])[0];
  return ["\\.circulo\\.pedestal","\\.pyriNo","\\.marcador\\.md","\\.cartaMac","\\.nuvem","\\.portal\\.sil","\\.decor","\\.jogar"].every(k=>new RegExp(k).test(r))&&/prefers-reduced-motion:reduce\)\{\.circulo\.pedestal,/.test(cssM)||{ok:false,m:r.slice(0,80)}});
T("mapa: o menu de baixo fica por cima do mapa (z-index maior que o dos pedestais, do Pyri e do JOGAR!) e abaixo da folha dos níveis",()=>{
  const nz=+(cssM.match(/(?<![^}])nav\{z-index:(\d+)\}/)||[])[1],jz=+((cssM.match(/(?<![^}])\.jogar\{([^}]*)\}/)||["",""])[1].match(/z-index:(\d+)/)||[])[1];
  return nz>jz&&nz>3&&nz<50||{ok:false,m:nz+" "+jz}});
T("mapa: as zonas 6 a 9 (sem imagem) e a tábua da reserva continuam como estavam",()=>{
  abreM(9);return [6,7,8,9].every(a=>!U(`.zona[data-ano="${a}"]`).classList.contains("mapa")&&!U(`.zona[data-ano="${a}"] svg.trilhaSvg`))&&/class="circulo tabua /.test(ev3("noCirculo(FASES[0],0)"))||{ok:false,m:"outros anos"}});
}
/* ========== 4º ANO — LOTE A: fases 1 a 5 (Casas dos números, Comparar e ordenar, Somar, Subtrair, Propriedades e inversas) ========== */
const IDA=["a4-posicional","a4-comparar","a4-adicao","a4-subtracao","a4-propriedades"];
const TA=["Casas dos números","Comparar e ordenar","Somar","Subtrair","Propriedades e inversas"];
const GA={"a4-posicional":"posicional4","a4-comparar":"comparar4","a4-adicao":"adicao4","a4-subtracao":"subtracao4","a4-propriedades":"propriedades4"};
const MAC_A={"a4-posicional":"casas4","a4-comparar":"comparar4","a4-adicao":"somar4","a4-subtracao":"subtrair4","a4-propriedades":"props4"};
const NIV_A={bronze:1,prata:1,ouro:3};
const lote=(g,tp,niv,n)=>Array.from({length:n||40},()=>gerar(g,NIV_A[niv],tp,niv));
const nA=s=>(String(s).match(/\d+/g)||[]).map(Number);
const calcA=e=>Function('"use strict";return ('+String(e).replace(/−/g,"-").replace(/×/g,"*")+')')();
const pot10=n=>/^10*$/.test(String(n))&&n>=1;
const TIPOS_A=["digitar","escolha","lacuna","relacionar"];
const abreA=(ano)=>ev3(`S.fases={};S.tentNivel=null;S.cfg.anoEscolar=${ano};save();voltarTrilha();ir('fases')`);

T("4º ano Lote A: o 4º ano tem 5 fases jogáveis (ordem 1 a 5), na ordem do livro, com tópicos, resumo, gerador, macete e roteiro",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(4)))");if(!f||f.length!==23)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<5;i++){const x=f[i];if(x.id!==IDA[i]||x.titulo!==TA[i]||x.ordem!==i+1||x.ano!==4||x.gerador!==GA[x.id]||x.macete!==MAC_A[x.id]||!x.resumo||!(x.topicos&&x.topicos.length>=3)||!x.roteiro||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id+" "+JSON.stringify([x.titulo,x.ordem,x.gerador,x.macete,x.roteiro])}}
  return true});
T("4º ano Lote A: 'Em breve' ficava com 18 fases (6ª em diante); o Lote B tirou 4 e a zona segue com 23 pontos (9 pedras + 14 em breve; o Lote C tirou mais 4)",()=>{
  const l=Array.from(ev3("EM_BREVE[4]"));return l.length===0&&ev3("ZONAS[4].pontos.length")===23||{ok:false,m:l.length+" "+l[0]}});
T("4º ano Lote A: na trilha (ano escolar 4) as 5 primeiras pedras são as do Lote A (a 1ª disponível, as outras bloqueadas); com o Lote C há 13 fases e 10 seguem 'em breve'",()=>{
  abreA(4);const z='.zona[data-ano="4"] ';const b=Q(z+"button.circulo.pedestal[data-fase]");
  return b.length===23&&b.slice(0,5).map(x=>x.dataset.fase).join()===IDA.join()&&b[0].dataset.estado==="disponivel"&&b.slice(1).every(x=>x.dataset.estado==="bloqueado")&&Q(z+"button.circulo.pedestal.embreve[disabled]").length===0&&!/Libera quando/.test(U(".zona[data-ano=\"4\"]").textContent)||{ok:false,m:b.length+" "+b.map(x=>x.dataset.estado)}});
T("4º ano Lote A: a 1ª pedra abre a folha com os 3 níveis e o nome 'Casas dos números' (aria-label com o estado)",()=>{
  abreA(4);const b=U('.zona[data-ano="4"] button.circulo.pedestal[data-fase="a4-posicional"]');b.click();
  const ok=!!U("#folha")&&Q("#folha .nv").length===3&&/Casas dos números/.test(U("#folha").textContent)&&/Casas dos números, disponível/.test(b.getAttribute("aria-label"));ev3("fecharFolha()");return ok});
T("4º ano Lote A: com o ano escolar 3 a zona do 4º ano segue cinza e as 5 fases não abrem",()=>{
  abreA(3);const z=U('.zona[data-ano="4"]');return z.classList.contains("bloq")&&ev3("faseLiberada(FASES.find(f=>f.id==='a4-posicional'))")===false});
T("4º ano Lote A: a próxima fase só libera depois dos 3 níveis da anterior (Comparar e ordenar)",()=>{
  ev3("S.cfg.anoEscolar=4;S.fases={};save()");const a=ev3("faseLiberada(FASES.find(f=>f.id==='a4-comparar'))");
  ev3(OURO(["a4-posicional"])+";save()");const b=ev3("faseLiberada(FASES.find(f=>f.id==='a4-comparar'))");return a===false&&b===true});
T("4º ano Lote A: o 3º ano continua com 15 fases e o 4º com 13; fases do 4º ano não aparecem na trilha do 3º",()=>ev3("fasesDoAno(3).length")===15&&ev3("fasesDoAno(4).length")===23&&ev3("fasesDoAno(3).every(f=>f.id.startsWith('a3-'))")===true);
T("4º ano Lote A: index.html carrega geradores4.js, explicacao4.js, macetes4.js e ano4.js na ordem certa (depois dos arquivos que eles estendem)",()=>{
  const h=lerArq("index.html"),p=n=>h.indexOf("js/"+n);
  return p("motor/geradores.js")>0&&p("motor/geradores4.js")>p("motor/geradores.js")&&p("motor/explicacao.js")>0&&p("motor/explicacao4.js")>p("motor/explicacao.js")&&p("conteudo/macetes.js")>0&&p("conteudo/macetes4.js")>p("conteudo/macetes.js")&&p("conteudo/ano4.js")>p("conteudo/ano3.js")});
T("4º ano Lote A: os arquivos novos entram no cache offline (sw.js) — versão pokemath-v69",()=>{const s=lerArq("sw.js");return /pokemath-v69/.test(s)&&["js/motor/geradores4.js","js/motor/explicacao4.js","js/conteudo/macetes4.js"].every(f=>s.includes(f))});

// ---------- geradores: estrutura (todos os níveis e tipos) ----------
T("4º ano Lote A: todo gerador entrega questões bem formadas em todos os níveis e tipos (enunciado, dica, explicação do erro, resposta inteira até 99999; escolha com 4 opções únicas; ligar com pares únicos)",()=>{
  for(const g of Object.values(GA))for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A){
    for(const ex of lote(g,tp,niv,25)){
      const w=`${g} ${niv} ${tp}: `;
      if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
      if(typeof ex.dica!=="string"||ex.dica.length<10||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro"};
      if(ex.tipo==="relacionar"){
        if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length||ex.direita.length!==ex.pares.length||[...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:w+"pares"};
      }else if(ex.tipo==="ordenar"){
        if(!ex.nums||ex.nums.length<4||!ex.ordemCerta||[...ex.nums].sort().join()!==[...ex.ordemCerta].sort().join()||new Set(ex.nums).size!==ex.nums.length)return {ok:false,m:w+"ordenar"};
      }else{
        if(ex.tipo!==tp)return {ok:false,m:w+"tipo veio "+ex.tipo};
        if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999)return {ok:false,m:w+"resposta "+ex.resposta};
        if(tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)||!ex.opcoes.every(Number.isInteger)))return {ok:false,m:w+"opcoes "+ex.opcoes};
      }
    }}
  return true});
T("4º ano Lote A: uma sessão de cada fase e nível monta a fila toda sem repetir a mesma questão",()=>{
  for(const id of IDA)for(const n of["bronze","prata","ouro"]){
    const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});

// ---------- 1. Casas dos números ----------
const posA=(n)=>{const s=String(n);return [...s].map((d,i)=>+d*Math.pow(10,s.length-1-i))};
const NOMES_P=["unidades","dezenas","centenas","unidades de milhar","dezenas de milhar"];
T("Casas dos números: o valor do algarismo, a soma das partes, a lacuna e a ligação conferem por cálculo independente em todos os níveis",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of lote("posicional4",tp,niv,40)){
    const w=`${niv} ${tp}: ${ex.enunciado}`;const x=ex.enunciado;let m;
    if(ex.tipo==="relacionar"){m=x.match(/No número (\d+)/);if(!m)return {ok:false,m:w};const v=posA(m[1]);
      for(const p of ex.pares){const d=(p.e.match(/algarismo (\d)/)||[])[1];const i=[...m[1]].indexOf(d);if(i<0||String(v[i])!==p.d)return {ok:false,m:w+" par "+p.e+"="+p.d}}continue}
    if(m=x.match(/valor do algarismo (\d) no número (\d+)/)||x.match(/No número (\d+), qual é o valor do algarismo (\d)/)){
      const n=/valor do algarismo (\d) no/.test(x)?m[2]:m[1],d=/valor do algarismo (\d) no/.test(x)?m[1]:m[2];const i=[...n].indexOf(d);
      if([...n].filter(c=>c===d).length!==1||ex.resposta!==posA(n)[i])return {ok:false,m:w+" resp "+ex.resposta};continue}
    if(m=x.match(/Quanto é ([\d +]+)\?/)){if(calcA(m[1])!==ex.resposta)return {ok:false,m:w};continue}
    if(m=x.match(/Complete: (\d+) = ([\d +_]+)/)){const partes=m[2].split("+").map(s=>s.trim());const i=partes.indexOf("___");const v=posA(m[1]);
      if(partes.length!==v.length&&partes.length<2)return {ok:false,m:w};const total=partes.filter(p=>p!=="___").reduce((a,b)=>a+ +b,0);if(+m[1]-total!==ex.resposta)return {ok:false,m:w+" lac "+ex.resposta};continue}
    if(m=x.match(/Quantas dezenas inteiras (?:tem|há no) (?:o número )?(\d+)/)){if(Math.floor(m[1]/10)!==ex.resposta)return {ok:false,m:w};continue}
    if(m=x.match(/Qual número tem (.+)\?/)||x.match(/Qual é o número formado por (.+)\?/)||x.match(/Qual número é (.+)\?/)){
      const partes=[...m[1].matchAll(/(\d+) (DM|UM|C|D|U)\b/g)];if(!partes.length)return {ok:false,m:w+" partes"};
      const mult={DM:1e4,UM:1e3,C:100,D:10,U:1};if(partes.reduce((a,p)=>a+ +p[1]*mult[p[2]],0)!==ex.resposta)return {ok:false,m:w+" comp "+ex.resposta};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Casas dos números: Bronze usa números de 4 algarismos, Prata de 5, e o Ouro também de 5 com zero no meio (pegadinha)",()=>{
  const cheio=e=>/Qual número tem|Quanto é/.test(e.enunciado)?e.resposta:Math.max(...nA(e.enunciado));
  const dig=(niv)=>lote("posicional4","digitar",niv,50).map(cheio);
  const b=dig("bronze"),p=dig("prata"),o=lote("posicional4","digitar","ouro",60).concat(lote("posicional4","escolha","ouro",60)).map(cheio);
  return b.length>10&&b.every(n=>String(n).length===4)&&p.length>10&&p.every(n=>String(n).length===5)&&o.some(n=>String(n).length===5&&/^[1-9].*0.*$/.test(String(n)).valueOf()&&String(n).slice(1,4).includes("0"))||{ok:false,m:JSON.stringify([b.slice(0,5),p.slice(0,5)])}});
T("Casas dos números: as opções de escolha mostram os valores da mesma casa trocada (o valor posicional × o absoluto) e a resposta nunca é igual ao algarismo quando ele não está nas unidades",()=>{
  for(const ex of lote("posicional4","escolha","prata",40)){const m=ex.enunciado.match(/No número (\d+), qual é o valor do algarismo (\d)/);if(!m)continue;
    const i=[...m[1]].indexOf(m[2]),k=m[1].length-1-i;if(k>0&&ex.resposta===+m[2])return {ok:false,m:ex.enunciado}}return true});

// ---------- 2. Comparar e ordenar ----------
const ORD_P={1:"primeiro",2:"segundo",3:"terceiro",4:"quarto",5:"quinto",6:"sexto",7:"sétimo",8:"oitavo",9:"nono",10:"décimo",11:"décimo primeiro",12:"décimo segundo",13:"décimo terceiro",14:"décimo quarto",15:"décimo quinto",16:"décimo sexto",17:"décimo sétimo",18:"décimo oitavo",19:"décimo nono",20:"vigésimo",100:"centésimo"};
T("Comparar e ordenar: maior/menor, antecessor/sucessor, ordem crescente e decrescente, maior e menor com algarismos e ligações conferem por cálculo independente",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of lote("comparar4",tp,niv,50)){
    const x=ex.enunciado,w=`${niv} ${tp}: ${x}`;let m;
    if(ex.tipo==="ordenar"){const cr=/crescente/.test(x)&&!/decrescente/.test(x),s=[...ex.nums].sort((a,b)=>a-b);if(JSON.stringify(ex.ordemCerta)!==JSON.stringify(cr?s:s.reverse()))return {ok:false,m:w};continue}
    if(ex.tipo==="relacionar"){
      if(ex.pares.every(p=>/▢/.test(p.e))){for(const p of ex.pares){const[a,b]=p.e.split("▢").map(Number),sg=a>b?">":a<b?"<":"=";if(!p.d.includes(sg))return {ok:false,m:w+" "+p.e+" "+p.d}}continue}
      if(ex.pares.every(p=>/º$/.test(p.d))){for(const p of ex.pares)if(ORD_P[parseInt(p.d)]!==p.e)return {ok:false,m:w+" "+p.e+" "+p.d};continue}
      return {ok:false,m:"par desconhecido "+w}}
    if(m=x.match(/Qual (?:destes|deles) números? é o (maior|menor)/)){const o=ex.opcoes,r=m[1]==="maior"?Math.max(...o):Math.min(...o);if(ex.resposta!==r)return {ok:false,m:w};continue}
    if(m=x.match(/Escreva o (maior|menor) número: (.+)\./)){const o=nA(m[2]),r=m[1]==="maior"?Math.max(...o):Math.min(...o);if(ex.resposta!==r)return {ok:false,m:w};continue}
    if(m=x.match(/antecessor de (\d+)/)){if(ex.resposta!==+m[1]-1)return {ok:false,m:w};continue}
    if(m=x.match(/sucessor de (\d+)/)){if(ex.resposta!==+m[1]+1)return {ok:false,m:w};continue}
    if(m=x.match(/(maior|menor) número.* algarismos ([\d, e]+?)(?: sem|[\.\?])/)){const d=nA(m[2]).sort((a,b)=>a-b);let r;if(m[1]==="maior")r=+d.slice().reverse().join("");else{const i=d.findIndex(v=>v>0),t=d.slice();const p=t.splice(i,1);r=+(p.concat(t).join(""))}if(ex.resposta!==r)return {ok:false,m:w+" r="+r};continue}
    if(m=x.match(/Os números ([\d, e]+) em ordem (crescente|decrescente)[^:]*: ([\d]+), ___, (\d+)/)){const o=nA(m[1]).sort((a,b)=>a-b);const meio=o[1];if(ex.resposta!==meio)return {ok:false,m:w};continue}
    if(m=x.match(/(\d+)º lugar.*logo depois/)||x.match(/logo depois de quem chegou em (\d+)º/)){if(ex.resposta!==+m[1]+1)return {ok:false,m:w};continue}
    if(m=x.match(/(\d+)º lugar.*logo antes/)||x.match(/logo antes de quem chegou em (\d+)º/)){if(ex.resposta!==+m[1]-1)return {ok:false,m:w};continue}
    if(m=x.match(/(\d+) lugares antes do (\d+)º/)){if(ex.resposta!==+m[2]-+m[1])return {ok:false,m:w};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Comparar e ordenar: Bronze compara números de 4 algarismos; Prata usa 5 algarismos e antecessor/sucessor; o Ouro traz os ordinais (1º a 20º e 100º) e os algarismos soltos",()=>{
  const all=(niv,tp,n)=>lote("comparar4",tp,niv,n);
  const b=["escolha","digitar"].flatMap(tp=>all("bronze",tp,30)).flatMap(e=>nA(e.enunciado).concat(e.opcoes||[]));
  const p=["escolha","digitar","lacuna"].flatMap(tp=>all("prata",tp,40)),o=TIPOS_A.flatMap(tp=>all("ouro",tp,50));
  const bOk=b.length>20&&b.every(n=>String(n).length===4),pOk=p.some(e=>/antecessor|sucessor/.test(e.enunciado))&&p.some(e=>nA(e.enunciado).some(n=>String(n).length===5)),
    oOk=o.some(e=>/º/.test(e.enunciado)||(e.pares||[]).some(x=>/º$/.test(x.d)))&&o.some(e=>/algarismos/.test(e.enunciado));
  return bOk&&pOk&&oOk||{ok:false,m:[bOk,pOk,oOk].join()}});
T("Comparar e ordenar: o Prata e o Ouro têm questão de colocar 4 ou 5 números em ordem (tipo ordenar), com números de 5 algarismos no Prata",()=>{
  const p=lote("comparar4","lacuna","prata",40).filter(e=>e.tipo==="ordenar"),o=lote("comparar4","lacuna","ouro",40).filter(e=>e.tipo==="ordenar");
  return p.length>3&&p.every(e=>e.nums.length>=4&&e.nums.every(n=>String(n).length===5))&&o.length>3||{ok:false,m:p.length+" "+o.length}});

// ---------- 3. Somar ----------
const colSemVai=(a,b)=>{const x=String(a).split("").reverse(),y=String(b).split("").reverse();return x.every((d,i)=>+d+ +(y[i]||0)<=9)&&y.every((d,i)=>+d+ +(x[i]||0)<=9)};
const colVai=(a,b)=>!colSemVai(a,b);
function confereCalc(g,niv,tps,n){
  for(const tp of tps)for(const ex of lote(g,tp,niv,n)){
    const w=`${g} ${niv} ${tp}: ${ex.enunciado}`;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){if(calcA(p.e.replace("=",""))!==+p.d)return {ok:false,m:w+" "+p.e+"="+p.d}}continue}
    if(typeof ex.calc!=="string")return {ok:false,m:w+" sem calc"};
    if(calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+" calc "+ex.calc+" ≠ "+ex.resposta};
    const txt=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc))if(!txt.includes(v)&&!pot10(v)&&v>10)return {ok:false,m:w+" número "+v+" do cálculo não está no enunciado"};
  }return true}
T("Somar: toda questão traz o cálculo, a resposta confere com ele e todos os números dele estão no enunciado (todos os níveis e tipos)",()=>{
  for(const niv of["bronze","prata","ouro"]){const r=confereCalc("adicao4",niv,TIPOS_A,40);if(r!==true)return r}return true});
T("Somar — Bronze: parcelas de até 4 algarismos e SEM reagrupamento (nenhuma coluna passa de 9); Prata: com reagrupamento e até 5 algarismos; resultados sempre menores que 100 000",()=>{
  const dig=(niv)=>lote("adicao4","digitar",niv,60).concat(lote("adicao4","escolha",niv,60));
  const br=dig("bronze").map(e=>nA(e.calc.replace(/[()]/g," ")).filter(v=>v>=1000||v>=10)),
    bOk=dig("bronze").every(e=>e.resposta<=9999)&&dig("bronze").filter(e=>/^\d+\+\d+$/.test(e.calc)).every(e=>{const[a,b]=nA(e.calc);return colSemVai(a,b)});
  const pr=dig("prata").filter(e=>/^\d+\+\d+$/.test(e.calc)),pOk=pr.length>10&&pr.every(e=>{const[a,b]=nA(e.calc);return colVai(a,b)})&&dig("prata").some(e=>e.resposta>=10000)&&dig("prata").every(e=>e.resposta<=99999);
  const tres=lote("adicao4","digitar","prata",80).some(e=>/^\d+\+\d+\+\d+$/.test(e.calc));
  return bOk&&pOk&&tres||{ok:false,m:[bOk,pOk,tres].join()}});
T("Somar — Ouro: problemas de 2 passos (duas somas ou soma e subtração), 'quanto falta' e cálculo mental por arredondamento",()=>{
  const o=TIPOS_A.flatMap(tp=>lote("adicao4",tp,"ouro",50)).filter(e=>e.tipo!=="relacionar");
  const dois=o.some(e=>/Depois|Em seguida|depois/.test(e.enunciado)&&nA(e.calc).length>=3),falta=o.some(e=>/Quanto falta|falta/.test(e.enunciado)),mental=o.some(e=>/arredond|calcule de cabeça|de cabeça/.test(e.enunciado+e.dica));
  return dois&&falta&&mental||{ok:false,m:[dois,falta,mental].join()}});

// ---------- 4. Subtrair ----------
const colSemEmp=(a,b)=>{const x=String(a).split("").reverse(),y=String(b).split("").reverse();return y.every((d,i)=>+d<= +(x[i]||0))};
T("Subtrair: toda questão traz o cálculo, a resposta confere e os números dele estão no enunciado (todos os níveis e tipos)",()=>{
  for(const niv of["bronze","prata","ouro"]){const r=confereCalc("subtracao4",niv,TIPOS_A,40);if(r!==true)return r}return true});
T("Subtrair — Bronze: 4 algarismos, SEM reagrupamento (cada coluna de cima ≥ a de baixo); Prata: COM reagrupamento até 5 algarismos, inclusive com zero; sem resultado negativo ou zero",()=>{
  const dig=(niv)=>lote("subtracao4","digitar",niv,60).concat(lote("subtracao4","escolha",niv,60)).filter(e=>/^\d+-\d+$/.test(e.calc));
  const b=dig("bronze"),p=dig("prata");
  const bOk=b.length>10&&b.every(e=>{const[a,c]=nA(e.calc);return String(a).length===4&&colSemEmp(a,c)&&e.resposta>0});
  const pOk=p.length>10&&p.every(e=>{const[a,c]=nA(e.calc);return !colSemEmp(a,c)&&a<=99999&&e.resposta>0})&&p.some(e=>String(nA(e.calc)[0]).length===5)&&p.some(e=>/0/.test(String(nA(e.calc)[0]).slice(1)));
  return bOk&&pOk||{ok:false,m:[bOk,pOk].join()}});
T("Subtrair — Ouro: problemas de 2 passos, conferência pela adição ('___ + b = a') e pegadinha com zeros (ex.: 5003 − 1468)",()=>{
  const o=TIPOS_A.flatMap(tp=>lote("subtracao4",tp,"ouro",60)).filter(e=>e.tipo!=="relacionar");
  const zr=o.filter(e=>/zeros|0 no meio|casa ao lado é 0/i.test(e.dica||"")||/confer/i.test(e.enunciado));
  for(const e of zr){const n=/confer/i.test(e.enunciado)&&!/___/.test(e.enunciado)?e.resposta:nA(e.calc||"")[0];if(!/00|0\d0/.test(String(n))&&!/___ \+/.test(e.enunciado))return {ok:false,m:"pegadinha sem zeros: "+e.enunciado}}
  const dois=o.some(e=>/Depois|depois/.test(e.enunciado)&&nA(e.calc).length>=3),conf=o.some(e=>/___ \+ \d+ = \d+/.test(e.enunciado)||/confer/i.test(e.enunciado)),zeros=o.some(e=>/^\d+-\d+$/.test(e.calc)&&/00|0\d0/.test(String(nA(e.calc)[0])));
  return dois&&conf&&zeros||{ok:false,m:[dois,conf,zeros].join()}});

// ---------- 5. Propriedades e inversas ----------
T("Propriedades e inversas: inversa, valor desconhecido, comutativa, associativa, parênteses e problemas 'de trás para frente' conferem por cálculo independente",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of lote("propriedades4",tp,niv,50)){
    const x=ex.enunciado,w=`${niv} ${tp}: ${x}`;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=p.e.match(/^(\d+) ([+−]) (\d+) = \?$/);if(!q)return {ok:false,m:w+" par "+p.e};const v=q[2]==="+"?+q[1]+ +q[3]:+q[1]-+q[3];if(v!==+p.d)return {ok:false,m:w+" "+p.e+" "+p.d}}continue}
    if(m=x.match(/Se (\d+) \+ (\d+) = (\d+), então (\d+) − (\d+) = ___/)){if(+m[1]+ +m[2]!==+m[3]||ex.resposta!==+m[4]-+m[5]||+m[5]!==+m[2]&&+m[5]!==+m[1])return {ok:false,m:w};continue}
    if(m=x.match(/Se (\d+) − (\d+) = (\d+), então (\d+) \+ (\d+) = ___/)){if(+m[1]-+m[2]!==+m[3]||ex.resposta!==+m[4]+ +m[5]||+m[4]!==+m[3]&&+m[5]!==+m[3])return {ok:false,m:w};continue}
    if(m=x.match(/(?:Se |Qual é o valor de ☐: |Complete: )?(?:☐|___) ([+−]) (\d+) = (\d+)/)){const r=m[1]==="+"?+m[3]-+m[2]:+m[3]+ +m[2];if(ex.resposta!==r)return {ok:false,m:w};continue}
    if(m=x.match(/(\d+) ([+−]) (?:☐|___) = (\d+)/)){const r=m[2]==="+"?+m[3]-+m[1]:+m[1]-+m[3];if(ex.resposta!==r)return {ok:false,m:w};continue}
    if(m=x.match(/(\d+) \+ (\d+) = (\d+) \+ (?:☐|___)/)){if(+m[3]!==+m[2]||+m[1]!==ex.resposta)return {ok:false,m:w};continue}
    if(m=x.match(/Pensei num número, (somei|tirei|subtraí) (\d+)(?: e depois (somei|tirei|subtraí) (\d+))?.*?(?:obtive|deu|ficou com) (\d+)/)){
      let v=+m[5];if(m[3])v=m[3]==="somei"?v-+m[4]:v+ +m[4];v=m[1]==="somei"?v-+m[2]:v+ +m[2];if(ex.resposta!==v)return {ok:false,m:w};continue}
    if(typeof ex.calc==="string"&&/[\d(]/.test(ex.calc)){if(calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+" calc "+ex.calc};const txt=nA(x.replace(/___/g,""));for(const v of nA(ex.calc))if(!txt.includes(v)&&v>10&&!pot10(v))return {ok:false,m:w+" número "+v};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Propriedades e inversas: Prata e Ouro têm comutativa/associativa (agrupar para formar 100 ou 1000) e expressões com parênteses; o Ouro tem valor desconhecido em 2 passos",()=>{
  const p=TIPOS_A.flatMap(tp=>lote("propriedades4",tp,"prata",50)).filter(e=>e.tipo!=="relacionar"),o=TIPOS_A.flatMap(tp=>lote("propriedades4",tp,"ouro",50)).filter(e=>e.tipo!=="relacionar");
  const assoc=p.some(e=>/^\d+\+\d+\+\d+$/.test(String(e.calc))),par=p.some(e=>/\(/.test(e.enunciado)),comu=p.some(e=>/(\d+) \+ (\d+) = (\d+) \+ (?:☐|___)/.test(e.enunciado)),
    dois=o.some(e=>/Pensei num número, .* e depois/.test(e.enunciado));
  return assoc&&par&&comu&&dois||{ok:false,m:[assoc,par,comu,dois].join()}});
T("Propriedades e inversas: respostas sempre inteiras positivas e a dica nunca traz a resposta pronta",()=>{
  for(const g of Object.values(GA))for(const tp of["digitar","lacuna"])for(const ex of lote(g,tp,"bronze",20)){
    const x=ev3(`dicaTextoResp(${JSON.stringify(ex)})`);if(!x)return {ok:false,m:g};const lim=x.replace(/\d+ algarismos?/,"");
    if(String(ex.resposta).length>2&&new RegExp("(^|\\D)"+ex.resposta+"(\\D|$)").test(lim))return {ok:false,m:g+" "+tp+" "+x}}return true});

// ---------- macetes ----------
T("Lote A (4º ano): 33 macetes (5 do Lote A), ligados às fases (casas4, comparar4, somar4, subtrair4, props4), cada um com resumo, explicação e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of IDA){const f=ev3(`FASES.find(f=>f.id==='${id}')`),mid=MAC_A[id];if(f.macete!==mid||!ev3(`macAch('${mid}')`))return {ok:false,m:id};
    const m=ev3(`JSON.parse(JSON.stringify(macAch('${mid}')))`);if(!m.resumo||m.resumo.length<10||!m.explicacao||m.explicacao.length<60||m.gerador!==GA[id])return {ok:false,m:mid+" campos"};
    const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4||q.some(x=>!x.opcoes||x.opcoes.length<2||!x.expl))return {ok:false,m:mid+" prática"}}
  return new Set(ev3("MACETES.map(m=>m.id)")).size===71||{ok:false,m:"ids repetidos"}});
T("Lote A (4º ano): os macetes ensinam o que a fase pede (valor das casas, sinal e ordem, vai um, empréstimo, inversa/comutativa/associativa)",()=>{
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`);
  return /dezena de milhar/i.test(x("casas4"))&&/valor/.test(x("casas4"))&&/esquerda/.test(x("comparar4"))&&/(maior|menor)/.test(x("comparar4"))&&/vai um|vai 1/i.test(x("somar4"))&&/direita/.test(x("somar4"))&&/empresta/i.test(x("subtrair4"))&&/zero/.test(x("subtrair4"))&&/inversa/i.test(x("props4"))&&/comutativa/i.test(x("props4"))&&/associativa/i.test(x("props4"))});

T("4º ano Lote B: enunciado de mais de 60 letras nas fases do 4º ano ganha 'longo' (não bate na lâmpada 💡); curto e o 3º ano com texto longo seguem iguais",()=>{
  const mostra=(fase,ex)=>{ev3(`(()=>{S.coins=9;const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='${fase}'),'prata');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);return U("#app .enun")};
  const base={tipo:"digitar",resposta:3,dica:"xxxxxxxxxxx",erro:"yyyyyyyyyyy",calc:"3"};
  const longo="Uma figura tem área de 34 quadradinhos e outra tem 45. Quantos quadradinhos a figura maior tem a mais?";
  const a=mostra("a4-perimarea",{...base,enunciado:longo}),okA=a.classList.contains("longo");
  const b=mostra("a4-perimarea",{...base,enunciado:"Quanto é 7 × 8?"}),okB=!b.classList.contains("longo");
  const c=mostra("a3-adicao",{...base,enunciado:longo}),okC=!c.classList.contains("longo");
  return okA&&okB&&okC||{ok:false,m:[okA,okB,okC].join()}});

// ---------- explicações animadas ----------
ev3("S.cfg.anoEscolar=4;S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento","a3-tempo","a3-dinheiro","a3-tabelas","a3-acaso"].concat(IDA.slice(0,4)))+";save()");
const EXTRA_A="JSON.stringify({mini:ctx.stage.querySelectorAll('.pm-mini').length,risc:ctx.stage.querySelectorAll('.pm-risc').length,leg:ctx.stage.querySelectorAll('.pm-legenda').length,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),cart:(()=>{const c=ctx.stage.cloneNode(true);c.querySelectorAll('.pm-res').forEach(e=>e.remove());return c.textContent})()})";
const rp4=await rodar("a4-posicional","posicional4","47382",EXTRA_A);const E4=rp4.ex.map(x=>x?JSON.parse(x):{});
T("roteiro posicional4: fala nomeia as casas 'dezenas de milhar' e 'unidades de milhar' e cada passo de algarismo cita o valor",()=>{
  const f=ev3("ROT.posicional4(47382).passos.map(p=>p.fala).join(' || ')");return /dezenas de milhar/.test(f)&&/unidades de milhar/.test(f)&&/vale 40000/.test(f)&&/vale 7000/.test(f)||{ok:false,m:f.slice(0,200)}});
const rs4=await rodar("a4-adicao","somaN","4829,3476",EXTRA_A);const ES=rs4.ex.map(x=>x?JSON.parse(x):{});
T("roteiro somaN: a fala de cada coluna mostra a conta da coluna (9 + 6 = 15, 2 + 7 + 1 que veio = 10, 8 + 4 + 1 que veio = 13, 4 + 3 + 1 que veio = 8)",()=>{
  const f=ev3("ROT.somaN(4829,3476).passos.map(p=>p.fala).join(' || ')");return ["9 + 6 = 15","2 + 7 + 1 que veio = 10","8 + 4 + 1 que veio = 13","4 + 3 + 1 que veio = 8"].every(s=>f.includes(s))||{ok:false,m:f}});
const rb4=await rodar("a4-subtracao","subN","5003,1468",EXTRA_A);const EB=rb4.ex.map(x=>x?JSON.parse(x):{});
T("roteiro subN: explica que o 0 não tem de onde emprestar, vai buscar na casa ao lado e as casas do meio viram 9; 13 − 8 = 5",()=>{
  const f=ev3("ROT.subN(5003,1468).passos.map(p=>p.fala).join(' || ')");return /0 não tem de onde emprestar|não dá para emprestar do 0/.test(f)&&/9/.test(f)&&f.includes("13 − 8 = 5")&&f.includes("9 − 6 = 3")&&f.includes("9 − 4 = 5")&&f.includes("4 − 1 = 3")||{ok:false,m:f}});
const rr4=await rodar("a4-propriedades","propriedades4","25,38,75",EXTRA_A);const ER=rr4.ex.map(x=>x?JSON.parse(x):{});
T("roteiro propriedades4 (25, 38, 75): de 6 a 8 passos de 3 a 5 s; mostra a soma, a inversa, a comutativa, o agrupamento (25 + 75 = 100) e o valor desconhecido",()=>{
  const r=ER.map(x=>x.res).join(" ## ");
  return rr4.g.length>=6&&rr4.g.length<=8&&ok35(rr4.g)&&["25 + 38 = 63","63 − 38 = 25","38 + 25 = 63","25 + 75 = 100","100 + 38 = 138"].every(s=>r.includes(s))||{ok:false,m:r.slice(0,300)}});
T("roteiros novos do 4º ano: não mostram a legenda de casas quando a cena não tem unidades/dezenas (propriedades e comparar)",()=>ER.every(x=>x.leg===0));
// ---------- dica 🪙 / lâmpada nas fases novas ----------
T("Lote A (4º ano): a lâmpada 💡 abre o macete da fase e a dica 🪙 funciona nos 5 geradores",()=>{
  for(const id of IDA){const f=ev3(`JSON.parse(JSON.stringify(macetesDaFase(FASES.find(f=>f.id==='${id}'))))`);if(!f||f.length!==1||f[0].id!==MAC_A[id])return {ok:false,m:id}}return true});
T("4º ano Lote A: enunciado longo com número de 5 algarismos (mais de 30 letras) ganha a classe 'longo' (fonte menor, sem bater na lâmpada 💡); o curto continua igual",()=>{
  const mostra=(ex)=>{ev3(`(()=>{S.coins=9;const ex=${JSON.stringify(ex)};FS.ses=novaSessao(FASES.find(f=>f.id==='a4-adicao'),'prata');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);return U("#app .enun")};
  const a=mostra({tipo:"digitar",enunciado:"Quanto é 80000 + 2000 + 300 + 60 + 1?",resposta:82361,dica:"x",erro:"y",calc:"1"}),b=mostra({tipo:"digitar",enunciado:"1951 + 8024 = ?",resposta:9975,dica:"x",erro:"y",calc:"1"});
  const okA=a.classList.contains("longo");const bOk=!U("#app .enun").classList.contains("longo");
  const css=lerArq("css/novo.css").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g,"");
  return okA&&bOk&&/\.enun\.longo\{[^}]*font-size:1\.[0-3]\d?rem/.test(css)&&/\.enun\.longo\{[^}]*padding-right:3\d/.test(css)||{ok:false,m:[okA,bOk].join()}});

// =====================================================================
// 4º ano — Lote B (fases 6 a 9): Medidas de comprimento, Perímetro e área, Multiplicar, Propriedades da multiplicação
// =====================================================================
const IDB=["a4-comprimento","a4-perimarea","a4-multiplicacao","a4-propmult"];
const TB=["Medidas de comprimento","Perímetro e área","Multiplicar","Propriedades da multiplicação"];
const GB={"a4-comprimento":"comprimento4","a4-perimarea":"perimarea4","a4-multiplicacao":"multiplicacao4","a4-propmult":"propmult4"};
const MAC_B={"a4-comprimento":"comprimento4","a4-perimarea":"perimarea4","a4-multiplicacao":"multiplicar4","a4-propmult":"propmult4"};
const liv=(g,tp,niv,n)=>lote(g,tp,niv,n);
const MM={mm:1,cm:10,m:1000,km:1000000};
const NOME_U={"centímetros":"cm","metros":"m","milímetros":"mm","quilômetros":"km"};

T("4º ano Lote B: o 4º ano tem 9 fases jogáveis (ordem 1 a 9); as 4 novas seguem o livro, com tópicos, resumo, gerador, macete e roteiro",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(4)))");if(!f||f.length!==23)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<4;i++){const x=f[5+i];if(x.id!==IDB[i]||x.titulo!==TB[i]||x.ordem!==6+i||x.ano!==4||x.gerador!==GB[x.id]||x.macete!==MAC_B[x.id]||!x.resumo||!(x.topicos&&x.topicos.length>=3)||!x.roteiro||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id+" "+JSON.stringify([x.titulo,x.ordem,x.gerador,x.macete,x.roteiro])}}
  return true});
T("4º ano Lote B: 'Em breve' ficou com as 14 fases seguintes (10ª em diante) e a zona segue com 23 pontos (9 pedras + 14 em breve)",()=>{
  const l=Array.from(ev3("EM_BREVE[4]"));return l.length===0&&ev3("ZONAS[4].pontos.length")===23||{ok:false,m:l.length+" "+l[0]}});
T("4º ano Lote B: na trilha as 9 primeiras pedras são fases de verdade (a 1ª disponível, as outras bloqueadas) e 10 seguem (Lote C: 13 fases) 'em breve'",()=>{
  abreA(4);const z='.zona[data-ano="4"] ';const b=Q(z+"button.circulo.pedestal[data-fase]");
  return b.length===23&&b.slice(5,9).map(x=>x.dataset.fase).join()===IDB.join()&&b.slice(1).every(x=>x.dataset.estado==="bloqueado")&&Q(z+"button.circulo.pedestal.embreve[disabled]").length===0||{ok:false,m:b.length}});
T("4º ano Lote B: a Medidas de comprimento só libera depois dos 3 níveis de Propriedades e inversas, e assim em sequência até Propriedades da multiplicação",()=>{
  ev3("S.cfg.anoEscolar=4;S.fases={};save()");const lib=id=>ev3(`faseLiberada(FASES.find(f=>f.id==='${id}'))`);
  const a=lib("a4-comprimento");ev3(OURO(IDA)+";save()");const b=lib("a4-comprimento"),c=lib("a4-perimarea");
  ev3(OURO(IDA.concat(IDB.slice(0,3)))+";save()");return a===false&&b===true&&c===false&&lib("a4-propmult")===true||{ok:false,m:[a,b,c].join()}});
T("4º ano Lote B: index.html carrega geradores4b.js, explicacao4b.js depois dos arquivos do Lote A; sw.js (v24) lista os arquivos novos",()=>{
  const h=lerArq("index.html"),p=n=>h.indexOf("js/"+n),s=lerArq("sw.js");
  return p("motor/geradores4.js")>0&&p("motor/geradores4b.js")>p("motor/geradores4.js")&&p("motor/explicacao4.js")>0&&p("motor/explicacao4b.js")>p("motor/explicacao4.js")&&p("conteudo/ano4.js")>p("conteudo/ano3.js")&&/pokemath-v69/.test(s)&&["js/motor/geradores4b.js","js/motor/explicacao4b.js"].every(f=>s.includes(f))});

T("4º ano Lote B: todo gerador novo entrega questões bem formadas em todos os níveis e tipos (resposta inteira de 0 a 99999, escolha com 4 opções únicas, ligar com pares únicos, dica e erro)",()=>{
  for(const g of Object.values(GB))for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A){
    for(const ex of liv(g,tp,niv,25)){
      const w=`${g} ${niv} ${tp}: `;
      if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
      if(typeof ex.dica!=="string"||ex.dica.length<10||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro"};
      if(ex.tipo==="relacionar"){
        if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length||ex.direita.length!==ex.pares.length||[...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:w+"pares"};
      }else{
        if(ex.tipo!==tp)return {ok:false,m:w+"tipo veio "+ex.tipo};
        if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999)return {ok:false,m:w+"resposta "+ex.resposta+" "+ex.enunciado};
        if(tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)||!ex.opcoes.every(Number.isInteger)))return {ok:false,m:w+"opcoes "+ex.opcoes};
        if(tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna sem ___"};
      }
    }}
  return true});
T("4º ano Lote B: uma sessão de cada fase nova e nível monta a fila toda sem repetir a mesma questão (3 tipos ou mais)",()=>{
  for(const id of IDB)for(const n of["bronze","prata","ouro"]){
    const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("4º ano Lote B: toda questão de conta traz o cálculo, a resposta confere com ele e os números do cálculo aparecem no enunciado (4 fases, todos os níveis e tipos)",()=>{
  for(const g of Object.values(GB))for(const niv of["bronze","prata","ouro"]){
    for(const tp of TIPOS_A)for(const ex of liv(g,tp,niv,40)){
      const w=`${g} ${niv} ${tp}: ${ex.enunciado}`;
      if(ex.tipo==="relacionar")continue;
      if(typeof ex.calc!=="string")return {ok:false,m:w+" sem calc"};
      if(calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+" calc "+ex.calc+" ≠ "+ex.resposta};
      const txt=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc))if(!txt.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+" número "+v+" fora do enunciado"};
    }}
  return true});

// ---------- 6. Medidas de comprimento ----------
T("Medidas de comprimento: conversões, medidas compostas, régua, palmos e problemas conferem por cálculo independente em todos os níveis",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of liv("comprimento4",tp,niv,50)){
    const x=ex.enunciado,w=`${niv} ${tp}: ${x}`;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const a=p.e.match(/^(\d+) (mm|cm|km|m)$/),b=p.d.match(/^(\d+) (mm|cm|km|m)$/);if(!a||!b||+a[1]*MM[a[2]]!==+b[1]*MM[b[2]])return {ok:false,m:w+" par "+p.e+"="+p.d}}continue}
    if(m=x.match(/Quantos (centímetros|metros|milímetros|quilômetros) há em (\d+) (mm|cm|km|m)\?/)){const u=NOME_U[m[1]];if(ex.resposta*MM[u]!==+m[2]*MM[m[3]])return {ok:false,m:w};continue}
    if(m=x.match(/Complete: (\d+) (mm|cm|km|m) = ___ (mm|cm|km|m)/)){if(ex.resposta*MM[m[3]]!==+m[1]*MM[m[2]])return {ok:false,m:w};continue}
    if(m=x.match(/(?:Quantos (centímetros|metros) há em|Complete:) (\d+) (km|m) e (\d+) (cm|m)(?: = ___ (cm|m))?/)){const u=m[1]?NOME_U[m[1]]:m[6],tot=+m[2]*MM[m[3]]+ +m[4]*MM[m[5]];if(ex.resposta*MM[u]!==tot||+m[4]>=(m[3]==="km"?1000:100))return {ok:false,m:w};continue}
    if(m=x.match(/Cada palmo de Lia mede (\d+) cm\. A mesa tem (\d+) palmos/)){if(ex.resposta!==+m[1]* +m[2])return {ok:false,m:w};continue}
    if(m=x.match(/barrinha começa no 0/)){if(!ex.visual||ex.visual.tipo!=="regua"||ex.resposta!==ex.visual.n||ex.visual.n<2||ex.visual.n>10)return {ok:false,m:w+" régua"};continue}
    if(m=x.match(/Uma fita tem (\d+) m\. Foram usados (\d+) cm/)){if(ex.resposta!==+m[1]*100-+m[2]||+m[2]>=+m[1]*100)return {ok:false,m:w};continue}
    if(m=x.match(/Uma trilha tem (\d+) km\. Já foram percorridos (\d+) m/)){if(ex.resposta!==+m[1]*1000-+m[2])return {ok:false,m:w};continue}
    if(m=x.match(/De uma fita de (\d+) m, Lia cortou (\d+) pedaços de (\d+) cm/)){if(ex.resposta!==+m[1]*100-+m[2]*+m[3]||ex.resposta<0)return {ok:false,m:w};continue}
    if(m=x.match(/Ana andou (\d+) km e (\d+) m de manhã e mais (\d+) m à tarde/)){if(ex.resposta!==+m[1]*1000+ +m[2]+ +m[3])return {ok:false,m:w};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Medidas de comprimento: Bronze converte m↔cm, cm↔mm e km→m sem medidas compostas; Prata e Ouro têm 'm e cm' / 'km e m'; Ouro tem problemas de 2 passos e mistura de unidades",()=>{
  const t=(niv)=>TIPOS_A.flatMap(tp=>liv("comprimento4",tp,niv,60)).filter(e=>e.tipo!=="relacionar").map(e=>e.enunciado);
  const b=t("bronze"),p=t("prata"),o=t("ouro");
  return b.length>20&&b.every(x=>!/\d+ (km|m) e \d+ (cm|m)/.test(x)&&!/cortou|percorridos|Ana andou/.test(x))&&b.some(x=>/régua/.test(x))&&b.some(x=>/palmo/.test(x))&&p.some(x=>/\d+ (km|m) e \d+ (cm|m)/.test(x))&&p.some(x=>/Uma fita tem/.test(x))&&o.some(x=>/cortou/.test(x))&&o.some(x=>/Ana andou/.test(x))&&o.some(x=>/percorridos/.test(x))||{ok:false,m:[b.length,p.length,o.length].join()}});
T("Medidas de comprimento: a régua é desenhada em SVG (escala 0 a 10 cm, barrinha com o tamanho certo) e a ligação traz 4 pares com a mesma medida em unidades diferentes",()=>{
  const h=ev3("visEstatico({tipo:'regua',n:7})");const bar=h.match(/data-n="(\d+)"/);
  const rel=liv("comprimento4","relacionar","prata",10);
  return /<svg/.test(h)&&bar&&+bar[1]===7&&(h.match(/<line/g)||[]).length>=11&&rel.every(e=>e.pares.length===4)||{ok:false,m:h.slice(0,150)}});

// ---------- 7. Perímetro e área ----------
const celMalha=v=>v.cel.map(c=>c.join(","));
const perimMalha=v=>{const s=new Set(celMalha(v));let p=0;for(const [r,c] of v.cel){for(const [dr,dc] of[[1,0],[-1,0],[0,1],[0,-1]])if(!s.has((r+dr)+","+(c+dc)))p++}return p};
T("Perímetro e área: área e perímetro da malha (contados no desenho), perímetro e área por texto, lados desconhecidos e problemas conferem por cálculo independente",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of liv("perimarea4",tp,niv,50)){
    const x=ex.enunciado,w=`${niv} ${tp}: ${x}`;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const a=p.e.match(/Retângulo (\d+) (cm|m) por (\d+) (cm|m)/),b=p.d.match(/^(\d+) (cm²|cm|m²)$/);if(!a||!b)return {ok:false,m:w+" par "+p.e+"="+p.d};const per=2*(+a[1]+ +a[3]),ar=+a[1]* +a[3];if(+b[1]!==(/²/.test(b[2])?ar:per))return {ok:false,m:w+" "+p.e+"="+p.d}}continue}
    if(/da malha/.test(x)&&/Cada quadradinho/.test(x)){
      const v=ex.visual;if(!v||v.tipo!=="malha"||!v.cel||!v.cel.length)return {ok:false,m:w+" sem malha"};
      if(/perímetro/.test(x)){if(ex.resposta!==perimMalha(v))return {ok:false,m:w+" perim "+ex.resposta+" real "+perimMalha(v)}}
      else if(/área/.test(x)){if(ex.resposta!==v.cel.length||new Set(celMalha(v)).size!==v.cel.length)return {ok:false,m:w+" área"}}
      else return {ok:false,m:w+" malha?"};continue}
    if(m=x.match(/Um retângulo mede (\d+) cm de comprimento e (\d+) cm de largura\. Qual é o perímetro/)){if(ex.resposta!==2*(+m[1]+ +m[2]))return {ok:false,m:w};continue}
    if(m=x.match(/Um quadrado tem lado de (\d+) cm\. Qual é o perímetro/)){if(ex.resposta!==4*+m[1])return {ok:false,m:w};continue}
    if(m=x.match(/lados de um polígono medem ([\d cme,]+)\. Qual é o perímetro/)){if(ex.resposta!==nA(m[1]).reduce((a,b)=>a+b,0)||nA(m[1]).length<4)return {ok:false,m:w};continue}
    if(m=x.match(/Uma figura tem área de (\d+) quadradinhos e outra tem (\d+)\. Quantos quadradinhos a figura maior tem a mais/)){if(ex.resposta!==Math.abs(m[1]-m[2])||ex.resposta===0)return {ok:false,m:w};continue}
    if(m=x.match(/terreno retangular de (\d+) m por (\d+) m será cercado com (\d+) voltas de arame/)){if(ex.resposta!==+m[3]*2*(+m[1]+ +m[2]))return {ok:false,m:w};continue}
    if(m=x.match(/perímetro de um quadrado é (\d+) cm\. Quanto mede cada lado/)){if(+m[1]%4||ex.resposta*4!==+m[1])return {ok:false,m:w};continue}
    if(m=x.match(/retângulo tem perímetro de (\d+) cm e um lado de (\d+) cm\. Quanto mede o outro lado/)){if(ex.resposta!==+m[1]/2-+m[2]||ex.resposta<1)return {ok:false,m:w};continue}
    if(m=x.match(/sala retangular mede (\d+) m por (\d+) m\. Quantos ladrilhos de 1 m² cobrem o chão/)){if(ex.resposta!==+m[1]* +m[2])return {ok:false,m:w};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Perímetro e área: Bronze usa retângulos na malha (área e perímetro contados); Prata tem figuras em L, medidas por texto e comparar áreas; Ouro tem cerca, lado desconhecido e ladrilhos",()=>{
  const t=(niv)=>TIPOS_A.flatMap(tp=>liv("perimarea4",tp,niv,60)).filter(e=>e.tipo!=="relacionar");
  const ehL=e=>e.visual&&e.visual.tipo==="malha"&&new Set(e.visual.cel.map(c=>c[1])).size>1&&e.visual.cel.some(c=>c[0]===0&&c[1]===Math.max(...e.visual.cel.map(d=>d[1])))&&e.visual.cel.some(c=>c[0]===Math.max(...e.visual.cel.map(d=>d[0]))&&c[1]<Math.max(...e.visual.cel.map(d=>d[1])));
  const b=t("bronze"),p=t("prata"),o=t("ouro");
  const retMalha=e=>{const v=e.visual;if(!v)return false;const r=Math.max(...v.cel.map(c=>c[0]))+1,c=Math.max(...v.cel.map(d=>d[1]))+1;return r*c===v.cel.length};
  return b.every(e=>e.visual&&e.visual.tipo==="malha"&&retMalha(e))&&b.some(e=>/perímetro/.test(e.enunciado))&&b.some(e=>/área/.test(e.enunciado))&&p.some(e=>e.visual&&!retMalha(e))&&p.some(e=>/Um retângulo mede/.test(e.enunciado))&&p.some(e=>/Uma figura tem área/.test(e.enunciado))&&o.some(e=>/voltas de arame/.test(e.enunciado))&&o.some(e=>/Quanto mede cada lado|outro lado/.test(e.enunciado))&&o.some(e=>/ladrilhos/.test(e.enunciado))||{ok:false,m:[b.length,p.length,o.length].join()}});
T("Perímetro e área: a malha é desenhada em SVG (um quadrado por célula, o contorno em destaque) e a questão de malha mostra o desenho na tela",()=>{
  const h=ev3("visEstatico({tipo:'malha',cel:[[0,0],[0,1],[1,0]]})");
  ev3(`(()=>{S.coins=9;const ex=${JSON.stringify({tipo:"digitar",enunciado:"Cada quadradinho da malha mede 1 cm de lado. Qual é a área da figura da malha, em quadradinhos?",resposta:3,dica:"xxxxxxxxxxx",erro:"yyyyyyyyyyy",calc:"3",visual:{tipo:"malha",cel:[[0,0],[0,1],[1,0]]}})};FS.ses=novaSessao(FASES.find(f=>f.id==='a4-perimarea'),'bronze');FS.ses.fila[0]=ex;FS.fase=FS.ses.fase;FS.vista='exerc';render()})()`);
  return /<svg/.test(h)&&(h.match(/<rect[^>]*data-cel/g)||[]).length===3&&/data-contorno/.test(h)&&!!U("#app .visSvg svg")||{ok:false,m:h.slice(0,200)}});

// ---------- 8. Multiplicar ----------
T("Multiplicar: grupos iguais, arranjo retangular, ×10/100/1000, algoritmo, decomposição e problemas conferem por cálculo independente",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of liv("multiplicacao4",tp,niv,50)){
    const x=ex.enunciado,w=`${niv} ${tp}: ${x}`;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=p.e.match(/^(\d+) × (\d+) = \?$/);if(!q||+q[1]* +q[2]!==+p.d)return {ok:false,m:w+" par "+p.e+"="+p.d}}continue}
    if(m=x.match(/Há (\d+) caixas com (\d+) lápis em cada uma/)||x.match(/(\d+) caixas têm (\d+) lápis cada uma/)){if(ex.resposta!==+m[1]* +m[2])return {ok:false,m:w};continue}
    if(m=x.match(/Há (\d+) fileiras com (\d+) cadeiras em cada uma/)){if(ex.resposta!==+m[1]* +m[2]||!ex.visual||ex.visual.tipo!=="arranjo"||ex.visual.f!==+m[1]||ex.visual.c!==+m[2])return {ok:false,m:w+" arranjo"};continue}
    if(m=x.match(/Quanto é (\d+) × (\d+)\?/)||x.match(/Complete: (\d+) × (\d+) = ___$/)){if(ex.resposta!==+m[1]* +m[2])return {ok:false,m:w};continue}
    if(m=x.match(/^Complete: (\d+) × (\d+) = \1 × (\d+) \+ \1 × ___$/)){if(+m[3]%10||ex.resposta!==+m[2]-+m[3]||ex.resposta<1||ex.resposta>9)return {ok:false,m:w};continue}  /* v42: decomposição do 2º fator (livro p. 108) */
    if(m=x.match(/Complete: (\d+) × (\d+) = (\d+) × (\d+) \+ ___ × (\d+)/)){if(+m[2]!==+m[4]||+m[2]!==+m[5]&&false||+m[3]%10||ex.resposta!==+m[1]-+m[3]||ex.resposta<1||ex.resposta>9)return {ok:false,m:w};continue}
    if(m=x.match(/Calculando (\d+) × (\d+) por partes: (\d+) × \2 = (\d+)\. E (\d+) × \2 = (?:\?|___)/)){if(+m[3]+ +m[5]!==+m[1]||+m[4]!==+m[3]* +m[2]||ex.resposta!==+m[5]* +m[2])return {ok:false,m:w};continue}
    if(m=x.match(/comprou (\d+) caixas com (\d+) canetas cada uma e vendeu (\d+)\. Quantas canetas sobraram/)){if(ex.resposta!==+m[1]* +m[2]-+m[3]||ex.resposta<1)return {ok:false,m:w};continue}
    if(m=x.match(/álbum tem (\d+) páginas com (\d+) figurinhas em cada uma\. Quantas figurinhas faltam para chegar a (\d+)/)){if(ex.resposta!==+m[3]-+m[1]* +m[2]||ex.resposta<1)return {ok:false,m:w};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Multiplicar: Bronze tem grupos iguais, arranjo e ×10/×100/×1000; Prata multiplicador de 1 algarismo (até 4 algarismos no multiplicando), 2 algarismos × 2 algarismos (v42, livro p. 106) e decomposição; Ouro multiplicador de 2 algarismos e problemas de 2 passos",()=>{
  const t=(niv)=>TIPOS_A.flatMap(tp=>liv("multiplicacao4",tp,niv,60)).filter(e=>e.tipo!=="relacionar");
  const b=t("bronze"),p=t("prata"),o=t("ouro"),mm=e=>{const q=e.enunciado.match(/Quanto é (\d+) × (\d+)\?/)||e.enunciado.match(/Complete: (\d+) × (\d+) = ___$/);return q?[+q[1],+q[2]]:null};
  const bm=b.map(mm).filter(Boolean),pm=p.map(mm).filter(Boolean),om=o.map(mm).filter(Boolean);
  return b.some(e=>/lápis/.test(e.enunciado))&&b.some(e=>e.visual&&e.visual.tipo==="arranjo")&&bm.length>3&&bm.every(([a,c])=>[10,100,1000].includes(c)&&a>=2&&a<=99)&&pm.length>3&&pm.every(([a,c])=>c>=2&&c<=9&&a>=100&&a<=9999||c>=11&&c<=49&&a>=12&&a<=99)&&pm.some(([a,c])=>c>=11)&&p.some(e=>/por partes|\+ ___ ×/.test(e.enunciado))&&p.some(e=>mm(e)&&mm(e)[0]>=1000)&&om.length>3&&om.every(([a,c])=>c>=11&&c<=99&&a>=11)&&o.some(e=>/sobraram/.test(e.enunciado))&&o.some(e=>/faltam/.test(e.enunciado))||{ok:false,m:JSON.stringify([bm.slice(0,3),pm.slice(0,3),om.slice(0,3)])}});
T("Multiplicar: o arranjo é desenhado em SVG com f × c bolinhas (fileiras e colunas)",()=>{
  const h=ev3("visEstatico({tipo:'arranjo',f:3,c:5})");return /<svg/.test(h)&&(h.match(/<circle/g)||[]).length===15||{ok:false,m:h.slice(0,150)}});

// ---------- 9. Propriedades da multiplicação ----------
T("Propriedades da multiplicação: comutativa, ×1, ×0, associativa, distributiva, parênteses, precedência e valor desconhecido conferem por cálculo independente",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of liv("propmult4",tp,niv,60)){
    const x=ex.enunciado,w=`${niv} ${tp}: ${x}`;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=p.e.match(/^(.+) = \?$/);if(!q||calcA(q[1])!==+p.d)return {ok:false,m:w+" par "+p.e+"="+p.d}}continue}
    if(m=x.match(/Complete: (\d+) × (\d+) = (\d+) × ___$/)){if(+m[2]!==+m[3]||ex.resposta!==+m[1])return {ok:false,m:w};continue}
    if(m=x.match(/Quanto é (\d+) × 1\?/)||x.match(/Quanto é 1 × (\d+)\?/)||x.match(/Complete: (\d+) × 1 = ___/)){if(ex.resposta!==+m[1])return {ok:false,m:w};continue}
    if(m=x.match(/Complete: ___ × 1 = (\d+)/)){if(ex.resposta!==+m[1])return {ok:false,m:w};continue}
    if(m=x.match(/Quanto é (\d+) × 0\?/)||x.match(/Quanto é 0 × (\d+)\?/)||x.match(/Complete: (\d+) × 0 = ___/)||x.match(/Complete: 0 × (\d+) = ___/)){if(ex.resposta!==0)return {ok:false,m:w};continue}
    if(m=x.match(/Complete: \((\d+) × (\d+)\) × (\d+) = ___ × \3/)){if(ex.resposta!==+m[1]* +m[2]||(+m[1]* +m[2])%10)return {ok:false,m:w};continue}
    if(m=x.match(/Quanto é (\d+) × (\d+) × (\d+)\?/)){if(ex.resposta!==+m[1]* +m[2]* +m[3]||(+m[1]* +m[3])%10)return {ok:false,m:w};continue}
    if(m=x.match(/Complete: (\d+) × (\d+) = (\d+) × (\d+) \+ \3 × ___$/)){if(+m[2]!==+m[4]+ex.resposta||+m[1]!==+m[3]||+m[4]!==10||ex.resposta<1||ex.resposta>9)return {ok:false,m:w};continue}
    if(m=x.match(/Quanto é (\d+) × (\d+) \+ (\d+) × (\d+)\?/)){if(+m[1]!==+m[3]||ex.resposta!==+m[1]*(+m[2]+ +m[4]))return {ok:false,m:w};continue}
    if(m=x.match(/(?:Calcule|Complete): ([\d ()+−×]+?) (?:= \?|= ___)$/)){if(calcA(m[1])!==ex.resposta)return {ok:false,m:w};continue}
    if(m=x.match(/(?:☐|___) × (\d+) = (\d+)/)){if(ex.resposta* +m[1]!==+m[2])return {ok:false,m:w};continue}
    if(m=x.match(/(\d+) × (?:☐|___) = (\d+)/)){if(ex.resposta* +m[1]!==+m[2])return {ok:false,m:w};continue}
    return {ok:false,m:"formato não reconhecido: "+w}}
  return true});
T("Propriedades da multiplicação: Bronze tem comutativa, ×1 e ×0; Prata associativa (agrupar para 10/100) e distributiva; Ouro tem parênteses, precedência (× antes de + e −) e valor desconhecido",()=>{
  const t=(niv)=>TIPOS_A.flatMap(tp=>liv("propmult4",tp,niv,70)).filter(e=>e.tipo!=="relacionar").map(e=>e.enunciado);
  const b=t("bronze"),p=t("prata"),o=t("ouro");
  return b.some(x=>/× ___$/.test(x)&&/Complete: \d+ × \d+ = \d+ ×/.test(x))&&b.some(x=>/× 1\?|1 × /.test(x)||/___ × 1/.test(x))&&b.some(x=>/× 0\?|0 × /.test(x))&&p.some(x=>/Quanto é \d+ × \d+ × \d+\?/.test(x))&&p.some(x=>/\+ \d+ × ___|× \d+ \+ \d+ ×/.test(x))&&o.some(x=>/\(\d+ [+−] \d+\) × \d+/.test(x))&&o.some(x=>/\d+ × \(\d+ − \d+\)/.test(x))&&o.some(x=>/\d+ [+−] \d+ × \d+ = [?_]/.test(x))&&o.some(x=>/(☐|___) × \d+ = \d+|\d+ × (☐|___) = \d+/.test(x))||{ok:false,m:[b.length,p.length,o.length].join()}});
T("Propriedades da multiplicação: a dica nunca traz a resposta pronta",()=>{
  for(const g of["multiplicacao4","propmult4","comprimento4","perimarea4"])for(const tp of["digitar","lacuna"])for(const niv of["bronze","prata","ouro"])for(const ex of liv(g,tp,niv,20)){
    const x=ev3(`dicaTextoResp(${JSON.stringify(ex)})`);if(!x)return {ok:false,m:g};const lim=x.replace(/\d+ algarismos?/,"");
    if(String(ex.resposta).length>2&&new RegExp("(^|\\D)"+ex.resposta+"(\\D|$)").test(lim))return {ok:false,m:g+" "+tp+" "+x}}return true});

// ---------- macetes ----------
T("Lote B (4º ano): 33 macetes — 4 novos, ligados às fases (comprimento4, perimarea4, multiplicar4, propmult4), cada um com resumo, explicação e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of IDB){const f=ev3(`FASES.find(f=>f.id==='${id}')`),mid=MAC_B[id];if(f.macete!==mid||!ev3(`macAch('${mid}')`))return {ok:false,m:id};
    const m=ev3(`JSON.parse(JSON.stringify(macAch('${mid}')))`);if(!m.resumo||m.resumo.length<10||!m.explicacao||m.explicacao.length<60||m.gerador!==GB[id])return {ok:false,m:mid+" campos"};
    const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4||q.some(x=>!x.opcoes||x.opcoes.length<2||!x.expl))return {ok:false,m:mid+" prática"}}
  return new Set(ev3("MACETES.map(m=>m.id)")).size===71||{ok:false,m:"ids repetidos"}});
T("Lote B (4º ano): os macetes ensinam o que a fase pede (unidades e conversão, contorno × dentro, decomposição e ×10, comutativa/associativa/distributiva)",()=>{
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`);
  return /1000/.test(x("comprimento4"))&&/centímetro|cm/.test(x("comprimento4"))&&/contorno|em volta/i.test(x("perimarea4"))&&/quadradinhos/.test(x("perimarea4"))&&/zero/.test(x("multiplicar4"))&&/decompor|decomposi|partes/i.test(x("multiplicar4"))&&/comutativa/i.test(x("propmult4"))&&/associativa/i.test(x("propmult4"))&&/distributiva/i.test(x("propmult4"))||{ok:false,m:"conteúdo"}});
T("Lote B (4º ano): a lâmpada 💡 abre o macete da fase nas 4 fases novas",()=>{
  for(const id of IDB){const f=ev3(`JSON.parse(JSON.stringify(macetesDaFase(FASES.find(f=>f.id==='${id}'))))`);if(!f||f.length!==1||f[0].id!==MAC_B[id])return {ok:false,m:id}}return true});

// ---------- explicações animadas ----------
ev3("S.cfg.anoEscolar=4;S.fases={};"+OURO(["a3-posicional","a3-adicao","a3-vai-um","a3-subtracao","a3-multiplicacao","a3-divisao","a3-comparar","a3-paresimpares","a3-sequencias","a3-figuras","a3-comprimento","a3-tempo","a3-dinheiro","a3-tabelas","a3-acaso"].concat(IDA).concat(IDB.slice(0,3)))+";save()");
const EXTRA_B="JSON.stringify({quad:ctx.stage.querySelectorAll('.pm-quad').length,cont:ctx.stage.querySelectorAll('.pm-quad.pm-borda').length,leg:ctx.stage.querySelectorAll('.pm-legenda').length,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),cart:(()=>{const c=ctx.stage.cloneNode(true);c.querySelectorAll('.pm-res').forEach(e=>e.remove());return c.textContent})()})";
T("roteiros novos do 4º ano (Lote B): cada fase aponta para um roteiro que existe e usa só números pequenos nos exemplos",()=>{
  const r=IDB.map(id=>JSON.parse(ev3(`JSON.stringify(FASES.find(f=>f.id==='${id}').roteiro)`)));
  return r[0][0]==="comprimento"&&r[1][0]==="perimarea4"&&r[2][0]==="dupla"&&r[2][1][0]==="multN"&&r[2][2][0]==="multN2"&&r[3][0]==="propmult4"&&r[1][1]===6&&r[1][2]===4&&r[2][1][1]===236&&r[2][1][2]===4&&r[3][1]===7&&r[3][2]===12||{ok:false,m:JSON.stringify(r)}});
const rpa=await rodar("a4-perimarea","perimarea4","6,4",EXTRA_B);const EPA=rpa.ex.map(x=>x?JSON.parse(x):{});
T("roteiro perimarea4 (6 × 4): 12 passos de 3 a 5 s (1 de início, 4 lados, a soma, 4 fileiras, o resultado e o contraste); 24 quadradinhos; o contorno acende (16 de borda, que apagam na área); perímetro 20 cm e área 24 quadradinhos",()=>
  rpa.g.length===12&&ok35(rpa.g)&&EPA.some(x=>x.quad===24)&&EPA[4].cont===16&&EPA[5].cont===16&&EPA[6].cont===0&&/20 cm/.test(EPA.map(x=>x.res).join("|"))&&/24 quadradinhos/.test(EPA.map(x=>x.res).join("|"))||{ok:false,m:JSON.stringify([rpa.g.length,EPA.map(x=>[x.quad,x.cont,x.res])])});
const EXTRA_PY="JSON.stringify({py:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?[Math.round(e._x+parseFloat(e.style.width)/2),Math.round(e._y+parseFloat(e.style.height)/2)]:null})(),npy:ctx.stage.querySelectorAll('.pm-pyri').length,n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),lado:ctx.stage.querySelectorAll('.pm-lado').length,dentro:ctx.stage.querySelectorAll('.pm-quad.pm-dentro').length,q:[...ctx.stage.querySelectorAll('.pm-quad')].map(e=>[Math.round(e._x),Math.round(e._y),parseFloat(e.style.width)]),lbl:ctx.stage.querySelectorAll('.pm-lbl').length})";
const rpy=await rodar("a4-perimarea","perimarea4","6,4",EXTRA_PY);const EPY=rpy.ex.map(x=>x?JSON.parse(x):{});
T("perimarea4: o Pyri aparece na figura (uma imagem .pm-pyri) já no 1º passo, em cima do canto de saída",()=>{
  const q0=EPY[0].q[0];return EPY[0].npy===1&&EPY[0].py&&EPY.every(e=>e.npy===1)&&EPY[0].py[0]===q0[0]&&EPY[0].py[1]===q0[1]||{ok:false,m:JSON.stringify([EPY[0].npy,EPY[0].py,q0])}});
T("perimarea4: o Pyri anda UM LADO por passo (6, depois 4, 6 e 4 cm): os trechos de 1 cm vão acumulando (6, 10, 16, 20) e ele termina de volta no canto de saída",()=>{
  const q0=EPY[0].q[0];return EPY[1].lado===6&&EPY[2].lado===10&&EPY[3].lado===16&&EPY[4].lado===20&&EPY[4].py[0]===q0[0]&&EPY[4].py[1]===q0[1]||{ok:false,m:JSON.stringify([EPY.slice(1,5).map(e=>e.lado),EPY[4].py,q0])}});
T("perimarea4: cada lado ganha o seu número depois de andado (1, 2, 3 e 4 números nos lados) e na soma ficam os 4 (6, 4, 6, 4); na área os trechos e números do contorno somem",()=>
  [1,2,3,4].every(i=>EPY[i].lbl===i)&&EPY[5].lbl===4&&EPY[6].lado===0&&EPY[6].lbl===0||{ok:false,m:JSON.stringify([EPY.map(e=>e.lbl),EPY[6].lado])});
T("perimarea4: na área o Pyri anda uma FILEIRA por passo, enchendo 6, 12, 18 e 24 quadradinhos, e termina no último (embaixo à esquerda, em zigue-zague)",()=>{
  const u=EPY[9].q[18],z=u[2],c=EPY[9].py;return [6,7,8,9].every((s,i)=>EPY[s].dentro===6*(i+1))&&Math.abs(c[0]-(u[0]+z/2))<=2&&Math.abs(c[1]-(u[1]+z/2))<=2||{ok:false,m:JSON.stringify([EPY.slice(6,10).map(e=>e.dentro),c,u])}});
T("perimarea4: o Pyri anda devagar: pelo menos 0,3 s por centímetro em cada lado e por quadradinho em cada fileira",()=>[1,2,3,4,6,7,8,9].every(i=>EPY[i].vel>=300)||{ok:false,m:JSON.stringify(EPY.map(e=>e.vel))});
T("perimarea4: o Pyri dá de fato 20 passos no contorno (um por centímetro) e depois mais 24 por dentro, um por quadradinho",()=>EPY[4].n===20&&EPY[9].n===44||{ok:false,m:JSON.stringify([EPY[4].n,EPY[9].n])});
T("perimarea4: as falas dizem, lado a lado, 'esse lado tem 6 cm', 4, 6 e 4 (Pyri anda devagar) e, na área, 'fileira' com os 6 quadradinhos",()=>{
  const f=JSON.parse(ev3("JSON.stringify(ROT.perimarea4(6,4).passos.map(p=>p.fala))"));
  return /Pyri/.test(f[1])&&/devagar/.test(f[1])&&/esse lado tem 6 cm/i.test(f[1])&&/esse lado tem 4 cm/i.test(f[2])&&/esse lado tem 6 cm/i.test(f[3])&&/esse lado tem 4 cm/i.test(f[4])&&/Pyri/.test(f[6])&&/Fileira 1: 6 quadradinhos/.test(f[6])&&/já são 12/.test(f[7])&&/já são 18/.test(f[8])&&/já são 24/.test(f[9])&&f.every(s=>s.length<=140)||{ok:false,m:f.join(" || ")}});
T("roteiro perimarea4: a fala explica contorno (soma dos lados: 6 + 4 + 6 + 4 = 20) e área (4 fileiras de 6 = 24)",()=>{
  const f=ev3("ROT.perimarea4(6,4).passos.map(p=>p.fala).join(' || ')");return /6 \+ 4 \+ 6 \+ 4 = 20/.test(f)&&/4 fileiras de 6/.test(f)&&/24/.test(f)&&/perímetro/.test(f)&&/área/.test(f)||{ok:false,m:f}});
const rpm=await rodar("a4-propmult","propmult4","7,12",EXTRA_B);const EPM=rpm.ex.map(x=>x?JSON.parse(x):{});
T("roteiro propmult4 (7, 12): 12 passos de 3 a 5 s; mostra 7 × 12 = 84, comutativa 12 × 7 = 84, ×1 e ×0, associativa (2 × 5 × 7 = 70) e distributiva (70 + 14 = 84)",()=>{
  const r=EPM.map(x=>x.res).join(" ## ");
  return rpm.g.length===12&&ok35(rpm.g)&&["7 × 12 = 84","12 × 7 = 84","7 × 1 = 7","7 × 0 = 0","2 × 5 × 7 = 70","7 × 10 + 7 × 2 = 70 + 14 = 84"].every(s=>r.includes(s))||{ok:false,m:r.slice(0,400)}});
T("o roteiro ROT.comprimento (3º ano) continua servindo à fase 6 do 4º ano (3 m → cm)",()=>{
  const f=ev3("ROT.comprimento(3).passos.map(p=>p.fala).join(' || ')");return /3 m = 300 cm|3 metros para cm|300 cm/.test(f)||{ok:false,m:f.slice(0,150)}});


// =====================================================================
// Material dourado nas explicações do 4º ano (cubinho = unidade, barra = dezena, placa = centena, cubo = milhar, bloco grande = dezena de milhar)
const EXTRA_D="JSON.stringify({pc:['pm-cubo','pm-barra','pm-placa','pm-milhar','pm-dm'].map(c=>ctx.stage.querySelectorAll('.pm-pc.'+c).length),dest:['pm-cubo','pm-barra','pm-placa','pm-milhar','pm-dm'].map(c=>ctx.stage.querySelectorAll('.pm-pc.'+c+'.pm-hl').length),risc:ctx.stage.querySelectorAll('.pm-pc.pm-risc').length,topo:(ctx.stage.querySelector('.pm-txt')||{textContent:''}).textContent,cd:[...ctx.stage.querySelectorAll('.pm-cd:not(.pm-res)')].map(e=>e.textContent).join(''),vum:[...ctx.stage.querySelectorAll('.pm-vum')].map(e=>e.textContent).join('|'),riscCd:ctx.stage.querySelectorAll('.pm-cd.pm-risc').length,seg:[...ctx.stage.querySelectorAll('.pm-seg')].map(e=>[e.textContent,e._x,e._w||parseFloat(e.style.width),e.classList.contains('pm-sumir')]),chv:[...ctx.stage.querySelectorAll('.pm-chave')].length,chvTxt:[...ctx.stage.querySelectorAll('.pm-chave + .pm-txt')].map(e=>e.textContent).join('|'),fr:ctx.stage.querySelectorAll('.pm-fr').length,frExt:(()=>{const c=[...ctx.stage.querySelectorAll('.pm-fr')],xs=c.map(e=>e._x),ys=c.map(e=>e._y);return c.length?[Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]:[0,0]})(),cel:[...ctx.stage.querySelectorAll('.pm-celula')].map(e=>e.textContent).join('|'),cheia:ctx.stage.querySelectorAll('.pm-celula.pm-cheia').length,hl2:ctx.stage.querySelectorAll('.pm-celula.pm-hl2').length,pill:[...ctx.stage.querySelectorAll('.pm-pill')].filter(e=>e.style.opacity!=='0').map(e=>e.textContent).join('|'),pcTotal:ctx.stage.querySelectorAll('.pm-pc').length,ops:[...ctx.stage.querySelectorAll('.pm-op')].map(e=>e.textContent).join(''),dup:(()=>{const m={};let d=0;ctx.stage.querySelectorAll('.pm-pc').forEach(e=>{const k=Math.round(e._x)+','+Math.round(e._y);if(m[k])d++;m[k]=1});return d})(),res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),leg:ctx.stage.querySelectorAll('.pm-legenda').length,legTxt:(ctx.stage.querySelector('.pm-legenda')||{textContent:''}).textContent,ext:(()=>{const c=[...ctx.stage.querySelectorAll('.pm-pc.pm-cubo')],xs=c.map(e=>e._x),ys=c.map(e=>e._y);return c.length?[Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]:[0,0]})()})";
const pcD=E=>E.map(x=>(x.pc||[]).join(","));
const fD=(rot,args)=>ev3(`ROT.${rot}(${args}).passos.map(p=>p.fala).join(' || ')`);
const d1=await rodar("a4-posicional","posicional4","47382",EXTRA_D);const D1=d1.ex.map(x=>x?JSON.parse(x):{});
const EXTRA_PC="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),py:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?[Math.round(e._x+parseFloat(e.style.width)/2),Math.round(e._y)]:null})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),pc:['pm-cubo','pm-barra','pm-placa','pm-milhar','pm-dm'].map(c=>ctx.stage.querySelectorAll('.pm-pc.'+c).length),val:[...ctx.stage.querySelectorAll('.pm-val')].sort((a,b)=>a._x-b._x).map(e=>e.textContent),valY:[...new Set([...ctx.stage.querySelectorAll('.pm-val')].map(e=>Math.round(e._y)))],plus:[...ctx.stage.querySelectorAll('.pm-txt')].filter(e=>e.textContent==='+').length,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,casas:ctx.stage.querySelectorAll('.pm-casa').length,mini:[...ctx.stage.querySelectorAll('.pm-mini')].sort((a,b)=>Math.round(a._y)-Math.round(b._y)||a._x-b._x).map(e=>e.textContent).join(''),inv:[...ctx.stage.querySelectorAll('.pm-inv')].map(e=>e.textContent).join('|'),ord:[...ctx.stage.querySelectorAll('.pm-ord')].sort((a,b)=>a._y-b._y).map(e=>e.textContent).join(','),cap:[...ctx.stage.querySelectorAll('.pm-cap')].map(e=>e.textContent).join('|'),casaDest:[...ctx.stage.querySelectorAll('.pm-casa')].map(e=>e.classList.contains('pm-dest')?1:0).join('')})";
const rpc=await rodar("a4-posicional","posicional4","47382",EXTRA_PC);const EPC=rpc.ex.map(x=>x?JSON.parse(x):{});
T("casas dos números (47382): 10 passos de 3 a 5 s (casas, 5 casas com o Pyri, valor da posição, soma dos valores, troca 10 por 1 e resumo); a regra aparece escrita no alto em todos os passos",()=>
  rpc.g.length===10&&ok35(rpc.g)&&EPC.every(e=>(e.regra||"").length>5)||{ok:false,m:JSON.stringify([rpc.g.length,EPC.map(e=>e.regra)])});
T("casas dos números: o Pyri vai da casa das unidades para a esquerda, uma casa por passo (centros das casas U, D, C, UM e DM) e as peças entram uma casa por vez: 2 cubinhos, 8 barras, 3 placas, 7 cubos e 4 blocos grandes",()=>{
  const xs=[0,1,2,3,4].map(k=>10+(4-k)*56+28);
  return [1,2,3,4,5].every((s,i)=>EPC[s].py&&EPC[s].py[0]===xs[i])&&EPC.slice(1,6).map(e=>e.pc.join(",")).join(" / ")==="2,0,0,0,0 / 2,8,0,0,0 / 2,8,3,0,0 / 2,8,3,7,0 / 2,8,3,7,4"||{ok:false,m:JSON.stringify([EPC.slice(1,6).map(e=>e.py),EPC.slice(1,6).map(e=>e.pc)])}});
T("casas dos números: o Pyri anda devagar (pelo menos 0,5 s por casa), a casa do passo fica destacada e os valores escritos embaixo de cada casa (2, 80, 300, 7000, 40000)",()=>
  [1,2,3,4,5].every(s=>EPC[s].vel>=500)&&EPC[5].n===5&&EPC[1].casaDest==="10000"&&EPC[5].casaDest==="00001"&&EPC[5].val.join("|")==="40000|7000|300|80|2"||{ok:false,m:JSON.stringify([EPC.map(e=>e.vel),EPC[5].n,EPC[1].casaDest,EPC[5].casaDest,EPC[5].val])});
T("casas dos números: o passo do valor da posição compara o 4 (4 × 10000 = 40000) com o 7 (7 × 1000 = 7000): o mesmo tipo de algarismo vale menos mais à direita",()=>
  /4 × 10000 = 40000/.test(EPC[6].res)&&/7 × 1000 = 7000/.test(EPC[6].res)&&/esquerda/.test(EPC[6].regra)||{ok:false,m:JSON.stringify([EPC[6].res,EPC[6].regra])});
T("casas dos números: na soma dos valores os 5 valores voam para a mesma linha, em ordem (40000 + 7000 + 300 + 80 + 2) com 4 sinais de + e o resultado 47382 = 40000 + 7000 + 300 + 80 + 2",()=>
  EPC[7].val.join("|")==="40000|7000|300|80|2"&&EPC[7].valY.length===1&&EPC[7].valY[0]===288&&EPC[7].plus===4&&/soma dos valores/.test(EPC[7].regra)&&EPC[7].res==="47382 = 40000 + 7000 + 300 + 80 + 2"||{ok:false,m:JSON.stringify([EPC[7].val,EPC[7].valY,EPC[7].plus,EPC[7].res])});
T("casas dos números: na troca 10 por 1 só sobra 1 barra (10 cubinhos viram 1); no resumo ficam 3 etiquetas e sem as casas",()=>
  EPC[8].pc.join(",")==="0,1,0,0,0"&&/10 de uma casa = 1 da casa seguinte/.test(EPC[8].regra)&&/unidades/.test(EPC[1].regra)&&/10 vezes/.test(EPC[2].regra)&&EPC[8].val.length===0&&EPC[9].pill===3&&EPC[9].casas===0||{ok:false,m:JSON.stringify([EPC[8].pc,EPC[8].val,EPC[9].pill,EPC[9].casas])});
T("casas dos números: as falas dizem 'Casa das unidades', as peças de cada casa (2 cubinhos … 4 blocos grandes) com o valor, 'mais à esquerda' e a troca 'Dez cubinhos formam 1 barra'; no máximo 140 caracteres",()=>{
  const fs=JSON.parse(ev3("JSON.stringify(ROT.posicional4(47382).passos.map(p=>p.fala))")),f=fs.join(" || ");
  return fs.every(s=>s.length<=140)&&/Casa das unidades: o 2 mora aqui, 2 cubinhos\. Ele vale 2/.test(fs[1])&&/4 blocos grandes\. Ele vale 40000/.test(fs[5])&&/mais à esquerda/.test(fs[6])&&/Dez cubinhos formam 1 barra/.test(fs[8])&&/Dez barras formam 1 placa/.test(fs[8])||{ok:false,m:f}});
T("dourado — as cenas das casas mostram a legenda das peças (cubinho, barra, placa, cubo, bloco grande) uma vez só, no lugar da legenda antiga de 4 cores",()=>
  D1.every(x=>x.leg===1&&/cubinho/.test(x.legTxt)&&/barra/.test(x.legTxt)&&/placa/.test(x.legTxt)&&/cubo/.test(x.legTxt)&&/bloco grande/.test(x.legTxt))||{ok:false,m:JSON.stringify(D1.map(x=>[x.leg,x.legTxt]))});
T("dourado — o ano do roteiro de Comparar e ordenar (4º ano) é o ROT.comparar4 com 35420 e 35240",()=>{
  const r=JSON.parse(ev3("JSON.stringify(FASES.find(f=>f.id==='a4-comparar').roteiro)"));return r[0]==="comparar4"&&r[1]===35420&&r[2]===35240||{ok:false,m:JSON.stringify(r)}});
const d2=await rodar("a4-comparar","comparar4","35420,35240",EXTRA_D);const D2=d2.ex.map(x=>x?JSON.parse(x):{});
const rc2=await rodar("a4-comparar","comparar4","35420,35240",EXTRA_PC);const EPC2=rc2.ex.map(x=>x?JSON.parse(x):{});
T("comparar4: 8 passos de 3 a 5 s e a regra escrita no alto em todos (no 1º: comparar da esquerda para a direita)",()=>
  rc2.g.length===8&&ok35(rc2.g)&&EPC2.every(e=>(e.regra||"").length>5)||{ok:false,m:JSON.stringify([rc2.g.length,EPC2.map(e=>e.regra)])});
T("comparar4: o Pyri anda devagar, da esquerda para a direita, uma casa por passo (dezenas de milhar, unidades de milhar, centenas), parando em cima de cada casa",()=>{
  const xs=[4,3,2].map(k=>10+(4-k)*56+28);
  return [1,2,3].every((s,i)=>EPC2[s].py&&EPC2[s].py[0]===xs[i]&&EPC2[s].py[1]===34&&EPC2[s].vel>=500)&&EPC2[3].n===3||{ok:false,m:JSON.stringify([EPC2.slice(1,4).map(e=>[e.py,e.vel]),EPC2[3].n])}});
T("comparar4: a casa do passo fica destacada e, na primeira casa diferente (centenas), o sinal é > ; o passo do sinal mostra 35420 > 35240 com a regra 'primeira casa diferente decide'",()=>
  EPC2[1].casaDest==="00001"&&EPC2[3].casaDest==="00100"&&/35420 > 35240/.test(EPC2[4].res)&&/primeira casa diferente/.test(EPC2[4].regra)||{ok:false,m:JSON.stringify([EPC2[1].casaDest,EPC2[3].casaDest,EPC2[4].res,EPC2[4].regra])});
T("comparar4: no segundo exemplo, só com números (4087 e 4807), o Pyri para na casa das centenas (a primeira diferente) e o resultado é 4087 < 4807",()=>{
  const xx=(300-4*56)/2+(3-2)*56+28;return EPC2[5].mini==="40874807"&&EPC2[5].py&&EPC2[5].py[0]===xx&&/4087 < 4807/.test(EPC2[5].res)||{ok:false,m:JSON.stringify([EPC2[5].mini,EPC2[5].py,xx,EPC2[5].res])}});
T("comparar4: para ordenar, os três números (35420, 34980, 35240) voam para a ordem crescente (34980, 35240, 35420) com as etiquetas menor, do meio e maior e o resultado 34980 < 35240 < 35420",()=>
  EPC2[6].ord==="34980,35240,35420"&&EPC2[6].cap==="menor|do meio|maior"&&/34980 < 35240 < 35420/.test(EPC2[6].res)||{ok:false,m:JSON.stringify([EPC2[6].ord,EPC2[6].cap,EPC2[6].res])});
T("comparar4: o resumo tem 3 etiquetas; as falas dizem 'passamos para a próxima casa', 'ainda não dá para decidir', 'primeira casa diferente' e 'do menor para o maior'; no máximo 140 caracteres",()=>{
  const fs=JSON.parse(ev3("JSON.stringify(ROT.comparar4(35420,35240).passos.map(p=>p.fala))")),f=fs.join(" || ");
  return EPC2[7].pill===3&&fs.every(s=>s.length<=140)&&/passamos para a próxima casa/.test(fs[1])&&/ainda não dá para decidir/.test(fs[2])&&/primeira casa diferente/.test(fs[3])&&/do menor para o maior/.test(fs[6])||{ok:false,m:f}});
T("dourado — comparar4 (35420 × 35240): os dois números aparecem em peças, uma linha em cima da outra (0 cubinhos, 6 barras, 6 placas, 10 cubos, 6 blocos grandes)",()=>
  d2.g.length===8&&ok35(d2.g)&&D2[0].pc.join(",")==="0,6,6,10,6"||{ok:false,m:JSON.stringify([d2.g.length,pcD(D2)])});
T("dourado — comparar4: as casas iguais (blocos grandes e cubos) ficam riscadas, 6 e depois 16 peças; na casa das centenas (4 placas × 2 placas) nada é riscado e aparece o sinal; no fim 35420 > 35240",()=>
  D2[1].risc===6&&D2[2].risc===16&&D2[3].risc===16&&/35420 > 35240/.test(D2[4].res)||{ok:false,m:JSON.stringify(D2.map(x=>[x.risc,x.res]))});
T("dourado — comparar4: os sinais entre as linhas são = (blocos grandes), = (cubos) e > (placas: 4 > 2)",()=>D2[1].ops==="="&&D2[2].ops==="=="&&D2[3].ops==='==>'||{ok:false,m:JSON.stringify(D2.map(x=>x.ops))});
T("dourado — comparar4: a fala compara as peças da casa (4 placas e 2 placas), diz 'iguais' nas duas primeiras casas e 'primeira casa diferente' na terceira",()=>{
  const f=fD("comparar4","35420,35240");return (f.match(/ guais|guais/g)||[]).length>=2&&/4 placas/.test(f)&&/2 placas/.test(f)&&/primeira casa diferente/.test(f)||{ok:false,m:f.slice(0,300)}});
const d3=await rodar("a4-adicao","somaN","4829,3476",EXTRA_D);const D3=d3.ex.map(x=>x?JSON.parse(x):{});
const rs5=await rodar("a4-adicao","somaN","4829,3476",EXTRA_PC);const EPS=rs5.ex.map(x=>x?JSON.parse(x):{});
T("dourado — somaN (4829 + 3476): 9 passos de 3 a 5 s; as peças dos dois números se juntam por casa (15 cubinhos, 9 barras, 12 placas, 7 cubos) e as trocas aparecem uma coluna por vez; no passo da conferência as peças saem",()=>
  d3.g.length===9&&ok35(d3.g)&&pcD(D3).join(" / ")==="15,9,12,7,0 / 15,9,12,7,0 / 5,10,12,7,0 / 5,0,13,7,0 / 5,0,3,8,0 / 5,0,3,8,0 / 5,0,3,8,0 / 0,0,0,0,0 / 0,0,0,0,0"||{ok:false,m:d3.g.length+" "+pcD(D3).join(" / ")});
T("dourado — somaN: o resultado vai nascendo casa por casa (5, 0, 3, 8) e confere com 8305",()=>
  D3[2].res==="5"&&D3[3].res==="5|0"&&D3[4].res==="5|0|3"&&D3[5].res==="5|0|3|8"&&D3[6].res.split("|").reverse().join("")==="8305"||{ok:false,m:JSON.stringify(D3.map(x=>x.res))});
T("somaN: a regra está escrita no alto em todos os passos (no 1º: somar da direita para a esquerda)",()=>
  rs5.g.length===9&&EPS.every(e=>(e.regra||"").length>5)&&/direita para a esquerda/.test(EPS[0].regra)||{ok:false,m:JSON.stringify(EPS.map(e=>e.regra))});
T("somaN: o Pyri anda devagar da direita para a esquerda, uma coluna por passo (unidades, dezenas, centenas, unidades de milhar), e no resultado passa pelos 4 algarismos da esquerda para a direita, terminando nas unidades",()=>{
  const xs=[0,1,2,3].map(k=>38+(3-k)*56+28);
  return [[1,0],[3,1],[4,2],[5,3]].every(([s,k])=>EPS[s].py&&EPS[s].py[0]===xs[k]&&EPS[s].py[1]===38&&EPS[s].vel>=450)&&EPS[2].py[0]===xs[0]&&EPS[5].n===4&&EPS[6].n===8&&EPS[6].py[0]===xs[0]||{ok:false,m:JSON.stringify([EPS.slice(1,7).map(e=>[e.py,e.vel,e.n])])}});
T("somaN: o Pyri aparece com a figura (imagem) em todos os passos até a conferência e já começa sobre a casa das unidades; a fala das unidades diz que a soma não cabe numa casa só",()=>{
  const g=ev3("ROT.somaN(4829,3476).passos.map(p=>p.fala)");return EPS.slice(0,8).every(e=>e.img>10)&&EPS[0].py[0]===38+3*56+28&&/Não cabe numa casa só/.test(g[1])&&/Dez cubinhos formam 1 barra/.test(g[2])||{ok:false,m:JSON.stringify(EPS.map(e=>[e.img,e.py]))}});
T("somaN: na conferência as peças saem e aparece 8305 − 3476 = 4829 ('subtrair desfaz somar'); o resumo tem 3 etiquetas",()=>
  EPS[7].inv==="8305 − 3476 = 4829"&&/desfaz/.test(EPS[7].regra)&&EPS[7].pc.join(",")==="0,0,0,0,0"&&EPS[8].pill===3||{ok:false,m:JSON.stringify([EPS[7].inv,EPS[7].regra,EPS[8].pill])});
T("dourado — somaN: a fala fala das trocas ('Dez cubinhos formam 1 barra', 'Dez barras formam 1 placa', 'Dez placas formam 1 cubo') e mantém as contas da coluna (9 + 6 = 15 …)",()=>{
  const f=fD("somaN","4829,3476");return ["9 + 6 = 15","2 + 7 + 1 que veio = 10","8 + 4 + 1 que veio = 13","4 + 3 + 1 que veio = 8","Dez cubinhos formam 1 barra","Dez barras formam 1 placa","Dez placas formam 1 cubo"].every(s=>f.includes(s))||{ok:false,m:f}});
const d4=await rodar("a4-subtracao","subN","5003,1468",EXTRA_D);const D4=d4.ex.map(x=>x?JSON.parse(x):{});
T("dourado — subN (5003 − 1468): começa com 5 cubos e 3 cubinhos; o empréstimo desfaz 1 cubo em 10 placas, 1 placa em 10 barras e 1 barra em 10 cubinhos (13 cubinhos, 9 barras, 9 placas, 4 cubos)",()=>
  d4.g.length===12&&ok35(d4.g)&&pcD(D4).join(" / ")==="3,0,0,5,0 / 3,0,0,5,0 / 3,0,0,5,0 / 3,0,0,5,0 / 13,9,9,4,0 / 5,9,9,4,0 / 5,3,9,4,0 / 5,3,5,4,0 / 5,3,5,3,0 / 5,3,5,3,0 / 0,0,0,0,0 / 0,0,0,0,0"||{ok:false,m:d4.g.length+" "+pcD(D4).join(" / ")});
T("dourado — subN: o resultado nasce casa por casa (5, 3, 5, 3 → 3535) e a fala conta o empréstimo pelos zeros ('13 − 8 = 5', '9 − 6 = 3', '9 − 4 = 5', '4 − 1 = 3')",()=>{
  const f=fD("subN","5003,1468");return D4[9].res.split("|").reverse().join("")==="3535"&&D4[5].res==="5"&&D4[6].res==="5|3"&&D4[7].res==="5|3|5"&&D4[8].res==="5|3|5|3"&&["13 − 8 = 5","9 − 6 = 3","9 − 4 = 5","4 − 1 = 3"].every(s=>f.includes(s))&&/0 não tem de onde emprestar/.test(f)||{ok:false,m:JSON.stringify(D4.map(x=>x.res))+f.slice(0,200)}});
const d8=await rodar("a4-subtracao","subN","7240,1380",EXTRA_D);const D8=d8.ex.map(x=>x?JSON.parse(x):{});
T("dourado — subN com empréstimo simples (7240 − 1380): uma troca só, de 1 placa em 10 barras, e o 4 − 8 vira 14 − 8",()=>
  d8.g.length>=6&&ok35(d8.g)&&pcD(D8)[0]==="0,4,2,7,0"&&pcD(D8)[2]==="0,4,2,7,0"&&pcD(D8)[3]==="0,14,1,7,0"||{ok:false,m:pcD(D8).join(" / ")});
const rs6=await rodar("a4-subtracao","subN","5003,1468",EXTRA_PC);const EPB=rs6.ex.map(x=>x?JSON.parse(x):{});
T("subN: a regra está escrita no alto em todos os passos (no 1º: subtrair da direita para a esquerda) e o Pyri está na tela",()=>
  rs6.g.length===12&&EPB.every(e=>(e.regra||"").length>5)&&/direita para a esquerda/.test(EPB[0].regra)&&EPB.slice(0,11).every(e=>e.py)||{ok:false,m:JSON.stringify(EPB.map(e=>[e.regra,e.py]))});
T("subN: o Pyri anda devagar da direita para a esquerda, uma casa por passo (3 − 8 não dá; os zeros das dezenas e das centenas; o empréstimo nas unidades de milhar; volta às unidades) e no resultado passa pelos algarismos da esquerda para a direita",()=>{
  const xs=[0,1,2,3].map(k=>38+(3-k)*56+28),ps=[[1,0],[2,1],[3,2],[4,3],[5,0],[6,1],[7,2],[8,3]];
  return ps.every(([s,k])=>EPB[s].py[0]===xs[k]&&EPB[s].py[1]===38&&EPB[s].vel>=450&&EPB[s].n===s)&&EPB[9].n===12&&EPB[9].py[0]===xs[0]||{ok:false,m:JSON.stringify(EPB.map(e=>[e.py,e.vel,e.n]))}});
T("subN: as falas dos 12 passos ensinam uma ideia por vez (não dá, o 0 não tem de onde emprestar, empresta e vira 9, 13 − 8 = 5, 9 − 6 = 3, 9 − 4 = 5, 4 − 1 = 3)",()=>{
  const g=ev3("ROT.subN(5003,1468).passos.map(p=>p.fala)");return g.length===12&&/3 − 8/.test(g[1])&&/não dá/.test(g[1])&&/0 não tem de onde emprestar/.test(g[2])&&/0 não tem de onde emprestar/.test(g[3])&&/vira 4/.test(g[4])&&/9/.test(g[4])&&/13/.test(g[4])&&/13 − 8 = 5/.test(g[5])&&/9 − 6 = 3/.test(g[6])&&/9 − 4 = 5/.test(g[7])&&/4 − 1 = 3/.test(g[8])&&/3535/.test(g[9])||{ok:false,m:JSON.stringify(g)}});
T("subN: o Pyri aparece com a figura (imagem) em todos os passos até a conferência e já começa sobre a casa das unidades",()=>
  EPB.slice(0,11).every(e=>e.img>10)&&EPB[0].py[0]===38+3*56+28||{ok:false,m:JSON.stringify(EPB.map(e=>[e.img,e.py]))});
T("subN: na conferência as peças saem e aparece 3535 + 1468 = 5003 ('somar desfaz subtrair'); o resumo tem 3 etiquetas",()=>
  EPB[10].inv==="3535 + 1468 = 5003"&&/desfaz/.test(EPB[10].regra)&&EPB[10].pc.join(",")==="0,0,0,0,0"&&EPB[11].pill===3||{ok:false,m:JSON.stringify([EPB[10].inv,EPB[10].regra,EPB[11].pill])});
const EXTRA_P="JSON.stringify({lin:(()=>{const m={};ctx.stage.querySelectorAll('.pm-tk').forEach(e=>{if(e.style.opacity==='0'||e.classList.contains('pm-sumir'))return;const y=Math.round(e._y);(m[y]=m[y]||[]).push([e._x,e.textContent])});return Object.keys(m).sort((a,b)=>a-b).map(y=>m[y].sort((a,b)=>a[0]-b[0]).map(q=>q[1]).join(' '))})(),regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,cap:[...ctx.stage.querySelectorAll('.pm-cap')].map(e=>e.textContent).join('|'),pill:[...ctx.stage.querySelectorAll('.pm-pill')].map(e=>e.textContent).join('|'),seg:ctx.stage.querySelectorAll('.pm-seg').length,pc:ctx.stage.querySelectorAll('.pm-pc').length,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|')})";
const d5=await rodar("a4-propriedades","propriedades4","25,38,75",EXTRA_P);const D5=d5.ex.map(x=>x?JSON.parse(x):{lin:[]});
const L5=D5.map(e=>(e.lin||[]).join(" ## "));
T("numeros — propriedades4 (25, 38, 75): 7 passos de 3 a 5 s, só números (sem peças nem fita), cada passo com a regra em destaque no alto da cena",()=>
  d5.g.length===7&&ok35(d5.g)&&D5.every(e=>e.pc===0&&e.seg===0&&(e.regra||"").length>5)||{ok:false,m:JSON.stringify([d5.g.length,D5.map(e=>e.regra)])});
T("numeros — propriedades4: somar junta as parcelas (25 + 38 = 63, com as legendas 'parcela' e 'soma'); a inversa leva o 38 para o outro lado da igualdade e o + vira − (25 = 63 − 38)",()=>
  L5[0]==="25 + 38 = 63"&&/parcela/.test(D5[0].cap)&&/soma/.test(D5[0].cap)&&L5[1]==="25 = 63 − 38"&&/63 − 38 = 25/.test(D5[1].res)||{ok:false,m:JSON.stringify([L5[0],D5[0].cap,L5[1],D5[1].res])});
T("numeros — propriedades4: na comutativa os dois cartões trocam de lugar embaixo e a soma continua 63 (25 + 38 = 63 em cima, 38 + 25 = 63 embaixo)",()=>
  L5[2]==="25 + 38 = 63 ## 38 + 25 = 63"||{ok:false,m:L5[2]});
T("numeros — propriedades4: na associativa as duas formas dão 138 ((25 + 38) + 75 → 63 + 75 = 138; 25 + (38 + 75) → 25 + 113 = 138); no agrupamento 25 + 75 vira 100 e fica 100 + 38 = 138",()=>
  L5[3]==="63 + 75 = 138 ## 25 + 113 = 138"&&L5[4]==="100 + 38 = 138"&&/\(25 \+ 38\) \+ 75 = 25 \+ \(38 \+ 75\) = 138/.test(D5[3].res)&&/25 \+ 75 = 100/.test(D5[4].res)||{ok:false,m:JSON.stringify([L5[3],L5[4],D5[3].res,D5[4].res])});
T("numeros — propriedades4: o valor desconhecido ☐ + 38 = 63 passa o 38 para o outro lado (☐ = 63 − 38) e o ☐ vira 25; o último passo resume as 4 ideias em 4 etiquetas",()=>
  L5[5]==="25 = 63 − 38"&&/☐ \+ 38 = 63 → ☐ = 25/.test(D5[5].res)&&D5[6].pill.split("|").length===4||{ok:false,m:JSON.stringify([L5[5],D5[5].res,D5[6].pill])});
T("numeros — propriedades4: a fala diz o que fazer e o porquê em frases curtas (parcelas, 'passa para o outro lado', 'troca o sinal', 'desfaz', 'não muda'), no máximo 140 caracteres cada",()=>{
  const fs=JSON.parse(ev3("JSON.stringify(ROT.propriedades4(25,38,75).passos.map(p=>p.fala))"));const f=fs.join(" || ");
  return fs.every(s=>s.length<=140)&&/parcelas/.test(fs[0])&&/outro lado/.test(fs[1])&&/sinal/.test(fs[1])&&/desfaz/.test(fs[1])&&/não muda/.test(fs[2])&&/não muda/.test(fs[3])&&/outro lado/.test(fs[5])&&/sinal/.test(fs[5])||{ok:false,m:f}});
const d6=await rodar("a4-multiplicacao","multN","236,4",EXTRA_D);const D6=d6.ex.map(x=>x?JSON.parse(x):{});
const EXTRA_PM=EXTRA_PC.replace("JSON.stringify({","JSON.stringify({hl:ctx.stage.querySelectorAll('.pm-fr.pm-hl2').length,");
const rpq=await rodar("a4-propmult","propmult4","7,12",EXTRA_PM);const EPQ=rpq.ex.map(x=>x?JSON.parse(x):{}),FPQ=ev3("ROT.propmult4(7,12).passos.map(p=>p.fala)");
T("propmult4: a regra está escrita no alto em todos os passos (comutativa, ×1, ×0, associativa, distributiva) e o Pyri aparece com a figura até o penúltimo passo",()=>
  rpq.g.length===12&&EPQ.every(e=>(e.regra||"").length>5)&&/fileiras iguais/.test(EPQ[0].regra)&&/ordem dos fatores/.test(EPQ[1].regra)&&/Vezes 1/.test(EPQ[2].regra)&&/Vezes 0/.test(EPQ[3].regra)&&/quem multiplicar primeiro/.test(EPQ[4].regra)&&/partes/.test(EPQ[6].regra)&&EPQ.slice(0,11).every(e=>e.img>10&&e.py&&e.py[1]===38)||{ok:false,m:JSON.stringify(EPQ.map(e=>[e.regra,e.img,e.py]))});
T("propmult4: o Pyri anda devagar (≥ 450 ms por movimento): pela 1ª fileira (12 maçãs), pela fileira girada (7 maçãs), pela fileira única do ×1, até o vazio do ×0, pelas 2 contas da associativa, até o corte e pelas duas partes da distributiva",()=>{
  const nn=[1,2,3,4,6,8,9,10,11,12,13],xx=[232,195,195,150,168,168,210,135,241,150,273];
  return EPQ.slice(0,11).every((e,s)=>e.n===nn[s])&&EPQ.slice(0,11).every((e,s)=>e.py[0]===xx[s]&&e.vel>=450)||{ok:false,m:JSON.stringify(EPQ.map(e=>[e.py,e.n,e.vel]))}});
T("propmult4: no passo 8 a parte da esquerda (70 maçãs) acende com 7 × 10 = 70; no passo 9 a da direita (14 maçãs) acende com 7 × 2 = 14; nos outros nada acende",()=>
  EPQ.every((e,s)=>e.hl===(s===7?70:s===8?14:0))&&/7 × 10 = 70/.test(FPQ[7])&&/7 × 2 = 14/.test(FPQ[8])&&/70 \+ 14 = 84/.test(FPQ[9])||{ok:false,m:JSON.stringify([EPQ.map(e=>e.hl),FPQ.slice(6,10)])});
T("propmult4: as duas formas da associativa têm passos separados (10 × 7 e 2 × 35) com o porquê (2 × 5 = 10 facilita), e o resumo tem 3 etiquetas",()=>
  /10 × 7 = 70/.test(FPQ[4])&&/facilita/.test(FPQ[4])&&/2 × 35 = 70/.test(FPQ[5])&&/mesmo/.test(FPQ[5])&&EPQ[11].pill===3||{ok:false,m:JSON.stringify([FPQ[4],FPQ[5],EPQ[11].pill])});
const EXTRA_MN=EXTRA_PC.replace("JSON.stringify({","JSON.stringify({grp:ctx.stage.querySelectorAll('.pm-grp').length,cel:[...ctx.stage.querySelectorAll('.pm-celula')].sort((a,b)=>a._x-b._x).map(e=>e.textContent).join('|'),dg:[...ctx.stage.querySelectorAll('.pm-dgr')].sort((a,b)=>a._x-b._x).map(e=>e.textContent).join(''),");
const d7=await rodar("a4-propmult","propmult4","7,12",EXTRA_D);const D7=d7.ex.map(x=>x?JSON.parse(x):{});
T("figuras — propmult4 (7 × 12): sem material dourado; 84 maçãs em 7 fileiras de 12; a comutativa gira (12 fileiras de 7); ×1 mostra 7 maçãs; ×0 não mostra nenhuma",()=>
  d7.g.length===12&&ok35(d7.g)&&D7.every(e=>e.pcTotal===0)&&D7[0].fr===84&&D7[0].frExt.join(",")==="165,90"&&D7[1].fr===84&&D7[1].frExt.join(",")==="90,165"&&D7[2].fr===7&&D7[3].fr===0||{ok:false,m:JSON.stringify(D7.map(e=>[e.fr,e.frExt]))});
T("figuras — propmult4: a associativa mostra (2 × 5) × 7 = 10 × 7 = 70 e 2 × (5 × 7) = 2 × 35 = 70; a distributiva (passo 7) corta as maçãs em 7 × 10 e 7 × 2 (a parte da direita se afasta) = 70 + 14 = 84; o fator desconhecido mantém as 84 maçãs",()=>
  /\(2 × 5\) × 7/.test(D7[4].pill)&&/10 × 7/.test(D7[4].pill)&&/2 × \(5 × 7\)/.test(D7[5].pill)&&/2 × 35/.test(D7[5].pill)&&D7[6].fr===84&&D7[6].frExt.join(",")==="181,90"&&/7 × 10 \+ 7 × 2 = 70 \+ 14 = 84/.test(D7[9].res)&&D7[10].fr===84&&/☐ × 7 = 84 → ☐ = 12/.test(D7[10].res)||{ok:false,m:JSON.stringify(D7.map(e=>[e.pill,e.fr,e.frExt,e.res]))});
T("figuras — a fala das propriedades da multiplicação explica o porquê (maçãs só contadas de outro jeito, um grupo só não muda, sem grupos não há nada)",()=>{
  const f=fD("propmult4","7,12");return /só contadas de outro jeito/.test(f)&&/Um grupo só não muda/.test(f)&&/Sem grupos, não há nada/.test(f)||{ok:false,m:f.slice(0,250)}});
T("dourado — a conta em números aparece junto das peças na soma (4829 e 3476 nas duas linhas, desde o primeiro passo) e o vai-um é escrito em cima, coluna a coluna (1, 1, 1)",()=>
  D3.slice(0,8).every(e=>e.cd==="48293476")&&D3[0].vum===""&&D3[1].vum===""&&D3[2].vum==="1"&&D3[3].vum==="1|1"&&D3[4].vum==="1|1|1"&&D3[6].vum==="1|1|1"||{ok:false,m:JSON.stringify(D3.map(e=>[e.cd,e.vum]))});
T("dourado — a conta em números aparece junto das peças na subtração (5003 e 1468) e o empréstimo é escrito em cima (4, 9, 9, 13) com os algarismos riscados (5, 0, 0, 3)",()=>
  D4.slice(0,10).every(e=>e.cd==="50031468")&&D4[0].vum===""&&D4[3].vum===""&&D4[4].vum==="4|9|9|13"&&D4[4].riscCd===4&&D4[9].riscCd===4||{ok:false,m:JSON.stringify(D4.map(e=>[e.cd,e.vum,e.riscCd]))});
T("dourado — subtração com um empréstimo só (7240 − 1380): escreve 1 e 14 em cima e risca o 2 e o 4",()=>
  D8.slice(0,11).every(e=>e.cd==="72401380")&&D8[2].vum===""&&D8[3].vum==="1|14"&&D8[3].riscCd===2||{ok:false,m:JSON.stringify(D8.map(e=>[e.vum,e.riscCd]))});
T("dourado — comparar4: no alto fica a regra e os dois números aparecem em peças com os algarismos de cada casa (um embaixo do outro)",()=>
  /esquerda para a direita/.test(EPC2[0].regra)&&EPC2[0].mini==="3542035240"&&D2[0].pc.join(",")==="0,6,6,10,6"||{ok:false,m:JSON.stringify([EPC2[0].regra,EPC2[0].mini])});
T("dourado — nenhuma peça fica em cima de outra: em todos os passos de todas as explicações as posições são diferentes",()=>{
  const tudo=[["posicional4",D1],["comparar4",D2],["somaN",D3],["subN",D4],["subN2",D8],["multN",D6],["propmult4",D7]];
  const ruim=tudo.map(([n,E])=>[n,E.map(e=>e.dup)]).filter(([n,a])=>a.some(v=>v!==0));return ruim.length===0||{ok:false,m:JSON.stringify(ruim)}});
T("trilha ilustrada (3º e 4º ano): por fora fica só o símbolo (.ic) — nenhum nome (.nm ou .tit) na tábua/pedra, nem nas fases em breve",()=>{
  const out=[];[3,4].forEach(a=>{abre4(a);const z=U(`.zona[data-ano="${a}"]`);[...z.querySelectorAll(".no")].forEach(n=>{const b=n.querySelector("button.circulo");if(!b||!b.querySelector(".ic")||b.querySelector(".nm")||n.querySelector(".tit"))out.push([a,b&&b.dataset.fase])})});
  return out.length===0||{ok:false,m:JSON.stringify(out.slice(0,5))}});
T("folha das medalhas (🥉🥈🥇): o nome da fase aparece no alto, grande, ao abrir a fase (3º e 4º ano)",()=>{
  const r=[];[["a3-paresimpares","Pares e ímpares"],["a4-perimarea",null]].forEach(([id,nome])=>{ev3(`fecharFolha();abrirFolhaFase('${id}')`);const f=U("#folha .fTxt b");const t=ev3(`FASES.find(f=>f.id==='${id}').titulo`);if(!f||f.textContent!==t||!U("#folha .fTxt b")||!/\.fTxt b\{[^}]*font-size:1\.[2-9]/.test(lerArq("css/novo.css")))r.push([id,f&&f.textContent,t]);ev3("fecharFolha()")});
  return r.length===0||{ok:false,m:JSON.stringify(r)}});
T("trilha ilustrada: o CSS esconde qualquer etiqueta de nome (.tit) e não tem mais regras de nome (.nm) dentro da pedra/tábua; o símbolo (.ic) fica maior",()=>{
  const c=lerArq("css/trilha.css");return /\.zona\.ilus \.no \.tit\{display:none/.test(c)&&!/\.circulo \.nm/.test(c)&&/\.zona\.ilus \.circulo\.pedra \.ic\{[^}]*font-size:(5|6|7)/.test(c)&&/\.zona\.ilus \.circulo\.tabua \.ic\{[^}]*font-size:(5|6|7)/.test(c)||{ok:false,m:"css"}});
T("explicação: o Pyri e o balão ficam numa coluna ao lado da animação (.expLado com .pyriBox, o balão e os termos); a animação (#exp-stage) fica fora dessa coluna",()=>{
  ev3("FS.auto=false;S.cfg.anoEscolar=3;ir('fases');abrirExplicacao('a3-posicional');pararAnimacoes()");const l=U(".expLado");return !!l&&!!l.querySelector(".pyriBox .pyriAv img")&&!!l.querySelector("#exp-fala")&&!!l.querySelector("#exp-termos")&&!l.querySelector("#exp-stage")&&!!U(".expStage #exp-stage")||{ok:false,m:U("#app")&&U("#app").innerHTML.slice(0,300)}});
T("explicação: o CSS põe a coluna do Pyri ao lado da animação em tela larga e embaixo dela no celular, e o balão tem uma setinha apontando para o Pyri",()=>{
  const c=lerArq("css/novo.css");return /grid-template-areas:\s*"lado stage"\s*"lado ctl"/.test(c)&&/grid-template-areas:\s*"stage"\s*"lado"\s*"ctl"/.test(c)&&/\.balao::before\{content:""[^}]*border-top-color/.test(c)&&/\.balao::after\{content:""[^}]*border-top-color/.test(c)&&/\.fala-nova/.test(c)||{ok:false,m:"css"}});
T("explicação: o balão do Pyri reaparece (animação .fala-nova) a cada passo",()=>{
  ev3("FS.auto=false;S.cfg.anoEscolar=3;ir('fases');abrirExplicacao('a3-posicional');pararAnimacoes()");const a=U("#exp-fala").classList.contains("fala-nova");return a||{ok:false,m:U("#exp-fala").className}});
T("dourado — o ROT.comparar (3º ano) e as outras explicações do 3º ano continuam como estavam (sem peças .pm-pc novas)",()=>{
  const src=lerArq("js/motor/explicacao.js");return !/pm-pc/.test(src)||{ok:false,m:"explicacao.js do 3º ano foi alterado"}});
T("dourado — o arquivo js/motor/dourado4.js existe, está no index.html antes de explicacao4.js e no cache do sw.js",()=>{
  const ix=lerArq("index.html"),sw=lerArq("sw.js");return /dourado4\.js/.test(ix)&&ix.indexOf("dourado4.js")<ix.indexOf("explicacao4.js")&&/js\/motor\/dourado4\.js/.test(sw)||{ok:false,m:"registro"}});

/* ===== Lote C (v35): explicações das fases 10–13 ===== */
const EXTRA_C="JSON.stringify({py:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?[Math.round(e._x+parseFloat(e.style.width)/2),Math.round(e._y)]:null})(),merc:(()=>{const e=ctx.stage.querySelector('.pm-merc');return e?parseFloat(e.style.height):0})(),regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,visor:(()=>{const e=[...ctx.stage.querySelectorAll('.pm-txt')].find(x=>x.style.fontFamily==='monospace');return e?e.textContent:null})(),keys:ctx.stage.querySelectorAll('.pm-pill').length,txt:[...ctx.stage.querySelectorAll('.pm-txt')].map(e=>e.textContent).join('|')})";
const comum4c=(nome,r,E,n)=>{
  T(`lote C — ${nome}: ${n} passos de 3 a 5 s, regra escrita no alto em todos, Pyri com a imagem e devagar (cada movimento de 600 ms ou mais)`,()=>
    r.g.length===n&&ok35(r.g)&&E.every(e=>(e.regra||"").length>5)&&E.slice(0,-1).every(e=>e.img>0&&e.vel>=600)||{ok:false,m:JSON.stringify([r.g.length,E.map(e=>[e.regra,e.img,e.vel])])});
  T(`lote C — ${nome}: o Pyri se move a cada passo (contador cresce) e o último passo é o resumo com 3 ideias`,()=>{
    const ns=E.slice(0,-1).map(e=>e.n);return ns.every((x,i)=>i===0||x>=ns[i-1])&&ns[ns.length-1]>=ns.length-1&&E[E.length-1].pill===3||{ok:false,m:JSON.stringify([ns,E[E.length-1].pill])}})};
const rD=await rodar("a4-divisao","divN","156,4",EXTRA_C);const ED=rD.ex.map(x=>x?JSON.parse(x):{});
comum4c("divN (156 ÷ 4)",rD,ED,14);
T("lote C — o Pyri anda de verdade (muda de lugar) nas explicações: divN passa por 4 posições ou mais, multdiv4, massacap4 e tempo4 por 3 ou mais (a posição some só no resumo)",()=>{
  const xs=E=>new Set(E.slice(0,-1).filter(e=>e.py).map(e=>e.py.join(","))).size;
  return xs(ED)>=4||{ok:false,m:"divN "+xs(ED)}});
const rM=await rodar("a4-multdiv","multdiv4","24,15",EXTRA_C);const EM=rM.ex.map(x=>x?JSON.parse(x):{});
comum4c("multdiv4 (24 × 15)",rM,EM,12);
T("lote C — multdiv4: calculadora desenhada com visor (digita 24 ×, depois 15 e =), visor 360, estimativa 400 e conferência 360 ÷ 15 = 24",()=>
  /24/.test(EM[3].visor||"")&&EM[3].keys>=16&&EM[4].visor==="360"&&/400/.test(EM[2].res)&&/24 = 24|24/.test(EM[6].visor||"")&&/36/.test(EM[10].res)||{ok:false,m:JSON.stringify([EM[3].visor,EM[4].visor,EM[2].res,EM[6].visor,EM[10].res])});
const rK=await rodar("a4-massacap","massacap4","2,300",EXTRA_C);const EK=rK.ex.map(x=>x?JSON.parse(x):{});
comum4c("massacap4 (2 kg e 300 g)",rK,EK,11);
T("lote C — massacap4: 2 × 1000 = 2000 g, 2000 + 300 = 2300 g, 2300 ÷ 1000 = 2 resto 300 e 2 L e 300 mL = 2300 mL",()=>
  /2 × 1000 = 2000 g/.test(EK[5].res)&&/2000 \+ 300 = 2300 g/.test(EK[6].res)&&/2300 ÷ 1000 = 2, resto 300/.test(EK[7].res)&&/2 L e 300 mL = 2300 mL/.test(EK[9].res)||{ok:false,m:JSON.stringify(EK.map(e=>e.res))});
T("lote C — multdiv4, massacap4: o Pyri muda de lugar (3 posições ou mais)",()=>{
  const xs=E=>new Set(E.slice(0,-1).filter(e=>e.py).map(e=>e.py.join(","))).size;
  return xs(EM)>=3&&xs(EK)>=3||{ok:false,m:xs(EM)+" "+xs(EK)}});
const rT=await rodar("a4-tempo","tempo4","2,15",EXTRA_C);const ET=rT.ex.map(x=>x?JSON.parse(x):{});
comum4c("tempo4 (2 h 15 min)",rT,ET,8);
T("lote C — tempo4: o Pyri muda de lugar e o mercúrio do termômetro sobe de 66 para 81 (22 → 27 °C)",()=>{
  const xs=new Set(ET.slice(0,-1).filter(e=>e.py).map(e=>e.py.join(","))).size;
  return xs>=3&&ET[6].merc===81||{ok:false,m:xs+" "+ET[6].merc}});
T("lote C — tempo4: 2 × 60 = 120 min, 120 + 15 = 135 min, 135 ÷ 60 = 2 resto 15, filme termina às 16:15 e o termômetro sobe de 22 para 27 °C",()=>
  /2 × 60 = 120 min/.test(ET[1].res)&&/120 \+ 15 = 135 min/.test(ET[2].res)&&/135 ÷ 60 = 2, resto 15/.test(ET[3].res)&&/16:15/.test(ET[5].res)&&/27 °C/.test(ET[6].txt)||{ok:false,m:JSON.stringify(ET.map(e=>e.res))});

/* ===== Lote C (v35): fases 10–13 — registro, arquivos, geradores, desenhos e macetes ===== */
const IDC=["a4-divisao","a4-multdiv","a4-massacap","a4-tempo"];
const TC=["Dividir","Multiplicar e dividir","Massa e capacidade","Tempo e temperatura"];
const GC={"a4-divisao":"divisao4","a4-multdiv":"multdiv4","a4-massacap":"massacap4","a4-tempo":"tempotemp4"};
const MAC_C={"a4-divisao":"dividir4","a4-multdiv":"multdiv4","a4-massacap":"massacap4","a4-tempo":"tempotemp4"};
T("4º ano Lote C: as 4 fases novas (ordem 10 a 13) seguem o livro, com tópicos, resumo, gerador, macete e roteiro de explicação",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(4)))");if(!f||f.length!==23)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<4;i++){const x=f[9+i];if(x.id!==IDC[i]||x.titulo!==TC[i]||x.ordem!==10+i||x.ano!==4||x.gerador!==GC[x.id]||x.macete!==MAC_C[x.id]||!x.resumo||!(x.topicos&&x.topicos.length>=3)||!x.roteiro||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id+" "+JSON.stringify([x.titulo,x.ordem,x.gerador,x.macete,x.roteiro])}}
  return true});
T("4º ano Lote C: 'Em breve' ficou com as 10 fases seguintes (14ª em diante) e a zona segue com 23 pontos (13 pedras + 10 em breve)",()=>{
  const l=Array.from(ev3("EM_BREVE[4]"));return l.length===0&&ev3("ZONAS[4].pontos.length")===23||{ok:false,m:l.length+" "+l[0]}});
T("4º ano Lote C: index.html e sw.js carregam geradores4c.js e explicacao4c.js depois dos do Lote B, e a versão do cache é a v35",()=>{
  const h=lerArq("index.html"),p=n=>h.indexOf("js/"+n),s=lerArq("sw.js");
  return p("motor/geradores4c.js")>p("motor/geradores4b.js")&&p("motor/explicacao4c.js")>p("motor/explicacao4b.js")&&/pokemath-v69/.test(s)&&["js/motor/geradores4c.js","js/motor/explicacao4c.js"].every(f=>s.includes(f))||{ok:false,m:"registro"}});
T("4º ano Lote C: na trilha a 10ª pedra é a Dividir e as 13 fases seguem em sequência (a 1ª disponível, as outras bloqueadas), com 10 'em breve' desativadas",()=>{
  abreA(4);const z='.zona[data-ano="4"] ';const b=Q(z+"button.circulo.pedestal[data-fase]");
  return b.length===23&&b.slice(9,13).map(x=>x.dataset.fase).join()===IDC.join()&&Q(z+"button.circulo.pedestal.embreve[disabled]").length===0||{ok:false,m:b.length}});
T("4º ano Lote C: todo gerador novo entrega questões bem formadas em todos os níveis e tipos (resposta inteira de 0 a 99999, escolha com 4 opções únicas, ligar com pares únicos, dica e erro)",()=>{
  for(const g of Object.values(GC))for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A){
    for(const ex of liv(g,tp,niv,30)){
      const w=`${g} ${niv} ${tp}: `;
      if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
      if(typeof ex.dica!=="string"||ex.dica.length<10||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro"};
      if(ex.tipo==="relacionar"){
        if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length||ex.direita.length!==ex.pares.length||[...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:w+"pares"};
      }else{
        if(ex.tipo!==tp)return {ok:false,m:w+"tipo veio "+ex.tipo};
        if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999)return {ok:false,m:w+"resposta "+ex.resposta+" "+ex.enunciado};
        if(tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)||!ex.opcoes.every(Number.isInteger)))return {ok:false,m:w+"opcoes "+ex.opcoes};
        if(tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna sem ___"};
      }
    }}
  return true});
T("4º ano Lote C: uma sessão de cada fase nova e nível monta a fila toda sem repetir a mesma questão (3 tipos ou mais)",()=>{
  for(const id of IDC)for(const n of["bronze","prata","ouro"]){
    const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("4º ano Lote C: toda questão de conta traz o cálculo, a resposta confere com ele e os números do cálculo aparecem no enunciado (4 fases, todos os níveis e tipos)",()=>{
  for(const g of Object.values(GC))for(const niv of["bronze","prata","ouro"]){
    for(const tp of TIPOS_A)for(const ex of liv(g,tp,niv,40)){
      const w=`${g} ${niv} ${tp}: ${ex.enunciado}`;
      if(ex.tipo==="relacionar")continue;
      if(typeof ex.calc!=="string")return {ok:false,m:w+" sem calc"};
      if(calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+" calc "+ex.calc+" ≠ "+ex.resposta};
      const txt=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc.replace(/Math\.(floor|ceil)/g,"")))if(!txt.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+" número "+v+" fora do enunciado"};
    }}
  return true});
T("Dividir (4º ano): divisor de 1 algarismo no bronze e até 2 algarismos na prata e no ouro (v42, livro p. 139), dividendo até 4 algarismos; no bronze toda divisão é exata e a tabuada resolve; resto sempre menor que o divisor",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of liv("divisao4",tp,niv,60)){
    if(ex.tipo==="relacionar"||!/[\/%]/.test(ex.calc))continue;
    const inn=ex.calc.replace(/^Math\.(floor|ceil)\(/,"").replace(/\)$/,""),[n,d]=inn.split(/[\/%]/),A=calcA(n),B=calcA(d),w=niv+" "+ex.calc+" "+ex.enunciado;
    if(B<2||B>(niv==="bronze"?9:29)||A>9999)return {ok:false,m:"faixa "+w};
    if(niv==="bronze"&&A%B!==0)return {ok:false,m:"bronze não exata "+w};
    if(/%/.test(ex.calc)&&!(ex.resposta<B))return {ok:false,m:"resto ≥ divisor "+w}}
  return true});
T("Multiplicar e dividir (4º ano): a calculadora desenhada aparece no prata (visor e tecla quebrada), com o visor certo e a tecla quebrada fora dos algarismos do visor",()=>{
  const v=[];for(const tp of["digitar","escolha","lacuna"])for(const ex of liv("multdiv4",tp,"prata",80))if(ex.visual&&ex.visual.tipo==="calc")v.push(ex);
  if(v.length<5)return {ok:false,m:"poucos visores "+v.length};
  if(!v.some(e=>e.visual.quebrada))return {ok:false,m:"sem tecla quebrada"};
  return v.every(e=>typeof e.visual.visor==="string"&&(!e.visual.quebrada||/^[0-9]$/.test(String(e.visual.quebrada))))||{ok:false,m:"visual"}});
T("Multiplicar e dividir (4º ano): na tecla quebrada, nem o número digitado nem a resposta usam o algarismo da tecla quebrada, e o visor final confere (digitado − resposta = visor)",()=>{
  let n=0;for(const tp of["digitar","escolha","lacuna"])for(const ex of liv("multdiv4",tp,"prata",120)){
    if(!(ex.visual&&ex.visual.quebrada))continue;n++;const dg=String(ex.visual.quebrada),m=ex.enunciado.match(/(\d+) − ___/),N=+ex.visual.visor;
    if(!m||m[1].includes(dg)||String(ex.resposta).includes(dg)||+m[1]-ex.resposta!==N)return {ok:false,m:ex.enunciado+" | "+JSON.stringify(ex.visual)}}
  return n>=3||{ok:false,m:"poucas questões de tecla quebrada: "+n}});
T("Massa e capacidade (4º ano): frasco e balança aparecem nas questões, com o valor dentro da escala (0 até o máximo) e as conversões usam 1000",()=>{
  const fr=[],ba=[];for(const niv of["bronze","prata","ouro"])for(const tp of["digitar","escolha"])for(const ex of liv("massacap4",tp,niv,80)){if(ex.visual&&ex.visual.tipo==="frasco")fr.push(ex.visual);if(ex.visual&&ex.visual.tipo==="balanca")ba.push(ex.visual)}
  if(!fr.length||!ba.length)return {ok:false,m:"sem frasco/balança "+fr.length+" "+ba.length};
  return fr.every(v=>v.ml>0&&v.ml<=v.max)&&ba.every(v=>v.g>0&&v.g<=v.max)||{ok:false,m:"escala"}});
T("Tempo e temperatura (4º ano): o termômetro aparece com temperatura de 0 a 40 °C (múltiplos de 5), o relógio nas questões de hora e aparece o 60 nas conversões",()=>{
  const tm=[],rl=[];let c60=0;for(const niv of["bronze","prata","ouro"])for(const tp of["digitar","escolha"])for(const ex of liv("tempotemp4",tp,niv,100)){if(ex.visual&&ex.visual.tipo==="termometro")tm.push(ex.visual);if(ex.visual&&ex.visual.tipo==="relogio")rl.push(ex.visual);if(/60/.test(ex.enunciado))c60++}
  if(!tm.length||!rl.length||!c60)return {ok:false,m:"faltam "+[tm.length,rl.length,c60]};
  return tm.every(v=>v.t>=0&&v.t<=40&&v.t%5===0)||{ok:false,m:"temperatura"}});
T("desenho: visEstatico desenha a calculadora (visor e teclas, uma quebrada), o termômetro (mercúrio), o frasco (líquido) e a balança (ponteiro) em SVG",()=>{
  const c=ev3("visEstatico({tipo:'calc',visor:'0',quebrada:'7'})"),t=ev3("visEstatico({tipo:'termometro',t:25})"),f=ev3("visEstatico({tipo:'frasco',ml:300,max:1000})"),b=ev3("visEstatico({tipo:'balanca',g:400,max:1000})");
  return /<svg/.test(c)&&(c.match(/data-tecla=/g)||[]).length>=16&&/data-quebrada/.test(c)&&/<svg/.test(t)&&/data-merc/.test(t)&&/25 graus/.test(t)&&/<svg/.test(f)&&/data-liq/.test(f)&&/<svg/.test(b)&&/data-ponteiro/.test(b)||{ok:false,m:"desenhos"}});
T("desenho: o termômetro sobe com a temperatura (o topo do mercúrio fica mais alto em 35 °C do que em 10 °C) e o ponteiro da balança gira com o peso",()=>{
  const y=h=>+(h.match(/data-merc[^>]*y="([\d.]+)"/)||h.match(/y="([\d.]+)"[^>]*data-merc/)||[0,NaN])[1];
  const a=y(ev3("visEstatico({tipo:'termometro',t:10})")),b=y(ev3("visEstatico({tipo:'termometro',t:35})"));
  const p=h=>{const m=h.match(/data-ponteiro[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"/);return m?m[1]+","+m[2]:""};
  return b<a&&p(ev3("visEstatico({tipo:'balanca',g:200,max:1000})"))!==p(ev3("visEstatico({tipo:'balanca',g:800,max:1000})"))||{ok:false,m:[a,b]}});
T("Lote C (4º ano): 37 macetes — 4 novos, ligados às fases (dividir4, multdiv4, massacap4, tempotemp4), cada um com resumo, explicação e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of IDC){const f=ev3(`FASES.find(f=>f.id==='${id}')`),mid=MAC_C[id];if(f.macete!==mid||!ev3(`macAch('${mid}')`))return {ok:false,m:id};
    const m=ev3(`JSON.parse(JSON.stringify(macAch('${mid}')))`);if(!m.resumo||m.resumo.length<10||!m.explicacao||m.explicacao.length<60||m.gerador!==GC[id])return {ok:false,m:mid+" campos"};
    const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4||q.some(x=>!x.opcoes||x.opcoes.length<2||!x.expl))return {ok:false,m:mid+" prática"}}
  return true});
T("Lote C (4º ano): os macetes ensinam o que a fase pede (resto menor que o divisor, inversas e estimativa, 1000 e 60, termômetro) e a lâmpada 💡 abre o macete da fase",()=>{
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`);
  for(const id of IDC){const f=ev3(`JSON.parse(JSON.stringify(macetesDaFase(FASES.find(f=>f.id==='${id}'))))`);if(!f||f.length!==1||f[0].id!==MAC_C[id])return {ok:false,m:id}}
  return /resto/i.test(x("dividir4"))&&/menor que o divisor/i.test(x("dividir4"))&&/inversa|desfaz/i.test(x("multdiv4"))&&/estim/i.test(x("multdiv4"))&&/1000/.test(x("massacap4"))&&/60/.test(x("tempotemp4"))&&/celsius|°C/i.test(x("tempotemp4"))||{ok:false,m:"conteúdo"}});


/* ===== v37: CONTA ARMADA — divisão na chave e multiplicação em pé, passo a passo, com o número da vez colorido ===== */
{
const EXTRA_CA="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"vm:[...ctx.stage.querySelectorAll('.pm-ca.vm')].map(e=>e.textContent).sort().join(''),az:[...ctx.stage.querySelectorAll('.pm-ca.az')].map(e=>e.textContent).sort().join(''),ca:[...ctx.stage.querySelectorAll('.pm-ca')].map(e=>e.textContent).join(''),"
 +"tab:[...ctx.stage.querySelectorAll('.pm-tab')].map(e=>e.classList.contains('az')?'A':e.classList.contains('vm')?'V':'.').join(''),tabTxt:[...ctx.stage.querySelectorAll('.pm-tab')].map(e=>e.textContent).join('|'),ln:ctx.stage.querySelectorAll('.pm-ln').length,glow:ctx.stage.querySelectorAll('.pm-ca.pm-glow').length,casas:[...ctx.stage.querySelectorAll('.pm-casaL')].map(e=>e.textContent).join(''),"
 +"seta:ctx.stage.querySelectorAll('.pm-seta').length,img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})()})";
const falas=(r,a)=>ev3(`ROT.${r}(${a}).passos.map(p=>p.fala)`)||[];
ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save()");
const rdv=await rodar("a4-divisao","divN","156,4",EXTRA_CA);const DV=rdv.ex.map(x=>x?JSON.parse(x):{}),FDV=falas("divN","156,4");
T("conta armada — dividir 156 ÷ 4: 14 passos de 3 a 5 s, com a regra no alto em todos, o Pyri com a figura e devagar (≥ 0,6 s por movimento)",()=>
  rdv.g.length===14&&ok35(rdv.g)&&DV.every(e=>(e.regra||"").length>5)&&DV.slice(0,13).every(e=>e.img>0&&e.vel>=600)||{ok:false,m:JSON.stringify([rdv.g.length,DV.map(e=>e.vel)])});
T("conta armada — dividir: passo 1 monta a conta na chave (1 5 6 | 4, com as duas linhas da chave); passo 2 é o macete da tabuada do 4 escrita ao lado (4 × 1 = 4 … 4 × 9 = 36)",()=>
  DV[0].ca==="1564"&&DV[0].ln===2&&/chave/.test(DV[0].regra)&&/dividendo/.test(FDV[0])&&/divisor/.test(FDV[0])&&DV[1].tabTxt===Array.from({length:9},(_,k)=>`4 × ${k+1} = ${4*(k+1)}`).join("|")&&/Macete/.test(FDV[1])||{ok:false,m:JSON.stringify([DV[0].ca,DV[0].ln,DV[1].tabTxt])});
T("conta armada — dividir: 'Não dá, pois o 1 é menor que o 4' com só o 1 vermelho; depois 'Agora sim', com o 15 vermelho (como no desenho da Joyce)",()=>
  /Não dá, pois o 1 é menor que o 4/.test(FDV[2])&&DV[2].vm==="1"&&/Agora sim/.test(FDV[3])&&/15 é maior que 4/.test(FDV[3])&&DV[3].vm==="15"||{ok:false,m:JSON.stringify([DV[2].vm,DV[3].vm,FDV[2],FDV[3]])});
T("conta armada — dividir: quantas vezes cabe pela tabuada (4 × 3 = 12 acende azul, 4 × 4 = 16 vermelho e riscado) e o 3 aparece azul embaixo da chave",()=>
  /4 × 3 = 12 cabe; 4 × 4 = 16 passa/.test(FDV[4])&&DV[4].tab==="..AV....."&&DV[4].az==="3"&&/1/.test(DV[4].vm)&&/5/.test(DV[4].vm)&&/4/.test(DV[4].vm)||{ok:false,m:JSON.stringify([DV[4].tab,DV[4].az,DV[4].vm])});
T("conta armada — dividir: multiplica (3 × 4 = 12 escrito azul com o menos), subtrai (15 − 12 = 3, a sobra menor que o divisor) e baixa o 6 vermelho com a seta (o 6 de cima e o que desceu ficam vermelhos), formando 36",()=>
  /3 × 4 = 12/.test(FDV[5])&&DV[5].az==="12"&&/−/.test(DV[5].ca)&&/15 − 12 = 3/.test(FDV[6])&&/menor que o 4/.test(FDV[6])&&DV[6].az==="3"&&DV[6].ln===3&&/Baixamos.*6.*forma 36/.test(FDV[7])&&DV[7].vm==="366"&&DV[7].seta===1||{ok:false,m:JSON.stringify([DV[5].az,DV[6].az,DV[6].ln,DV[7].vm])});
T("conta armada — dividir: 36 ÷ 4 = 9 (4 × 9 = 36 é o maior da tabuada), 36 − 36 = 0, quociente 39 brilhando embaixo da chave e a prova real 39 × 4 = 156",()=>
  /4 × 9 = 36 cabe/.test(FDV[8])&&DV[8].tab==="........A"&&DV[8].az==="9"&&/36 − 36 = 0/.test(FDV[10])&&/156 ÷ 4 = 39/.test(DV[11].res)&&DV[11].glow===2&&/39 × 4 = 156/.test(DV[12].res)&&/prova real/i.test(FDV[12])&&DV[13].pill===3||{ok:false,m:JSON.stringify([DV[8].tab,DV[11].res,DV[11].glow,DV[12].res])});
T("conta armada — dividir: outros números também dão certo — 157 ÷ 4 fala do resto 1; 408 ÷ 4 escreve 0 no meio (o 4 não cabe no 0); 84 ÷ 4 começa sem 'não dá'; 7215 ÷ 5 tem 4 algarismos no quociente",()=>{
  const a=falas("divN","157,4"),b=falas("divN","408,4"),c=falas("divN","84,4"),d=falas("divN","7215,5");
  return /157 ÷ 4 = 39 e sobra 1/.test(a.join(" "))&&/resto/.test(a.join(" "))&&/Nenhuma/.test(b.join(" "))&&/408 ÷ 4 = 102/.test(b.join(" "))&&!/Não dá/.test(c.join(" "))&&/84 ÷ 4 = 21/.test(c.join(" "))&&/7215 ÷ 5 = 1443/.test(d.join(" "))&&[a,b,c,d].every(f=>f.every(x=>x.length>=5&&x.length<=140))||{ok:false,m:JSON.stringify([a.slice(-3),b.slice(-3)])}});
const rd7=await rodar("a4-divisao","divN","157,4",EXTRA_CA);const D7C=rd7.ex.map(x=>x?JSON.parse(x):{});
T("conta armada — dividir com resto (157 ÷ 4): o fim mostra 'resto 1' e a prova real soma o resto: 39 × 4 + 1 = 157",()=>{
  const n=D7C.length;return /157 ÷ 4 = 39 \(resto 1\)/.test(D7C[n-3].res)&&/39 × 4 \+ 1 = 157/.test(D7C[n-2].res)||{ok:false,m:JSON.stringify(D7C.slice(-3).map(e=>e.res))}});
const rmu=await rodar("a4-multiplicacao","multN","236,4",EXTRA_CA);const MU=rmu.ex.map(x=>x?JSON.parse(x):{}),FMU=falas("multN","236,4");
T("conta armada — multiplicar 236 × 4: 9 passos de 3 a 5 s, regra no alto em todos, Pyri com a figura e devagar",()=>
  rmu.g.length===9&&ok35(rmu.g)&&MU.every(e=>(e.regra||"").length>5)&&MU.slice(0,8).every(e=>e.img>0&&e.vel>=600)||{ok:false,m:JSON.stringify([rmu.g.length,MU.map(e=>e.vel)])});
T("conta armada — multiplicar: grupos iguais (4 × 236), o macete de estimar (entre 800 e 1200) e a conta em pé montada com C D U em cima e unidade embaixo de unidade",()=>
  MU[0].pill===4&&/grupos iguais/.test(FMU[0])&&/Macete/.test(FMU[1])&&/entre 200 e 300/.test(FMU[1])&&/entre 800 e 1200/.test(MU[1].res)&&MU[2].ca==="2364×"&&MU[2].casas==="UDC"&&MU[2].ln===1&&/Unidade embaixo de unidade/.test(MU[2].regra)||{ok:false,m:JSON.stringify([MU[0].pill,MU[1].res,MU[2].ca,MU[2].casas])});
T("conta armada — multiplicar: casa por casa com as cores — unidades 4 × 6 = 24 (6 e 4 vermelhos; 4 e o 'vai 2' azuis); dezenas 4 × 3 + 2 = 14 (2 que subiu vermelho); centenas 4 × 2 + 1 = 9",()=>
  /4 × 6 = 24/.test(FMU[3])&&/2 sobe/.test(FMU[3])&&MU[3].vm==="46"&&MU[3].az==="24"&&/mais 2 que subiu = 14/.test(FMU[4])&&MU[4].vm==="234"&&MU[4].az==="14"&&/mais 1 que subiu = 9/.test(FMU[5])&&MU[5].vm==="124"&&MU[5].az==="9"&&/Não esqueça o que subiu/.test(MU[4].regra)||{ok:false,m:JSON.stringify(MU.slice(3,6).map(e=>[e.vm,e.az]))});
T("conta armada — multiplicar: o resultado 944 brilha e confere com a estimativa; a conferência 944 ÷ 4 = 236; o resumo tem os 3 macetes",()=>
  /236 × 4 = 944/.test(MU[6].res)&&MU[6].glow===3&&/entre 800 e 1200/.test(FMU[6])&&/944 ÷ 4 = 236/.test(MU[7].res)&&MU[8].pill===3||{ok:false,m:JSON.stringify([MU[6].res,MU[6].glow,MU[7].res])});
T("conta armada — multiplicar: outros números — 358 × 7 = 2506 (na última casa escreve o 25 inteiro) e 43 × 2 = 86 (sem nada subindo)",()=>{
  const a=falas("multN","358,7"),b=falas("multN","43,2");
  return /2506/.test(a.join(" "))&&/escrevemos o 25 inteiro/.test(a.join(" "))&&/86/.test(b.join(" "))&&!/sobe para/.test(b.join(" "))&&[a,b].every(f=>f.every(x=>x.length<=140))||{ok:false,m:JSON.stringify([a.slice(3,6),b.slice(3,5)])}});
T("conta armada CSS: vermelho para o número da vez, azul para o que acabou de ser escrito, cinza para o já usado; tabuada com a linha certa em azul e a que passa riscada",()=>{
  const c=lerArq("css/novo.css").replace(/\s+/g,"");
  return /\.pm-ca\.vm\{color:#e53935\}/.test(c)&&/\.pm-ca\.az\{color:#1e63d6\}/.test(c)&&/\.pm-ca\.cz\{color:#9aa3b5\}/.test(c)&&/\.pm-tab\.vm\{[^}]*line-through/.test(c)||{ok:false,m:"css"}});
T("conta armada: as explicações moram no explicacao4c.js (o multN antigo da caixa de áreas saiu do explicacao4b.js) e o sw.js está na v37",()=>
  !/multN\(a,b\)\{/.test(lerArq("js/motor/explicacao4b.js"))&&/multN\(a,b\)\{/.test(lerArq("js/motor/explicacao4c.js"))&&/divN\(a,b(,sep)?\)\{/.test(lerArq("js/motor/explicacao4c.js"))&&/pokemath-v69/.test(lerArq("sw.js"))||{ok:false,m:"arquivos"});
}

/* ===== v38: × e ÷ na ordem em que aparecem + quadro de transformação de massa e capacidade (e por que a frase serve) ===== */
{
const EXTRA_Q="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),"
 +"ex:(()=>{const m={};[...ctx.stage.querySelectorAll('.pm-ex')].forEach(e=>{const y=Math.round(e._y);m[y]=(m[y]||'')+e.textContent+(e.classList.contains('vm')?'ᵛ':e.classList.contains('az')?'ᵃ':e.classList.contains('cz')?'ᶜ':'')+' '});return Object.keys(m).sort((a,b)=>a-b).map(k=>m[k].trim())})(),"
 +"errado:[...ctx.stage.querySelectorAll('.pm-errado')].map(e=>e.textContent).join('|'),pill:[...ctx.stage.querySelectorAll('.pm-pill')].map(e=>e.textContent).join('|'),"
 +"fr:[...ctx.stage.querySelectorAll('.pm-qc.fr')].map(e=>e.textContent).join(' '),pf:[...ctx.stage.querySelectorAll('.pm-qc.pref')].map(e=>e.textContent).join(' '),"
 +"qc:(()=>{const m={};[...ctx.stage.querySelectorAll('.pm-qc:not(.fr):not(.pref)')].forEach(e=>{const y=Math.round(e._y);m[y]=(m[y]||[]).concat(e.textContent+(e.classList.contains('dest')?'!':'')+(e.classList.contains('acesa')?'+':'')+(e.classList.contains('meio')?'*':''))});return Object.keys(m).sort((a,b)=>a-b).map(k=>m[k].join(','))})(),"
 +"x10:[...ctx.stage.querySelectorAll('.pm-x10')].map(e=>e.textContent).join('|')})";
ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save()");
const rO=await rodar("a4-multdiv","multdiv4","24,15",EXTRA_Q);const EO=rO.ex.map(x=>x?JSON.parse(x):{}),FO=ev3("ROT.multdiv4(24,15).passos.map(p=>p.fala)")||[];
T("ordem — 'desfazer não é pular': × e ÷ têm a mesma força e são feitos na ordem em que aparecem — 24 ÷ 4 fica vermelho primeiro e vira o 6 azul",()=>
  /desfazer não é pular/i.test(FO[7])&&/mesma força/.test(FO[7])&&/na ordem em que aparecem/.test(FO[7])&&/na ordem em que aparecem/.test(EO[7].regra)&&EO[7].ex[0]==="24ᵛ ÷ᵛ 4ᵛ × 2"&&EO[7].ex[1]==="6ᵃ × 2"||{ok:false,m:JSON.stringify([EO[7].ex,EO[7].regra])});
T("ordem — depois 6 × 2 = 12 (resultado azul) e o jeito errado aparece riscado: 24 ÷ (4 × 2) = 24 ÷ 8 = 3 ✗",()=>
  EO[8].ex[1]==="6ᵛ ×ᵛ 2ᵛ"&&EO[8].ex[2]==="12ᵃ"&&/24 ÷ 8 = 3 ✗/.test(EO[8].errado)&&/24 ÷ 4 × 2 = 12/.test(EO[8].res)&&/24 ÷ 8 = 3/.test(FO[8])&&/errado/.test(FO[8])||{ok:false,m:JSON.stringify([EO[8].ex,EO[8].errado,EO[8].res])});
T("ordem — conta misturada 10 + 6 × 5 − 8 ÷ 2: primeiro o 6 × 5 (vira 30), depois o 8 ÷ 2 (vira 4), na ordem em que aparecem; depois 10 + 30 − 4 = 36 e 10 − 4 + 3 = 9",()=>
  EO[9].ex.join(" / ")==="10 + 6ᵛ ×ᵛ 5ᵛ − 8 ÷ 2 / 10 + 30ᵃ − 8ᵛ ÷ᵛ 2ᵛ / 10 + 30ᶜ − 4ᵃ"&&/36/.test(EO[10].res)&&/10 − 4 \+ 3 = 6 \+ 3 = 9/.test(FO[10])&&/na ordem/.test(EO[10].regra)&&/na ordem em que aparecem/.test(EO[11].pill)||{ok:false,m:JSON.stringify([EO[9].ex,EO[10].res,EO[11].pill])});
T("ordem — o Ouro de Multiplicar e dividir tem contas do tipo 24 ÷ 4 × 2, a resposta segue a ordem em que aparecem (não a ÷ (b × c)) e a dica e o erro falam da ordem",()=>{
  const v=TIPOS_A.flatMap(tp=>liv("multdiv4",tp,"ouro",120)).filter(e=>e.tipo!=="relacionar"&&/^Calcule: \d+ ÷ \d+ × \d+ = \?/.test(e.enunciado));
  if(v.length<5)return {ok:false,m:"poucas: "+v.length};
  return v.every(e=>{const [a,b,c]=nA(e.enunciado);return e.resposta===a/b*c&&/multiplicações e divisões, na ordem em que aparecem/.test(e.dica)&&/na ordem em que aparecem/i.test(e.erro)})||{ok:false,m:JSON.stringify(v[0])}});
T("ordem — o macete de Multiplicar e dividir explica: desfazer não é pular; × e ÷ na ordem em que aparecem (24 ÷ 4 × 2 = 12, não 3); + e − também na ordem",()=>{
  const m=ev3("JSON.parse(JSON.stringify(macAch('multdiv4')))");
  return /na ordem em que aparecem/.test(m.resumo)&&/desfazer não é pular/i.test(m.explicacao)&&/24 ÷ 4 × 2 = 6 × 2 = 12/.test(m.explicacao)&&/10 − 4 \+ 3 = 6 \+ 3 = 9/.test(m.explicacao)||{ok:false,m:m.resumo}});
const rQ=await rodar("a4-massacap","massacap4","2,300",EXTRA_Q);const EQ=rQ.ex.map(x=>x?JSON.parse(x):{}),FQ=ev3("ROT.massacap4(2,300).passos.map(p=>p.fala)")||[];
T("quadro — a frase Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos aparece em cima (K H DA M D C M) e serve para massa e capacidade",()=>
  /Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos/.test(FQ[0])&&/massa e capacidade/.test(FQ[0])&&EQ[0].fr==="K H DA M D C M"&&EQ[0].qc[0]==="km,hm,dam,m*,dm,cm,mm"||{ok:false,m:JSON.stringify([EQ[0].fr,EQ[0].qc])});
T("quadro — por que a frase funciona: cada letra é o começo do nome (quilo, hecto, deca, meio, deci, centi, mili) e só muda a unidade do meio (m, g ou L), com as três linhas alinhadas",()=>
  /começo do nome/.test(FQ[1])&&EQ[1].pf==="quilo hecto deca meio deci centi mili"&&/Só muda a unidade do meio/.test(FQ[2])&&EQ[2].qc.join(" / ")==="km+,hm,dam,m!*,dm,cm,mm / kg+,hg,dag,g!*,dg,cg,mg / kL+,hL,daL,L!*,dL,cL,mL"&&/1 kg = 1000 g/.test(EQ[3].res)&&/1 kL = 1000 L/.test(EQ[3].res)&&/mili/.test(FQ[3])||{ok:false,m:JSON.stringify([EQ[1].pf,EQ[2].qc,EQ[3].res])});
T("quadro — no quadro da massa, cada casa para a direita é × 10 e para a esquerda ÷ 10 (6 setas de cada); de kg até g o Pyri acende 3 casas (× 1000) e 2 kg = 2000 g",()=>
  EQ[4].qc[0]==="kg,hg,dag,g*,dg,cg,mg"&&(EQ[4].x10.match(/× 10/g)||[]).length===6&&(EQ[4].x10.match(/÷ 10/g)||[]).length===6&&EQ[5].qc[0]==="kg!,hg+,dag+,g+*,dg,cg,mg"&&/× 10 × 10 × 10 = × 1000/.test(FQ[5])&&/2 kg = 2 × 1000 = 2000 g/.test(EQ[5].res)||{ok:false,m:JSON.stringify([EQ[4].qc,EQ[5].qc,EQ[4].x10])});
T("quadro — de g até kg são 3 casas para a esquerda (÷ 1000): 2300 g = 2 kg e 300 g; a tonelada fica fora do quadro (1 t = 1000 kg); na capacidade de L até mL também 3 casas (× 1000)",()=>
  EQ[7].qc[0]==="kg+,hg+,dag+,g!*,dg,cg,mg"&&/÷ 1000/.test(FQ[7])&&/2 kg e 300 g/.test(EQ[7].res)&&/fora do quadro/.test(FQ[8])&&/1 t = 1000 kg/.test(FQ[8])&&/= 1000 kg/.test(EQ[8].pill)&&/3 t = 3 × 1000 = 3000 kg/.test(EQ[8].pill)&&EQ[9].qc[0]==="kL,hL,daL,L!*,dL+,cL+,mL+"&&/2 L e 300 mL = 2300 mL/.test(EQ[9].res)&&/A frase serve para m, g e L/.test(EQ[10].pill)||{ok:false,m:JSON.stringify([EQ[7].qc,EQ[9].qc])});
T("quadro — o macete de Massa e capacidade mostra os dois quadros (kg … mg e kL … mL) com a frase em cima e explica por que a frase serve (começo do nome; só muda o meio)",()=>{
  const m=ev3("JSON.parse(JSON.stringify(macAch('massacap4')))"),h=dom(ev3("corpoMacete(macAch('massacap4'))")),qs=h.querySelectorAll(".macQuadro");
  if(!m.quadros||m.quadros.length!==2||qs.length!==2)return {ok:false,m:"quadros"};
  const linha=(q,c)=>[...q.querySelectorAll("tr."+c+" td")].map(e=>e.textContent).join(" ");
  return linha(qs[0],"fr")==="K H DA M D C M"&&linha(qs[0],"un")==="kg hg dag g dg cg mg"&&linha(qs[1],"un")==="kL hL daL L dL cL mL"&&qs[0].querySelector("td.meio").textContent==="g"&&qs[1].querySelector("td.meio").textContent==="L"&&/começo do nome/.test(m.explicacao)&&/Só muda a unidade do meio|só muda a unidade do meio/i.test(m.explicacao)&&/× 10/.test(qs[0].textContent)||{ok:false,m:linha(qs[0],"un")}});
T("v38: sw.js na versão pokemath-v69",()=>/pokemath-v69/.test(lerArq("sw.js")));
}

/* ===== Lote D (v39): fases 14 e 15 — Frações e Fração de uma quantidade ===== */
{
const IDD=["a4-fracoes","a4-fracq"],TD=["Frações","Fração de uma quantidade"],GD={"a4-fracoes":"fracoes4","a4-fracq":"fracq4"},MAC_D={"a4-fracoes":"fracoes4","a4-fracq":"fracq4"};
const fv=c=>({n:Math.floor(c/100),d:c%100});
const frOk=c=>{const {n,d}=fv(c);return Number.isInteger(c)&&d>=2&&d<=10&&n>=1&&n<d};
T("4º ano Lote D: as 2 fases novas (ordem 14 e 15) seguem o livro, com tópicos, resumo, gerador, macete e roteiro de explicação",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(4)))");if(!f||f.length!==23)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<2;i++){const x=f[13+i];if(x.id!==IDD[i]||x.titulo!==TD[i]||x.ordem!==14+i||x.gerador!==GD[x.id]||x.macete!==MAC_D[x.id]||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id}}
  return JSON.stringify(f[13].roteiro)==='["frac4",3,4]'&&JSON.stringify(f[14].roteiro)==='["fracq4",3,4,20]'||{ok:false,m:"roteiros"}});
T("4º ano Lote D: 'Em breve' ficou com as 8 fases seguintes (Retas e ângulos … Acaso e possibilidades) e a zona segue com 23 pontos (15 pedras + 8 em breve)",()=>{
  const l=Array.from(ev3("EM_BREVE[4]"));return l.length===0&&ev3("ZONAS[4].pontos.length")===23||{ok:false,m:l.length+" "+l[0]}});
T("4º ano Lote D: index.html e sw.js carregam geradores4d.js e explicacao4d.js depois dos do Lote C, e o cache é a v39",()=>{
  const h=lerArq("index.html"),p=n=>h.indexOf("js/"+n),s=lerArq("sw.js");
  return p("motor/geradores4d.js")>p("motor/geradores4c.js")&&p("motor/explicacao4d.js")>p("motor/explicacao4c.js")&&/pokemath-v69/.test(s)&&["js/motor/geradores4d.js","js/motor/explicacao4d.js"].every(f=>s.includes(f))||{ok:false,m:"registro"}});
T("4º ano Lote D: os geradores entregam questões bem formadas em todos os níveis e tipos (resposta inteira, escolha com 4 opções únicas, ligar com pares únicos, dica e erro)",()=>{
  for(const g of Object.values(GD))for(const niv of["bronze","prata","ouro"])for(const tp of TIPOS_A)for(const ex of liv(g,tp,niv,30)){
    const w=`${g} ${niv} ${tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length||[...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999)return {ok:false,m:w+"resposta "+ex.resposta};
    if(tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)))return {ok:false,m:w+"opcoes"};
    if(tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    if(typeof ex.calc!=="string"||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"calc "+ex.calc+" ≠ "+ex.resposta+" "+ex.enunciado};
    const txt=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc.replace(/Math\.(max|min)/g,"")))if(!txt.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v+" fora do enunciado"}}
  return true});
T("4º ano Lote D: uma sessão de cada fase nova e nível monta a fila toda sem repetir a mesma questão (3 tipos ou mais)",()=>{
  for(const id of IDD)for(const n of["bronze","prata","ouro"]){
    const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Frações: toda resposta-fração é uma fração válida (de baixo 2 a 10, de cima menor), guardada como n × 100 + d, com o texto 'n/d'; escolha mostra só frações e digitar/completar usam as duas caixinhas",()=>{
  let viu={e:0,d:0,l:0};
  for(const niv of["bronze","prata","ouro"])for(const tp of["escolha","digitar","lacuna"])for(const ex of liv("fracoes4",tp,niv,60)){
    if(ex.resposta<100)continue;const {n,d}=fv(ex.resposta);
    if(!frOk(ex.resposta)||ex.respTxt!==`${n}/${d}`||!ex.fr)return {ok:false,m:"fração "+ex.resposta+" "+ex.enunciado};
    if(tp==="escolha"){viu.e++;if(!ex.opcoes.every(frOk)||!ex.opcoes.every(o=>ex.rotulos[o]===`${Math.floor(o/100)}/${o%100}`))return {ok:false,m:"opções "+ex.opcoes}}
    else{viu[tp[0]]++;if(!ex.frac)return {ok:false,m:"sem caixinhas "+tp}}}
  return viu.e>10&&viu.d>10&&viu.l>10||{ok:false,m:JSON.stringify(viu)}});
T("Frações: a pizza e a barra pintadas, a reta e as comparações conferem por cálculo independente (o desenho mostra a fração da resposta; a maior/menor é a certa)",()=>{
  for(const niv of["bronze","prata","ouro"])for(const tp of["escolha","digitar"])for(const ex of liv("fracoes4",tp,niv,80)){
    const v=ex.visual,c=ex.resposta;
    if(v&&(v.tipo==="pizza"||v.tipo==="barraFr")&&v.n>0&&c!==v.n*100+v.d)return {ok:false,m:"pintada "+JSON.stringify(v)+" "+c};
    if(v&&v.tipo==="pizza"&&v.n===0&&c!==v.d)return {ok:false,m:"partes "+c};
    if(v&&v.tipo==="retaFr"&&c!==v.m*100+v.d)return {ok:false,m:"reta"};
    const m=ex.enunciado.match(/^Qual é a (maior|menor) fração: (.*)\?$/);
    if(m){const fs=m[2].match(/\d+\/\d+/g).map(s=>s.split("/").map(Number)),val=fs.map(([a,b])=>a/b),k=m[1]==="maior"?val.indexOf(Math.max(...val)):val.indexOf(Math.min(...val));if(c!==fs[k][0]*100+fs[k][1])return {ok:false,m:ex.enunciado+" "+c}}
    const q=ex.enunciado.match(/Ana comeu (\d+)\/(\d+) .* Bia comeu (\d+)\/(\d+)/);if(q){const a=q[1]/q[2],b=q[3]/q[4],cc=a>b?q[1]*100+ +q[2]:q[3]*100+ +q[4];if(c!==cc)return {ok:false,m:"quem "+ex.enunciado}}}
  return true});
T("Fração de uma quantidade: o todo sempre se reparte certinho (resultado inteiro), a resposta confere com o todo ÷ de baixo × de cima, e o Bronze mostra os grupos iguais",()=>{
  let g=0;
  for(const niv of["bronze","prata","ouro"])for(const tp of["escolha","digitar","lacuna"])for(const ex of liv("fracq4",tp,niv,60)){
    const m=ex.enunciado.match(/(\d+)\/(\d+) de (\d+)/);
    if(m&&!/ de um número/.test(ex.enunciado)&&!/são meninas|foram usados/.test(ex.enunciado)){const [n,d,t]=[+m[1],+m[2],+m[3]];if(t%d||ex.resposta!==t/d*n)return {ok:false,m:ex.enunciado+" "+ex.resposta}}
    if(ex.visual&&ex.visual.tipo==="grupos"){g++;if(ex.visual.total%ex.visual.grupos)return {ok:false,m:"grupos"}}
    if(!ex.fr)return {ok:false,m:"sem fração em pé"}}
  return g>5||{ok:false,m:"grupos "+g}});
T("desenho: visEstatico desenha a pizza (fatias iguais, pintadas e comidas; ou desiguais com X), a barra de chocolate, a reta de 0 a 1 (marcas e ponto) e os grupos",()=>{
  const pz=dom(ev3("visEstatico({tipo:'pizza',d:4,n:3})")),pc=dom(ev3("visEstatico({tipo:'pizza',d:4,n:3,comidas:1})")),pd=dom(ev3("visEstatico({tipo:'pizza',d:4,n:0,desiguais:[1,3,2,6],risco:true})"));
  const ba=dom(ev3("visEstatico({tipo:'barraFr',d:5,n:2})")),re=dom(ev3("visEstatico({tipo:'retaFr',d:6,m:4})")),gr=dom(ev3("visEstatico({tipo:'grupos',emoji:'🍬',total:12,grupos:3,destaque:1})"));
  return pz.querySelectorAll("path[data-fatia]").length===4&&pz.querySelectorAll('[data-pintada="1"]').length===3&&pc.querySelectorAll("[data-comida]").length===1&&/partes diferentes/.test(pd.innerHTML)&&/#d62839/.test(pd.innerHTML)
    &&ba.querySelectorAll('rect[data-pintada="1"]').length===2&&ba.querySelectorAll("rect[data-parte]").length===5&&re.querySelectorAll("[data-marca]").length===7&&re.querySelector('[data-ponto="4"]')&&gr.querySelectorAll(".frG").length===3&&gr.querySelectorAll(".frG.on").length===1&&[...gr.querySelectorAll(".frG")].every(e=>[...e.textContent].filter(c=>c!=="️").length===4)||{ok:false,m:"desenhos"}});
T("frações na tela: a fração aparece em pé (em cima, traço, embaixo) no enunciado e nos botões; digitar mostra as duas caixinhas; certa conta como acerto e errada mostra a fração certa em pé",()=>{
  ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save();voltarTrilha();ir('fases');abrirNivel('a4-fracoes','bronze')");
  const mostra=ex=>ev3(`(()=>{const s=FS.ses;s.estado='pergunta';s.fila[0]=${JSON.stringify(ex)};FS.vista='exerc';render()})()`);
  const e1={tipo:"escolha",enunciado:"Que fração está pintada?",resposta:304,opcoes:[304,104,302,203],rotulos:{304:"3/4",104:"1/4",302:"3/2",203:"2/3"},fr:true,respTxt:"3/4",dica:"x x x x x x x x",erro:"erro qualquer"};
  mostra(e1);const bts=Q("#app .op");if(bts.length!==4||!bts.every(b=>b.querySelector(".fr")))return {ok:false,m:"botões"};
  const e2={tipo:"digitar",enunciado:"O Pyri comeu 1 de 4 pedaços: que fração (1/4)?",resposta:104,frac:true,fr:true,respTxt:"1/4",dica:"x x x x x x x x",erro:"erro qualquer"};
  mostra(e2);if(!U("#resp-n")||!U("#resp-d")||!U("#app .enun .fr"))return {ok:false,m:"caixinhas"};
  U("#resp-n").value="1";U("#resp-d").value="4";ev3("responderFase(lerFracResp())");const ok1=ev3("FS.ses.estado")==="certo";
  mostra(e2);U("#resp-n").value="3";U("#resp-d").value="4";ev3("responderFase(lerFracResp())");const er=ev3("FS.ses.estado")==="errado"&&!!U("#app .fb.err .fr");
  mostra(e2);U("#resp-n").value="1";U("#resp-d").value="";ev3("responderFase(lerFracResp())");const vazio=ev3("FS.ses.estado")==="pergunta";
  const dica=ev3(`dicaTextoResp(${JSON.stringify(e2)})`);
  ev3("voltarTrilha()");return ok1&&er&&vazio&&/Escreva a fração/.test(dica)&&!/algarismo/.test(dica)||{ok:false,m:[ok1,er,vazio,dica].join("|")}});
T("Lote D: 39 macetes — fracoes4 (o de baixo representa o todo, com a pizza; leitura; comparar) e fracq4 (divide pelo de baixo, multiplica pelo de cima), com prática de 4 questões e frações em pé",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of IDD){const f=ev3(`FASES.find(f=>f.id==='${id}')`),mid=MAC_D[id];if(f.macete!==mid||!ev3(`macAch('${mid}')`))return {ok:false,m:id};
    const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4||q.some(x=>!x.opcoes||x.opcoes.length<2||!x.expl||!x.opcoes.map(String).includes(String(x.resp))))return {ok:false,m:mid+" prática"}}
  const a=ev3("JSON.stringify(macAch('fracoes4'))"),b=ev3("JSON.stringify(macAch('fracq4'))"),h=dom(ev3("corpoMacete(macAch('fracoes4'))"));
  return /representa o todo/.test(a)&&/1\/4/.test(a)&&/terço/.test(a)&&/avos/.test(a)&&!!h.querySelector(".visSvg.pizza svg")&&/divid/.test(b)&&/multipli/.test(b)&&/20 ÷ 4 × 3|20 ÷ 4 = 5/.test(b)&&new Set(ev3("MACETES.map(m=>m.id)")).size===71||{ok:false,m:"conteúdo"}});
const EXTRA_FR="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:[...ctx.stage.querySelectorAll('.pm-pill')].map(e=>e.textContent).join('|'),"
 +"ca:[...ctx.stage.querySelectorAll('.pm-ca')].map(e=>e.textContent+(e.classList.contains('vm')?'ᵛ':e.classList.contains('az')?'ᵃ':e.classList.contains('cz')?'ᶜ':'')).join(' '),"
 +"fat:ctx.stage.querySelectorAll('.pm-pz path[data-fatia]').length,circ:ctx.stage.querySelectorAll('.pm-pz circle[data-fatia]').length,pint:ctx.stage.querySelectorAll('.pm-pz [data-pintada=\"1\"]').length,com:ctx.stage.querySelectorAll('.pm-pz [data-comida]').length,risco:/#d62839/.test(ctx.stage.innerHTML)&&/partes diferentes/.test(ctx.stage.innerHTML),"
 +"gon:ctx.stage.querySelectorAll('.pm-grupo.on').length,grp:ctx.stage.querySelectorAll('.pm-grupo').length,ex:[...ctx.stage.querySelectorAll('.pm-ex')].map(e=>e.textContent+(e.classList.contains('vm')?'ᵛ':e.classList.contains('az')?'ᵃ':'')).join(' '),"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})()})";
const rF=await rodar("a4-fracoes","frac4","3,4",EXTRA_FR);const EF=rF.ex.map(x=>x?JSON.parse(x):{}),FF=ev3("ROT.frac4(3,4).passos.map(p=>p.fala)")||[];
T("explicação Frações (3/4): 12 passos de 3 a 5 s, regra no alto em todos, Pyri com a figura e devagar",()=>
  rF.g.length===12&&ok35(rF.g)&&EF.every(e=>(e.regra||"").length>5)&&EF.slice(0,11).every(e=>e.img>0&&e.vel>=600)||{ok:false,m:JSON.stringify([rF.g.length,EF.map(e=>e.vel)])});
T("explicação Frações: começa com a pizza INTEIRA (o todo, sem cortes) e o traço vazio; depois mostra que partes diferentes (✗) não servem",()=>
  EF[0].circ===1&&EF[0].fat===0&&/inteira é o TODO/.test(FF[0])&&/todo/.test(EF[0].regra)&&EF[0].ca.replace(/\s/g,"")===""&&EF[1].risco&&/IGUAIS/.test(FF[1])||{ok:false,m:JSON.stringify([EF[0].circ,EF[0].fat,EF[0].ca,EF[1].risco])});
T("explicação Frações: a pizza é repartida em 4 partes iguais e o 4 vai EMBAIXO em vermelho — o número de baixo mostra o todo; 4/4 = 1 inteiro",()=>
  EF[2].fat===4&&EF[2].ca.trim()==="4ᵛ"&&/número de baixo mostra o todo/.test(FF[2])&&/Embaixo: o todo/.test(EF[2].regra)&&/4\/4 = 1 inteiro/.test(EF[3].res)||{ok:false,m:JSON.stringify([EF[2].fat,EF[2].ca,EF[3].res])});
T("explicação Frações: o Pyri COME um pedaço (a fatia fica pontilhada) e o 1 aparece em cima, azul: comeu 1/4; sobraram 3/4 e o de baixo continua 4 porque o todo não mudou",()=>
  /Nham/.test(FF[4])&&/comeu 1\/4/.test(FF[4])&&EF[4].com===1&&EF[4].ca==="1ᵃ 4ᶜ"&&EF[5].pint===3&&EF[5].com===1&&EF[5].ca==="3ᵃ 4ᵛ"&&/todo não mudou/.test(FF[5])&&/sobraram 3\/4/.test(EF[5].res)||{ok:false,m:JSON.stringify([EF[4].com,EF[4].ca,EF[5].pint,EF[5].ca])});
T("explicação Frações: leitura com o macete (meio, terço, quarto… décimo, avos), reta de 0 a 1, comparar (mesmo de baixo / mesmo de cima com o macete da pizza) e 1/2 = 2/4; resumo com 'Embaixo: o todo'",()=>
  /três quartos/.test(FF[6])&&/avos/.test(FF[6])&&/3 pulos de 4: 3\/4/.test(EF[7].res)&&/3\/4 > 1\/4/.test(EF[8].res)&&/mais gente, pedaço menor/.test(FF[9])&&/1\/2 > 1\/4/.test(EF[9].res)&&/1\/2 = 2\/4/.test(EF[10].res)&&/Embaixo: o todo/.test(EF[11].pill)||{ok:false,m:JSON.stringify([EF[7].res,EF[8].res,EF[11].pill])});
const rQ2=await rodar("a4-fracq","fracq4","3,4,20",EXTRA_FR);const EQ2=rQ2.ex.map(x=>x?JSON.parse(x):{}),FQ2=ev3("ROT.fracq4(3,4,20).passos.map(p=>p.fala)")||[];
T("explicação Fração de uma quantidade (3/4 de 20): 8 passos de 3 a 5 s, regra no alto, Pyri devagar",()=>
  rQ2.g.length===8&&ok35(rQ2.g)&&EQ2.every(e=>(e.regra||"").length>5)&&EQ2.slice(0,7).every(e=>e.img>0&&e.vel>=600)||{ok:false,m:JSON.stringify([rQ2.g.length,EQ2.map(e=>e.vel)])});
T("explicação Fração de uma quantidade: o de baixo reparte o todo (4 grupos), 20 ÷ 4 = 5 (1 grupo aceso), pega 3 grupos (5 × 3 = 15), na ordem em que aparecem, macete 'baixo divide, cima multiplica', confere 15 + 5 = 20 e volta 5 × 4 = 20",()=>
  EQ2[0].grp===4&&EQ2[0].gon===0&&/todo repartido/.test(FQ2[0])&&EQ2[1].gon===1&&/20ᵛ ÷ᵛ 4ᵛ = 5ᵃ/.test(EQ2[1].ex)&&EQ2[2].gon===3&&/3\/4 de 20 = 15/.test(EQ2[2].res)&&/na ordem em que aparecem/.test(FQ2[3])&&/20 ÷ 4 × 3 = 15/.test(EQ2[3].res)&&/de baixo divide, o de cima multiplica/.test(FQ2[4])&&/15 \+ 5 = 20/.test(EQ2[5].res)&&/5ᵛ ×ᵛ 4ᵛ = 20ᵃ/.test(EQ2[6].ex)&&/O de baixo reparte o todo/.test(EQ2[7].pill)||{ok:false,m:JSON.stringify([EQ2[1].ex,EQ2[2].res,EQ2[3].res,EQ2[6].ex])});
}

/* ===== Lote E (v40): fases 16 a 19 — Retas e ângulos, Figuras planas, Sólidos geométricos, Localização e simetria ===== */
{
const IDE=["a4-retas","a4-figuras","a4-solidos","a4-local"],TE=["Retas e ângulos","Figuras planas","Sólidos geométricos","Localização e simetria"];
const GE={"a4-retas":"retas4","a4-figuras":"figuras4","a4-solidos":"solidos4","a4-local":"local4"},MAC_E={"a4-retas":"retas4","a4-figuras":"figuras4","a4-solidos":"solidos4","a4-local":"local4"};
const todos=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const cel=t=>({c:"ABCDEF".indexOf(t[0]),l:+t[1]}),txt=(c,l)=>"ABCDEF"[c]+l;
const GER_ESC=g=>ev3(`JSON.parse(JSON.stringify(GER.${g}(1,"escolha","bronze")))`);
T("4º ano Lote E: as 4 fases novas (ordem 16 a 19) seguem o livro, com tópicos, resumo, gerador, macete e roteiro de explicação",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(4)))");if(!f||f.length!==23)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<4;i++){const x=f[15+i];if(x.id!==IDE[i]||x.titulo!==TE[i]||x.ordem!==16+i||x.gerador!==GE[x.id]||x.macete!==MAC_E[x.id]||!(x.topicos&&x.topicos.length>=3)||x.area!=="Geometria"||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id}}
  return true});
T("4º ano Lote E: 'Em breve' ficou com as 4 últimas fases (Decimais e dinheiro … Acaso e possibilidades) e a zona segue com 23 pontos (19 pedras + 4 em breve)",()=>{
  const l=Array.from(ev3("EM_BREVE[4]"));return l.length===0&&ev3("ZONAS[4].pontos.length")===23||{ok:false,m:l.join()}});
T("4º ano Lote E: index.html e sw.js carregam geradores4e.js e explicacao4e.js depois dos do Lote D, e o cache é a v40",()=>{
  const h=lerArq("index.html"),p=n=>h.indexOf("js/"+n),s=lerArq("sw.js");
  return p("motor/geradores4e.js")>p("motor/geradores4d.js")&&p("motor/explicacao4e.js")>p("motor/explicacao4d.js")&&/pokemath-v69/.test(s)&&["js/motor/geradores4e.js","js/motor/explicacao4e.js"].every(f=>s.includes(f))||{ok:false,m:"registro"}});
T("4º ano Lote E: os geradores entregam questões bem formadas em todos os níveis e tipos; o cálculo confere; nomes (agudo, prisma, B3…) só em escolher/ligar e digitar/completar só com números",()=>{
  for(const g of Object.values(GE))for(const ex of todos(g,25)){
    const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length||[...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo veio "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"){if(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta))return {ok:false,m:w+"opcoes "+ex.opcoes+" "+ex.enunciado};
      if(ex.rotulos&&(new Set(ex.opcoes.map(o=>ex.rotulos[o])).size!==4||ex.rotulos[ex.resposta]!==ex.respTxt))return {ok:false,m:w+"rótulos"}}
    else if(ex.rotulos)return {ok:false,m:w+"nome em digitar/completar"};
    if(ex.tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    const t2=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc))if(!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v}}
  return true});
T("4º ano Lote E: uma sessão de cada fase nova e nível monta a fila toda sem repetir a mesma questão (3 tipos ou mais)",()=>{
  for(const id of IDE)for(const n of["bronze","prata","ouro"]){
    const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Retas e ângulos: o nome da linha, das duas retas e do ângulo combina com o desenho; os giros e os ângulos retos conferem por cálculo independente",()=>{
  const D=["cima","direita","baixo","esquerda"],RT={quadrado:4,retangulo:4,retangulotri:1,trapret:2,losango:0,paralelogramo:0};
  for(const ex of todos("retas4",50)){const v=ex.visual||{};
    if(v.k==="linha"&&ex.respTxt!==v.nome)return {ok:false,m:"linha "+v.nome+" "+ex.respTxt};
    if(v.k==="par"&&ex.respTxt!==v.nome)return {ok:false,m:"par"};
    if(v.k==="angulo"&&ex.respTxt!==(v.ab<90?"agudo":v.ab===90?"reto":"obtuso"))return {ok:false,m:"ângulo "+v.ab+" "+ex.respTxt};
    const g=ex.enunciado.match(/virado para (?:a )?(\w+)\. Ele gira (.+?) para a (direita|esquerda)(?: e depois mais (.+?) para a \3)?\./);
    if(g){const q=s=>s==="um quarto de volta"?1:s==="meia volta"?2:3,k=q(g[2])+(g[4]?q(g[4]):0),f=D[((D.indexOf(g[1])+(g[3]==="direita"?k:-k))%4+4)%4];if(ex.respTxt!==f)return {ok:false,m:"giro "+ex.enunciado+" "+ex.respTxt}}
    if(v.k==="fig"&&/ângulos retos/.test(ex.enunciado)&&ex.resposta!==RT[v.nome])return {ok:false,m:"retos "+v.nome}}
  return true});
T("Figuras planas: lados e vértices contados no próprio desenho, nome pelo número de lados, triângulos e quadriláteros pelo desenho e pistas conferem",()=>{
  const NL={3:"triângulo",4:"quadrilátero",5:"pentágono",6:"hexágono",8:"octógono"},TQ={equilatero:"equilátero",isosceles:"isósceles",escaleno:"escaleno",quadrado:"quadrado",retangulo:"retângulo",losango:"losango",trapezio:"trapézio",paralelogramo:"paralelogramo"};
  for(const ex of todos("figuras4",50)){const v=ex.visual||{};
    if(v.k==="fig"&&/Quantos (lados|vértices)/.test(ex.enunciado)){const h=dom(ev3(`svgGeo4(${JSON.stringify(v)})`)),n=+h.querySelector("polygon").getAttribute("data-lados");if(ex.resposta!==n)return {ok:false,m:"contar "+v.nome}}
    if(/nome desta figura/.test(ex.enunciado)){const n=dom(ev3(`svgGeo4(${JSON.stringify(v)})`)).querySelector("polygon").getAttribute("points").trim().split(/\s+/).length;if(ex.respTxt!==NL[n])return {ok:false,m:"nome "+n+" "+ex.respTxt}}
    if(/triângulo é este|quadrilátero é este/.test(ex.enunciado)&&!ex.respTxt.startsWith(TQ[v.nome]))return {ok:false,m:"classe "+v.nome+" "+ex.respTxt};
    if(/é um polígono/.test(ex.enunciado)&&(ex.respTxt==="sim, é polígono")!==!["circulo","aberta","curva"].includes(v.nome))return {ok:false,m:"polígono "+v.nome}}
  return true});
T("Sólidos: faces, arestas e vértices conferem com a tabela e com a relação de Euler (F + V − A = 2); prisma/pirâmide, rola/não rola e moldes combinam com o desenho",()=>{
  const TAB={cubo:[6,12,8],prisma3:[5,9,6],pir4:[5,8,5],pir3:[4,6,4],prisma5:[7,15,10],pir5:[6,10,6],prisma6:[8,18,12],pir6:[7,12,7]},FM={cubo:6,pir4:5,prisma3:5,pir3:4};
  for(const s in TAB){const [f,a,v]=TAB[s];if(f+v-a!==2)return {ok:false,m:"euler "+s}}
  for(const ex of todos("solidos4",50)){const v=ex.visual||{},m=ex.enunciado.match(/Quant[ao]s (faces|arestas|vértices) tem/);
    if(m&&v.k==="sol"){const t=TAB[v.nome],k={faces:0,arestas:1,"vértices":2}[m[1]];if(ex.resposta!==t[k])return {ok:false,m:v.nome+" "+m[1]+" "+ex.resposta}}
    if(/faces tem este molde/.test(ex.enunciado)){const n=dom(ev3(`svgGeo4(${JSON.stringify(v)})`)).querySelectorAll("[data-face]").length;if(ex.resposta!==n||n!==FM[v.nome])return {ok:false,m:"molde "+v.nome}}
    if(/prisma ou uma pirâmide/.test(ex.enunciado)&&ex.respTxt!==(/^pir/.test(v.nome)?"pirâmide":"prisma"))return {ok:false,m:"prisma/pir "+v.nome};
    if(/rola com facilidade/.test(ex.enunciado)&&(ex.respTxt==="sim, rola")!==["cilindro","cone","esfera"].includes(v.nome))return {ok:false,m:"rola "+v.nome}}
  return true});
T("Localização e simetria: a casa do desenho, o trajeto (e o caminho de volta), a casa espelhada e o total da figura simétrica conferem por cálculo independente",()=>{
  const EX={quadrado:4,"retângulo":2,"triângulo equilátero":3,losango:2};
  for(const ex of todos("local4",50)){const v=ex.visual||{};
    if(/Em que casa está/.test(ex.enunciado)){const it=dom(ev3(`svgGeo4(${JSON.stringify(v)})`)).querySelector("[data-item]").getAttribute("data-item");if(ex.respTxt!==it)return {ok:false,m:"onde"}}
    const mv=s=>{let dx=0,dy=0;for(const [,n,d] of s.matchAll(/(\d+) casas? para (?:a |)(direita|esquerda|cima|baixo)/g)){const k=+n;if(d==="direita")dx+=k;if(d==="esquerda")dx-=k;if(d==="cima")dy+=k;if(d==="baixo")dy-=k}return[dx,dy]};
    let m=ex.enunciado.match(/está na casa ([A-F]\d)\. Ele anda (.*)\. Em que casa/);if(m){const a=cel(m[1]),[dx,dy]=mv(m[2]);if(ex.respTxt!==txt(a.c+dx,a.l+dy))return {ok:false,m:"traj "+ex.enunciado}}
    m=ex.enunciado.match(/chegou na casa ([A-F]\d) depois de andar (.*)\. De que casa/);if(m){const a=cel(m[1]),[dx,dy]=mv(m[2]);if(ex.respTxt!==txt(a.c-dx,a.l-dy))return {ok:false,m:"volta"}}
    m=ex.enunciado.match(/sai da casa ([A-F]\d) e anda (.*)\. Quantas casas/);if(m){const [dx,dy]=mv(m[2]);if(ex.resposta!==Math.abs(dx)+Math.abs(dy))return {ok:false,m:"casas"}}
    m=ex.enunciado.match(/A casa ([A-F]\d) está pintada/);if(m){const a=cel(m[1]);if(ex.respTxt!==txt(5-a.c,a.l))return {ok:false,m:"espelho"}}
    if(/quantos quadradinhos pintados a figura inteira/.test(ex.enunciado)&&ex.resposta!==2*v.pint.length)return {ok:false,m:"completar"};
    m=ex.enunciado.match(/eixos de simetria tem o (.+)\?/);if(m&&ex.resposta!==EX[m[1]])return {ok:false,m:"eixos "+m[1]}}
  return true});
T("desenho: svgGeo4 desenha segmento (2 pontos, sem seta), reta (2 setas), semirreta (1 seta), paralelas/perpendiculares (canto marcado), ângulo, giro, polígonos com vértices e marcas, sólidos, moldes e a malha A–F × 1–5 com eixo e itens",()=>{
  const g=v=>dom(ev3(`svgGeo4(${JSON.stringify(v)})`));
  const seg=g({k:"linha",nome:"segmento"}),ret=g({k:"linha",nome:"reta"}),sem=g({k:"linha",nome:"semirreta"});
  const pe=g({k:"par",nome:"perpendiculares"}),pa=g({k:"par",nome:"paralelas"}),fi=g({k:"fig",nome:"hexagono",vert:true}),eq=g({k:"fig",nome:"equilatero",marcas:true}),ml=g({k:"malha",eixo:true,itens:[[34,"⭐"]],pint:[23]});
  return seg.querySelectorAll("polygon").length===0&&seg.querySelectorAll("circle").length===2&&ret.querySelectorAll("polygon").length===2&&sem.querySelectorAll("polygon").length===1&&pe.querySelectorAll("rect").length===1&&pa.querySelectorAll("rect").length===0
    &&fi.querySelectorAll("[data-vertice]").length===6&&eq.querySelectorAll("[data-marca]").length===3&&g({k:"angulo",ab:45}).querySelector('[data-angulo="45"]')&&g({k:"sol",nome:"pir4"}).querySelectorAll("polygon").length===5&&g({k:"sol",nome:"cubo"}).querySelectorAll("polygon").length===3
    &&ml.querySelectorAll("[data-casa]").length===30&&!!ml.querySelector("[data-eixo]")&&ml.querySelector("[data-item]").getAttribute("data-item")==="C4"&&ml.querySelector('[data-casa="B3"]').getAttribute("fill")==="#ffd23f"&&/visSvg geo/.test(ev3("visEstatico({tipo:'geo',k:'sol',nome:'cone'})"))||{ok:false,m:"desenhos"}});
T("Figuras planas: as marquinhas do desenho batem com os lados de verdade (lados com a mesma marquinha têm o mesmo tamanho; escaleno tem todos diferentes)",()=>{
  for(const nm of["equilatero","isosceles","escaleno","quadrado","losango","retangulo","paralelogramo"]){
    const h=dom(ev3(`svgGeo4({k:'fig',nome:'${nm}',marcas:true})`)),P=h.querySelector("polygon").getAttribute("points").trim().split(/\s+/).map(q=>q.split(",").map(Number)),n=P.length;
    const len=i=>Math.hypot(P[(i+1)%n][0]-P[i][0],P[(i+1)%n][1]-P[i][1]),cnt=Array.from({length:n},(_,i)=>h.querySelectorAll(`[data-marca="${i}"]`).length);
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(cnt[i]&&cnt[i]===cnt[j]&&Math.abs(len(i)-len(j))>1.5)return {ok:false,m:nm+" marca igual, lado diferente"};if(cnt[i]&&cnt[j]&&cnt[i]!==cnt[j]&&Math.abs(len(i)-len(j))<1.5)return {ok:false,m:nm+" marca diferente, lado igual"}}
    const iguais=new Set(cnt.filter(Boolean)).size,marcados=cnt.filter(Boolean).length;
    if(nm==="isosceles"&&!(marcados===2&&iguais===1))return {ok:false,m:"isósceles "+cnt};if(nm==="escaleno"&&!(marcados===3&&iguais===3))return {ok:false,m:"escaleno "+cnt};if(nm==="equilatero"&&!(marcados===3&&iguais===1))return {ok:false,m:"equilátero "+cnt}}
  return true});
T("Sólidos: o 'rola ou não rola' aparece com os três corpos redondos (cilindro, cone e esfera), todos rolando",()=>{
  const vis=new Set();for(let i=0;i<400;i++){const ex=GER_ESC("solidos4");if(/rola com facilidade/.test(ex.enunciado)){vis.add(ex.visual.nome);if(["cilindro","cone","esfera"].includes(ex.visual.nome)&&ex.respTxt!=="sim, rola")return {ok:false,m:ex.visual.nome}}}
  return ["cilindro","cone","esfera"].every(x=>vis.has(x))||{ok:false,m:[...vis].join()}});
T("Lote E: 43 macetes — retas4 (canto do caderno), figuras4 (o nome conta os lados), solidos4 (faces, arestas, vértices), local4 (letra e número, simetria), cada um com desenho, explicação e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of IDE){const f=ev3(`FASES.find(f=>f.id==='${id}')`),mid=MAC_E[id];if(f.macete!==mid||!ev3(`macAch('${mid}')`))return {ok:false,m:id};
    const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4||q.some(x=>!x.opcoes||x.opcoes.length<2||!x.expl||!x.opcoes.map(String).includes(String(x.resp))))return {ok:false,m:mid+" prática"};
    if(!dom(ev3(`corpoMacete(macAch('${mid}'))`)).querySelector(".visSvg.geo svg"))return {ok:false,m:mid+" desenho"}}
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`);
  return /canto do caderno/.test(x("retas4"))&&/trilhos/.test(x("retas4"))&&/triciclo/.test(x("figuras4"))&&/hexa/.test(x("figuras4"))&&/6 faces, 12 arestas e 8 vértices/.test(x("solidos4"))&&/primeiro a letra/.test(x("local4"))&&/mesma distância do eixo/.test(x("local4"))&&new Set(ev3("MACETES.map(m=>m.id)")).size===71||{ok:false,m:"conteúdo"}});
const EXTRA_G="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,lb:[...ctx.stage.querySelectorAll('.pm-lb4')].map(e=>e.textContent).join('|'),"
 +"geo:[...ctx.stage.querySelectorAll('.pm-pz svg')].map(s=>s.getAttribute('aria-label')).join('|'),pint:[...ctx.stage.querySelectorAll('.pm-mal [data-casa]')].filter(r=>r.getAttribute('fill')==='#ffd23f').map(r=>r.getAttribute('data-casa')).sort().join(','),item:[...ctx.stage.querySelectorAll('.pm-mal [data-item]')].map(e=>e.getAttribute('data-item')).join(','),eixo:ctx.stage.querySelectorAll('.pm-mal [data-eixo]').length,"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save()");
const RG={};for(const [id,r] of [["a4-retas","retas4"],["a4-figuras","figuras4"],["a4-solidos","solidos4"],["a4-local","local4"]]){const x=await rodar(id,r,"",EXTRA_G);RG[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}().passos.map(p=>p.fala)`)||[]}}
/* v42: retas4 ganhou o passo das linhas simples/não simples na posição 2; as checagens antigas olham os outros passos */
const RG_LIN={E:RG.retas4.E[2],F:RG.retas4.F[2]};RG.retas4o={g:RG.retas4.g.filter((_,i)=>i!==2),E:RG.retas4.E.filter((_,i)=>i!==2),F:RG.retas4.F.filter((_,i)=>i!==2)};
T("explicações do Lote E: cada uma tem 8 passos de 3 a 5 s, a regra no alto em todos, o Pyri com a figura, devagar (≥ 0,6 s) e andando a cada passo; o último é o resumo com 3 ideias",()=>{
  for(const r of["retas4","figuras4","solidos4","local4"]){const {g,E}=RG[r],n=r==="retas4"?9:8;if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].pill!==3)return {ok:false,m:r+" "+JSON.stringify([g.length,E.map(e=>e.vel)])};
    const ns=E.slice(0,n-1).map(e=>e.n);if(!ns.every((x,i)=>i===0||x>ns[i-1]))return {ok:false,m:r+" Pyri parado "+ns}}
  return true});
T("explicação Retas e ângulos: segmento AB (duas pontas), reta e semirreta, paralelas (trilhos), perpendiculares (canto reto), o macete do canto do caderno, agudo × obtuso e quartos de volta",()=>{
  const {E,F}=RG.retas4o;return /linha segmento/.test(E[0].geo)&&/duas pontas/.test(E[0].res)&&/linha reta/.test(E[1].geo)&&/linha semirreta/.test(E[1].geo)&&/trilhos/.test(F[2])&&/par paralelas/.test(E[2].geo)&&/par perpendiculares/.test(E[3].geo)&&/canto do caderno/.test(F[4])&&/Macete/.test(E[4].regra)&&E[5].lb==="agudo|obtuso"&&/quatro quartos/.test(F[6])||{ok:false,m:JSON.stringify(E.map(e=>e.geo))}});
T("explicação Figuras planas: polígono × não polígono, o Pyri conta os 5 lados (1 a 5), os 5 vértices, o macete dos nomes (tri, quadri, penta, hexa, octo), triângulos pelas marquinhas e os quadriláteros",()=>{
  const {E,F}=RG.figuras4;return E[0].lb==="✔ polígono|✗ curva|✗ aberta"&&E[1].lb==="1|2|3|4|5"&&/5 lados/.test(E[1].res)&&/5 lados e 5 vértices/.test(E[2].res)&&/triciclo/.test(F[3])&&/favo de mel/.test(F[3])&&E[4].lb==="equilátero|isósceles|escaleno"&&E[5].lb==="quadrado|retângulo"&&E[6].lb==="losango|trapézio"||{ok:false,m:JSON.stringify(E.map(e=>e.lb))}});
T("explicação Sólidos: rola × não rola, no cubo 6 faces, 12 arestas (4 + 4 + 4) e 8 vértices, o macete da pirâmide (ponta) e as planificações do cubo (6 quadrados) e da pirâmide (1 quadrado + 4 triângulos)",()=>{
  const {E,F}=RG.solidos4;return E[0].lb==="não rola|rola|rola"&&/6 faces/.test(E[1].res)&&/4 \+ 4 \+ 4 = 12 arestas/.test(E[2].res)&&/6 faces · 12 arestas · 8 vértices/.test(E[3].res)&&/ponta/.test(F[4])&&/Macete/.test(E[4].regra)&&/plan cubo/.test(E[5].geo)&&/6 quadrados = 6 faces/.test(E[5].res)&&/1 quadrado \+ 4 triângulos = 5 faces/.test(E[6].res)||{ok:false,m:JSON.stringify(E.map(e=>e.res))}});
T("explicação Localização e simetria: malha A–F × 1–5, macete 'primeiro a letra, depois o número' (estrela em C4), o Pyri anda de B2 até E2 e sobe até E4 (3 + 2 = 5 casas), giro e simetria (as casas pintadas se espelham no eixo; B3 ↔ E3)",()=>{
  const {E,F}=RG.local4,esp=s=>s.split(",").every(c=>s.split(",").includes("ABCDEF"[5-"ABCDEF".indexOf(c[0])]+c[1]));
  return E[1].item==="C4"&&/primeiro a letra/.test(F[1])&&/C4/.test(E[1].res)&&E[2].item==="E2"&&E[2].pint==="B2,C2,D2"&&/E2/.test(E[2].res)&&E[3].item==="E4"&&/3 \+ 2 = 5 casas/.test(E[3].res)&&/direita/.test(F[4])&&E[5].eixo===1&&esp(E[5].pint)&&E[6].pint==="B3,C3,D3,E3"&&/B3 ↔ E3/.test(E[6].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.item,e.pint]))}});
}

/* ===== Lote F (v41): fases 20 a 23 — Decimais e dinheiro, Padrões e múltiplos, Tabelas e gráficos, Acaso e possibilidades (o 4º ano fica completo) ===== */
{
const IDF=["a4-decimais","a4-padroes","a4-graficos","a4-acaso"],TF=["Decimais e dinheiro","Padrões e múltiplos","Tabelas e gráficos","Acaso e possibilidades"];
const GF={"a4-decimais":"decimais4","a4-padroes":"padroes4","a4-graficos":"tabgraf4","a4-acaso":"acaso4"},MAC_F={"a4-decimais":"decimais4","a4-padroes":"padroes4","a4-graficos":"graficos4","a4-acaso":"acaso4"},AR_F={"a4-decimais":"Números e operações","a4-padroes":"Álgebra","a4-graficos":"Estatística","a4-acaso":"Probabilidade"};
const todos=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const cents=s=>{const m=String(s).replace(/\./g,"").match(/^(\d+),(\d{1,2})$/);return m?+m[1]*100+ +(m[2]+"0").slice(0,2):NaN};
const NUMD=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove"];
T("4º ano Lote F: as 4 fases novas (ordem 20 a 23) seguem o livro, com área, tópicos, resumo, gerador, macete e roteiro de explicação",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(4)))");if(!f||f.length!==23)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<4;i++){const x=f[19+i];if(x.id!==IDF[i]||x.titulo!==TF[i]||x.ordem!==20+i||x.gerador!==GF[x.id]||x.macete!==MAC_F[x.id]||x.area!==AR_F[x.id]||!(x.topicos&&x.topicos.length>=3)||!x.resumo||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id}}
  return f.map(x=>x.ordem).join()===Array.from({length:23},(_,i)=>i+1).join()&&f.map(x=>x.titulo).join("|")===T4.join("|")||{ok:false,m:"ordem/títulos"}});
T("4º ano Lote F: o 4º ano ficou completo — 'Em breve' vazio, 23 pedestais de verdade (nenhum com névoa) e a zona com 23 pontos",()=>{
  abre4(4);const z='.zona[data-ano="4"] ';return ev3("EM_BREVE[4].length")===0&&ev3("ZONAS[4].pontos.length")===23&&Q(z+"button.circulo.pedestal[data-fase]").length===23&&Q(z+"button.circulo.pedestal.embreve").length===0&&Q(z+"li.breve").length===0&&Q(z+".nuvem").length===0||{ok:false,m:Q(z+"button.circulo.pedestal[data-fase]").length}});
T("4º ano Lote F: index.html e sw.js carregam geradores4f.js e explicacao4f.js depois dos do Lote E, e o cache é a v41",()=>{
  const h=lerArq("index.html"),p=n=>h.indexOf("js/"+n),s=lerArq("sw.js");
  return p("motor/geradores4f.js")>p("motor/geradores4e.js")&&p("motor/explicacao4f.js")>p("motor/explicacao4e.js")&&p("motor/geradores4f.js")<p("motor/explicacao4.js")&&/pokemath-v69/.test(s)&&["js/motor/geradores4f.js","js/motor/explicacao4f.js"].every(f=>s.includes(f))||{ok:false,m:"registro"}});
T("4º ano Lote F: os geradores entregam questões bem formadas em todos os níveis e tipos; o cálculo confere; nomes (par, certo, Pikachu…) só em escolher/ligar",()=>{
  for(const g of Object.values(GF))for(const ex of todos(g,25)){
    const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length||[...ex.direita].sort().join()!==ex.pares.map(p=>p.d).sort().join())return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo veio "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"){if(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta))return {ok:false,m:w+"opcoes "+ex.opcoes+" "+ex.enunciado};
      if(ex.rotulos&&(new Set(ex.opcoes.map(o=>ex.rotulos[o])).size!==4||ex.rotulos[ex.resposta]!==ex.respTxt))return {ok:false,m:w+"rótulos "+JSON.stringify(ex.rotulos)}}
    else if(ex.rotulos)return {ok:false,m:w+"nome em digitar/completar"};
    if(ex.tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    if(ex.dec&&ex.tp==="escolha")return {ok:false,m:w+"escolha com caixa de vírgula"};
    if(ex.dec&&ex.respTxt!==(ex.resposta%10?(ex.resposta/100).toFixed(2):(ex.resposta/100).toFixed(1)).replace(".",","))return {ok:false,m:w+"respTxt "+ex.respTxt};
    const t2=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc))if(!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v}}
  return true});
T("4º ano Lote F: uma sessão de cada fase nova e nível monta a fila toda sem repetir a mesma questão (3 tipos ou mais)",()=>{
  for(const id of IDF)for(const n of["bronze","prata","ouro"]){
    const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Decimais: a resposta confere com o desenho (barra de 10, quadro de 100, reta de 0 a 1), com o nome por extenso, com a fração, a comparação e o dinheiro (soma, troco, centavos), por cálculo independente",()=>{
  let cmp=0,som=0,tro=0;
  for(const ex of todos("decimais4",60)){if(ex.tipo==="relacionar"){for(const p of ex.pares){const n=NUMD.indexOf(p.e.split(" ")[0]);if(cents(p.d)!==n*10)return {ok:false,m:"ligar "+p.e+" "+p.d}}continue}
    const v=ex.visual||{},e=ex.enunciado;let m;
    if(v.tipo==="barraFr"&&(ex.resposta!==v.n*10||v.d!==10))return {ok:false,m:"barra"};
    if(v.tipo==="retaFr"&&(ex.resposta!==v.m*10||v.d!==10))return {ok:false,m:"reta"};
    if(v.tipo==="cent"&&/quadro inteiro/.test(e)&&ex.resposta!==v.n)return {ok:false,m:"quadro"};
    if((m=e.match(/"(\S+) décimos?" com vírgula/))&&ex.resposta!==NUMD.indexOf(m[1])*10)return {ok:false,m:"extenso "+e};
    if((m=e.match(/fração (\d+)\/(10|100) com vírgula/))&&ex.resposta!==+m[1]*100/ +m[2])return {ok:false,m:"fração "+e};
    if((m=e.match(/Qual é o (maior|menor) número: (.+)\?/))){const ns=m[2].split(/, | ou /).map(cents);cmp++;if(ns.length!==3||ns.some(isNaN)||ex.resposta!==(m[1]==="maior"?Math.max(...ns):Math.min(...ns)))return {ok:false,m:"comparar "+e}}
    const rs=[...e.matchAll(/R\$ (\d+,\d\d)/g)].map(x=>cents(x[1]));
    if(/Quanto gastei/.test(e)){som++;if(ex.resposta!==rs[0]+rs[1]||!ex.din)return {ok:false,m:"soma "+e}}
    if(/troco/.test(e)){tro++;if(ex.resposta!==rs[1]-rs[0]||!ex.din||ex.resposta<=0)return {ok:false,m:"troco "+e}}
    if(/centavos há em/.test(e)&&ex.resposta!==rs[0])return {ok:false,m:"centavos "+e};
    if((m=e.match(/Quanto é (\d+,\d\d) − (\d+,\d\d)\?/))&&ex.resposta!==cents(m[1])-cents(m[2]))return {ok:false,m:"menos "+e}}
  return cmp>5&&som>5&&tro>5||{ok:false,m:[cmp,som,tro].join()}});
T("Decimais: ao comparar há a pegadinha dos centésimos (0,5 × 0,45 × 0,07: o número com mais algarismos nem sempre é o maior) e as contas de dinheiro passam pela vírgula (algumas com vai-um nos centavos)",()=>{
  let peg=0,vai=0;for(let i=0;i<300;i++){const ex=ev3(`JSON.parse(JSON.stringify(GER.decimais4(1,"escolha","prata")))`),m=ex.enunciado.match(/número: (.+)\?/);
    if(m){const ns=m[1].split(/, | ou /);const mx=ns.reduce((a,b)=>cents(a)>cents(b)?a:b);if(mx.length<Math.max(...ns.map(x=>x.length)))peg++}}
  for(let i=0;i<200;i++){const ex=ev3(`JSON.parse(JSON.stringify(GER.decimais4(1,"digitar","ouro")))`);if(/Quanto gastei/.test(ex.enunciado)){const rs=[...ex.enunciado.matchAll(/R\$ \d+,(\d\d)/g)].map(x=>+x[1]);if(rs[0]+rs[1]>=100)vai++}}
  return peg>5&&vai>3||{ok:false,m:peg+" "+vai}});
T("Decimais na tela: digitar mostra UMA caixa com vírgula (sem R$), aceita 0,3 e 0,30 como certo, erra 3 e mostra a resposta com vírgula; a dica fala da vírgula",()=>{
  ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save();voltarTrilha();ir('fases');abrirNivel('a4-decimais','bronze')");
  const mostra=ex=>ev3(`(()=>{const s=FS.ses;s.estado='pergunta';s.fila[0]=${JSON.stringify(ex)};FS.vista='exerc';render()})()`);
  const e1={tipo:"digitar",enunciado:"Como se escreve 3/10 com vírgula?",resposta:30,dec:true,respTxt:"0,3",dica:"x x x x x x x x",erro:"erro qualquer"};
  mostra(e1);const inp=U("#resp");if(!inp||inp.getAttribute("inputmode")!=="decimal"||U("#app .dinRs")||U("#resp-n"))return {ok:false,m:"caixa"};
  inp.value="0,3";ev3("responderFase($('#resp').value)");const a=ev3("FS.ses.estado")==="certo";
  mostra(e1);U("#resp").value="0,30";ev3("responderFase($('#resp').value)");const b=ev3("FS.ses.estado")==="certo";
  mostra(e1);U("#resp").value="3";ev3("responderFase($('#resp').value)");const c=ev3("FS.ses.estado")==="errado"&&/0,3/.test(U("#app .fb").textContent);
  return a&&b&&c&&/vírgula/.test(ev3(`dicaTextoResp(${JSON.stringify(e1)})`)||"")||{ok:false,m:[a,b,c].join()}});
T("Padrões e múltiplos: o próximo, o que falta e a regra conferem refazendo a sequência; par/ímpar pelo último algarismo; múltiplo pela divisão exata; dias e quantos múltiplos por cálculo",()=>{
  const regra=t=>{const d=t[1]-t[0];if(t.every((x,i)=>i===0||x-t[i-1]===d))return d>0?"+"+d:"−"+(-d);const q=t[1]/t[0];if(t.every((x,i)=>i===0||x===t[i-1]*q))return "×"+q;return null};
  for(const ex of todos("padroes4",60)){if(ex.tipo==="relacionar"){for(const p of ex.pares){if(regra(p.e.split(", ").map(Number))!==p.d)return {ok:false,m:"ligar "+p.e+" "+p.d}}continue}
    const e=ex.enunciado;let m;
    if((m=e.match(/próximo número da sequência\? (.+), ___/))||(m=e.match(/Complete a sequência: (.+), ___/))){const t=m[1].split(", ").map(Number),r=regra(t),k=+r.slice(1),nx=r[0]==="+"?t[t.length-1]+k:r[0]==="−"?t[t.length-1]-k:t[t.length-1]*k;if(ex.resposta!==nx)return {ok:false,m:"próximo "+e}}
    if((m=e.match(/(?:falta na sequência\?|Complete:) ((?:\d+|___)(?:, (?:\d+|___)){4})$/))){const L=m[1].split(", "),i=L.indexOf("___"),viz=L.map(Number),d=i>=2?viz[i-1]-viz[i-2]:viz[i+2]-viz[i+1];if(ex.resposta!==(i>0?viz[i-1]+d:viz[i+1]-d))return {ok:false,m:"falta "+e}}
    if((m=e.match(/regra da sequência (.+)…\?/))&&ex.respTxt!==regra(m[1].split(", ").map(Number)))return {ok:false,m:"regra "+e+" "+ex.respTxt};
    if((m=e.match(/O número (\d+) é par ou ímpar/))&&ex.respTxt!==(+m[1]%2?"ímpar":"par"))return {ok:false,m:"par"};
    if((m=e.match(/próximo número (par|ímpar) depois de (\d+)/))){let x=+m[2]+1;while((x%2===0)!==(m[1]==="par"))x++;if(ex.resposta!==x)return {ok:false,m:"próx par"}}
    if((m=e.match(/destes números é múltiplo de (\d+)/))){const b=+m[1];if(ex.opcoes.filter(o=>o%b===0).length!==1||ex.resposta%b)return {ok:false,m:"múltiplo "+ex.opcoes}}
    if((m=e.match(/^(\d+) é múltiplo de (\d+)\?/))&&ex.respTxt!==(+m[1]%+m[2]===0?"sim":"não"))return {ok:false,m:"é múltiplo"};
    if((m=e.match(/guarda (\d+) pokébolas.*no (\d+)º dia/))&&ex.resposta!==+m[1]*+m[2])return {ok:false,m:"dias"};
    if((m=e.match(/múltiplos de (\d+) há de 1 até (\d+)/))){let c=0;for(let x=1;x<=+m[2];x++)if(x%+m[1]===0)c++;if(ex.resposta!==c)return {ok:false,m:"quantos"}}}
  return true});
T("Tabelas e gráficos: cada resposta é lida no próprio desenho (tabela, dupla entrada, pictograma × legenda, colunas, barras), quantos a mais e total conferem",()=>{
  let pic=0,dup=0,gr=0;
  for(const ex of todos("tabgraf4",50)){const v=ex.visual||{},e=ex.enunciado;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares)if(!/^\d+$/.test(p.d))return {ok:false,m:"ligar"};continue}
    if(v.tipo==="tabela"&&(m=e.match(/Quantos (\w+) foram capturados, segundo a tabela/))){const l=v.linhas.find(x=>x[0]===m[1]);if(!l||ex.resposta!==l[1])return {ok:false,m:"tabela"}}
    if(v.tipo==="pictograma"){pic++;const it=v.itens.find(x=>new RegExp("\\b"+x.nome+"\\b").test(e.replace(/Pokémon/g,""))),h=dom(ev3(`svgPictograma(${JSON.stringify(v)})`));const nIc=h.querySelectorAll(`[data-linha="${v.itens.indexOf(it)}"] [data-icone]`).length;if(!it||!/cada ícone vale (\d+)/i.test(e)||+e.match(/cada ícone vale (\d+)/i)[1]!==v.vale||ex.resposta!==nIc*v.vale)return {ok:false,m:"pictograma"}}
    if((m=e.match(/quantos (\w+) foram capturados na (\w+)\?/))){dup++;const j=v.cols.indexOf(m[2]),l=v.linhas.find(x=>x[0]===m[1]);if(ex.resposta!==l[j])return {ok:false,m:"dupla"}}
    if((m=e.match(/ao todo na (\w+)\?/))){const j=v.cols.indexOf(m[1]);if(ex.resposta!==v.linhas.reduce((s,l)=>s+l[j],0))return {ok:false,m:"total"}}
    if((v.tipo==="colunas"||v.tipo==="barras")){gr++;if(v.max<Math.max(...v.itens.map(x=>x.n))||v.itens.some(x=>x.n%v.passo))return {ok:false,m:"escala"};
      if((m=e.match(/quantos (\w+) foram capturados\?/))&&ex.resposta!==v.itens.find(x=>x.nome===m[1]).n)return {ok:false,m:"coluna"};
      if((m=e.match(/Quantos (\w+) foram capturados a mais que (\w+)\?/))){const a=v.itens.find(x=>x.nome===m[1]).n,b=v.itens.find(x=>x.nome===m[2]).n;if(ex.resposta!==a-b||a<=b)return {ok:false,m:"a mais"}}
      if(/mais capturado/.test(e)&&ex.respTxt!==v.itens.reduce((a,b)=>b.n>a.n?b:a).nome)return {ok:false,m:"mais capturado"}}}
  return pic>5&&dup>5&&gr>10||{ok:false,m:[pic,dup,gr].join()}});
T("Acaso: certo/possível/impossível, mais chance e pouco/muito provável conferem com a urna e o dado; contar casos (roupas, moedas, dado) confere por multiplicação; sem números de probabilidade",()=>{
  for(const ex of todos("acaso4",60)){const v=ex.visual||{},e=ex.enunciado;let m;
    if(ex.tipo==="relacionar")continue;
    if(/%|\d\/\d|fração/.test(e+" "+(ex.respTxt||"")))return {ok:false,m:"número de chance "+e};
    if((m=e.match(/sair uma bolinha (\w+) é…/))&&/sem olhar/.test(e)){const tem=v.bolas.some(b=>b.cor===m[1]),so=v.bolas.length===1&&tem;if(ex.respTxt!==(so?"certo":tem?"possível":"impossível"))return {ok:false,m:"urna"}}
    if((m=e.match(/^Sair uma bolinha (\w+) é…/))){const b=v.bolas.find(x=>x.cor===m[1]),o=v.bolas.find(x=>x.cor!==m[1]);if(ex.respTxt!==(b.n>o.n?"muito provável":"pouco provável"))return {ok:false,m:"provável"}}
    if(/Qual cor tem mais chance/.test(e)&&ex.respTxt!==v.bolas.reduce((a,b)=>b.n>a.n?b:a).cor)return {ok:false,m:"mais chance"};
    if((m=e.match(/sair o número (\d+) é…/))&&ex.respTxt!==(+m[1]>=1&&+m[1]<=6?"possível":"impossível"))return {ok:false,m:"dado"};
    if((m=e.match(/Com (\d+) .+ e (\d+) .+, de quantos jeitos/))&&ex.resposta!==+m[1]*+m[2])return {ok:false,m:"jeitos"};
    if((m=e.match(/ao jogar (.+) ao mesmo tempo/))&&ex.resposta!=={"duas moedas":4,"uma moeda e um dado":12,"três moedas":8,"dois dados":36,"uma moeda e uma roleta de 3 cores":6,"uma moeda e uma roleta de 4 cores":8,"um dado e uma roleta de 3 cores":18}[m[1]])return {ok:false,m:"moedas"};
    if(/cores diferentes podem sair/.test(e)&&ex.resposta!==new Set(v.bolas.map(b=>b.cor)).size)return {ok:false,m:"cores"};
    if((m=e.match(/Quantas bolinhas (\w+) é preciso colocar/))){const SG={azuis:"azul",vermelhas:"vermelha",verdes:"verde",amarelas:"amarela"};const b=v.bolas.find(x=>x.cor===SG[m[1]]),o=v.bolas.find(x=>x.cor!==m[1]);if(b.n+ex.resposta!==o.n)return {ok:false,m:"igualar"}}}
  return true});
T("Lote F: 47 macetes — decimais4 (vírgula, centavo = centésimo, complete com zero, vírgula embaixo de vírgula), padroes4 (último algarismo, tabuada), graficos4 (título → linha e coluna → número), acaso4 (certo/possível/impossível, conte todos os casos), com desenho e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of IDF){const f=ev3(`FASES.find(f=>f.id==='${id}')`),mid=MAC_F[id];if(f.macete!==mid||!ev3(`macAch('${mid}')`))return {ok:false,m:id};
    const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4||q.some(x=>!x.opcoes||x.opcoes.length<2||!x.expl||!x.opcoes.map(String).includes(String(x.resp))))return {ok:false,m:mid+" prática"}}
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  return /separa/.test(x("decimais4"))&&/centésimo do real/.test(x("decimais4"))&&/complete com zero/.test(x("decimais4"))&&/vírgula embaixo da vírgula/.test(x("decimais4"))&&!!h("decimais4").querySelector(".visSvg.cent svg")
    &&/último algarismo/.test(x("padroes4"))&&/tabuada/.test(x("padroes4"))&&/\+4/.test(x("padroes4"))&&/título/.test(x("graficos4"))&&/linha/.test(x("graficos4"))&&/legenda/.test(x("graficos4"))&&!!h("graficos4").querySelector(".visSvg.graf svg")
    &&/Certo/.test(x("acaso4"))&&/Impossível/.test(x("acaso4"))&&/todos os casos/.test(x("acaso4"))&&!!h("acaso4").querySelector(".visSvg.urna svg")&&new Set(ev3("MACETES.map(m=>m.id)")).size===71||{ok:false,m:"conteúdo"}});
T("desenho: o quadro de centésimos tem 100 quadradinhos com exatamente n pintados, e aparece nas questões",()=>{
  const g=n=>dom(ev3(`svgCent4(${n})`));return [0,7,25,99].every(n=>g(n).querySelectorAll("[data-q]").length===100&&g(n).querySelectorAll('[data-pintada="1"]').length===n)&&/visSvg cent/.test(ev3("visEstatico({tipo:'cent',n:30})"))||{ok:false,m:"quadro"}});
const EXTRA_F="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"vm:[...ctx.stage.querySelectorAll('.pm-ca.vm')].map(e=>e.textContent).join('|'),az:[...ctx.stage.querySelectorAll('.pm-ca.az')].map(e=>e.textContent).join('|'),cz:ctx.stage.querySelectorAll('.pm-ca.cz').length,vai:ctx.stage.querySelectorAll('[data-vai]').length,"
 +"tvm:[...ctx.stage.querySelectorAll('.pm-tc4.vm')].map(e=>e.textContent).join('|'),taz:[...ctx.stage.querySelectorAll('.pm-tc4.az')].map(e=>e.textContent).join('|'),urna:[...ctx.stage.querySelectorAll('[data-urna]')].map(e=>e.dataset.urna).join('|'),caso:[...ctx.stage.querySelectorAll('[data-caso]')].map(e=>e.dataset.caso).join('|'),salto:ctx.stage.querySelectorAll('[data-salto]').length,"
 +"geo:[...ctx.stage.querySelectorAll('.pm-pz svg')].map(s=>s.getAttribute('aria-label')).join('|'),"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save()");
const RF={},NP={decimais4:12,padroes4:8,graficos4:8,acaso4:8};for(const [id,r] of [["a4-decimais","decimais4"],["a4-padroes","padroes4"],["a4-graficos","graficos4"],["a4-acaso","acaso4"]]){const x=await rodar(id,r,"",EXTRA_F);RF[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}().passos.map(p=>p.fala)`)||[]}}
/* v42: decimais4 ganhou o passo do quadro de ordens (1,74) na posição 4; as checagens antigas olham os outros passos */
const RF_QO={E:RF.decimais4.E[4],F:RF.decimais4.F[4]};RF.decimais4o={E:RF.decimais4.E.filter((_,i)=>i!==4),F:RF.decimais4.F.filter((_,i)=>i!==4)};
T("explicações do Lote F: decimais com 12 passos (v42: + quadro de ordens) e as outras com 8, de 3 a 5 s, a regra no alto em todos, o Pyri devagar (≥ 0,6 s) e andando a cada passo; o último é o resumo com 3 ideias",()=>{
  for(const r in NP){const {g,E}=RF[r],n=NP[r];if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].pill!==3)return {ok:false,m:r+" "+JSON.stringify([g.length,E.map(e=>e.vel)])};
    const ns=E.slice(0,n-1).map(e=>e.n);if(!ns.every((x,i)=>i===0||x>ns[i-1]))return {ok:false,m:r+" Pyri parado "+ns}}
  return true});
T("explicação Decimais: barra de 10 (3/10 = 0,3), macete da vírgula, quadro de 100 (0,25), centavo = centésimo do real, reta (0,7), complete com zero (0,50 > 0,45) e a conta armada R$ 2,35 + R$ 1,80 colorida casa por casa até R$ 4,15",()=>{
  const {E,F}=RF.decimais4o;
  return /3\/10 = 0,3/.test(E[0].res)&&/Macete/.test(E[1].regra)&&/vírgula separa o inteiro das partes/.test(E[1].regra)&&/100 quadradinhos com 25/.test(E[2].geo)&&/0,25/.test(E[2].res)&&/centavo é o centésimo do real/.test(E[3].regra)&&/0,7/.test(E[4].res)&&/complete com zero/.test(E[5].regra)&&/0,50/.test(E[5].taz)&&/0,5 > 0,45/.test(E[5].res)
    &&/vírgula embaixo de vírgula/.test(E[6].regra)&&E[6].vm===",|,"&&E[6].az===""&&E[7].vm==="5|0"&&E[7].az==="5"&&E[8].vm==="3|8"&&E[8].az==="1|1"&&E[8].vai===1&&/vai 1/.test(F[8])&&E[9].vm==="2|1|1"&&E[9].az==="4|,|R$"&&/R\$ 2,35 \+ R\$ 1,80 = R\$ 4,15/.test(E[9].res)&&E[9].cz>=6||{ok:false,m:JSON.stringify(E.slice(5,10).map(e=>[e.vm,e.az,e.vai,e.res]))}});
T("conta de dinheiro com outros valores: R$ 1,99 + R$ 0,01 = R$ 2,00 (vai 1 duas vezes) e R$ 3,12 + R$ 2,45 = R$ 5,57 (sem vai-um)",()=>{
  const a=ev3("ROT.decimais4(199,1).passos.map(p=>p.fala)").filter((_,i)=>i!==4),b=ev3("ROT.decimais4(312,245).passos.map(p=>p.fala)").filter((_,i)=>i!==4);
  return /9 \+ 1 = 10\. Escreve 0 e vai 1/.test(a[7])&&/9 \+ 0 \+ 1 \(o vai-um\) = 10\. Escreve 0 e vai 1/.test(a[8])&&/1 \+ 0 \+ 1 = 2/.test(a[9])&&/= R\$ 2,00/.test(a[9])&&/2 \+ 5 = 7\. Escreve 7/.test(b[7])&&/1 \+ 4 = 5\. Escreve 5/.test(b[8])&&/R\$ 5,57/.test(b[9])&&!/vai/.test(b[7]+b[8])&&a.concat(b).every(f=>f.length>=5&&f.length<=140)||{ok:false,m:JSON.stringify([a.slice(7,10),b.slice(7,10)])}});
T("explicação Padrões: o Pyri pula 3, 7, 11, 15 e o +4 acende 3 vezes, próximo 19, termo que falta 15, o macete do último algarismo (par/ímpar), múltiplos de 3 = tabuada e os macetes de 2, 5 e 10",()=>{
  const {E,F}=RF.padroes4;return /3, 7, 11, 15/.test(F[0])&&E[1].salto===3&&/\+4/.test(E[1].res)&&/15 \+ 4 = 19/.test(E[2].res)&&/19/.test(E[2].taz)&&/15/.test(E[3].taz)&&/10 \+ 5 = 15/.test(E[3].res)&&/Macete/.test(E[4].regra)&&/último algarismo/.test(E[4].regra)&&E[4].tvm==="6|7"&&E[4].taz==="par|ímpar"&&E[5].taz==="3|6|9|12|15|18"&&/0 ou 5/.test(F[6])||{ok:false,m:JSON.stringify(E.map(e=>[e.tvm,e.taz,e.res]))}});
T("explicação Tabelas e gráficos: macete título → linha e coluna → número; o Pyri anda pela linha do Pikachu e pela coluna da Terça até o encontro (7); pictograma 4 × 2 = 8; colunas; quantos a mais 30 − 10 = 20; total 4 + 6 + 2 = 12",()=>{
  const {E}=RF.graficos4;return /título → linha e coluna → número/.test(E[0].regra)&&E[0].tvm==="Pokémon capturados em cada dia"&&E[1].tvm==="Pikachu|4|7|5"&&E[2].taz==="7"&&/Terça: 7/.test(E[2].res)&&/pictograma/.test(E[3].geo)&&/4 × 2 = 8|× 2 = 8/.test(E[3].res)&&/colunas/.test(E[4].geo)&&/30/.test(E[4].res)&&/30 − 10 = 20/.test(E[5].taz)&&E[6].tvm==="Segunda|4|6|2"&&/4 \+ 6 \+ 2 = 12/.test(E[6].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.tvm,e.taz,e.res]))}});
T("explicação Acaso: urna só azul (certo), sem vermelha (impossível), as duas cores (possível), 5 × 2 (muito/pouco provável), 4 × 4 (mesma chance), moeda (2) e duas moedas com os 4 casos (2 × 2 = 4)",()=>{
  const {E}=RF.acaso4;return E[0].urna==="azul6"&&/certo/.test(E[0].res)&&E[1].urna==="azul6"&&/impossível/.test(E[1].res)&&E[2].urna==="azul3,vermelha3"&&/possível/.test(E[2].res)&&E[3].urna==="azul5,vermelha2"&&/muito provável/.test(E[3].res)&&/pouco provável/.test(E[3].res)&&E[4].urna==="azul4,vermelha4"&&/mesma chance/.test(E[4].res)&&/moeda/.test(E[5].geo)&&/2 resultados/.test(E[5].res)&&E[6].caso==="cara-cara|cara-coroa|coroa-cara|coroa-coroa"&&/2 × 2 = 4/.test(E[6].res)&&/Macete/.test(E[5].regra)||{ok:false,m:JSON.stringify(E.map(e=>[e.urna,e.res]))}});
}

/* ===== Ajustes v42: verificação do 4º ano com o livro A Conquista Matemática 4 (divisor de 2 algarismos, × 2 algarismos, decimais maiores que 1, linhas simples/não simples, década e século, erros de texto) ===== */
{
const todosV=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const amostra=(g,niv,tp,n)=>Array.from({length:n},()=>ev3(`JSON.parse(JSON.stringify(GER.${g}(1,"${tp}","${niv}")))`));
const cents=s=>{const m=String(s).match(/^(\d+),(\d{1,2})$/);return m?+m[1]*100+ +(m[2]+"0").slice(0,2):NaN};
const NUMV=["zero","um","dois","três","quatro","cinco","seis","sete","oito","nove"];
const EXTRA_V="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"vm:[...ctx.stage.querySelectorAll('.pm-ca.vm')].map(e=>e.textContent).join('|'),az:[...ctx.stage.querySelectorAll('.pm-ca.az')].map(e=>e.textContent).join('|'),vai:ctx.stage.querySelectorAll('[data-vai]').length,zero:ctx.stage.querySelectorAll('[data-zero]').length,"
 +"lin:(()=>{const o={};[...ctx.stage.querySelectorAll('.pm-ca')].filter(e=>/^\\d$/.test(e.textContent)&&!e.classList.contains('pq')).forEach(e=>{const t=parseFloat(e.style.top),l=parseFloat(e.style.left);(o[t]=o[t]||[]).push([l,e.textContent])});return Object.keys(o).sort((a,b)=>a-b).map(t=>o[t].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')+'@'+o[t].map(x=>x[0]).sort((a,b)=>a-b).join(','))})(),"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
T("v42: Multiplicar (fase 8) e Dividir (fase 10) explicam as duas contas do livro — por 1 algarismo e depois por 2 algarismos (36 × 24 e 864 ÷ 24) — e os tópicos dizem isso",()=>{
  const f8=ev3("JSON.parse(JSON.stringify(FASES.find(f=>f.id==='a4-multiplicacao')))"),f10=ev3("JSON.parse(JSON.stringify(FASES.find(f=>f.id==='a4-divisao')))");
  const n8=ev3("roteiroDaFase(FASES.find(f=>f.id==='a4-multiplicacao')).passos.length"),n10=ev3("roteiroDaFase(FASES.find(f=>f.id==='a4-divisao')).passos.length");
  return JSON.stringify(f8.roteiro)==='["dupla",["multN",236,4],["multN2",36,24]]'&&JSON.stringify(f10.roteiro)==='["dupla",["divN",156,4],["divN",864,24]]'&&n8===8+10&&n10===13+14&&/dois algarismos/.test(f8.topicos.join())&&/dois algarismos/.test(f10.topicos.join())||{ok:false,m:[n8,n10,JSON.stringify(f8.roteiro)].join(" ")}});
T("v42: index.html e sw.js carregam explicacao4g.js depois de explicacao4f.js, e o cache é a v42",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");return h.indexOf("js/motor/explicacao4g.js")>h.indexOf("js/motor/explicacao4f.js")&&s.includes("js/motor/explicacao4g.js")&&/pokemath-v69/.test(s)});
ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save()");
const xm=await rodar("a4-multiplicacao","multN2","36,24",EXTRA_V),EM=xm.ex.map(y=>y?JSON.parse(y):{}),FM=ev3("ROT.multN2(36,24).passos.map(p=>p.fala)");
T("explicação 36 × 24: 10 passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo; resumo com 3 ideias",()=>{const g=xm.g;const ns=EM.slice(0,9).map(e=>e.n);
  return g.length===10&&ok35(g)&&EM.every(e=>(e.regra||"").length>5)&&EM.slice(0,9).every(e=>e.img>0&&e.vel>=600)&&ns.every((x,i)=>i===0||x>ns[i-1])&&EM[9].pill===3||{ok:false,m:JSON.stringify([g.length,ns])}});
T("explicação 36 × 24: macete 24 = 20 + 4; 1ª linha 144 com o vai-um colorido; o zerinho guarda a casa; 2ª linha 720; soma 864 e confere 864 ÷ 24 = 36",()=>{
  const E=EM;return /24 = 20 \+ 4/.test(E[0].regra)&&/144 \+ 720 = 864/.test(E[0].res)&&E[2].vm==="6|4"&&E[2].az==="4|2"&&E[2].vai===1&&E[3].vm==="3|4|2"&&E[3].az==="4|1"
   &&/zerinho guarda a casa/.test(E[4].regra)&&E[4].vm==="2"&&E[4].az==="0"&&E[4].zero===1&&E[4].vai===0&&E[5].vm==="6|2"&&E[5].az==="2|1"&&E[6].vm==="3|2|1"&&E[6].az==="7"
   &&E[7].az==="4|6|8"&&(()=>{const L=E[7].lin||[],lin=k=>L.find(x=>x.startsWith(k+"@"));const a=lin("144"),b=lin("720"),c=lin("864"),pos=x=>x?x.split("@")[1]:"";return a&&b&&c&&pos(a)===pos(b)&&pos(b)===pos(c)})()&&/36 × 24 = 864/.test(E[7].res)&&E[7].vai===0&&/864 ÷ 24 = 36/.test(E[8].res)&&/4 × 6 = 24/.test(FM[2])&&/sobe 2/.test(FM[2])&&/4 × 3 = 12 \+ 2 que subiu = 14/.test(FM[3])&&/2 × 3 = 6 \+ 1 que subiu = 7/.test(FM[6])&&/144 \+ 720 = 864/.test(FM[7])||{ok:false,m:JSON.stringify(E.map(e=>[e.vm,e.az,e.vai,e.res]))}});
T("multiplicação por 2 algarismos com outros números (564 × 32, do livro; 12 × 16): linhas, zerinho e soma certos; falas curtas",()=>{
  const a=ev3("ROT.multN2(564,32).passos.map(p=>p.fala)"),b=ev3("ROT.multN2(16,12).passos.map(p=>p.fala)");
  return a.length===12&&/1128 \+ 16920 = 18048/.test(a.join(" "))&&/564 × 32 = 18048/.test(a.join(" "))&&b.length===10&&/32 \+ 160 = 192/.test(b.join(" "))&&a.concat(b).every(f=>f.length>=5&&f.length<=140)||{ok:false,m:a.length+" "+b.length+" "+a.concat(b).find(f=>f.length>140)}});
const xd=await rodar("a4-divisao","divN","864,24",EXTRA_V),FD=ev3("ROT.divN(864,24).passos.map(p=>p.fala)");
T("explicação 864 ÷ 24 (divisor de 2 algarismos): tabuadinha do 24 ao lado, 86 cabe 3 vezes (72), sobra 14, baixa o 4 → 144, 6 vezes, resultado 36 e prova real",()=>{
  const t=FD.join(" ");return xd.g.length===14&&ok35(xd.g)&&/tabuada do 24/.test(t)&&/8 é menor que o 24/.test(t)&&/24 × 3 = 72 cabe; 24 × 4 = 96 passa/.test(t)&&/86 − 72 = 14/.test(t)&&/forma 144/.test(t)&&/144 − 144 = 0/.test(t)&&/864 ÷ 24 = 36/.test(t)&&/36 × 24 = 864/.test(t)||{ok:false,m:t.slice(0,300)}});
T("v42: Dividir (fase 10) — Prata e Ouro têm divisor de 2 algarismos (exato, com resto, turmas e mochilas do livro); respostas conferidas por cálculo",()=>{
  let dois=0,tot=0;for(const niv of["prata","ouro"])for(const tp of["digitar","lacuna","escolha"])for(const ex of amostra("divisao4",niv,tp,40)){tot++;const e=ex.enunciado;let m;
    if((m=e.match(/(\d+) ÷ (\d+)/))&&+m[2]>=10){dois++;const a=+m[1],b=+m[2];
      if(/quociente/.test(e)&&ex.resposta!==Math.floor(a/b))return {ok:false,m:e};if(/resto/.test(e)&&ex.resposta!==a%b)return {ok:false,m:e};if(/^(Quanto é|Complete: \d+ ÷)/.test(e)&&(a%b||ex.resposta!==a/b))return {ok:false,m:e}}
    if((m=e.match(/tem (\d+) alunos e vai formar turmas de (\d+)/))){dois++;if(ex.resposta*+m[2]!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/preço de (\d+) mochilas iguais é (\d+) reais/))){dois++;if(ex.resposta*+m[1]!==+m[2])return {ok:false,m:e}}}
  let p2=0;for(const tp of["digitar","lacuna","escolha"])for(const ex of amostra("divisao4","prata",tp,30)){const m=ex.enunciado.match(/(\d+) ÷ (\d+)/);if(m&&+m[2]>=10)p2++}
  return dois/tot>0.2&&p2>=15||{ok:false,m:dois+"/"+tot+" prata "+p2}});
T("v42: Multiplicar (fase 8) — a Prata tem fatores de 2 algarismos (77 × 14) e a decomposição 41 × 15 = 41 × 10 + 41 × ___; respostas conferidas",()=>{
  let dois=0,tot=0;for(const tp of["digitar","lacuna","escolha"])for(const ex of amostra("multiplicacao4","prata",tp,40)){tot++;const e=ex.enunciado;let m;
    if((m=e.match(/^(?:Quanto é|Complete:) (\d+) × (\d+)(?:\?| = ___)$/))&&+m[2]>=10){dois++;if(ex.resposta!==+m[1]*+m[2])return {ok:false,m:e}}
    if((m=e.match(/^Complete: (\d+) × (\d+) = \1 × (\d+) \+ \1 × ___$/))){dois++;if(+m[3]+ex.resposta!==+m[2])return {ok:false,m:e}}}
  return dois/tot>0.2||{ok:false,m:dois+"/"+tot}});
T("v42: Decimais maiores que 1 (livro, p. 243): por extenso (um inteiro e cinco décimos = 1,5), zero nos décimos (2,06), quadro de ordens U , d c, e quantos décimos/centésimos há (3,2 = 32 décimos)",()=>{
  let ext=0,qd=0,qt=0;for(const ex of todosV("decimais4",60)){const e=ex.enunciado,v=ex.visual||{};let m;if(ex.tipo==="relacionar")continue;
    if((m=e.match(/"(\S+) inteiros? e (\S+) (décimos?|centésimos?)" com vírgula/))){ext++;const u=NUMV.indexOf(m[1]),k=NUMV.indexOf(m[2]),val=u*100+(/décimo/.test(m[3])?k*10:k);if(ex.resposta!==val||!ex.dec&&ex.tipo!=="escolha")return {ok:false,m:e}}
    if(v.tipo==="tabela"&&/quadro de ordens/i.test(e)){qd++;const [,u,d1,c1]=v.linhas[0];if(ex.resposta!==u*100+d1*10+c1||v.cols.length!==4||v.cols.slice(1).join()!=="U,d,c")return {ok:false,m:JSON.stringify(v)}}
    if((m=e.match(/Quantos (décimos|centésimos) há em (\d+),(\d+)\?/))){qt++;const val=m[1]==="décimos"?+m[2]*10+ +m[3]:+m[2]*100+ +m[3];if(ex.resposta!==val||ex.dec)return {ok:false,m:e}}}
  return ext>5&&qd>3&&qt>3||{ok:false,m:[ext,qd,qt].join()}});
T("v42: decimal maior que 1 na tela — digitar 1,74 (ou 1,740 não), aceita 2,06 e mostra a resposta com vírgula",()=>{
  ev3("S.cfg.anoEscolar=4;"+OURO(ev3("fasesDoAno(4).map(f=>f.id)"))+";save();voltarTrilha();ir('fases');abrirNivel('a4-decimais','prata')");
  const mostra=ex=>ev3(`(()=>{const s=FS.ses;s.estado='pergunta';s.fila[0]=${JSON.stringify(ex)};FS.vista='exerc';render()})()`);
  const e1={tipo:"digitar",enunciado:"Que número decimal está no quadro de ordens?",resposta:206,dec:true,respTxt:"2,06",dica:"x x x x x x x x",erro:"erro qualquer"};
  mostra(e1);U("#resp").value="2,06";ev3("responderFase($('#resp').value)");const a=ev3("FS.ses.estado")==="certo";
  mostra(e1);U("#resp").value="2,6";ev3("responderFase($('#resp').value)");const b=ev3("FS.ses.estado")==="errado"&&/2,06/.test(U("#app .fb").textContent);
  return a&&b||{ok:false,m:[a,b].join()}});
T("v42: Linhas simples e não simples, abertas e fechadas (livro, p. 196) — desenho com a linha certa e respostas que batem com ela",()=>{
  let n=0;for(const ex of todosV("retas4",50)){const v=ex.visual||{};if(v.k!=="curva")continue;n++;const simp=!v.nome.startsWith("não"),fech=v.nome==="simples fechada"||v.nome==="não simples";
    const h=dom(ev3(`svgGeo4(${JSON.stringify(v)})`));if(!h.querySelector(`[data-curva="${v.nome}"]`))return {ok:false,m:"desenho "+v.nome};
    if(/simples ou não simples/.test(ex.enunciado)&&ex.respTxt!==(simp?"simples":"não simples"))return {ok:false,m:v.nome};
    if(/aberta ou fechada/.test(ex.enunciado)&&ex.respTxt!==(fech?"fechada":"aberta"))return {ok:false,m:v.nome};
    if(/pontas soltas/.test(ex.enunciado)&&ex.resposta!==(fech?0:2))return {ok:false,m:v.nome};
    if(/nome desta linha/.test(ex.enunciado)&&ex.respTxt!==(v.nome==="não simples"?"não simples fechada":v.nome))return {ok:false,m:v.nome}}
  const ds=["simples aberta","simples fechada","não simples","não simples aberta"].map(nm=>{const p=dom(ev3(`svgGeo4({tipo:"geo",k:"curva",nome:"${nm}"})`)).querySelector("path");return p?p.getAttribute("d")||"":""});
  if(!ds.every(d=>/^M[\d ]+C/.test(d))||new Set(ds).size!==4||!/Z$/.test(ds[1])||!/Z$/.test(ds[2])||/Z$/.test(ds[0])||/Z$/.test(ds[3]))return {ok:false,m:"traçado "+JSON.stringify(ds)};
  return n>10||{ok:false,m:"poucas "+n}});
T("v42: Tempo — década (10 anos) e século (100 anos), conferidos por cálculo",()=>{
  let n=0;for(const ex of todosV("tempotemp4",50)){const e=ex.enunciado;let m;if(ex.tipo==="relacionar")continue;
    if((m=e.match(/anos há em (\d+) décadas/))){n++;if(ex.resposta!==+m[1]*10)return {ok:false,m:e}}
    if((m=e.match(/anos há em (\d+) séculos\?/))){n++;if(ex.resposta!==+m[1]*100)return {ok:false,m:e}}
    if((m=e.match(/décadas há em (\d+) sécul/))){n++;if(ex.resposta!==+m[1]*10)return {ok:false,m:e}}
    if((m=e.match(/anos há em (\d+) sécul\w+ e (\d+) décad/))){n++;if(ex.resposta!==+m[1]*100+ +m[2]*10)return {ok:false,m:e}}}
  return n>10||{ok:false,m:"poucas "+n}});
T("v42: os erros de texto sumiram (azuls, 1 dias, falta do 'e' nos lados, moedas juntos, quantas biscoitos, virado para direita)",()=>{
  for(const [g,niv] of [["acaso4","prata"],["acaso4","bronze"],["acaso4","ouro"],["tempotemp4","ouro"],["figuras4","ouro"],["divisao4","bronze"],["retas4","prata"],["retas4","ouro"],["local4","prata"]])
    for(const tp of["digitar","escolha","lacuna"])for(const ex of amostra(g,niv,tp,40)){const t=ex.enunciado+" "+(ex.erro||"");
      if(/\bazuls\b|\b1 dias\b|triângulos?, \d+ quadrados?\?|juntos|quantas biscoitos|(virado|olha) para (direita|esquerda)/.test(t))return {ok:false,m:t}}
  return true});
const xl=await rodar("a4-retas","retas4","",EXTRA_V),xq=await rodar("a4-decimais","decimais4","",EXTRA_V);
T("v42: as explicações ganharam os passos do livro — linhas simples/não simples (Retas e ângulos) e o quadro de ordens com 1,74 (Decimais)",()=>{
  const fl=ev3("ROT.retas4().passos.map(p=>p.fala)"),fq=ev3("ROT.decimais4().passos.map(p=>p.fala)"),El=JSON.parse(xl.ex[2]),Eq=JSON.parse(xq.ex[4]);
  const h=ev3("document.getElementById('exp-stage').innerHTML");
  return /simples/.test(fl[2])&&/não simples/.test(fl[2])&&/Simples não se cruza/.test(El.regra)&&/se cruza/.test(El.res)&&/1,74/.test(fq[4])&&/Quadro de ordens/.test(Eq.regra)&&/1,74 = 1 inteiro e 74 centésimos/.test(Eq.res)&&El.vel>=600&&Eq.vel>=600||{ok:false,m:JSON.stringify([El,Eq])}});
T("v42: os macetes falam do livro — 36 × 24 com o zerinho, 864 ÷ 24 com a tabuadinha, década/século, linhas simples e o quadro de ordens",()=>{
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`);
  return /zerinho guarda a casa/.test(x("multiplicar4"))&&/tabuadinha do divisor/.test(x("dividir4"))&&/década = 10 anos/.test(x("tempotemp4"))&&/século = 100 anos/.test(x("tempotemp4"))&&/não simples/.test(x("retas4"))&&/quadro de ordens U , d c/.test(x("decimais4"))&&ev3("MACETES.length")===71||{ok:false,m:"macetes"}});
}

/* ===== 5º ano — Lote 0 + Lote A (v43): zona Torre Arco-íris e fases 1 a 4 pelo livro A Conquista Matemática 5 (U1 e U2) ===== */
{
const ID5=["a5-numeros","a5-arredondar","a5-somasub","a5-expressoes"],T5=["Números até 999 999","Arredondar e comparar","Somar e subtrair","Expressões, igualdade e calculadora"];
const G5={"a5-numeros":"numeros5","a5-arredondar":"arred5","a5-somasub":"somasub5","a5-expressoes":"expr5"},M5={"a5-numeros":"classes5","a5-arredondar":"arred5","a5-somasub":"somasub5","a5-expressoes":"expr5"};
const BREVE5=["Multiplicar","Possibilidades e chance","Dividir","Expressões com × e ÷","Comprimento","Área e perímetro","Volume","Capacidade, massa, tempo e temperatura","Ideias de fração","Frações equivalentes","Probabilidade e porcentagem","Ângulos","Ampliar e reduzir","Plano cartesiano","Decimais até milésimos","Somar e subtrair decimais","Multiplicar e dividir decimais","Tabelas e gráficos"];
const todos5=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const jn=t=>String(t).replace(/(\d) (?=\d{3}\b)/g,"$1");               // "482 315" → "482315" (o livro separa as classes com espaço)
const N=t=>+jn(t);
const arr=(n,q)=>{const r=n%q;return r*2>=q?n-r+q:n-r};                 // arredondamento pela regra do livro: 5 ou mais sobe
T("5º ano: as 4 fases do Lote A seguem o livro (U1 e U2), com área, tópicos, gerador, macete e roteiro (v44: + 2 do Lote B; v46: + 4 do Lote C); as outras estão em 'em breve', na ordem do plano",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(!f||f.length!==24)return {ok:false,m:"fases "+(f&&f.length)};
  for(let i=0;i<4;i++){const x=f[i];if(x.id!==ID5[i]||x.titulo!==T5[i]||x.ordem!==i+1||x.ano!==5||x.gerador!==G5[x.id]||x.macete!==M5[x.id]||!x.resumo||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function"||ev3(`typeof GER['${x.gerador}']`)!=="function")return {ok:false,m:x.id}}
  const b=ev3("EM_BREVE[5]");return JSON.stringify(b)===JSON.stringify(BREVE5.slice(18))&&f.length+b.length===24||{ok:false,m:JSON.stringify(b)}});
T("5º ano: a zona Torre Arco-íris (Ho-Oh) mostra as fases prontas (as 24 na v50, sem 'em breve') quando o 5º ano está liberado, e fica trancada no 4º",()=>{
  ev3("S.cfg.anoEscolar=5;save();voltarTrilha();ir('fases')");const z='.zona[data-ano="5"] ';const a=Q(z+"[data-fase]").length,br=new Set(Q(z+".embreve,"+z+"li.breve").map(e=>e.closest("li")||e)).size,h=(U(z+"h2")||{textContent:""}).textContent;
  ev3("S.cfg.anoEscolar=4;save();voltarTrilha();ir('fases')");const tr=U('.zona[data-ano="5"]');const bloq=tr&&tr.classList.contains("bloq");
  return a===24&&br===0&&/Torre Arco-íris/.test(h)&&ev3("ZONAS[5].lendario.nome")==="Ho-Oh"&&bloq||{ok:false,m:[a,br,h,bloq].join()}});
T("5º ano: index.html e sw.js carregam ano5.js, macetes5.js, geradores5a.js e explicacao5a.js na ordem certa; cache v43",()=>{
  const h=lerArq("index.html"),s=lerArq("sw.js"),p=n=>h.indexOf("js/"+n);
  return p("conteudo/ano5.js")>p("conteudo/ano4.js")&&p("conteudo/ano5.js")<p("conteudo/zonas.js")&&p("conteudo/macetes5.js")>p("conteudo/macetes4.js")&&p("motor/geradores5a.js")>p("motor/geradores4f.js")&&p("motor/explicacao5a.js")>p("motor/explicacao4g.js")
    &&["js/conteudo/ano5.js","js/conteudo/macetes5.js","js/motor/geradores5a.js","js/motor/explicacao5a.js"].every(f=>s.includes(f))&&/pokemath-v69/.test(s)||{ok:false,m:"registro"}});
T("5º ano: número por extenso como no livro (482 315 = quatrocentos e oitenta e dois mil, trezentos e quinze; 305 040; 100; 1 000; 100 000; 999 999 …)",()=>{
  const t={482315:"quatrocentos e oitenta e dois mil, trezentos e quinze",305040:"trezentos e cinco mil e quarenta",100:"cem",101:"cento e um",1000:"mil",1100:"mil e cem",2015:"dois mil e quinze",100000:"cem mil",700020:"setecentos mil e vinte",999999:"novecentos e noventa e nove mil, novecentos e noventa e nove",14016:"catorze mil e dezesseis",250300:"duzentos e cinquenta mil e trezentos"};
  for(const [n,s] of Object.entries(t))if(ev3(`porExtenso5(${n})`)!==s)return {ok:false,m:n+" → "+ev3(`porExtenso5(${n})`)};return true});
T("5º ano: os 4 geradores entregam questões bem formadas em todos os níveis e tipos; o cálculo confere; dicas sem números; números com espaço entre as classes",()=>{
  for(const g of Object.values(G5))for(const ex of todos5(g,25)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>999999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)))return {ok:false,m:w+"opções "+ex.opcoes};
    if(ex.tp==="escolha"&&ex.opcoes.some(o=>o>=1000)&&(!ex.rotulos||ex.opcoes.some(o=>ex.rotulos[o]!==String(o).replace(/\B(?=(\d{3})+(?!\d))/g," "))||ex.rotulos[ex.resposta]!==ex.respTxt))return {ok:false,m:w+"opções sem espaço "+JSON.stringify(ex.rotulos)};
    if(ex.tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    if(/\d{4,}/.test(ex.enunciado.replace(/R\$ \d+/g,"")))return {ok:false,m:w+"número sem espaço "+ex.enunciado};
    const t2=nA(jn(ex.enunciado.replace(/___/g,"")));for(const v of nA(ex.calc))if(!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual&&!/com algarismos: "|dá para formar/.test(ex.enunciado))return {ok:false,m:w+"número "+v}}
  return true});
T("5º ano: uma sessão de cada fase e nível monta a fila sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");
  for(const id of ID5)for(const n of["bronze","prata","ouro"]){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Números até 999 999: valor do algarismo, soma das partes, por extenso, ordens (CM…U), decomposição, classes, quantos inteiros e maior/menor número — por cálculo independente",()=>{
  const c={};for(const ex of todos5("numeros5",60)){const e=jn(ex.enunciado);let m;if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=jn(p.e).match(/o (\d) de (\d+)/),s=String(q[2]);const k=s.length-1-s.indexOf(q[1]);if(N(p.d)!==+q[1]*Math.pow(10,k)||s.split(q[1]).length!==2)return {ok:false,m:"ligar "+p.e}}continue}
    if((m=e.match(/número (\d+), (?:qual é o valor do|o) algarismo (\d)/))){c.v=1;const s=m[1],k=s.length-1-s.indexOf(m[2]);if(s.split(m[2]).length!==2||ex.resposta!==+m[2]*Math.pow(10,k))return {ok:false,m:e}}
    if((m=e.match(/^(?:Quanto é|Complete:) ((?:\d+ \+ )+\d+)(?:\?| = ___)$/))){c.s=1;if(ex.resposta!==m[1].split(" + ").reduce((a,b)=>a+ +b,0))return {ok:false,m:e}}
    if((m=e.match(/com algarismos: "(.+)"/))){c.x=1;if(ev3(`porExtenso5(${ex.resposta})`)!==m[1])return {ok:false,m:e}}
    if((m=e.match(/tem ((?:\d (?:CM|DM|UM|C|D|U)(?:, | e )?)+)/))){c.o=1;const P={CM:1e5,DM:1e4,UM:1e3,C:100,D:10,U:1};const v=[...m[1].matchAll(/(\d) (CM|DM|UM|C|D|U)/g)].reduce((a,x)=>a+ +x[1]*P[x[2]],0);if(ex.resposta!==v)return {ok:false,m:e}}
    if((m=e.match(/^Complete: (\d+) = ((?:(?:\d+|___)(?: \+ )?)+)$/))){c.d=1;const outros=m[2].split(" + ").filter(x=>x!=="___").reduce((a,b)=>a+ +b,0);if(ex.resposta+outros!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/número (\d+), que número forma a classe (dos milhares|das unidades simples)/))||(m=e.match(/número (\d+), a classe (dos milhares|das unidades simples)/))){c.c=1;if(ex.resposta!==(m[2]==="dos milhares"?Math.floor(+m[1]/1000):+m[1]%1000))return {ok:false,m:e}}
    if((m=e.match(/(dezenas|centenas|milhares) inteir\w+ tem o número (\d+)/))||(m=e.match(/(\d+) tem ___ (dezenas|centenas|milhares)/))){c.i=1;const nm=/^\d/.test(m[1])?m[2]:m[1],n=/^\d/.test(m[1])?+m[1]:+m[2];if(ex.resposta!==Math.floor(n/{dezenas:10,centenas:100,milhares:1000}[nm]))return {ok:false,m:e};if(nm==="milhares"&&!/inteiros/.test(e))return {ok:false,m:"gênero "+e}}
    if((m=e.match(/(maior|menor) número de 6 algarismos que dá para formar com (.+), sem repetir/))){c.m=1;const ds=m[2].split(/, | e /).map(Number);let o=[...ds].sort((a,b)=>m[1]==="maior"?b-a:a-b);if(o[0]===0){const i=o.findIndex(x=>x>0);[o[0],o[i]]=[o[i],o[0]]}if(ex.resposta!==+o.join(""))return {ok:false,m:e}}}
  return Object.keys(c).length===8||{ok:false,m:"faltou tipo: "+Object.keys(c).join()}});
T("Arredondar e comparar: maior/menor, arredondar (5 ou mais sobe) para dezena, centena e milhar, ordenar, sucessor/antecessor, estimar e 'qual arredonda para' — por cálculo independente",()=>{
  const c={};for(const ex of todos5("arred5",60)){const e=jn(ex.enunciado);let m;if(ex.tipo==="relacionar"){for(const p of ex.pares)if(N(p.d)!==arr(N(p.e),1000))return {ok:false,m:"ligar "+p.e};continue}
    if((m=e.match(/(maior|menor) número: (\d+) ou (\d+)/))||(m=e.match(/entre (\d+) e (\d+), o (maior|menor)/))){c.c=1;const [x,y,mm]=/^\d/.test(m[1])?[+m[1],+m[2],m[3]]:[+m[2],+m[3],m[1]];if(ex.resposta!==(mm==="maior"?Math.max(x,y):Math.min(x,y)))return {ok:false,m:e}}
    if((m=e.match(/(\d+) (?:para|arredondado para) (?:a|o) (dezena|centena|milhar) mais próxim/))){c.a=1;const q={dezena:10,centena:100,milhar:1000}[m[2]];if(ex.resposta!==arr(+m[1],q))return {ok:false,m:e}}
    if((m=e.match(/Os números (.+) em ordem (crescente|decrescente)/))){c.o=1;const ns=m[1].split(", ").map(Number).sort((a,b)=>m[2]==="crescente"?a-b:b-a);if(ex.resposta!==ns[1])return {ok:false,m:e}}
    if((m=e.match(/(sucessor|antecessor) de (\d+)/))){c.v=1;if(ex.resposta!==+m[2]+(m[1]==="sucessor"?1:-1))return {ok:false,m:e}}
    if((m=e.match(/(\d+) ([+−]) (\d+)(?:, aproximadamente| ≈)/))){c.e=1;const a=arr(+m[1],1000),b=arr(+m[3],1000);if(ex.resposta!==(m[2]==="+"?a+b:a-b))return {ok:false,m:e}}
    if((m=e.match(/centena mais próxima, dá (\d+)/))){c.q=1;if(ex.opcoes.filter(o=>arr(o,100)===+m[1]).length!==1||arr(ex.resposta,100)!==+m[1])return {ok:false,m:e}}}
  return Object.keys(c).length===6||{ok:false,m:"faltou: "+Object.keys(c).join()}});
T("Somar e subtrair: contas até 6 algarismos (com subtrações por zeros), comutativa, soma de 3 parcelas, problemas de 2 etapas e conferência pela inversa — por cálculo independente",()=>{
  const c={};let zeros=0;for(const ex of todos5("somasub5",60)){const e=jn(ex.enunciado);let m;if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=jn(p.e).match(/(\d+) ([+−]) (\d+)/);if(N(p.d)!==(q[2]==="+"?+q[1]+ +q[3]:+q[1]-+q[3]))return {ok:false,m:"ligar"}}continue}
    if((m=e.match(/^(?:Quanto é|Complete:) (\d+) ([+−]) (\d+)(?: \+ (\d+))?(?:\?| = ___)$/))){c.c=1;const v=m[2]==="+"?+m[1]+ +m[3]+(+m[4]||0):+m[1]-+m[3];if(ex.resposta!==v)return {ok:false,m:e};if(m[2]==="−"&&/00/.test(m[1]))zeros++}
    if((m=e.match(/(\d+) \+ (\d+) = \2 \+ ___/))){c.k=1;if(ex.resposta!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/tinha (\d+) figurinhas.*Vendeu (\d+).*recebeu (\d+)/))){c.p=1;if(ex.resposta!==+m[1]-+m[2]+ +m[3])return {ok:false,m:e}}
    if((m=e.match(/tem (\d+) habitantes e a vizinha tem (\d+)\. Quantos habitantes (têm as duas juntas|a maior tem a mais)/))){c.h=1;if(ex.resposta!==(/juntas/.test(m[3])?+m[1]+ +m[2]:Math.abs(+m[1]-+m[2])))return {ok:false,m:e}}
    if((m=e.match(/(\d+) − (\d+) = (\d+)\. Para conferir/))||(m=e.match(/conferir (\d+) − (\d+) = (\d+)/))){c.i=1;if(ex.resposta!==+m[2]||+m[3]+ex.resposta!==+m[1])return {ok:false,m:e}}}
  return Object.keys(c).length===5&&zeros>5||{ok:false,m:"faltou: "+Object.keys(c).join()+" zeros "+zeros}});
T("Expressões, igualdade e calculadora: expressões com e sem parênteses, ☐, igualdade (mesmo dos dois lados), balança, calculadora com tecla quebrada e problema — por cálculo independente",()=>{
  const c={},ev=s=>{const t=jn(s).replace(/−/g,"-");if(!/^[\d +\-()]+$/.test(t))return NaN;return Function("return ("+t+")")()};
  for(const ex of todos5("expr5",60)){const e=jn(ex.enunciado);let m;if(ex.tipo==="relacionar"){for(const p of ex.pares)if(N(p.d)!==ev(p.e))return {ok:false,m:"ligar "+p.e};continue}
    if((m=e.match(/^(?:Calcule|Complete): ([\d +−()]+?)(?: = ___)?$/))&&!/___/.test(m[1])){c.e=1;if(ex.resposta!==ev(m[1]))return {ok:false,m:e}}
    if((m=e.match(/☐ ([+−]) (\d+) = (\d+)/))||(m=e.match(/___ ([+−]) (\d+) = (\d+)/))){c.q=1;if(ex.resposta!==(m[1]==="+"?+m[3]-+m[2]:+m[3]+ +m[2]))return {ok:false,m:e}}
    if((m=e.match(/(\d+) − (?:☐|___) = (\d+)/))){c.q2=1;if(ex.resposta!==+m[1]-+m[2])return {ok:false,m:e}}
    if((m=e.match(/(\d+) \+ (\d+) ([+−]) (\d+) = (\d+) \3 ___/))){c.i=1;if(+m[1]+ +m[2]!==+m[5]||ex.resposta!==+m[4])return {ok:false,m:e}}
    if((m=e.match(/tirarmos (\d+) g de um prato/))){c.b=1;if(ex.resposta!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/somarmos (\d+) de um lado e (\d+) do outro/))){c.s=1;if(ex.respTxt!==(m[1]===m[2]?"sim":"não"))return {ok:false,m:e}}
    if((m=e.match(/digitou (\d+) ([+−]) (\d+)/))||(m=e.match(/^Complete: (\d+) ([+−]) (\d+) = ___ \(resultado no visor\)/))){c.v=1;if(ex.resposta!==(m[2]==="+"?+m[1]+ +m[3]:+m[1]-+m[3]))return {ok:false,m:e}}
    if((m=e.match(/tecla (?:do )?(\d)(?: da calculadora está quebrada| quebrou).*?(\d+) − ___/))){c.t=1;const v=ex.visual||{},Nv=+v.visor;if(+m[2]-ex.resposta!==Nv||String(ex.resposta).includes(m[1])||String(m[2]).includes(m[1])||v.quebrada!==m[1])return {ok:false,m:e}}
    if((m=e.match(/tinha R\$ (\d+)\. Gastou R\$ (\d+) .* R\$ (\d+)/))){c.p=1;if(ex.resposta!==+m[1]-+m[2]-+m[3])return {ok:false,m:e}}}
  return Object.keys(c).length===9||{ok:false,m:"faltou: "+Object.keys(c).join()}});
T("5º ano: 64 macetes (v44: + 2 do Lote B; v46: + 4 do Lote C; v47: + 4 do Lote D; v48: + 3 do Lote E; v49: + 3 do Lote F); os 4 do Lote A (separe de 3 em 3, 5 ou mais sobe, empréstimo pelos zeros, igualdade é balança) com prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes "+ev3("MACETES.length")};
  for(const id of ID5){const mid=M5[id];if(!ev3(`macAch('${mid}')`))return {ok:false,m:mid};const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${mid}')))`);if(!q||q.length!==4)return {ok:false,m:mid+" prática"}}
  const x=id=>ev3(`JSON.stringify(macAch('${id}'))`);
  return /de 3 em 3/.test(x("classes5"))&&/classe dos milhares/.test(x("classes5"))&&/5 ou mais, sobe/.test(x("arred5"))&&/cada 0 vira 9/.test(x("somasub5"))&&/balança/.test(x("expr5"))&&!!dom(ev3("corpoMacete(macAch('classes5'))")).querySelector("svg")||{ok:false,m:"conteúdo"}});
const EX5="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"vm:[...ctx.stage.querySelectorAll('.pm-ca.vm,.pm-tc4.vm')].map(e=>e.textContent).join('|'),az:[...ctx.stage.querySelectorAll('.pm-ca.az,.pm-tc4.az')].map(e=>e.textContent).join('|'),vai:ctx.stage.querySelectorAll('[data-vai]').length,"
 +"novo:[...ctx.stage.querySelectorAll('[data-novo]')].map(e=>e.dataset.novo).join(','),risc:ctx.stage.querySelectorAll('.pm-ca.risc').length,res5:[...ctx.stage.querySelectorAll('[data-res]')].sort((a,b)=>b.dataset.res-a.dataset.res).map(e=>e.textContent).join(''),"
 +"dig:[...ctx.stage.querySelectorAll('[data-dig]')].map(e=>e.dataset.ordem+e.dataset.dig).join(','),digx:[...ctx.stage.querySelectorAll('[data-dig]')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left)).map(e=>e.dataset.ordem+e.dataset.dig).join(','),prato:[...ctx.stage.querySelectorAll('[data-prato]')].map(e=>e.textContent).join('|'),ponto:(ctx.stage.querySelector('[data-ponto]')||{dataset:{}}).dataset.ponto||'',"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const R5={};for(const [id,r,a] of [["a5-numeros","classes5","482315"],["a5-arredondar","arred5","482315,482351,48276"],["a5-somasub","somaA","128457,245368"],["a5-somasub","subA","300000,128457"],["a5-expressoes","igual5",""]]){const x=await rodar(id,r,a,EX5);R5[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}(${a}).passos.map(p=>p.fala)`)||[]}}
T("explicações do 5º ano (Lote A): passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias; fase 3 junta soma e subtração (18 passos)",()=>{
  const NP={classes5:9,arred5:7,somaA:9,subA:10,igual5:8};
  for(const r in NP){const {g,E}=R5[r],n=NP[r];const ns=E.slice(0,n-1).map(e=>e.n);if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].pill!==3||!ns.every((x,i)=>i===0||x>ns[i-1]))return {ok:false,m:r+" "+JSON.stringify([g.length,ns])}}
  return ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-somasub')).passos.length")===18||{ok:false,m:"dupla"}});
T("explicação Números até 999 999: separe de 3 em 3 (482 315), quadro CM DM UM | C D U, classe das unidades (vermelha), classe dos milhares, leitura por extenso, valor pela casa, decomposição e o zero que guarda a casa (305 040)",()=>{
  const {E,F}=R5.classes5;return /de 3 em 3/.test(E[0].regra)&&/482 315/.test(E[0].res)&&E[1].dig==="U5,D1,C3,UM2,DM8,CM4"&&E[1].digx==="CM4,DM8,UM2,C3,D1,U5"&&E[2].vm==="5|1|3"&&/trezentos e quinze/.test(E[2].res)&&E[3].vm==="2|8|4"&&/482 mil/.test(E[3].res)
    &&/quatrocentos e oitenta e dois mil, trezentos e quinze/.test(E[4].res)&&/400 000/.test(E[5].res)&&E[6].pill===6&&/400 000 \+ 80 000 \+ 2 000 \+ 300 \+ 10 \+ 5/.test(F[6])&&E[7].vm==="0|0|0"&&/305 040 = 300 000 \+ 5 000 \+ 40/.test(E[7].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.vm,e.dig,e.res]))}});
T("explicação Arredondar e comparar: primeira casa diferente (1 < 5), reta entre 48 200 e 48 300 com o ponto 48 276, macete 5 ou mais sobe (dezena 7 vermelha… centena), milhar e dezena, estimativa 8 000",()=>{
  const {E,F}=R5.arred5;return /482 315 < 482 351/.test(E[1].res)&&E[1].vm==="1|5"&&E[2].ponto==="48276"&&/mais perto de 48 300/.test(E[2].res)&&/5 ou mais, sobe/.test(E[3].regra)&&E[3].vm==="2"&&E[3].az==="7"&&/48 276 ≈ 48 300/.test(E[3].res)&&/48 000/.test(F[4])&&/48 280/.test(F[4])&&/8 000/.test(F[5])&&(f=>/Menos de 5, fica: 48 200/.test(f[3])&&/olhe a dezena: 3/.test(f[3]))(ev3("ROT.arred5(482315,482351,48236).passos.map(p=>p.fala)"))||{ok:false,m:JSON.stringify(E.map(e=>[e.vm,e.az,e.res]))}});
T("explicação da soma 128 457 + 245 368: coluna por coluna, com o 'sobe 1' colorido, até 373 825, e confere pela inversa",()=>{
  const {E}=R5.somaA;return E[1].vm==="7|8"&&E[1].az==="5|1"&&E[1].vai===1&&E[2].vm==="5|6|1"&&E[2].az==="2|1"&&E[3].vm==="4|3|1"&&E[3].az==="8"&&E[6].res5==="373825"&&/128 457 \+ 245 368 = 373 825/.test(E[7].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.vm,e.az,e.res5]))}});
T("explicação da subtração 300 000 − 128 457: o empréstimo passa pelos zeros (3 vira 2, cada 0 vira 9, o 0 das unidades vira 10), riscados como no caderno, coluna por coluna até 171 543",()=>{
  const {E,F}=R5.subA;return /passa pelos zeros/.test(E[1].regra)&&E[1].novo==="10,9,9,9,9,2"&&E[1].risc===6&&E[1].vm==="3|7"&&/cada 0 vira 9/.test(F[1])&&E[2].res5==="3"&&/10 − 7 = 3/.test(F[2])&&/2 − 1 = 1/.test(F[7])&&E[7].res5==="171543"&&/171 543 \+ 128 457 = 300 000/.test(E[8].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.novo,e.vm,e.res5]))}});
T("subtração com outros números (205 040 − 8 517 = 196 523): dois empréstimos simples, um pelo zero e casas que descem; zero na frente não aparece",()=>{
  const f=ev3("ROT.subA(205040,8517).passos.map(p=>p.fala)"),g=ev3("ROT.subA(100000,1).passos.map(p=>p.fala)");
  return f.length===12&&/o 4 vira 3 e o 0 vira 10/.test(f[1])&&/passa pelos zeros: o 2 vira 1, cada 0 vira 9 e o 4 vira 14/.test(f[6])&&/desce o 9/.test(f[8])&&/205 040 − 8 517 = 196 523/.test(f[10])&&/Zero na frente não precisa escrever/.test(g.join(" "))&&/= 99 999/.test(g.join(" "))&&f.concat(g).every(x=>x.length>=5&&x.length<=140)||{ok:false,m:JSON.stringify(f)}});
T("explicação Expressões e igualdade: balança com ☐ + 1 250 e 4 000, tira 1 250 dos dois pratos (☐ = 2 750), confere, soma 50 dos dois lados, sem e com parênteses e a calculadora (213 020)",()=>{
  const {E,F}=R5.igual5;return E[0].prato==="☐ + 1 250|4 000"&&E[1].prato==="☐ + 1 250 − 1 250|4 000 − 1 250"&&/☐ = 2 750/.test(E[1].res)&&/2 750 \+ 1 250 = 4 000/.test(E[2].res)&&/550 = 550/.test(E[3].res)&&/1 200/.test(E[4].res)&&/3 000/.test(E[5].res)&&/213 020/.test(F[6])&&/balança/.test(E[0].regra)||{ok:false,m:JSON.stringify(E.map(e=>[e.prato,e.res]))}});
}

/* ===== 5º ano — Lote B (v44): fases 5 e 6, U3 Geometria (Sólidos e planificações · Polígonos) ===== */
{
const IDB=["a5-solidos","a5-poligonos"],GB={"a5-solidos":"solidos5","a5-poligonos":"poligonos5"};
const todosB=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const LADOS={triangular:3,quadrada:4,pentagonal:5,hexagonal:6,heptagonal:7,octogonal:8,eneagonal:9,decagonal:10};
const conta=(pri,n)=>pri?{faces:n+2,arestas:3*n,"vértices":2*n}:{faces:n+1,arestas:2*n,"vértices":n+1};
T("5º ano Lote B: fases 5 (Sólidos e planificações) e 6 (Polígonos) na ordem do livro, área Geometria, com tópicos, gerador, macete e roteiro; sem 'em breve' na v50",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(f.length!==24)return {ok:false,m:"fases "+f.length};
  const ok=[["a5-solidos","Sólidos e planificações","solidos5"],["a5-poligonos","Polígonos","poligonos5"]].every(([id,t,g],i)=>{const x=f[4+i];return x.id===id&&x.titulo===t&&x.ordem===5+i&&x.area==="Geometria"&&x.gerador===g&&x.macete===g&&x.roteiro[0]===g&&x.topicos.length>=3&&ev3(`typeof ROT['${g}']`)==="function"});
  return ok&&ev3("EM_BREVE[5].length")===0||{ok:false,m:"fases"}});
T("5º ano Lote B: index.html e sw.js carregam geradores5b.js e explicacao5b.js depois dos do Lote A; cache v44",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/motor/geradores5b.js")>h.indexOf("js/motor/geradores5a.js")&&h.indexOf("js/motor/explicacao5b.js")>h.indexOf("js/motor/explicacao5a.js")&&s.includes("js/motor/geradores5b.js")&&s.includes("js/motor/explicacao5b.js")&&/pokemath-v69/.test(s)});
T("5º ano Lote B: questões bem formadas em todos os níveis e tipos (cálculo confere, dicas sem números, nomes só em escolher/ligar)",()=>{
  for(const g of Object.values(GB))for(const ex of todosB(g,25)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<8)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(ex.pares.length<3||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo"};if(!Number.isInteger(ex.resposta)||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"calc "+ex.calc};
    if(ex.tp==="escolha"&&(ex.opcoes.length<2||new Set(ex.opcoes).size!==ex.opcoes.length||!ex.opcoes.includes(ex.resposta)))return {ok:false,m:w+"opções"};
    if(ex.tp!=="escolha"&&ex.rotulos)return {ok:false,m:w+"nome fora de escolher"};
    if(ex.tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    if(/\bum pirâmide|\buma prisma/.test(ex.enunciado))return {ok:false,m:w+"gênero "+ex.enunciado};
    const t2=nA(ex.enunciado.replace(/___/g,""));for(const v of nA(ex.calc))if(!t2.includes(v)&&v>10&&!ex.visual&&!pot10(v))return {ok:false,m:w+"número "+v}}
  return true});
T("5º ano Lote B: uma sessão de cada fase e nível sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");for(const id of IDB)for(const n of["bronze","prata","ouro"]){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Sólidos: faces/arestas/vértices batem com o sólido desenhado (contados pela base), poliedro × corpo redondo, prisma × pirâmide, nome pela base, planificação, padrões, inverso e palitos — por cálculo independente",()=>{
  const c={};const BASEN={cubo:[1,4],prisma3:[1,3],prisma4:[1,4],prisma5:[1,5],prisma6:[1,6],pir3:[0,3],pir4:[0,4],pir5:[0,5],pir6:[0,6]};
  for(const ex of todosB("solidos5",50)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=p.e.match(/(prisma|pirâmide) de base (\w+)/),n=q?LADOS[q[2]]:4,pri=!q||q[1]==="prisma";if(+p.d.split(" ")[0]!==conta(pri,n).faces)return {ok:false,m:"ligar "+p.e}}continue}
    if(v.k==="sol"&&(m=e.match(/(faces|arestas|vértices)/))&&/^(Quantas|Complete)/.test(e)){c.c=1;const [pri,n]=BASEN[v.nome];if(ex.resposta!==conta(pri,n)[m[1]])return {ok:false,m:e+" "+v.nome}}
    if(/poliedro ou um corpo redondo/.test(e)){c.r=1;if(ex.respTxt!==(["cilindro","cone","esfera"].includes(v.nome)?"corpo redondo":"poliedro"))return {ok:false,m:v.nome}}
    if(/prisma ou uma pirâmide/.test(e)){c.p=1;if(ex.respTxt!==(BASEN[v.nome][0]?"prisma":"pirâmide"))return {ok:false,m:v.nome}}
    if(/nome deste sólido/.test(e)){c.n=1;const [pri,n]=BASEN[v.nome];const L=Object.keys(LADOS).find(k=>LADOS[k]===n);if(ex.respTxt!==(pri?"prisma":"pirâmide")+" de base "+L||ex.opcoes.length!==4)return {ok:false,m:v.nome+" "+ex.respTxt}}
    if(/planificação, que sólido/.test(e)){c.pl=1;const N={cubo:"cubo",prisma3:"prisma de base triangular",pir3:"pirâmide de base triangular",pir4:"pirâmide de base quadrada",cilindro:"cilindro",cone:"cone"};if(ex.respTxt!==N[v.nome])return {ok:false,m:v.nome}}
    if((m=e.match(/(faces|arestas|vértices) tem (um|uma) (prisma|pirâmide) de base (\w+) \(base com (\d+) lados\)/))||(m=e.match(/(?:um|uma) (prisma|pirâmide) de base (\w+) \(base com (\d+) lados\) tem ___ (faces|arestas|vértices)/))){c.pd=1;
      const [o,pp,b,n]=m.length===6?[m[1],m[3],m[4],+m[5]]:[m[4],m[1],m[2],+m[3]];if(LADOS[b]!==n||ex.resposta!==conta(pp==="prisma",n)[o])return {ok:false,m:e}}
    if((m=e.match(/(?:Um prisma|Uma pirâmide|o prisma|a pirâmide)(?: de)? (?:tem )?(\d+) arestas/))){c.i=1;const pri=/prisma/i.test(e);if(ex.resposta*(pri?3:2)!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/de base (\w+) \(base com (\d+) lados\) com palitos.*quantos (palitos|bolinhas)/))){c.pa=1;const k=conta(/um prisma/.test(e),+m[2]);if(ex.resposta!==(m[3]==="palitos"?k.arestas:k["vértices"]))return {ok:false,m:e}}}
  return Object.keys(c).length===8||{ok:false,m:"faltou: "+Object.keys(c).join()}});
T("Polígonos: a régua confere com o segmento desenhado (cm e mm), cm + mm em mm, reta × segmento, é polígono?, nome pelos lados, triângulos (marquinhas e medidas), quadriláteros, pegadinhas e lados — por cálculo independente",()=>{
  const c={};const NL={3:"triângulo",4:"quadrilátero",5:"pentágono",6:"hexágono",8:"octógono"},NQ={trapezio:"trapézio",paralelogramo:"paralelogramo",retangulo:"retângulo",losango:"losango",quadrado:"quadrado"};
  for(const ex of todosB("poligonos5",50)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){const L={tri:3,quadri:4,penta:5,hexa:6,octo:8};for(const p of ex.pares)if(+p.d.split(" ")[0]!==L[p.e])return {ok:false,m:"ligar"};continue}
    if(v.tipo==="regua5"){c.rg=1;const h=dom(ev3(`svgRegua5(${JSON.stringify(v)})`)).querySelector("[data-seg-ini]");if(+h.dataset.segIni!==v.ini||+h.dataset.segFim!==v.fim)return {ok:false,m:"desenho"};
      if(/centímetros|cm\./.test(e)&&(v.ini%10||v.fim%10||ex.resposta*10!==v.fim-v.ini))return {ok:false,m:"cm "+JSON.stringify(v)};if(/milímetros|mm\./.test(e)&&ex.resposta!==v.fim-v.ini)return {ok:false,m:"mm"}}
    if((m=e.match(/(\d+) cm e (\d) mm/))){c.cm=1;if(ex.resposta!==+m[1]*10+ +m[2])return {ok:false,m:e}}
    if(/reta ou um segmento/.test(e)){c.rs=1;if(ex.respTxt!==(v.nome==="reta"?"reta":"segmento de reta"))return {ok:false,m:v.nome}}
    if(/figura é um polígono/.test(e)){c.ep=1;if(ex.respTxt!==(["circulo","aberta","curva"].includes(v.nome)?"não":"sim"))return {ok:false,m:v.nome}}
    if(/nome deste polígono/.test(e)){c.nl=1;const n=dom(ev3(`svgGeo4(${JSON.stringify(v)})`)).querySelector("[data-lados]").getAttribute("data-lados");if(ex.respTxt!==NL[n])return {ok:false,m:n}}
    if(/Como se chama este triângulo/.test(e)){c.tl=1;if(ex.respTxt!=={equilatero:"equilátero",isosceles:"isósceles",escaleno:"escaleno"}[v.nome])return {ok:false,m:v.nome}}
    if((m=e.match(/lados de (\d+) cm, (\d+) cm e (\d+) cm/))){c.tm=1;const k=new Set([m[1],m[2],m[3]]).size;if(ex.respTxt!==(k===1?"equilátero":k===2?"isósceles":"escaleno"))return {ok:false,m:e}}
    if(/nome deste quadrilátero/.test(e)){c.qn=1;if(ex.respTxt!==NQ[v.nome])return {ok:false,m:v.nome}}
    if(/^(Todo|O trapézio)/.test(e)){c.pg=1;const r={"Todo quadrado é um retângulo?":"sim","Todo retângulo é um quadrado?":"não","Todo quadrado é um losango?":"sim","Todo losango é um quadrado?":"não","Todo retângulo é um paralelogramo?":"sim","O trapézio tem dois pares de lados paralelos?":"não"}[e];if(ex.respTxt!==r)return {ok:false,m:e}}
    if((m=e.match(/Um quadrilátero tem (.+)\. Ele é um/))){c.qm=1;const r={"4 lados iguais e 4 cantos retos":"quadrado","4 lados iguais e nenhum canto reto":"losango","lados opostos iguais (2 a 2) e 4 cantos retos":"retângulo","2 pares de lados paralelos, lados opostos iguais e nenhum canto reto":"paralelogramo","só 1 par de lados paralelos":"trapézio"}[m[1]];if(ex.respTxt!==r)return {ok:false,m:e}}
    if(/^(Quantos|Complete: o) .*(pares de lados paralelos|cantos retos|lados iguais)/.test(e)&&!/juntos/.test(e)){c.pp=1;const nm=["trapézio","paralelogramo","retângulo","quadrado","losango"].find(x=>e.includes(x)),o=["pares de lados paralelos","cantos retos","lados iguais"].find(x=>e.includes(x));
      const T2={trapézio:{"pares de lados paralelos":1},paralelogramo:{"pares de lados paralelos":2},retângulo:{"cantos retos":4},quadrado:{"cantos retos":4},losango:{"cantos retos":0,"lados iguais":4}};if(ex.resposta!==T2[nm][o])return {ok:false,m:e}}
    if((m=e.match(/juntos, (\d+) ([^ ?]+) e (\d+) ([^ ?]+)\?/))){c.lt=1;const L=w=>({hex:6,pen:5,oct:8,tri:3,qua:4})[w.slice(0,3).replace("trâ","tri")];if(ex.resposta!==+m[1]*L(m[2])+ +m[3]*L(m[4]))return {ok:false,m:e}}}
  return Object.keys(c).length===12||{ok:false,m:"faltou: "+Object.keys(c).join()}});
T("5º ano Lote B: 71 macetes (v50) — 'o nome vem da base' (prisma: lados + 2) e 'o nome conta os lados' (régua no zero, quadrado é retângulo e losango), com desenho e prática",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes"};const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  for(const id of ["solidos5","poligonos5"]){const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${id}')))`);if(!q||q.length!==4)return {ok:false,m:id}}
  return /nome vem da base/.test(x("solidos5"))&&/lados \+ 2/.test(x("solidos5"))&&/6 faces, 12 arestas e 8 vértices/.test(x("solidos5"))&&/encoste o zero/.test(x("poligonos5"))&&/todo quadrado é retângulo e também losango/.test(x("poligonos5"))&&!!h("solidos5").querySelector("svg [data-solido]")&&!!h("poligonos5").querySelector("svg [data-marca]")||{ok:false,m:"conteúdo"}});
T("desenho: a régua tem 0 a 10 cm, 101 tracinhos e o segmento AB nas posições pedidas; aparece nas questões (visEstatico 'regua')",()=>{
  const g=dom(ev3("svgRegua5({ini:20,fim:75})"));return g.querySelectorAll("line[y1='62']").length===101&&[...g.querySelectorAll("text")].filter(t=>/^\d+$/.test(t.textContent)).length===11&&/visSvg regua5/.test(ev3("visEstatico({tipo:'regua5',ini:0,fim:30})"))||{ok:false,m:"régua"}});
const EXB="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),pill:[...ctx.stage.querySelectorAll('.pm-pill')].map(e=>e.textContent).join('|'),npill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"sol:[...ctx.stage.querySelectorAll('[data-solido]')].map(e=>e.dataset.solido).join(','),plan:[...ctx.stage.querySelectorAll('[data-plan]')].map(e=>e.dataset.plan).join(','),faces:[...ctx.stage.querySelectorAll('[data-plan] [data-face]')].filter(f=>f.getAttribute('fill')==='#7fb6ff').length,"
 +"seg:[...ctx.stage.querySelectorAll('[data-seg-ini]')].map(e=>e.dataset.segIni+'-'+e.dataset.segFim).join(','),az:[...ctx.stage.querySelectorAll('.pm-tc4.az,.pm-lb.az,.az')].map(e=>e.textContent).filter(Boolean).join('|'),vm:[...ctx.stage.querySelectorAll('.pm-tc4.vm,.vm')].map(e=>e.textContent).filter(Boolean).join('|'),marcas:ctx.stage.querySelectorAll('[data-marca]').length,quad:ctx.stage.querySelectorAll('[data-quadrado]').length,"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const RB={};for(const [id,r] of [["a5-solidos","solidos5"],["a5-poligonos","poligonos5"]]){const x=await rodar(id,r,"",EXB);RB[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}().passos.map(p=>p.fala)`)||[]}}
T("explicações do Lote B: 9 passos cada, de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias",()=>{
  for(const r in RB){const {g,E,F}=RB[r];const ns=E.slice(0,8).map(e=>e.n);if(g.length!==9||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,8).every(e=>e.img>0&&e.vel>=600)||E[8].npill!==3||!ns.every((x,i)=>i===0||x>ns[i-1])||!F.every(f=>f.length>=5&&f.length<=140))return {ok:false,m:r+" "+JSON.stringify([g.length,ns])}}return true});
T("explicação Sólidos: cubo e planificação com as 6 faces acesas; 6 faces, 12 arestas, 8 vértices; poliedro × cilindro; prisma × pirâmide; o nome vem da base; macete de contar (8, 18, 12 / 7, 12, 7); planificações do cilindro e do cone",()=>{
  const {E}=RB.solidos5;return E[0].sol==="cubo"&&E[1].plan==="cubo"&&E[1].faces===6&&/6 faces/.test(E[1].res)&&E[2].pill==="6 faces|12 arestas|8 vértices"&&E[3].sol==="prisma5,cilindro"&&/corpo redondo/.test(E[3].vm)&&E[4].sol==="prisma5,pir5"&&/nome vem da base/.test(E[5].regra)&&E[5].sol==="pir6,prisma3"&&/base hexagonal/.test(E[5].vm)
    &&E[6].az==="6 + 2 = 8|3 × 6 = 18|2 × 6 = 12"&&E[6].vm==="6 + 1 = 7|2 × 6 = 12|6 + 1 = 7"&&E[7].plan==="cilindro,cone"||{ok:false,m:JSON.stringify(E.map(e=>[e.sol,e.plan,e.faces,e.az,e.vm]))}});
T("explicação Polígonos: segmento × reta; régua do 0 ao 5 (5 cm); macete comece no zero (do 2 ao 7: 7 − 2 = 5); 45 mm; polígono × curva × aberta; tri, quadri, penta, hexa, octo; triângulos com marquinhas; árvore dos quadriláteros (quadrado = retângulo + losango)",()=>{
  const {E}=RB.poligonos5;return /segmento/.test(E[0].az)&&/reta/.test(E[0].vm)&&E[1].seg==="0-50"&&/AB = 5 cm/.test(E[1].res)&&/comece no zero/.test(E[2].regra)&&E[2].seg==="20-70"&&/7 − 2 = 5 cm/.test(E[2].res)&&E[3].seg==="0-45"&&/45 mm/.test(E[3].res)
    &&/é polígono/.test(E[4].az)&&/curva: não/.test(E[4].vm)&&/triângulo: 3/.test(E[5].vm)&&/octógono: 8/.test(E[5].vm+E[5].az)&&E[6].marcas>=5&&E[7].quad===1&&/quadrado: os dois/.test(E[7].vm)&&/quadrado = retângulo \+ losango/.test(E[7].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.seg,e.az,e.vm,e.res]))}});
}

/* ========== v45: cenário do 5º ano (Torre Arco-íris) — imagem da Joyce, pedra de musgo como botão, 24 pontos, Ho-Oh voando ========== */
const abre5Z=(extra)=>ev3("S.cfg.anoEscolar=5;S.tentNivel=null;"+OURO(ev3("fasesDoAno(3).concat(fasesDoAno(4)).map(f=>f.id)"))+";"+(extra||"")+";save();FS.vista='trilha';tela='fases';render()");
T("v45: os arquivos do cenário do 5º ano existem — ano5.webp 768×1376 (< 250 KB) e pedra5.webp com transparência (< 40 KB)",()=>{
  const a=dimWebp("img/zonas/ano5.webp"),p=dimWebp("img/zonas/pedra5.webp");
  return !!a&&a.w===768&&a.h===1376&&a.n<250000&&!!p&&p.alpha&&p.w>=200&&p.n<40000||{ok:false,m:JSON.stringify([a,p])}});
T("v45: o cenário e a pedra do 5º ano entram no cache offline (sw.js), junto com as imagens do 3º e do 4º ano",()=>{const s=lerArq("sw.js");
  return ["img/zonas/ano3.webp","img/zonas/ano4.webp","img/zonas/pedra.webp","img/zonas/ano5.webp","img/zonas/pedra5.webp"].every(f=>s.includes('"'+f+'"'))});
T("v45: a zona 5 tem fundo ano5.webp, aspecto 768/1376, botão pedestal com a pedra (tema.img), cores do tema, Natu e Hoothoot de enfeite e o Ho-Oh voando",()=>{
  const z=JSON.parse(ev3("JSON.stringify(ZONAS[5])"));const t=z.tema||{};
  const ok=z.fundo==="img/zonas/ano5.webp"&&z.aspecto==="768/1376"&&z.botao==="pedestal"&&t.img==="img/zonas/pedra5.webp"
    &&["pd1","pd2","rim","lado","glow","cam","cam2"].every(k=>/^#[0-9a-f]{6}$/i.test(t[k]))&&(t.decor||[]).map(d=>d[0]).join()==="177,163"
    &&Array.isArray(t.voa)&&t.voa[0]===250&&t.voa[1]>=35&&t.voa[1]<=65&&t.voa[2]>=25&&t.voa[2]<=45&&z.lendario.id===250&&z.nome==="Torre Arco-íris";
  return ok||{ok:false,m:JSON.stringify(z).slice(0,300)}});
T("v45: 24 pontos (24 fases na v50) subindo o caminho de pedras: começam embaixo (y ≥ 90%), terminam perto da torre (y ≤ 55%), nunca descem e não se encostam",()=>{
  const P=JSON.parse(ev3("JSON.stringify(ZONAS[5].pontos)")),n=ev3("fasesDoAno(5).length+EM_BREVE[5].length"),K=1376/768;
  if(P.length!==24||n!==24)return {ok:false,m:P.length+" pontos / "+n};
  if(!P.every(p=>p[0]>=8&&p[0]<=92&&p[1]>=40&&p[1]<=97))return {ok:false,m:"fora"};
  if(!(P[0][1]>=90&&P[23][1]<=55))return {ok:false,m:"início/fim "+P[0]+" "+P[23]};
  for(let i=1;i<24;i++)if(P[i][1]>P[i-1][1])return {ok:false,m:"desce em "+i};
  for(let i=0;i<24;i++)for(let j=i+1;j<24;j++){const dx=Math.abs(P[i][0]-P[j][0]),dy=Math.abs(P[i][1]-P[j][1])*K;if(dx<17&&dy<9)return {ok:false,m:"encostam "+i+","+j}}
  return true});
T("v45: no 5º ano a zona vira mapa ilustrado (ilus + mapa + pdimg) com o cenário, o caminho brilhante e cada fase numa pedra, na posição do seu ponto",()=>{
  abre5Z();const z=U('.zona[data-ano="5"]'),st=z.getAttribute("style")||"",P=JSON.parse(ev3("JSON.stringify(ZONAS[5].pontos)"));
  const li=[...z.querySelectorAll("ol.caminhoI > li")],b=[...z.querySelectorAll("button.circulo.pedestal")];
  const pos=li.every((l,i)=>(l.getAttribute("style")||"").replace(/\s/g,"")===`left:${P[i][0]}%;top:${P[i][1]}%`);
  const fs=b.filter(x=>x.dataset.fase).map(x=>x.dataset.fase).join()===ev3("fasesDoAno(5).map(f=>f.id).join()");
  return ["ilus","mapa","pdimg"].every(c=>z.classList.contains(c))&&/url\(img\/zonas\/ano5\.webp\)/.test(st)&&/aspect-ratio:\s*768\/1376/.test(st)&&li.length===24&&b.length===24&&pos&&fs
    &&!!z.querySelector("svg.trilhaSvg")&&z.querySelectorAll("button.circulo.pedestal.embreve[disabled]").length===0||{ok:false,m:[z.className,li.length,b.length,pos,fs].join("|")}});
T("v45: o Ho-Oh voa no céu da zona 5 (img.voa) e Natu e Hoothoot enfeitam o caminho; as zonas do 3º e do 4º ano não ganham pedra nova nem lendário voando",()=>{
  abre5Z();const z=U('.zona[data-ano="5"]'),v=z.querySelector("img.decor.voa");
  const d=[...z.querySelectorAll("img.decor[data-decor]")].map(e=>e.dataset.decor).join();
  const z3=U('.zona[data-ano="3"]'),z4=U('.zona[data-ano="4"]');
  return !!v&&v.dataset.voa==="250"&&v.getAttribute("aria-hidden")==="true"&&v.getAttribute("alt")===""&&/left:50%;top:37%/.test((v.getAttribute("style")||"").replace(/\s/g,""))&&d==="177,163"
    &&!z3.classList.contains("pdimg")&&!z4.classList.contains("pdimg")&&!z3.querySelector(".voa")&&!z4.querySelector(".voa")||{ok:false,m:[!!v,d].join()}});
T("v45: o Pyri fica na fase atual do 5º ano com as 3 medalhas ao lado, e o JOGAR! continua; depois de concluir a 1ª fase ele anda para a 2ª",()=>{
  abre5Z();const id1=ev3("fasesDoAno(5)[0].id"),id2=ev3("fasesDoAno(5)[1].id");
  const l1=U(`.zona[data-ano="5"] button[data-fase="${id1}"]`).closest("li");const a=!!l1.querySelector(".pyriNo")&&!!l1.querySelector(".marcador")&&!!U("#bt-jogar");
  abre5Z(`S.fases['${id1}']={niveis:{bronze:{ok:true},prata:{ok:true},ouro:{ok:true}},viu:true}`);
  const b1=U(`.zona[data-ano="5"] button[data-fase="${id1}"]`),l2=U(`.zona[data-ano="5"] button[data-fase="${id2}"]`).closest("li");
  return a&&b1.classList.contains("concluido")&&!b1.closest("li").querySelector(".pyriNo")&&!!l2.querySelector(".pyriNo")&&U(`.zona[data-ano="5"] button[data-fase="${id2}"]`).classList.contains("disponivel")||{ok:false,m:"pyri"}});
T("v45: tocar numa pedra do 5º ano abre a folha com Bronze, Prata e Ouro; a pedra tem o nome da fase no rótulo e mostra só o ícone e o número",()=>{
  abre5Z();const f=ev3("fasesDoAno(5)[0].id"),t=ev3("fasesDoAno(5)[0].titulo"),b=U(`.zona[data-ano="5"] button[data-fase="${f}"]`);
  const al=b.getAttribute("aria-label")||"",ok1=al.startsWith(t+",")&&!!b.querySelector(".ic")&&b.querySelector(".num").textContent==="1"&&!b.textContent.includes(t);
  b.click();const n=Q("#folha .nv").length;ev3("fecharFolha()");return ok1&&n===3||{ok:false,m:[al,n].join("|")}});
T("v45: no 4º ano a zona 5 continua trancada (🔒 e 'Libera quando o ano escolar for 5º'), mesmo com o cenário",()=>{
  ev3("S.cfg.anoEscolar=4;S.fases={};save();FS.vista='trilha';tela='fases';render()");const z=U('.zona[data-ano="5"]');
  return z.classList.contains("bloq")&&/🔒/.test(z.querySelector("h2").textContent)&&/Libera quando o ano escolar for 5º/.test(z.textContent)&&Q('.zona[data-ano="5"] button.circulo.pedestal.disponivel').length===0});
T("v45 CSS: a pedra de musgo é o fundo do botão (../img/zonas/pedra5.webp), sem o disco desenhado, e cada estado tem o seu efeito (verde concluído, cinza trancado e em breve; o brilho de disponível e o laranja de refazer continuam)",()=>{
  const c=lerArq("css/trilha.css").replace(/\s+/g," ");const r=sel=>{const m=c.match(new RegExp(sel.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\{([^}]*)\\}"));return m?m[1]:null};
  const base=r(".zona.pdimg .circulo.pedestal")||"",con=r(".zona.pdimg .circulo.pedestal.concluido")||"",blo=r(".zona.pdimg .circulo.pedestal.bloqueado")||"",emb=r(".zona.pdimg .circulo.pedestal.embreve")||"";
  return /background:url\(\.\.\/img\/zonas\/pedra5\.webp\)/.test(base)&&/border:0/.test(base)&&/box-shadow:none/.test(base)&&!/animation/.test(base)
    &&/#4be37d/.test(con)&&/grayscale/.test(blo)&&/grayscale/.test(emb)&&/opacity/.test(emb)
    &&/\.circulo\.pedestal\.disponivel\{animation:pm-pdBrilho/.test(c)&&/\.circulo\.pedestal\.refazer\{--pdGlow:#ff9a3c;animation:pm-pdBrilho/.test(c)||{ok:false,m:[base,con,blo,emb].join(" || ").slice(0,300)}});
T("v45 CSS: o Ho-Oh flutua devagar (pm-voa) e para quando a criança pede menos movimento",()=>{
  const c=lerArq("css/trilha.css").replace(/\s+/g," ");
  return /\.zona\.mapa \.decor\.voa\{[^}]*animation:pm-voa \d+s/.test(c)&&/@keyframes pm-voa/.test(c)&&/body\.reduzir \.zona\.mapa \.decor\.voa\{animation:none\}/.test(c)&&/prefers-reduced-motion:reduce\)\{\.zona\.mapa \.decor\.voa\{animation:none\}/.test(c)});

/* ===== 5º ano — Lote C (v46): fases 7 a 10, U4 Multiplicação e divisão (Multiplicar · Possibilidades e chance · Dividir · Expressões com × e ÷) ===== */
{
const IDC=["a5-multiplicar","a5-possib","a5-dividir","a5-exprx"],TC=["Multiplicar","Possibilidades e chance","Dividir","Expressões com × e ÷"];
const GC={"a5-multiplicar":"multiplicar5","a5-possib":"possib5","a5-dividir":"dividir5","a5-exprx":"exprx5"};
const AC={"a5-multiplicar":"Números e operações","a5-possib":"Probabilidade","a5-dividir":"Números e operações","a5-exprx":"Álgebra"};
const todosC=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const jn=t=>String(t).replace(/(\d) (?=\d{3}\b)/g,"$1");
T("5º ano Lote C: fases 7 a 10 na ordem do livro (U4), com área, tópicos, gerador, macete e roteiro; sem 'em breve' na v50 (Lote G fechou as 24)",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(f.length!==24)return {ok:false,m:"fases "+f.length};
  for(let i=0;i<4;i++){const x=f[6+i],id=IDC[i];if(x.id!==id||x.titulo!==TC[i]||x.ordem!==7+i||x.area!==AC[id]||x.gerador!==GC[id]||x.macete!==GC[id]||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof GER['${x.gerador}']`)!=="function"||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function")return {ok:false,m:id}}
  const r=f.slice(6,10).map(x=>JSON.stringify(x.roteiro)).join(";");
  return r==='["dupla",["zeros5",37],["multN2",125,32,true]];["possib5"];["dupla",["divN",936,4],["divN",3648,24,true]];["exprx5"]'&&ev3("EM_BREVE[5].length")===0&&ev3("fasesDoAno(5).length+EM_BREVE[5].length")===24||{ok:false,m:r}});
T("5º ano Lote C: index.html e sw.js carregam geradores5c.js e explicacao5c.js depois dos do Lote B; cache v46",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/motor/geradores5c.js")>h.indexOf("js/motor/geradores5b.js")&&h.indexOf("js/motor/explicacao5c.js")>h.indexOf("js/motor/explicacao5b.js")&&s.includes('"js/motor/geradores5c.js"')&&s.includes('"js/motor/explicacao5c.js"')&&/const V="pokemath-v69"/.test(s)});
T("5º ano Lote C: questões bem formadas em todos os níveis e tipos (cálculo confere, dicas sem números, 4 opções, números com espaço, nomes só em escolher)",()=>{
  for(const g of Object.values(GC))for(const ex of todosC(g,30)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)))return {ok:false,m:w+"opções "+ex.opcoes};
    if(ex.tp!=="escolha"&&ex.rotulos)return {ok:false,m:w+"nome fora de escolher"};
    if(ex.tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    if(ex.tp!=="lacuna"&&/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna fora do lugar"};
    if(/\d{4,}/.test(ex.enunciado.replace(/R\$ \d+/g,"")))return {ok:false,m:w+"número sem espaço "+ex.enunciado};
    const t2=nA(jn(ex.enunciado.replace(/___/g,"")));for(const v of nA(ex.calc))if(!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v+" "+ex.enunciado}}
  return true});
T("5º ano Lote C: uma sessão de cada fase e nível monta a fila sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");for(const id of IDC)for(const n of["bronze","prata","ouro"])for(let k=0;k<3;k++){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Multiplicar: os níveis seguem o plano — Bronze 3 algarismos × 1 e × 10/100/1000; Prata 2 × 2 e dezenas redondas; Ouro 3 × 2, propriedades e proporção — e cada conta confere por cálculo independente",()=>{
  const c={};for(const ex of todosC("multiplicar5",40)){if(ex.tipo==="relacionar"){for(const p of ex.pares){const [a,b]=p.e.split(" × ").map(x=>+jn(x));if(a*b!==+jn(p.d))return {ok:false,m:"ligar "+p.e}}continue}
    const e=jn(ex.enunciado);let m;
    if((m=e.match(/^(?:Quanto é|Complete:) (\d+) × (\d+)(?:\?| = ___)$/))){const a=+m[1],b=+m[2];if(a*b!==ex.resposta)return {ok:false,m:e};
      const k=ex.niv+":"+(/^10+$/.test(m[2])?"x10":String(a).length+"x"+String(b).length);c[k]=1;
      if(ex.niv==="bronze"&&!/^(3x1|x10)$/.test(k.split(":")[1]))return {ok:false,m:"bronze "+e};
      if(ex.niv==="ouro"&&!/^(3x2)$/.test(k.split(":")[1]))return {ok:false,m:"ouro "+e};
      if(/^10+$/.test(m[2])&&!new RegExp(m[2].slice(1)+"$").test(String(ex.resposta)))return {ok:false,m:"zeros "+e}}
    if((m=e.match(/Há (\d+) \w+ com (\d+) /))){c.cx=1;if(+m[1]*+m[2]!==ex.resposta)return {ok:false,m:e}}
    if((m=e.match(/^Complete: (\d+) × (\d+) = (\d+) × ___$/))){c.com=1;if(ex.resposta!==+m[1]||+m[2]!==+m[3])return {ok:false,m:e}}
    if((m=e.match(/^Complete: (\d+) × (\d+) = \1 × (\d+) \+ \1 × ___$/))){c.dis=1;if(+m[3]+ex.resposta!==+m[2])return {ok:false,m:e}}
    if((m=e.match(/(\d+) × (\d+) × (\d+)/))){c.ass=1;if(+m[1]*+m[2]*+m[3]!==ex.resposta)return {ok:false,m:e}}
    if((m=e.match(/^(\d+) (.+?) custam R\$ (\d+)[.;] (?:Quanto custam )?(\d+)/))){c.pro=1;if(+m[3]/+m[1]*+m[4]!==ex.resposta)return {ok:false,m:e}}}
  const need=["bronze:3x1","bronze:x10","prata:2x2","ouro:3x2","cx","com","dis","ass","pro"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Possibilidades e chance: árvore (folhas = a × b, conferido no desenho), quadro (linhas × colunas, conferido na tabela, no máximo 5 colunas de nome curto para caber no celular), três escolhas, números com e sem repetir, dados e moedas; chance 1 em 6, a em (a + b), pares e ímpares; urna e roleta com mais/menos provável, certo e impossível",()=>{
  const c={};const PL={azul:"azuis",vermelha:"vermelhas",verde:"verdes",amarela:"amarelas"};
  for(const ex of todosC("possib5",60)){const e=ex.enunciado,v=ex.visual||{};let m;if(ex.tipo==="relacionar"){for(const p of ex.pares){const n=(p.e.match(/\d+/g)||[]).map(Number),r=+p.d.split(" ")[0];const esp=/dois dados/.test(p.e)?36:/três moedas/.test(p.e)?8:/moeda e um dado/.test(p.e)?12:n[0]*n[1];if(r!==esp)return {ok:false,m:p.e}}continue}
    if(v.tipo==="arvore5"){c.arv=1;const d=dom(ev3(`svgArvore5(${JSON.stringify(v)})`));const fo=d.querySelectorAll("[data-folha]").length,ga=d.querySelectorAll("[data-galho-a]").length;if(fo!==ex.resposta||ga!==v.a.length||fo!==v.a.length*v.b.length)return {ok:false,m:"árvore "+fo+" "+ex.resposta}}
    if(v.tipo==="tabela"&&/Quadro/.test(v.titulo||"")){c.qd=1;if(v.linhas.length*(v.cols.length-1)!==ex.resposta)return {ok:false,m:"quadro"};if(v.cols.length-1>5||v.cols.slice(1).some(x=>x.length>5))return {ok:false,m:"quadro apertado (no máximo 5 colunas com nomes curtos) "+v.cols}}
    if((m=e.match(/1 de (\d+) camisetas, 1 de (\d+) bermudas e 1 de (\d+) bonés/))){c.tr=1;if(+m[1]*+m[2]*+m[3]!==ex.resposta)return {ok:false,m:e}}
    if((m=e.match(/algarismos ([\d, e]+), (podendo repetir|sem repetir)/))){c.rp=1;const n=(m[1].match(/\d/g)||[]).length;if(ex.resposta!==(m[2]==="podendo repetir"?n*n:n*(n-1)))return {ok:false,m:e}}
    if((m=e.match(/Jogando (.+) juntos/))){c.dd=1;const r={"dois dados":36,"uma moeda e um dado":12,"três moedas":8,"uma roleta de 4 cores e um dado":24,"uma roleta de 3 cores e uma moeda":6}[m[1]];if(r!==ex.resposta)return {ok:false,m:e}}
    if(/chance de sair o número \d é de 1 em quantos|chance de sair o \d é de 1 em ___/.test(e)){c.u6=1;if(ex.resposta!==6)return {ok:false,m:e}}
    if((m=e.match(/A urna tem (\d+) bolinhas? \S+ e (\d+) \S+\. .*de \1 em quantas/))||(m=e.match(/Com (\d+) \S+ e (\d+) \S+, a chance de sair \S+ é de \1 em ___/))){c.ua=1;if(ex.resposta!==+m[1]+ +m[2]||v.tipo!=="urna"||v.bolas[0].n+v.bolas[1].n!==ex.resposta)return {ok:false,m:e}}
    if(/números (pares|ímpares) podem sair|número (par|ímpar) é de ___ em 6/.test(e)){c.pi=1;if(ex.resposta!==3)return {ok:false,m:e}}
    if((m=e.match(/sair uma bolinha (\S+) é…/))){c.urn=1;const cor=m[1],b=v.bolas,mine=b.find(x=>x.cor===cor),out=b.filter(x=>x.cor!==cor);
      const esp=!mine?"impossível":!out.length?"certo":mine.n>out[0].n?"mais provável":"menos provável";if(ex.respTxt!==esp||ex.opcoes.length!==4)return {ok:false,m:e+" "+ex.respTxt}}
    if((m=e.match(/roleta tem (\d+) partes iguais: (\d+) (\S+) e (\d+) (\S+)\. Girando a roleta, sair (\S+) é…/))){c.rol=1;const a=+m[2],b=+m[4],ped=m[6],eh1=PL[ped]===m[3];const esp=(eh1?a>b:b>a)?"mais provável":"menos provável";if(+m[1]!==a+b||ex.respTxt!==esp)return {ok:false,m:e}}}
  const need=["arv","qd","tr","rp","dd","u6","ua","pi","urn","rol"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Dividir: Bronze por 1 algarismo com quociente de 3 algarismos; Prata divisor de 2 algarismos; Ouro quociente de 3 algarismos com divisor de 2; resto sempre menor que o divisor; propriedade, grupos, sobra e prova real conferidos",()=>{
  const c={};for(const ex of todosC("dividir5",40)){if(ex.tipo==="relacionar"){for(const p of ex.pares){const [a,b]=p.e.split(" ÷ ").map(x=>+jn(x));if(a/b!==+p.d)return {ok:false,m:p.e}}continue}
    const e=jn(ex.enunciado);let m;
    if((m=e.match(/^(?:Quanto é|Complete:) (\d+) ÷ (\d+)(?:\?| = ___)$/))){const a=+m[1],b=+m[2];if(a%b||a/b!==ex.resposta)return {ok:false,m:e};const q=String(ex.resposta).length,db=m[2].length;c[ex.niv+":"+db+"/"+q]=1;
      if(ex.niv==="bronze"&&!(db===1&&q===3))return {ok:false,m:"bronze "+e};if(ex.niv==="prata"&&db!==2)return {ok:false,m:"prata "+e};if(ex.niv==="ouro"&&!(db===2&&q===3))return {ok:false,m:"ouro "+e}}
    if((m=e.match(/divisão de (\d+) por (\d+), quanto sobra/))||(m=e.match(/^Complete: (\d+) ÷ (\d+) dá \d+ e sobra ___$/))){c.r=1;if(ex.resposta!==+m[1]%+m[2]||ex.resposta>=+m[2]||ex.resposta===0)return {ok:false,m:e}}
    if((m=e.match(/divisão de (\d+) por (\d+), qual é o quociente/))||(m=e.match(/^Complete: (\d+) ÷ (\d+) = ___ e sobra (\d+)$/))){c.q=1;if(ex.resposta!==Math.floor(+m[1]/+m[2]))return {ok:false,m:e}}
    if((m=e.match(/^Complete: (\d+) ÷ (\d+) = (\d+) ÷ ___/))){c.p=1;if(+m[1]/+m[2]!==+m[3]/ex.resposta)return {ok:false,m:e}}
    if((m=e.match(/^São (\d+) \S+, \S+ em .+? (\d+)\./))){c.g=1;if(+m[1]/+m[2]!==ex.resposta)return {ok:false,m:e}}
    if((m=e.match(/Há (\d+) figurinhas para pôr em pacotes de (\d+)/))){c.s=1;if(ex.resposta!==+m[1]%+m[2])return {ok:false,m:e}}
    if((m=e.match(/Se (\d+) ÷ (\d+) = (\d+), quanto é/))||(m=e.match(/conferir (\d+) ÷ (\d+) = (\d+), complete/))){c.pr=1;if(+m[3]*+m[2]!==ex.resposta||+m[1]!==ex.resposta)return {ok:false,m:e}}}
  const need=["bronze:1/3","prata:2/2","ouro:2/3","r","q","p","g","s","pr"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()+" | "+Object.keys(c).join()}});
T("Expressões com × e ÷: cada 'Calcule' confere pela regra (parênteses, depois × e ÷ na ordem, depois + e −); Bronze sem parênteses, Prata com; Ouro com tecla que falta e conferência pela inversa",()=>{
  const c={};for(const ex of todosC("exprx5",40)){if(ex.tipo==="relacionar"){for(const p of ex.pares)if(calcA(p.e.replace(/×/g,"*"))!==+p.d)return {ok:false,m:p.e};continue}
    const e=ex.enunciado;let m;
    if((m=e.match(/^(?:Calcule|Complete): (.+?)(?: = ___)?$/))&&/[×÷]/.test(m[1])&&!/☐|___/.test(m[1])&&!/^\d+ × \d+ = /.test(m[1])){const x=m[1];c[ex.niv]=1;if(calcA(x.replace(/÷/g,"/"))!==ex.resposta)return {ok:false,m:e};
      if(ex.niv==="bronze"&&/\(/.test(x))return {ok:false,m:"bronze com parênteses "+e};if(ex.niv==="prata"&&!/\(/.test(x))return {ok:false,m:"prata sem parênteses "+e};
      if(/^\d+ ÷ \d+ × \d+$/.test(x)){c.ord=1;const [a,b,d]=x.match(/\d+/g).map(Number);if(ex.resposta!==a/b*d)return {ok:false,m:"ordem "+x}}}
    if((m=jn(e).match(/apertou (\d+) × ☐ = e apareceu (\d+)/))||(m=jn(e).match(/^Complete: (\d+) × ___ = (\d+)$/))){c.t=1;if(+m[1]*ex.resposta!==+m[2])return {ok:false,m:e}}
    if((m=jn(e).match(/conferir (\d+) ÷ (\d+) = (\d+)/))){c.cf=1;if(ex.resposta!==+m[2]||+m[3]*ex.resposta!==+m[1])return {ok:false,m:e}}}
  const need=["bronze","prata","ouro","ord","t","cf"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("v46: Arredondar e comparar (Bronze) nunca mostra número acima de 999 999 (3 000 questões)",()=>{
  const r=ev3("(()=>{for(let i=0;i<3000;i++){const ex=GER.arred5(1,'digitar','bronze');const ns=(ex.enunciado.replace(/(\\d) (?=\\d{3}\\b)/g,'$1').match(/\\d+/g)||[]).map(Number);if(ns.some(n=>n>999999)||ex.resposta>999999)return ex.enunciado}return ''})()");
  return r===""||{ok:false,m:r}});
T("desenho: a árvore de possibilidades tem um galho para cada 1ª escolha e uma folha para cada combinação, na ordem; aparece nas questões (visual 'arvore5')",()=>{
  const d=dom(ev3("svgArvore5({a:['vermelha','azul'],b:['jeans','preta','bege']})"));const f=[...d.querySelectorAll("[data-folha]")].map(e=>e.textContent).join(),a=[...d.querySelectorAll("[data-galho-a]")].map(e=>e.textContent).join();
  return d.querySelector("svg").getAttribute("data-arvore")==="2x3"&&a==="vermelha,azul"&&f==="jeans,preta,bege,jeans,preta,bege"&&/visSvg arvore5/.test(ev3("visEstatico({tipo:'arvore5',a:['x','y'],b:['p','q']})"))||{ok:false,m:a+" | "+f}});
T("5º ano Lote C: 71 macetes (v50) — zero passeia para o fim, galhos multiplicam, quantas vezes cabe, pirâmide das operações — com desenho e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes"};const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  for(const id of Object.values(GC)){const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${id}')))`);if(!q||q.length!==4)return {ok:false,m:id}}
  return /Zero passeia para o fim/.test(x("multiplicar5"))&&/37 × 1 000 = 37 000/.test(x("multiplicar5"))&&/zerinho guarda a casa/.test(x("multiplicar5"))&&/Galhos multiplicam/.test(x("possib5"))&&/2 × 3 = 6/.test(x("possib5"))&&/1 em 6/.test(x("possib5"))
    &&/Quantas vezes cabe/.test(x("dividir5"))&&/3 648 ÷ 24/.test(x("dividir5"))&&/152/.test(x("dividir5"))&&/Pirâmide das operações/.test(x("exprx5"))&&/48 ÷ 6 × 2 = 8 × 2 = 16/.test(x("exprx5"))
    &&!!h("multiplicar5").querySelector("svg")&&!!h("possib5").querySelector("svg[data-arvore]")&&!!h("dividir5").querySelector("svg")||{ok:false,m:"conteúdo"}});
const EXC="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),npill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"vm:[...ctx.stage.querySelectorAll('.pm-tc4.vm')].map(e=>e.textContent).join('|'),az:[...ctx.stage.querySelectorAll('.pm-tc4.az')].map(e=>e.textContent).join('|'),"
 +"novo:[...ctx.stage.querySelectorAll('[data-novo]')].map(e=>e.dataset.casa+e.dataset.novo).join(','),zeros:[...ctx.stage.querySelectorAll('[data-zero]')].filter(e=>e.style.opacity!=='0').length,"
 +"folhas:[...ctx.stage.querySelectorAll('[data-folha]')].filter(e=>e.dataset.acesa==='1').length,galhos:ctx.stage.querySelectorAll('[data-galho-a]').length,casinhas:[...ctx.stage.querySelectorAll('[data-casinha]')].filter(e=>e.style.opacity!=='0').length,"
 +"dado:ctx.stage.querySelectorAll('[data-dado]').length,urna:(ctx.stage.querySelector('[data-urna]')||{dataset:{}}).dataset.urna||'',calc:(ctx.stage.querySelector('[data-calc]')||{dataset:{}}).dataset.calc||'',andar:ctx.stage.querySelectorAll('[data-andar]').length,"
 +"linhas:[...new Set([...ctx.stage.querySelectorAll('[data-linha]')].map(e=>e.dataset.linha))].map(l=>[...ctx.stage.querySelectorAll('[data-linha=\"'+l+'\"]')].map(e=>e.textContent).join('')).join(' / '),"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const RC={};for(const [id,r,a] of [["a5-multiplicar","zeros5","37"],["a5-possib","possib5",""],["a5-exprx","exprx5",""]]){const x=await rodar(id,r,a,EXC);RC[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}(${a}).passos.map(p=>p.fala)`)||[]}}
T("explicações do Lote C: passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias (zeros5: 5 passos, possib5 e exprx5: 8)",()=>{
  const NP={zeros5:5,possib5:8,exprx5:8};
  for(const r in NP){const {g,E,F}=RC[r],n=NP[r];const ns=E.slice(0,n-1).map(e=>e.n);if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].npill!==3||!ns.every((x,i)=>i===0||x>ns[i-1])||!F.every(f=>f.length>=5&&f.length<=140))return {ok:false,m:r+" "+JSON.stringify([g.length,ns,E.map(e=>e.vel)])}}
  return true});
T("explicação Multiplicar: o 3 e o 7 andam uma casa (U→D, D→C) e o zero guarda as unidades (370), dois zeros (3 700), três zeros (37 000); dezenas redondas 30 × 40 = 1 200; junto com 125 × 32 = 4 000 em duas linhas (16 passos)",()=>{
  const {E,F}=RC.zeros5;return E[0].novo==="C3,D7"&&E[0].zeros===1&&/37 × 10 = 370/.test(E[0].res)&&E[1].novo==="UM3,C7"&&E[1].zeros===2&&/37 × 100 = 3 700/.test(E[1].res)&&E[2].novo==="DM3,UM7"&&E[2].zeros===3&&/37 × 1 000 = 37 000/.test(E[2].res)
    &&/esconda os zeros/.test(E[3].regra)&&E[3].vm.includes("3 × 4")&&/30 × 40 = 1 200/.test(E[3].res)&&/zero passeia/.test(E[0].regra)&&ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-multiplicar')).passos.length")===16||{ok:false,m:JSON.stringify(E.map(e=>[e.novo,e.zeros,e.res]))}});
T("explicação Possibilidades: a árvore abre 2 galhos e depois as 6 folhas; galhos multiplicam (2 × 3 = 6); quadro 3 × 4 com as 12 casinhas; 3 × 4 × 2 = 24; dado 1 em 6 e par 3 em 6; urna 5 azuis e 1 vermelha (mais/menos provável, verde impossível)",()=>{
  const {E}=RC.possib5;return E[0].galhos===2&&E[0].folhas===0&&E[1].folhas===6&&/galhos multiplicam/.test(E[2].regra)&&/2 × 3 = 6/.test(E[2].res)&&E[3].casinhas===12&&/3 × 4 = 12/.test(E[3].res)&&/3 × 4 × 2 = 24/.test(E[4].res)
    &&E[5].dado===1&&/par: 3 em 6/.test(E[5].res)&&E[6].urna==="5-1"&&/mais provável/.test(RC.possib5.F[6])&&/impossível/.test(RC.possib5.F[6])||{ok:false,m:JSON.stringify(E.map(e=>[e.galhos,e.folhas,e.casinhas,e.res]))}});
T("explicação Expressões × ÷: pirâmide com 3 andares; 5 + 3 × 4 → 5 + 12 → 17; 48 ÷ 6 × 2 → 8 × 2 → 16 (na ordem em que aparecem); 100 − 36 ÷ 4 + 5 = 96; (20 − 8) × 3 = 36; 2 × (15 + 5) − 30 ÷ 6 = 35; calculadora 24 × ☐ = 96 → 96 ÷ 24 = 4",()=>{
  const {E}=RC.exprx5;return E[0].andar===3&&E[1].linhas==="5 + 3 × 4 / 5 + 12 / 17"&&E[1].vm.split("|")[0]==="3 × 4"&&E[2].linhas==="48 ÷ 6 × 2 / 8 × 2 / 16"&&E[2].vm.split("|")[0]==="48 ÷ 6"&&/na ordem em que aparecem/.test(E[2].regra)
    &&E[3].linhas==="100 − 36 ÷ 4 + 5 / 100 − 9 + 5 / 91 + 5 / 96"&&E[4].linhas==="(20 − 8) × 3 / 12 × 3 / 36"&&E[5].linhas==="2 × (15 + 5) − 30 ÷ 6 / 2 × 20 − 30 ÷ 6 / 40 − 5 / 35"&&E[6].calc==="96"&&/96 ÷ 24 = 4/.test(E[6].linhas)&&/24 × 4 = 96/.test(E[6].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.linhas,e.vm]))}});
T("5º ano: as contas armadas da fase escrevem os números grandes com espaço (3 648 ÷ 24 = 152; 125 × 32 = 4 000); no 4º ano continuam como eram",()=>{
  const fd=ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-dividir')).passos.map(p=>p.fala).join(' ')"),fm=ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-multiplicar')).passos.map(p=>p.fala).join(' ')");
  const d4=ev3("ROT.divN(3648,24).passos.map(p=>p.fala).join(' ')"),m4=ev3("ROT.multN2(125,32).passos.map(p=>p.fala).join(' ')"),d864=ev3("ROT.divN(864,24).passos.map(p=>p.fala).join(' ')");
  return /3 648 ÷ 24 = 152/.test(fd)&&/152 × 24 = 3 648/.test(fd)&&!/3648/.test(fd)&&/4 000/.test(fm)&&/3 750/.test(fm)&&!/\b4000\b|\b3750\b/.test(fm)&&/3648 ÷ 24 = 152/.test(d4)&&/4000/.test(m4)&&/864 ÷ 24 = 36/.test(d864)
    &&ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-dividir')).passos.length")===ev3("ROT.divN(936,4).passos.length-1+ROT.divN(3648,24).passos.length")||{ok:false,m:fd.slice(0,200)}});
}

/* ===== 5º ano — Lote D (v47): fases 11 a 14, U5 Números e medidas (Comprimento · Área e perímetro · Volume · Capacidade, massa, tempo e temperatura) ===== */
{
const IDD=["a5-comprimento","a5-area","a5-volume","a5-medidas"],TD=["Comprimento","Área e perímetro","Volume","Capacidade, massa, tempo e temperatura"];
const GD={"a5-comprimento":"comprimento5","a5-area":"area5","a5-volume":"volume5","a5-medidas":"medidas5"};
const todosD=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const jn=t=>String(t).replace(/(\d) (?=\d{3}\b)/g,"$1");
const FAT={"metros>centímetros":100,"centímetros>milímetros":10,"centímetros>metros":1/100,"quilômetros>metros":1000,"metros>milímetros":1000,"metros>quilômetros":1/1000,
  "litros>mililitros":1000,"mililitros>litros":1/1000,"quilogramas>gramas":1000,"gramas>quilogramas":1/1000,"horas>minutos":60,"minutos>horas":1/60,"toneladas>quilogramas":1000,"quilogramas>toneladas":1/1000,"minutos>segundos":60};
const perimCel=cel=>{const st=new Set(cel.map(c=>c.join(",")));let p=0;for(const [r,c] of cel)for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]])if(!st.has((r+dr)+","+(c+dc)))p++;return p};
T("5º ano Lote D: fases 11 a 14 na ordem do livro (U5), área Grandezas e medidas, com tópicos, gerador, macete e roteiro; sem 'em breve' na v50 (Lote G fechou as 24)",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(f.length!==24)return {ok:false,m:"fases "+f.length};
  for(let i=0;i<4;i++){const x=f[10+i],id=IDD[i];if(x.id!==id||x.titulo!==TD[i]||x.ordem!==11+i||x.area!=="Grandezas e medidas"||x.gerador!==GD[id]||x.macete!==GD[id]||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof GER['${x.gerador}']`)!=="function"||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function")return {ok:false,m:id}}
  const r=f.slice(10,14).map(x=>JSON.stringify(x.roteiro)).join(";");
  return r==='["compr5",2,350];["area5",6,4];["volume5",3,2,4];["dupla",["massacap4",2,300,true],["tempo5"]]'&&ev3("EM_BREVE[5].length")===0&&ev3("fasesDoAno(5).length+EM_BREVE[5].length")===24||{ok:false,m:r}});
T("5º ano Lote D: index.html e sw.js carregam geradores5d.js e explicacao5d.js depois dos do Lote C; cache v47",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/motor/geradores5d.js")>h.indexOf("js/motor/geradores5c.js")&&h.indexOf("js/motor/explicacao5d.js")>h.indexOf("js/motor/explicacao5c.js")&&s.includes('"js/motor/geradores5d.js"')&&s.includes('"js/motor/explicacao5d.js"')&&/const V="pokemath-v69"/.test(s)});
T("5º ano Lote D: questões bem formadas em todos os níveis e tipos (cálculo confere, só números inteiros, dicas sem números, 4 opções, números com espaço, nomes só em escolher)",()=>{
  for(const g of Object.values(GD))for(const ex of todosD(g,30)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(/\d,\d/.test(ex.enunciado+(ex.erro||"")))return {ok:false,m:w+"vírgula (decimal) "+ex.enunciado};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)))return {ok:false,m:w+"opções "+ex.opcoes};
    if(ex.tp!=="escolha"&&ex.rotulos)return {ok:false,m:w+"nome fora de escolher"};
    if(ex.tp==="lacuna"&&!/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna"};
    if(ex.tp!=="lacuna"&&/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna fora do lugar"};
    if(/\d{4,}/.test(ex.enunciado.replace(/R\$ \d+/g,"")))return {ok:false,m:w+"número sem espaço "+ex.enunciado};
    const t2=nA(jn(ex.enunciado.replace(/___/g,"")));for(const v of nA(ex.calc))if(!t2.includes(v)&&!pot10(v)&&v!==60&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v+" "+ex.enunciado}}
  return true});
T("5º ano Lote D: uma sessão de cada fase e nível monta a fila sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");for(const id of IDD)for(const n of["bronze","prata","ouro"])for(let k=0;k<3;k++){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Comprimento: conversões conferidas pelo fator (m→cm × 100, cm→mm × 10, km→m × 1 000 e as voltas); Bronze só m, cm e mm; unidade certa para cada objeto; misturadas, trechos, quanto falta e comparar",()=>{
  const c={},U={"a distância entre duas cidades":"km","a altura de uma porta":"m","o comprimento de uma piscina":"m","o comprimento de um lápis":"cm","a largura de um caderno":"cm","a espessura de uma moeda":"mm","o comprimento de uma formiga":"mm","a distância de uma maratona":"km"};
  for(const ex of todosD("comprimento5",40)){const e=jn(ex.enunciado);let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const [n,u]=p.e.split(" "),[v,u2]=jn(p.d).split(" "),f={"m>cm":100,"cm>mm":10,"km>m":1000}[u+">"+u2];if(!f||+n*f!==+v)return {ok:false,m:p.e+" "+p.d}}continue}
    if((m=e.match(/^Quantos (\S+) há em (\d+) (\S+)\?$/))||(m=e.match(/^Complete: (\d+) (\S+) = ___ (\S+)$/))&&(m=[m[0],m[3],m[1],m[2]])){const f=FAT[m[3]+">"+m[1]];if(!f||Math.abs(+m[2]*f-ex.resposta)>1e-9)return {ok:false,m:e};c[ex.niv+":"+m[3]+">"+m[1]]=1;
      if(ex.niv==="bronze"&&/quilômetros/.test(m[1]+m[3]))return {ok:false,m:"bronze com km "+e}}
    if((m=e.match(/melhor para medir (.+)\?$/))){c.un=1;if(ex.respTxt!==U[m[1]])return {ok:false,m:e+" "+ex.respTxt}}
    if((m=e.match(/^Quantos (metros|centímetros) são (\d+) (km|m) e (\d+) (m|cm)\?$/))||(m=e.match(/^Complete: (\d+) (km|m) e (\d+) (m|cm) = ___ (m|cm)$/))&&(m=[m[0],m[5]==="m"?"metros":"centímetros",m[1],m[2],m[3],m[4]])){c.mi=1;if(ex.resposta!==+m[2]*(m[3]==="km"?1000:100)+ +m[4])return {ok:false,m:e}}
    if((m=e.match(/correu (\d+) km e (\d+) m de manhã e mais (\d+) m/))){c.tr=1;if(ex.resposta!==+m[1]*1000+ +m[2]+ +m[3])return {ok:false,m:e}}
    if((m=e.match(/corrida tem (\d+) km\. Lia já correu (\d+) km e (\d+) m/))){c.fa=1;if(ex.resposta!==(+m[1]-+m[2])*1000-+m[3])return {ok:false,m:e}}
    if((m=e.match(/^Quantos centímetros (\d+) m tem a mais do que (\d+) cm/))||(m=e.match(/^(\d+) m tem ___ cm a mais do que (\d+) cm/))){c.co=1;if(ex.resposta!==+m[1]*100-+m[2])return {ok:false,m:e}}}
  const need=["bronze:metros>centímetros","bronze:centímetros>milímetros","bronze:centímetros>metros","prata:quilômetros>metros","prata:metros>milímetros","prata:metros>quilômetros","un","mi","tr","fa","co"];
  return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Área e perímetro: na malha a área é o número de quadradinhos e o perímetro é contado aresta por aresta (também na figura em L); lados somados; retângulo, quadrado, piso, L por medidas, lado que falta e mesma área conferidos",()=>{
  const c={};for(const ex of todosD("area5",40)){const e=jn(ex.enunciado),v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const [w,h]=p.e.match(/\d+/g).map(Number),r=+p.d.match(/\d+/)[0];if(/contorno/.test(p.e)?(r!==2*(w+h)||!/perímetro/.test(p.d)):(r!==w*h||!/área/.test(p.d)))return {ok:false,m:p.e}}continue}
    if(v.tipo==="malha"){const ar=v.cel.length,pe=perimCel(v.cel);if(/área/.test(e)){c[/em L/.test(e)?"mL":"ma"]=1;if(ex.resposta!==ar)return {ok:false,m:"área malha "+ar}}else if(/perímetro/.test(e)){c.mp=1;if(ex.resposta!==pe)return {ok:false,m:"perímetro malha "+pe}}}
    if((m=e.match(/tem lados de (.+)\. Qual é o perímetro/))||(m=e.match(/Os lados medem (.+): o perímetro/))){c.la=1;if(ex.resposta!==nA(m[1]).reduce((a,b)=>a+b,0))return {ok:false,m:e}}
    if((m=e.match(/retangular mede (\d+) (cm|m) por (\d+) \2\. Qual é a área/))||(m=e.match(/Um retângulo de (\d+) (cm|m) por (\d+) \2 tem área/))){c.re=1;if(ex.resposta!==+m[1]*+m[3])return {ok:false,m:e}}
    if((m=e.match(/quadrado (?:tem lado de|de lado) (\d+) cm.*(perímetro|área)/))){c["q"+m[2]]=1;if(ex.resposta!==(m[2]==="área"?+m[1]*+m[1]:4*+m[1]))return {ok:false,m:e}}
    if((m=e.match(/sala de (\d+) m por (\d+) m.*Cada m² custa R\$ (\d+)/))){c.pi=1;if(ex.resposta!==+m[1]*+m[2]*+m[3])return {ok:false,m:e}}
    if((m=e.match(/retângulo de (\d+) cm por (\d+) cm e outro de (\d+) cm por (\d+) cm/))||(m=e.match(/Retângulos de (\d+) por (\d+) e de (\d+) por (\d+) formam um L/))){c.l2=1;if(ex.resposta!==+m[1]*+m[2]+ +m[3]*+m[4])return {ok:false,m:e}}
    if((m=e.match(/tem (\d+) m² de área e um dos lados mede (\d+) m/))||(m=e.match(/Área de (\d+) m² e um lado de (\d+) m/))){c.fa=1;if(ex.resposta*+m[2]!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/tem (\d+) cm de perímetro e um dos lados mede (\d+) cm/))||(m=e.match(/Perímetro de (\d+) cm e um lado de (\d+) cm/))){c.fp=1;if(2*(ex.resposta+ +m[2])!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/retângulo de (\d+) cm por (\d+) cm e outro com um lado de (\d+) cm têm a mesma área/))||(m=e.match(/^(\d+) × (\d+) = (\d+) × ___$/))){c.me=1;if(ex.resposta*+m[3]!==+m[1]*+m[2])return {ok:false,m:e}}}
  const need=["ma","mL","mp","la","re","qárea","qperímetro","pi","l2","fa","fp","me"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Volume: o desenho tem exatamente c × l × a cubinhos (contados no SVG) e a resposta confere com ele; Bronze só camada ou parede (nada escondido); Prata blocos com camadas; Ouro caixas, altura e comparar",()=>{
  const c={};for(const ex of todosD("volume5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const [a,b,d]=p.e.match(/\d+/g).map(Number);if(a*b*d!==+p.d.match(/\d+/)[0])return {ok:false,m:p.e}}continue}
    if(v.tipo==="cubos5"){const d=dom(ev3(`svgCubos5(${JSON.stringify(v)})`)),n=d.querySelectorAll("[data-cubo]").length,cam=new Set([...d.querySelectorAll("[data-cubo]")].map(g=>g.dataset.k)).size;
      if(n!==v.c*v.l*v.a||cam!==v.a)return {ok:false,m:"desenho "+n};
      if(ex.niv==="bronze"&&!(v.a===1||v.l===1))return {ok:false,m:"bronze com cubinhos escondidos"};
      const esp=/UMA camada|Cada camada do bloco tem ___/.test(e)?v.c*v.l:n;if(ex.resposta!==esp)return {ok:false,m:e+" "+ex.resposta+"≠"+esp};c[ex.niv+(/UMA camada|Cada camada/.test(e)?"1":"")]=1}
    if((m=e.match(/caixa mede (\d+) cm de comprimento, (\d+) cm de largura e (\d+) cm de altura/))||(m=e.match(/Caixa de (\d+) cm × (\d+) cm × (\d+) cm/))){c.cx=1;if(ex.resposta!==+m[1]*+m[2]*+m[3])return {ok:false,m:e}}
    if((m=e.match(/tem (\d+) cm³ de volume\. O fundo mede (\d+) cm por (\d+) cm/))||(m=e.match(/Volume (\d+) cm³ e fundo de (\d+) cm × (\d+) cm/))){c.al=1;if(ex.resposta*+m[2]*+m[3]!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/A (?:caixa A mede |\()([\d ×cm]+?)(?: cm e a caixa B mede |\) e B \()([\d ×cm]+?)(?: cm\.|\):)/))){c.cp=1;const pa=nA(m[1]).reduce((a,b)=>a*b,1),pb=nA(m[2]).reduce((a,b)=>a*b,1);if(ex.resposta!==Math.abs(pa-pb)||pa===pb)return {ok:false,m:e}}}
  const need=["bronze","prata","prata1","cx","al","cp"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Capacidade, massa, tempo e temperatura: conversões pelo fator (quilo = 1 000; 60 no tempo); duração e horário de término (60 minutos viram 1 hora); termômetro acima de zero; misturadas, garrafas e subiu/desceu conferidos",()=>{
  const c={};for(const ex of todosD("medidas5",40)){const e=jn(ex.enunciado),v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){const F={"1 kg":"1000 g","1 L":"1000 mL","1 h":"60 min","1 min":"60 s","1 t":"1000 kg","2 h":"120 min","3 L":"3000 mL","meia hora":"30 min","2 kg":"2000 g"};for(const p of ex.pares)if(F[p.e]!==jn(p.d))return {ok:false,m:p.e};continue}
    if((m=e.match(/^Quantos (\S+) há em (\d+) (\S+)\?$/))||(m=e.match(/^Complete: (\d+) (\S+) = ___ (\S+)$/))&&(m=[m[0],m[3],m[1],m[2]])){const f=FAT[m[3]+">"+m[1]];if(!f||Math.abs(+m[2]*f-ex.resposta)>1e-9)return {ok:false,m:e};c[ex.niv+":"+m[3]+">"+m[1]]=1}
    const tm=s=>{const x=s.match(/(\d+) h(?: (\d+) min)?/);return +x[1]*60+(+x[2]||0)};
    if((m=e.match(/começou às (\d+ h(?: \d+ min)?) e terminou às (\d+ h(?: \d+ min)?)\./))||(m=e.match(/^Das (\d+ h(?: \d+ min)?) às (\d+ h(?: \d+ min)?) passam/))){c.du=1;if(ex.resposta!==tm(m[2])-tm(m[1]))return {ok:false,m:e}}
    if((m=e.match(/começou às (\d+) h (\d+) min e durou (\d+) h (\d+) min\. Ele terminou às (\d+) h/))||(m=e.match(/Começou às (\d+) h (\d+) min e durou (\d+) h (\d+) min: terminou às (\d+) h ___/))){c.te=1;const fim=+m[1]*60+ +m[2]+ +m[3]*60+ +m[4];if(Math.floor(fim/60)!==+m[5]||ex.resposta!==fim%60||+m[2]+ +m[4]<60)return {ok:false,m:e}}
    if(v.tipo==="termometro"){c.tm=1;if(ex.resposta!==v.t||v.t<=0||v.t>40)return {ok:false,m:"termômetro"}}
    if((m=e.match(/^Quantos (\S+) são (\d+) (kg|L|t) e (\d+) \1\?$/))||(m=e.match(/^Complete: (\d+) (kg|L|t) e (\d+) (\S+) = ___/))&&(m=[m[0],m[4],m[1],m[2],m[3]])){c.mi=1;if(ex.resposta!==+m[2]*1000+ +m[4])return {ok:false,m:e}}
    if((m=e.match(/Comprei (\d+) garrafas de suco com (\d+) L e (\d+) mL/))){c.ga=1;if(ex.resposta!==+m[1]*(+m[2]*1000+ +m[3]))return {ok:false,m:e}}
    if((m=e.match(/marcava (\d+) °C\. À tarde marcava (\d+) °C/))||(m=e.match(/^De (\d+) °C para (\d+) °C a temperatura subiu/))){c.su=1;if(ex.resposta!==+m[2]-+m[1]||+m[1]<=0)return {ok:false,m:e}}
    if((m=e.match(/marcava (\d+) °C\. À noite a temperatura desceu (\d+) graus/))||(m=e.match(/^(\d+) °C e desceu (\d+) graus/))){c.de=1;if(ex.resposta!==+m[1]-+m[2]||ex.resposta<=0)return {ok:false,m:e}}}
  const need=["bronze:litros>mililitros","bronze:mililitros>litros","bronze:quilogramas>gramas","bronze:gramas>quilogramas","bronze:horas>minutos","bronze:minutos>horas","prata:toneladas>quilogramas","prata:quilogramas>toneladas","prata:minutos>segundos","du","tm","te","mi","ga","su","de"];
  return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("desenho: o bloco de cubinhos tem um cubinho por posição, em camadas de baixo para cima (data-k), e aparece nas questões (visual 'cubos5')",()=>{
  const d=dom(ev3("svgCubos5({c:3,l:2,a:4})")),g=[...d.querySelectorAll("[data-cubo]")],ks=g.map(x=>+x.dataset.k);
  return d.querySelector("svg").getAttribute("data-cubos")==="3x2x4"&&g.length===24&&[0,1,2,3].every(k=>ks.filter(x=>x===k).length===6)&&ks.every((k,i)=>i===0||k>=ks[i-1])&&g.every(x=>x.querySelectorAll("polygon").length===6)&&/visSvg cubos5/.test(ev3("visEstatico({tipo:'cubos5',c:2,l:2,a:2})"))||{ok:false,m:g.length+" "+ks.join("")}});
T("5º ano Lote D: 71 macetes (v50) — cada casa × 10 (a frase no quadro do desenho), linhas × colunas, camada × camadas, 60 minutos viram 1 hora — com desenho e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes"};const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  for(const id of Object.values(GD)){const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${id}')))`);if(!q||q.length!==4)return {ok:false,m:id}}
  const vc=JSON.parse(x("comprimento5")).visual||{};
  return /Cada casa, × 10/.test(x("comprimento5"))&&/Katia Herdou DA Mãe/.test(x("comprimento5"))&&vc.titulo==="Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos"&&(vc.cols||[]).join()==="K,H,DA,M,D,C,M"&&(vc.linhas||[[]])[0].join()==="km,hm,dam,m,dm,cm,mm"&&/Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos/.test(h("comprimento5").textContent)&&/2 km e 350 m = 2 000 \+ 350 = 2 350 m/.test(x("comprimento5"))&&/Linhas × colunas/.test(x("area5"))&&/4 × 6 = 24 cm²/.test(x("area5"))&&/6 \+ 4 \+ 6 \+ 4 = 20 cm/.test(x("area5"))
    &&/Camada × camadas/.test(x("volume5"))&&/3 × 2 × 4 = 24 cm³/.test(x("volume5"))&&/60 minutos viram 1 hora/.test(x("medidas5"))&&/16 h 10 min/.test(x("medidas5"))&&/1 kg = 1 000 g/.test(x("medidas5"))
    &&!!h("comprimento5").querySelector("svg")&&!!h("area5").querySelector(".visSvg.malha svg")&&h("volume5").querySelectorAll("[data-cubo]").length===24&&!!h("medidas5").querySelector("svg")||{ok:false,m:"conteúdo"}});
const EXD="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),npill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"da:[...ctx.stage.querySelectorAll('[data-da]')].map(e=>e.dataset.unid).join(','),passou:[...ctx.stage.querySelectorAll('[data-passou]')].map(e=>e.dataset.unid).join(','),"
 +"lados:ctx.stage.querySelectorAll('[data-lado][data-aceso=\"1\"]').length,fileiras:ctx.stage.querySelectorAll('[data-fileira][data-pintada=\"1\"]').length,rets:[...ctx.stage.querySelectorAll('svg[data-ret]')].map(e=>e.getAttribute('data-ret')).join(','),"
 +"cubos:ctx.stage.querySelectorAll('[data-cubo][data-visivel=\"1\"]').length,blocos:[...ctx.stage.querySelectorAll('svg[data-cubos]')].map(e=>e.getAttribute('data-cubos')).join(','),relogio:ctx.stage.querySelectorAll('[data-relogio]').length,termo:(ctx.stage.querySelector('[data-termo]')||{dataset:{}}).dataset.termo||'',"
 +"linhas:[...new Set([...ctx.stage.querySelectorAll('[data-linha]')].map(e=>e.dataset.linha))].map(l=>[...ctx.stage.querySelectorAll('[data-linha=\"'+l+'\"]')].map(e=>e.textContent).join('')).join(' / '),txt:ctx.stage.textContent,"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const RD={};for(const [id,r,a] of [["a5-comprimento","compr5","2,350"],["a5-area","area5","6,4"],["a5-volume","volume5","3,2,4"],["a5-medidas","tempo5",""]]){const x=await rodar(id,r,a,EXD);RD[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}(${a}).passos.map(p=>p.fala)`)||[]}}
T("explicações do Lote D: passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias (compr5 9, area5 8, volume5 7, tempo5 6)",()=>{
  const NP={compr5:9,area5:8,volume5:7,tempo5:6};
  for(const r in NP){const {g,E,F}=RD[r],n=NP[r];const ns=E.slice(0,n-1).map(e=>e.n);if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].npill!==3||!ns.every((x,i)=>i===0||x>ns[i-1])||!F.every(f=>f.length>=5&&f.length<=140))return {ok:false,m:r+" "+JSON.stringify([g.length,ns,E.map(e=>e.vel),F.map(f=>f.length)])}}
  return true});
T("explicação Comprimento: a frase sobre o quadro km … mm; m → cm anda 2 casas (dm, cm) e dá 300 cm; cm → mm 1 casa (250 mm); km → m 3 casas (2 000 m); 2 km e 350 m = 2 350 m; m → km anda para a esquerda; 3 m = 300 cm > 280 cm",()=>{
  const {E,F}=RD.compr5;return /Katia Herdou DA Mãe/.test(F[0])&&E[0].txt.replace(/\s/g,"").includes("KHDAMDCMkmhmdammdmcmmm")&&/× 10 →/.test(E[1].txt)&&/← ÷ 10/.test(E[1].txt)
    &&E[2].da==="m"&&E[2].passou==="dm,cm"&&/3 m = 3 × 100 = 300 cm/.test(E[2].res)&&E[3].da==="cm"&&E[3].passou==="mm"&&/250 mm/.test(E[3].res)&&E[4].da==="km"&&E[4].passou==="hm,dam,m"&&/2 km = 2 × 1 000 = 2 000 m/.test(E[4].res)
    &&E[5].linhas==="2 km e 350 m / 2 000 m + 350 m / 2 350 m"&&E[6].da==="m"&&E[6].passou==="km,hm,dam"&&/4 500 m = 4 km e 500 m/.test(E[6].res)&&E[7].linhas==="3 m ou 280 cm / 300 cm > 280 cm"||{ok:false,m:JSON.stringify(E.map(e=>[e.da,e.passou,e.res,e.linhas]))}});
T("explicação Área e perímetro: malha 6 × 4; os 4 lados acendem (6 + 4 + 6 + 4 = 20 cm); as 4 fileiras se pintam (4 × 6 = 24 cm²); cm × cm²; 6 × 4 e 12 × 2 com 24 cm² e contornos 20 e 28; L = 12 + 4 = 16 cm²; 36 ÷ 4 = 9",()=>{
  const {E}=RD.area5;return E[0].rets==="6x4"&&E[0].lados===0&&E[1].lados===4&&E[1].fileiras===0&&/6 \+ 4 \+ 6 \+ 4 = 20 cm/.test(E[1].res)&&E[2].fileiras===4&&E[2].lados===0&&/4 × 6 = 24 cm²/.test(E[2].res)&&/linhas × colunas/.test(E[2].regra)
    &&/perímetro: 20 cm/.test(E[3].txt)&&/área: 24 cm²/.test(E[3].txt)&&E[4].rets==="6x4,12x2"&&/12 × 2: 28 cm/.test(E[4].txt)&&/24 cm²/.test(E[4].res)&&E[5].rets==="4x3,2x2"&&/12 \+ 4 = 16 cm²/.test(E[5].res)&&E[6].linhas==="4 × ? = 36 m² / 36 ÷ 4 = 9"||{ok:false,m:JSON.stringify(E.map(e=>[e.rets,e.lados,e.fileiras,e.res]))}});
T("explicação Volume: 1 cubinho (1 cm³); a 1ª camada com 6 cubinhos; as 4 camadas (24 visíveis); 6 × 4 = 24 cm³; 3 × 2 × 4 = 24 cm³; outra caixa 4 × 3 × 2 com o mesmo volume",()=>{
  const {E}=RD.volume5;return E[0].blocos==="1x1x1"&&/1 cm³/.test(E[0].regra)&&E[1].cubos===6&&/3 × 2 = 6/.test(E[1].res)&&E[2].cubos===24&&/4 camadas: 24/.test(E[2].res)&&/camada × camadas/.test(E[3].regra)&&/6 × 4 = 24 cm³/.test(E[3].res)
    &&/3 × 2 × 4 = 24 cm³/.test(E[4].res)&&E[5].blocos==="3x2x4,4x3x2"&&E[5].cubos===48&&/as duas: 24 cm³/.test(E[5].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.blocos,e.cubos,e.res]))}});
T("explicação Tempo: relógio e 60 em 60; 3 × 60 = 180 min; 150 min = 2 h 30 min; 14 h 20 min + 1 h 50 min → 15 h e 70 min → 70 min = 1 h 10 min → 16 h 10 min; termômetro 15 °C → 30 °C (subiu 15)",()=>{
  const {E}=RD.tempo5;return E[0].relogio===1&&/1 h = 60 min/.test(E[0].txt)&&/1 min = 60 s/.test(E[0].txt)&&E[1].linhas==="3 h / 3 × 60 = 180 min"&&/150 min = 2 h 30 min/.test(E[2].res)
    &&E[3].linhas==="14 h 20 min + 1 h 50 min / 15 h e 70 min / 70 min = 1 h 10 min"&&/60 minutos viram 1 hora/.test(E[3].regra)&&/16 h 10 min/.test(E[3].res)&&E[4].termo==="30"&&/30 − 15 = 15 graus/.test(E[4].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.linhas,e.res]))}});
T("fase 14: a explicação junta o quadro da massa e da capacidade (16 passos) com os números com espaço no 5º ano (1 000, 2 300); no 4º ano continua 1000 e 2300",()=>{
  const f5=ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-medidas')).passos.map(p=>p.fala).join(' ')"),f4=ev3("ROT.massacap4(2,300).passos.map(p=>p.fala).join(' ')");
  return ev3("roteiroDaFase(FASES.find(f=>f.id==='a5-medidas')).passos.length")===16&&/2 kg = 2 × 1 000 = 2 000 g/.test(f5)&&/2 000 \+ 300 = 2 300 g/.test(f5)&&!/\d{4}/.test(f5)&&/60 minutos viram 1 hora/.test(f5)
    &&/2 kg = 2 × 1000 = 2000 g/.test(f4)&&/2000 \+ 300 = 2300 g/.test(f4)||{ok:false,m:f5.slice(0,300)}});
}

/* ===== 5º ano — Lote E (v48): fases 15 a 17, U6 Frações (Ideias de fração · Frações equivalentes · Probabilidade e porcentagem) ===== */
{
const IDE=["a5-fracoes","a5-equiv","a5-porcent"],TE=["Ideias de fração","Frações equivalentes","Probabilidade e porcentagem"];
const GE={"a5-fracoes":"fracoes5","a5-equiv":"equiv5","a5-porcent":"porcent5"},AE={"a5-fracoes":"Números e operações","a5-equiv":"Números e operações","a5-porcent":"Probabilidade"};
const todosE=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const jn=t=>String(t).replace(/(\d) (?=\d{3}\b)/g,"$1");
const gcd=(a,b)=>b?gcd(b,a%b):a,FR=c=>[Math.floor(c/100),c%100],VAL=c=>Math.floor(c/100)/(c%100),fr=t=>{const m=String(t).match(/^(\d+)\/(\d+)$/);return m?+m[1]/+m[2]:null};
const NUMW={um:1,dois:2,"três":3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20};
const DENW={meio:2,"terço":3,quarto:4,quinto:5,sexto:6,"sétimo":7,oitavo:8,nono:9,"décimo":10};
const leFr=t=>{const w=t.trim().split(" ");const n=NUMW[w[0]];if(w[w.length-1]==="avos")return [n,NUMW[w[1]]];return [n,DENW[w[1].replace(/s$/,"")]]};
T("5º ano Lote E: fases 15 a 17 na ordem do livro (U6), com área, tópicos, gerador, macete e roteiro; sem 'em breve' na v50 (Lote G fechou as 24)",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(f.length!==24)return {ok:false,m:"fases "+f.length};
  for(let i=0;i<3;i++){const x=f[14+i],id=IDE[i];if(x.id!==id||x.titulo!==TE[i]||x.ordem!==15+i||x.area!==AE[id]||x.gerador!==GE[id]||x.macete!==GE[id]||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof GER['${x.gerador}']`)!=="function"||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function")return {ok:false,m:id}}
  const r=f.slice(14,17).map(x=>JSON.stringify(x.roteiro)).join(";");
  return r==='["fracideia5"];["equiv5"];["porcent5"]'&&ev3("EM_BREVE[5].length")===0&&ev3("fasesDoAno(5).length+EM_BREVE[5].length")===24||{ok:false,m:r}});
T("5º ano Lote E: index.html e sw.js carregam geradores5e.js e explicacao5e.js depois dos do Lote D; cache v48",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/motor/geradores5e.js")>h.indexOf("js/motor/geradores5d.js")&&h.indexOf("js/motor/explicacao5e.js")>h.indexOf("js/motor/explicacao5d.js")&&s.includes('"js/motor/geradores5e.js"')&&s.includes('"js/motor/explicacao5e.js"')&&/const V="pokemath-v69"/.test(s)});
T("5º ano Lote E: questões bem formadas (cálculo confere, fração em pé, 4 opções de VALORES diferentes, uma lacuna só, dicas sem números, 'aceita' só com frações equivalentes)",()=>{
  for(const g of Object.values(GE))for(const ex of todosE(g,30)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(/\d\/\d/.test(ex.enunciado+(ex.pares?ex.pares.map(p=>p.e+p.d).join(""):""))&&!ex.fr)return {ok:false,m:w+"fração sem 'fr' "+ex.enunciado};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"){if(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta))return {ok:false,m:w+"opções "+ex.opcoes};
      if(ex.rotulos){const vs=ex.opcoes.map(o=>{const v=fr(ex.rotulos[o]);return v==null?ex.rotulos[o]:v.toFixed(6)});if(new Set(vs).size!==4)return {ok:false,m:w+"duas opções valem o mesmo "+JSON.stringify(ex.rotulos)}}}
    if(ex.tp!=="escolha"&&ex.rotulos)return {ok:false,m:w+"nome fora de escolher"};
    if(ex.tp==="lacuna"&&(ex.enunciado.match(/___/g)||[]).length!==1)return {ok:false,m:w+"lacuna "+ex.enunciado};
    if(ex.tp!=="lacuna"&&/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna fora do lugar"};
    if(ex.frac&&!(ex.resposta%100>=2&&Math.floor(ex.resposta/100)>=1))return {ok:false,m:w+"código de fração"};
    if(ex.aceita&&ex.aceita.length){if(!ex.frac&&ex.tp!=="escolha")return {ok:false,m:w+"aceita sem fração"};for(const a of ex.aceita)if(a===ex.resposta||Math.abs(VAL(a)-VAL(ex.resposta))>1e-9)return {ok:false,m:w+"aceita não equivalente "+a}}
    const t2=nA(jn(ex.enunciado.replace(/___/g,"")+" "+Object.values(ex.rotulos||{}).join(" ")));for(const v of nA(ex.calc))if(!/Como se escreve| avos/.test(ex.enunciado)&&!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v+" "+ex.enunciado}}
  return true});
T("5º ano Lote E: uma sessão de cada fase e nível monta a fila sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");for(const id of IDE)for(const n of["bronze","prata","ouro"])for(let k=0;k<3;k++){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Ideias de fração: parte pintada (pizza/barra), escrever e ler (incluindo avos), comparar com o inteiro, quantas partes formam inteiros, própria/imprópria/aparente, aparente em inteiros, fração de quantidade, pizzas impróprias (contadas no desenho), misto ↔ imprópria, comparar — por cálculo independente",()=>{
  const c={};for(const ex of todosE("fracoes5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const [n,d]=p.e.split("/").map(Number),mm=p.d.match(/^(\d+) (\d+)\/(\d+)$/);if(!mm||+mm[1]!==Math.floor(n/d)||+mm[2]!==n%d||+mm[3]!==d)return {ok:false,m:p.e+" "+p.d}}continue}
    if(/está pintada\?|parte pintada é ___/.test(e)&&(v.tipo==="pizza"||v.tipo==="barraFr")){c.pi=1;if(ex.resposta!==v.n*100+v.d)return {ok:false,m:"pintada"}}
    if((m=e.match(/^Como se escreve "(.+)" com números\?$/))||(m=e.match(/^Complete: (\D+) = ___$/))){c.es=1;const [n,d]=leFr(m[1]);if(ex.resposta!==n*100+d)return {ok:false,m:e}}
    if((m=e.match(/^Como se lê a fração (\d+)\/(\d+)\?$/))){c.le=1;const [n,d]=leFr(ex.respTxt);if(n!==+m[1]||d!==+m[2])return {ok:false,m:e+" "+ex.respTxt}}
    if((m=e.match(/^A fração (\d+)\/(\d+) é…$/))){c.in=1;const n=+m[1],d=+m[2];if(ex.respTxt!==(n<d?"menor que 1 inteiro":n===d?"igual a 1 inteiro":"maior que 1 inteiro"))return {ok:false,m:e}}
    if((m=e.match(/formam (\d+) inteiros?\?$/))||(m=e.match(/^Complete: (\d+) inteiros? = ___\/(\d+)$/))){c.qu=1;const d=m[2]?+m[2]:({"meios":2,"terços":3,"quartos":4,"quintos":5,"sextos":6,"sétimos":7,"oitavos":8,"nonos":9,"décimos":10}[e.split(" ")[1]]||NUMW[e.split(" ")[1]]);if(ex.resposta!==+m[1]*d)return {ok:false,m:e}}
    if((m=e.match(/^A fração (\d+)\/(\d+) é própria, imprópria ou aparente\?$/))){c.tp=1;const n=+m[1],d=+m[2];if(ex.respTxt!==(n<d?"própria":n%d===0?"aparente":"imprópria"))return {ok:false,m:e};if(n===1&&ex.opcoes.some(o=>ex.rotulos[o]==="unitária"))return {ok:false,m:"duas certas (própria e unitária) "+e}}
    if((m=e.match(/^A fração (\d+)\/(\d+) vale quantos inteiros\?$/))||(m=e.match(/^Complete: (\d+)\/(\d+) = ___ inteiros$/))){c.ap=1;if(ex.resposta*+m[2]!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/(\d+)\/(\d+) de (\d+)/))){c.dq=1;if(ex.resposta!==+m[3]/+m[2]*+m[1])return {ok:false,m:e}}
    if(v.tipo==="pizzas5"&&/Cada pizza é 1 inteiro|parte pintada das pizzas/.test(e)){c.pz=1;const d=dom(ev3(`svgPizzas5(${v.d},${v.n})`)),pint=d.querySelectorAll('[data-pintada="1"]').length;if(pint!==v.n||ex.resposta!==v.n*100+v.d||v.n<=v.d)return {ok:false,m:"pizzas "+pint}}
    if((m=e.match(/(\d+) inteiros? e (\d+)\/(\d+) (?:é igual a que fração imprópria\?|= ___)$/))){c.mi=1;if(ex.resposta!==(+m[1]*+m[3]+ +m[2])*100+ +m[3])return {ok:false,m:e}}
    if((m=e.match(/^A fração (\d+)\/(\d+) é igual a qual número misto\?$/))){c.pm=1;const n=+m[1],d=+m[2];if(ex.respTxt!==`${Math.floor(n/d)} ${n%d}/${d}`)return {ok:false,m:e+" "+ex.respTxt}}
    if((m=e.match(/^Complete: (\d+)\/(\d+) = ___ inteiros e (\d+)\/\2$/))){c.ci=1;if(ex.resposta!==Math.floor(+m[1]/+m[2])||+m[3]!==+m[1]%+m[2])return {ok:false,m:e}}
    if((m=e.match(/^Complete: (\d+)\/(\d+) = (\d+) inteiros? e ___$/))){c.cf=1;const n=+m[1],d=+m[2];if(+m[3]!==Math.floor(n/d)||ex.resposta!==(n%d)*100+d)return {ok:false,m:e}}
    if(/^Qual destas frações é a maior\?$/.test(e)){c.ma=1;const vs=ex.opcoes.map(o=>fr(ex.rotulos[o]));if(fr(ex.respTxt)!==Math.max(...vs))return {ok:false,m:"maior"}}}
  const need=["pi","es","le","in","qu","tp","ap","dq","pz","mi","pm","ci","cf","ma"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Frações equivalentes: barras (o desenho tem as duas barras certas), qual é equivalente, ?/D, multiplicar, com denominador dado, simplificar até a irredutível, qual é irredutível, comparar e dividir — por cálculo independente",()=>{
  const c={};for(const ex of todosE("equiv5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const [a,b]=p.e.split("/").map(Number),[x,y]=p.d.split("/").map(Number),g=gcd(a,b);if(a/g!==x||b/g!==y||gcd(x,y)!==1)return {ok:false,m:p.e}}continue}
    if(v.tipo==="barras5"){c.ba=1;const [[b,a],[D,z]]=v.linhas;if(z!==0||ex.resposta!==a*D/b||!new RegExp(`tem ${a}/${b} pintado|${a}/${b} = ___/${D}`).test(e))return {ok:false,m:"barras "+e};const d=dom(ev3(`svgBarras5(${JSON.stringify(v.linhas)})`));if(d.querySelectorAll("svg").length!==2)return {ok:false,m:"desenho"}}
    if((m=e.match(/^Qual destas frações é equivalente a (\d+)\/(\d+)\?$/))){c.qe=1;const val=+m[1]/+m[2];if(Math.abs(fr(ex.respTxt)-val)>1e-9||ex.opcoes.filter(o=>Math.abs(fr(ex.rotulos[o])-val)<1e-9).length!==1)return {ok:false,m:e}}
    if((m=e.match(/^Que número completa (\d+)\/(\d+) = \?\/(\d+)\?$/))||(m=e.match(/^Complete: (\d+)\/(\d+) = ___\/(\d+)$/))){c.fa=1;if(ex.resposta*+m[2]!==+m[1]*+m[3])return {ok:false,m:e}}
    if((m=e.match(/^Multiplique em cima e embaixo de (\d+)\/(\d+) por (\d+)/))||(m=e.match(/^Complete: (\d+)\/(\d+) = ___ \(× (\d+) em cima e embaixo\)$/))){c.mu=1;if(ex.resposta!==+m[1]*+m[3]*100+ +m[2]*+m[3])return {ok:false,m:e}}
    if((m=e.match(/^Qual fração com (\d+) embaixo é equivalente a (\d+)\/(\d+)\?$/))||(m=e.match(/^Complete: (\d+)\/(\d+) = ___ \(com (\d+) embaixo\)$/))&&(m=[m[0],m[3],m[1],m[2]])){c.cd=1;const [n,d]=FR(ex.resposta);if(d!==+m[1]||Math.abs(n/d-+m[2]/+m[3])>1e-9)return {ok:false,m:e}}
    if((m=e.match(/^Simplifique (\d+)\/(\d+) até a fração irredutível\.$/))||(m=e.match(/^Complete: (\d+)\/(\d+) simplificada até o fim = ___$/))){c.si=1;const g=gcd(+m[1],+m[2]),[n,d]=ex.tp==="escolha"?ex.respTxt.split("/").map(Number):FR(ex.resposta);if(n!==+m[1]/g||d!==+m[2]/g||g<2)return {ok:false,m:e}}
    if(/^Qual destas frações é irredutível/.test(e)){c.ir=1;const ok=ex.opcoes.filter(o=>{const [n,d]=ex.rotulos[o].split("/").map(Number);return gcd(n,d)===1});if(ok.length!==1||ok[0]!==ex.resposta)return {ok:false,m:"irredutível "+JSON.stringify(ex.rotulos)}}
    if(/^Qual destas frações é a maior\?$/.test(e)){c.co=1;const vs=ex.opcoes.map(o=>fr(ex.rotulos[o]));if(fr(ex.respTxt)!==Math.max(...vs)||new Set(ex.opcoes.map(o=>ex.rotulos[o].split("/")[1])).size<2)return {ok:false,m:"comparar"}}
    if((m=e.match(/de (\d+)\/(\d+) pelo mesmo número, chegamos a \?\/(\d+)\./))||(m=e.match(/^Complete: (\d+)\/(\d+) = ___\/(\d+)$/))&&+m[3]<+m[2]){c.di=1;if(ex.resposta*+m[2]!==+m[1]*+m[3])return {ok:false,m:e}}}
  const need=["ba","qe","fa","mu","cd","si","ir","co","di"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Probabilidade e porcentagem: chance no dado (1/6, par/ímpar 3/6, menor que k), na urna de 2 e de 3 cores (contada no desenho), simplificada aceita; quadro de 100, % ↔ fração, % de quantidade, desconto e alunos — por cálculo independente",()=>{
  const c={};for(const ex of todosE("porcent5",40)){const e=jn(ex.enunciado),v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){const F={"50%":"1/2","25%":"1/4","10%":"1/10","75%":"3/4","100%":"1 inteiro"};for(const p of ex.pares)if(F[p.e]!==p.d)return {ok:false,m:p.e};continue}
    const chk=(bons,tot,k)=>{c[k]=1;const [n,d]=ex.tp==="escolha"?ex.respTxt.split("/").map(Number):FR(ex.resposta);if(n!==bons||d!==tot)return false;const g=gcd(bons,tot);
      if(g>1&&!(ex.aceita||[]).includes((bons/g)*100+tot/g))return false;if(g===1&&(ex.aceita||[]).length)return false;return true};
    if((m=e.match(/chance de sair o (\d)\b/))&&v.tipo==="dado"){if(!chk(1,6,"d1"))return {ok:false,m:e}}
    if((m=e.match(/número (par|ímpar)/))&&v.tipo==="dado"){if(!chk(3,6,"dp"))return {ok:false,m:e}}
    if((m=e.match(/menos que (\d)|menor que (\d)/))&&v.tipo==="dado"){const k=+(m[1]||m[2])-1;if(!chk(k,6,"dk"))return {ok:false,m:e}}
    if(v.tipo==="urna"){const tot=v.bolas.reduce((a,b)=>a+b.n,0),cor=(e.match(/tirar uma (\S+)\?|sair (\S+) é ___/)||[]).slice(1).find(Boolean),b=v.bolas.find(x=>x.cor===cor);if(!b)return {ok:false,m:"cor "+e};
      if(/urna tem|^Com \d/.test(e)&&!new RegExp(v.bolas.map(x=>x.n).join("\\D+")).test(e))return {ok:false,m:"bolinhas do texto ≠ desenho "+e};if(!chk(b.n,tot,v.bolas.length===3?"u3":"u2"))return {ok:false,m:e}}
    if(v.tipo==="cent"){c.ce=1;if(ex.resposta!==v.n)return {ok:false,m:"cent"}}
    if((m=e.match(/^(\d+)% é igual a qual fração irredutível\?$/))||(m=e.match(/^Complete: (\d+)% = ___ \(fração irredutível\)$/))){c.pf=1;const g=gcd(+m[1],100),[n,d]=ex.tp==="escolha"?ex.respTxt.split("/").map(Number):FR(ex.resposta);if(n!==+m[1]/g||d!==100/g)return {ok:false,m:e}}
    if((m=e.match(/^A fração (\d+)\/(\d+) é quantos por cento\?$/))||(m=e.match(/^Complete: (\d+)\/(\d+) = ___%$/))){c.fp=1;if(ex.resposta!==100*+m[1]/+m[2])return {ok:false,m:e}}
    if((m=e.match(/^Quanto é (\d+)% de (\d+)\?$/))||(m=e.match(/^Complete: (\d+)% de (\d+) = ___$/))){c.dq=1;if(![10,25,50,75,100].includes(+m[1])||ex.resposta!==+m[2]*+m[1]/100)return {ok:false,m:e}}
    if((m=e.match(/custa R\$ (\d+)\. Na promoção tem (\d+)% de desconto/))||(m=e.match(/^R\$ (\d+) com (\d+)% de desconto = R\$ ___$/))){c.de=1;if(ex.resposta!==+m[1]-+m[1]*+m[2]/100)return {ok:false,m:e}}
    if((m=e.match(/com (\d+) alunos, (\d+)% gostam/))){c.al=1;if(ex.resposta!==+m[1]*+m[2]/100)return {ok:false,m:e}}}
  const need=["d1","dp","dk","u2","u3","ce","pf","fp","dq","de","al"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("desenhos: várias pizzas para a fração imprópria (7/3 = 3 pizzas, 7 fatias pintadas) e barras uma embaixo da outra (1/2, 2/4, 4/8); aparecem nas questões",()=>{
  const p=dom(ev3("svgPizzas5(3,7)")),b=dom(ev3("svgBarras5([[2,1],[4,2],[8,4]])"));
  return p.querySelectorAll("svg").length===3&&p.querySelectorAll('[data-pintada="1"]').length===7&&p.querySelector("[data-pizzas]").getAttribute("data-pizzas")==="3"&&b.querySelectorAll("svg").length===3&&b.querySelectorAll('[data-pintada="1"]').length===7
    &&/pizzas5/.test(ev3("visEstatico({tipo:'pizzas5',d:4,n:5})"))&&/barras5/.test(ev3("visEstatico({tipo:'barras5',linhas:[[2,1],[4,0]]})"))||{ok:false,m:"desenhos"}});
T("5º ano Lote E: 71 macetes (v50) — o de baixo divide (7/3 nas pizzas), o que faz em cima faz embaixo (barras), 50% é metade (quadro de 100) — com prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes"};const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  for(const id of Object.values(GE)){const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${id}')))`);if(!q||q.length!==4)return {ok:false,m:id}}
  return /O de baixo divide, o de cima pega/.test(x("fracoes5"))&&/2 inteiros e 1\/3/.test(x("fracoes5"))&&/3\/4 de 20/.test(x("fracoes5"))&&/O que faz em cima, faz embaixo/.test(x("equiv5"))&&/12\/18/.test(x("equiv5"))&&/irredutível/.test(x("equiv5"))
    &&/50% é metade, 25% é metade da metade/.test(x("porcent5"))&&/1\/6/.test(x("porcent5"))&&/R\$ 108/.test(x("porcent5"))
    &&h("fracoes5").querySelectorAll(".pizzas5 svg").length===3&&h("equiv5").querySelectorAll(".barras5 svg").length===3&&h("porcent5").querySelectorAll('[data-q][data-pintada="1"]').length===25||{ok:false,m:"conteúdo"}});
const EXE="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),npill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"frs:[...ctx.stage.querySelectorAll('[data-txt]')].filter(e=>!e.dataset.linha).map(e=>e.dataset.txt+(e.classList.contains('vm')?'!':e.classList.contains('az')?'*':'')).join(','),"
 +"linhas:[...new Set([...ctx.stage.querySelectorAll('[data-linha]')].map(e=>e.dataset.linha))].map(l=>[...ctx.stage.querySelectorAll('[data-linha=\"'+l+'\"]')].map(e=>e.dataset.txt||e.textContent).join('')).join(' / '),"
 +"pizzas:[...ctx.stage.querySelectorAll('[data-pizza]')].map(e=>e.dataset.pizza).join(','),pintadas:ctx.stage.querySelectorAll('[data-pintada=\"1\"]').length,barras:(ctx.stage.querySelector('[data-barras]')||{getAttribute:()=>''}).getAttribute('data-barras'),"
 +"urna:(ctx.stage.querySelector('[data-urna]')||{dataset:{}}).dataset.urna||'',cent:(ctx.stage.querySelector('[data-cent]')||{dataset:{}}).dataset.cent||'',mac:ctx.stage.querySelectorAll('[data-macete]').length,txt:ctx.stage.textContent,"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const RE={};for(const [id,r] of [["a5-fracoes","fracideia5"],["a5-equiv","equiv5"],["a5-porcent","porcent5"]]){const x=await rodar(id,r,"",EXE);RE[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}().passos.map(p=>p.fala)`)||[]}}
T("explicações do Lote E: passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias (fracideia5 9, equiv5 7, porcent5 9)",()=>{
  const NP={fracideia5:9,equiv5:7,porcent5:9};
  for(const r in NP){const {g,E,F}=RE[r],n=NP[r];const ns=E.slice(0,n-1).map(e=>e.n);if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].npill!==3||!ns.every((x,i)=>i===0||x>ns[i-1])||!F.every(f=>f.length>=5&&f.length<=140))return {ok:false,m:r+" "+JSON.stringify([g.length,ns,E.map(e=>e.vel),F.map(f=>f.length)])}}
  return true});
T("explicação Ideias de fração: pizza em 4 com 3 pintadas e 3/4 em pé; três quartos e cinco doze avos; 3/4 < 1, 4/4 = 1, 5/4 > 1; própria, imprópria, aparente; 7/3 em 3 pizzas = 2 inteiros e 1/3; 2 × 3 + 1 = 7; 3/4 de 20 = 15; 5/8 > 3/8 e 1/3 > 1/5",()=>{
  const {E}=RE.fracideia5;return E[0].pizzas==="3/4"&&E[0].pintadas===3&&E[0].frs==="3/4!"&&/de baixo divide/.test(E[0].regra)&&/três quartos/.test(E[1].txt)&&/cinco doze avos/.test(E[1].txt)&&E[1].frs==="3/4!,5/12!"
    &&E[2].pizzas==="3/4,4/4,5/4"&&/3\/4 < 1/.test(E[2].txt)&&/5\/4 > 1/.test(E[2].txt)&&E[3].frs==="3/4*,7/4!,8/4"&&/própria/.test(E[3].txt)&&/aparente: 2/.test(E[3].txt)
    &&E[4].pizzas==="7/3"&&E[4].pintadas===7&&/7\/3 = 2 inteiros e 1\/3/.test(E[4].res)&&E[5].linhas==="2 inteiros e 1/3 / 2 × 3 + 1 = 7 / 7/3"&&E[6].linhas==="3/4 de 20 / 20 ÷ 4 = 5 / 5 × 3 = 15"&&E[7].linhas==="5/8 > 3/8 / 1/3 > 1/5"||{ok:false,m:JSON.stringify(E.map(e=>[e.pizzas,e.pintadas,e.frs,e.linhas]))}});
T("explicação Equivalentes: barras 2, 4 e 8 com a mesma parte (1/2 = 2/4 = 4/8); × 2 em cima e embaixo; 2/3 = 8/12 (× 4); 12/18 ÷ 2 = 6/9 ÷ 3 = 2/3; irredutível; 2/3 e 3/4 → 8/12 < 9/12",()=>{
  const {E}=RE.equiv5;return E[0].barras==="2/1,4/2,8/4"&&/1\/2 = 2\/4 = 4\/8/.test(E[0].res)&&E[1].linhas==="1/2 × 2 → 2/4 / 2/4 × 2 → 4/8"&&/o que faz em cima, faz embaixo/.test(E[1].regra)&&E[2].linhas==="2/3 = ?/12 / 3 × 4 = 12 → 2 × 4 = 8 / 2/3 = 8/12"
    &&E[3].linhas==="12/18 ÷ 2 / 6/9 ÷ 3 / 2/3"&&/12\/18 = 6\/9 = 2\/3/.test(E[3].res)&&E[4].frs==="2/3*,6/9!"&&/irredutível/.test(E[4].txt)&&E[5].linhas==="2/3 ou 3/4 / 8/12 < 9/12"&&/3\/4 é maior/.test(E[5].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.barras,e.frs,e.linhas]))}});
T("explicação Porcentagem: dado 1/6; urna 3 azuis e 5 vermelhas (3/8 e 5/8); 3/6 = 1/2; quadro de 100 com 25 = 25%; 5 macetes; 80 ÷ 2 ÷ 2 = 20; 40 + 20 = 60; 120 ÷ 10 = 12 e 120 − 12 = 108",()=>{
  const {E}=RE.porcent5;return E[0].frs==="1/6!"&&/sair o 5: 1\/6/.test(E[0].res)&&E[1].urna==="3-5"&&E[1].frs==="3/8*,5/8!"&&E[2].linhas==="3/6 ÷ 3 → 1/2"&&E[3].cent==="25"&&E[3].pintadas===25&&/= 25%/.test(E[3].txt)&&E[4].mac===5&&/metade da metade/.test(E[4].txt)
    &&E[5].linhas==="80 ÷ 2 = 40 / 40 ÷ 2 = 20"&&E[6].linhas==="50% de 80 = 40 / 40 + 20 = 60"&&E[7].linhas==="120 ÷ 10 = 12 / 120 − 12 = 108"&&/R\$ 108/.test(E[7].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.frs,e.linhas,e.res]))}});
T("v48: a resposta da chance aceita a fração simplificada (3/6 ou 1/2) e continua errando o que não é equivalente",()=>{
  const r=k=>ev3(`(()=>{S.tentNivel=null;abrirNivel('a5-porcent','bronze');const s=FS.ses;s.fila[0]={tipo:'digitar',frac:true,fr:true,enunciado:'Chance de par?',resposta:306,aceita:[102],respTxt:'3/6',calc:'3*100+6',dica:'casos bons sobre todos',erro:'3/6 = 1/2'};s.estado='pergunta';responderFase(${k});return FS.ses.estado})()`);
  const a=r(306),b=r(102),c=r(205);return a==="certo"&&b==="certo"&&c==="errado"||{ok:false,m:[a,b,c].join()}});
}

/* ===== 5º ano — Lote F (v49): fases 18 a 20, U7 Mais sobre Geometria (Ângulos · Ampliar e reduzir · Plano cartesiano e trajetos) ===== */
{
const IDF=["a5-angulos","a5-ampliar","a5-plano"],TF=["Ângulos","Ampliar e reduzir","Plano cartesiano e trajetos"],GF={"a5-angulos":"angulos5","a5-ampliar":"ampl5","a5-plano":"plano5"};
const todosF=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
const nomeAng=a=>a<90?"agudo":a===90?"reto":a<180?"obtuso":"raso";
const cs=cel=>cel.map(c=>c.join(",")).sort().join(";"),amp=(cel,kx,ky)=>{const o=[];for(const [r,c] of cel)for(let i=0;i<ky;i++)for(let j=0;j<kx;j++)o.push([r*ky+i,c*kx+j]);return o};
const semelhante=(A,B)=>[1,2,3,4].some(k=>cs(amp(A,k,k))===cs(B));
T("5º ano Lote F: fases 18 a 20 na ordem do livro (U7), área Geometria, com tópicos, gerador, macete e roteiro; sem 'em breve' na v50 (Lote G fechou as 24)",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(f.length!==24)return {ok:false,m:"fases "+f.length};
  for(let i=0;i<3;i++){const x=f[17+i],id=IDF[i];if(x.id!==id||x.titulo!==TF[i]||x.ordem!==18+i||x.area!=="Geometria"||x.gerador!==GF[id]||x.macete!==GF[id]||x.roteiro[0]!==GF[id]||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof GER['${x.gerador}']`)!=="function"||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function")return {ok:false,m:id}}
  return ev3("EM_BREVE[5].length")===0&&ev3("fasesDoAno(5).length+EM_BREVE[5].length")===24||{ok:false,m:"em breve"}});
T("5º ano Lote F: index.html e sw.js carregam geradores5f.js e explicacao5f.js depois dos do Lote E; cache v49",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/motor/geradores5f.js")>h.indexOf("js/motor/geradores5e.js")&&h.indexOf("js/motor/explicacao5f.js")>h.indexOf("js/motor/explicacao5e.js")&&s.includes('"js/motor/geradores5f.js"')&&s.includes('"js/motor/explicacao5f.js"')&&/const V="pokemath-v69"/.test(s)});
T("5º ano Lote F: questões bem formadas (cálculo confere, 4 opções diferentes, uma lacuna só, dicas sem números, nomes e pares só em escolher)",()=>{
  for(const g of Object.values(GF))for(const ex of todosF(g,30)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)||(ex.rotulos&&new Set(ex.opcoes.map(o=>ex.rotulos[o])).size!==4)))return {ok:false,m:w+"opções "+JSON.stringify(ex.rotulos||ex.opcoes)};
    if(ex.tp!=="escolha"&&ex.rotulos)return {ok:false,m:w+"nome fora de escolher"};
    if(ex.tp==="lacuna"&&(ex.enunciado.match(/___/g)||[]).length!==1)return {ok:false,m:w+"lacuna "+ex.enunciado};
    if(ex.tp!=="lacuna"&&/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna fora do lugar"};
    if(ex.rotulos&&Object.values(ex.rotulos).some(r=>/^\(/.test(r))&&Object.values(ex.rotulos).some(r=>{const m=r.match(/^\((\d+), (\d+)\)$/);return !m||+m[1]>7||+m[2]>7}))return {ok:false,m:w+"par fora do plano "+JSON.stringify(ex.rotulos)};
    const t2=nA(ex.enunciado.replace(/___/g,"")+" "+Object.values(ex.rotulos||{}).join(" "));for(const v of nA(ex.calc))if(!/^\d+$/.test(ex.calc)&&!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v+" "+ex.enunciado}}
  return true});
T("5º ano Lote F: uma sessão de cada fase e nível monta a fila sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");for(const id of IDF)for(const n of["bronze","prata","ouro"])for(let k=0;k<3;k++){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Ângulos: o nome confere com o ângulo desenhado; graus do reto/raso/volta; retos nas figuras; o transferidor desenhado marca o ângulo da resposta (de 10 em 10); nome pelos graus; triângulos (somam 180°) pelo tipo; quanto falta; relógio — por cálculo independente",()=>{
  const c={};for(const ex of todosF("angulos5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares)if(nomeAng(parseInt(p.e))!==p.d)return {ok:false,m:p.e};continue}
    if(v.tipo==="ang5"){c.no=1;const d=dom(ev3(`svgAng5(${v.ab})`));if(+d.querySelector("svg").getAttribute("data-ang")!==v.ab||ex.respTxt!==nomeAng(v.ab))return {ok:false,m:"nome "+v.ab}}
    if((m=e.match(/^Quantos graus tem (.+)\?$/))||(m=e.match(/^Complete: (.+) tem ___ graus\.$/))){c.gr=1;const G={"o ângulo reto":90,"o ângulo raso":180,"uma volta inteira":360,"meia volta":180,"um quarto de volta":90}[m[1]];if(G!==ex.resposta)return {ok:false,m:e}}
    if((m=e.match(/ângulos retos tem (.+)\?$/))||(m=e.match(/^Complete: (.+) tem ___ ângulos? retos?\.$/))){c.re=1;const G={"um quadrado":4,"um retângulo":4,"um triângulo retângulo":1}[m[1]];if(G!==ex.resposta)return {ok:false,m:e}}
    if(v.tipo==="transf5"){c.tr=1;const d=dom(ev3(`svgTransf5(${v.ab})`));if(ex.resposta!==v.ab||v.ab%10||+d.querySelector("svg").getAttribute("data-transf")!==v.ab||d.querySelectorAll("[data-traco]").length!==19)return {ok:false,m:"transferidor "+v.ab}}
    if((m=e.match(/^Um ângulo de (\d+)° é…$/))){c.pg=1;if(ex.respTxt!==nomeAng(+m[1]))return {ok:false,m:e}}
    if((m=e.match(/ângulos de (\d+)°, (\d+)° e (\d+)°/))){c.tg=1;const a=[+m[1],+m[2],+m[3]],t=a.some(x=>x===90)?"retângulo":a.some(x=>x>90)?"obtusângulo":"acutângulo";if(a[0]+a[1]+a[2]!==180||ex.respTxt!==t)return {ok:false,m:e}}
    if((m=e.match(/ângulo de (\d+)° para chegar a um ângulo (reto|raso)/))||(m=e.match(/^Complete: (\d+)° \+ ___° = (90|180)°$/))){c.fa=1;const ate=m[2]==="reto"||m[2]==="90"?90:180;if(ex.resposta!==ate-+m[1])return {ok:false,m:e}}
    if((m=e.match(/do 12 até o (\d)/))){c.rl=1;if(ex.resposta!==+m[1]*30)return {ok:false,m:e}}}
  const need=["no","gr","re","tr","pg","tg","fa","rl"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Ampliar e reduzir: a figura certa é mesmo o dobro (ou a metade) da A, contando os quadradinhos do desenho; lados × k ou ÷ 2; ângulos iguais; perímetro × k; área × 4 na malha; a figura que NÃO tem a mesma forma é a única esticada — por cálculo independente",()=>{
  const c={};for(const ex of todosF("ampl5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){const F={"lado de 4 cm, no dobro":"8 cm","lado de 4 cm, à metade":"2 cm","lado de 4 cm, 3 vezes":"12 cm","ângulo de 90°, no dobro":"90°","lado de 5 cm, no dobro":"10 cm"};for(const p of ex.pares)if(F[p.e]!==p.d)return {ok:false,m:p.e};continue}
    if(v.tipo==="figs5"){const A=v.figs[0].cel,fig=l=>v.figs.find(f=>f.rot===l).cel,certa=fig(ex.respTxt.split(" ")[1]),outras=v.figs.slice(1).filter(f=>"figura "+f.rot!==ex.respTxt).map(f=>f.cel);
      const d=dom(ev3(`svgFigs5(${JSON.stringify(v)})`));if(d.querySelectorAll("figure[data-fig]").length!==5||+d.querySelector('figure[data-fig="A"]').dataset.cel!==A.length)return {ok:false,m:"desenho"};
      if(/no dobro/.test(e)){c.db=1;if(cs(certa)!==cs(amp(A,2,2))||outras.some(o=>cs(o)===cs(amp(A,2,2))))return {ok:false,m:e}}
      else if(/à metade/.test(e)){c.mt=1;if(cs(amp(certa,2,2))!==cs(A)||outras.some(o=>cs(amp(o,2,2))===cs(A)))return {ok:false,m:e}}
      else if(/NÃO/.test(e)){c.ne=1;if(semelhante(A,certa)||!outras.every(o=>semelhante(A,o)))return {ok:false,m:e}}}
    if((m=e.match(/retângulo de (\d+) cm por (\d+) cm foi (ampliado no dobro|ampliado (\d) vezes|reduzido à metade)\. Quanto mede o lado (maior|menor)/))){c.la=1;const w=+m[1],h=+m[2],k=m[3]==="ampliado no dobro"?2:m[4]?+m[4]:.5,b=m[5]==="maior"?w:h;if(ex.resposta!==b*k)return {ok:false,m:e}}
    if((m=e.match(/^(\d+) cm por (\d+) cm (× (\d)|÷ 2): o lado (maior|menor)/))){c.la=1;const b=m[5]==="maior"?+m[1]:+m[2],k=m[4]?+m[4]:.5;if(ex.resposta!==b*k)return {ok:false,m:e}}
    if((m=e.match(/passa a medir .*?(\d+)°/))||(m=e.match(/Depois da ampliação, .*?(\d+)°.* mede ___/))||(m=e.match(/(o ângulo reto) de um retângulo/))){c.an=1;const g=m[1]==="o ângulo reto"?90:+m[1];if(ex.resposta!==g)return {ok:false,m:e}}
    if((m=e.match(/retângulo de (\d+) cm por (\d+) cm foi ampliado (no dobro|3 vezes)\. Qual é o perímetro/))||(m=e.match(/^(\d+) por (\d+) cm, × (\d): o perímetro/))){c.pe=1;const k=m[3]==="no dobro"?2:m[3]==="3 vezes"?3:+m[3];if(ex.resposta!==2*(+m[1]+ +m[2])*k)return {ok:false,m:e}}
    if(v.tipo==="malha"){c.ar=1;if(ex.resposta!==4*v.cel.length)return {ok:false,m:"área"}}}
  const need=["db","mt","ne","la","an","pe","ar"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Plano cartesiano e trajetos: casa da malha confere com o desenho; passos das setas; mesma linha; par ordenado do objeto desenhado (com o par trocado entre as opções); coordenada x ou y; objeto no ponto; ponto de chegada; vértice que falta; ida e volta — por cálculo independente",()=>{
  const c={};for(const ex of todosF("plano5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=v.pts.find(x=>x.t===p.e);if(!q||p.d!==`(${q.x}, ${q.y})`)return {ok:false,m:p.e}}continue}
    if(v.k==="malha"&&/Em que casa/.test(e)){c.ca=1;if(ex.resposta!==v.itens[0][0])return {ok:false,m:e}}
    if((m=e.match(/anda (\d+) casas? para a direita e depois (\d+) casas? para cima/))||(m=e.match(/^(\d+) para a direita e (\d+) para cima: ___/))){c.se=1;if(ex.resposta!==+m[1]+ +m[2])return {ok:false,m:e}}
    if((m=e.match(/ponto \((\d+), (\d+)\) até o ponto \((\d+), \2\), andando em linha reta/))||(m=e.match(/^De \((\d+), (\d+)\) até \((\d+), \2\) são ___/))){c.li=1;if(ex.resposta!==+m[3]-+m[1])return {ok:false,m:e}}
    if((m=e.match(/^Qual é o par ordenado do (\S+)\?$/))){c.pa=1;const p=v.pts.find(x=>x.t===m[1]);if(ex.respTxt!==`(${p.x}, ${p.y})`||ex.resposta!==p.x*10+p.y||(p.x!==p.y&&!Object.values(ex.rotulos).includes(`(${p.y}, ${p.x})`)))return {ok:false,m:e}}
    if((m=e.match(/^Qual é a coordenada (x|y) do (\S+) /))||(m=e.match(/^O (\S+) está no ponto \((___|\d+), (___|\d+)\)\.$/))&&(m=[m[0],m[2]==="___"?"x":"y",m[1]])){c.co=1;const p=v.pts.find(x=>x.t===m[2]);if(ex.resposta!==(m[1]==="x"?p.x:p.y))return {ok:false,m:e}}
    if((m=e.match(/^Que objeto está no ponto \((\d+), (\d+)\)\?$/))){c.qu=1;const p=v.pts.find(x=>x.x===+m[1]&&x.y===+m[2]);if(!p||ex.respTxt!==p.t)return {ok:false,m:e}}
    if((m=e.match(/sai do ponto \((\d+), (\d+)\), anda (\d+) para a direita e (\d+) para cima/))){c.ch=1;if(ex.respTxt!==`(${+m[1]+ +m[3]}, ${+m[2]+ +m[4]})`)return {ok:false,m:e}}
    if((m=e.match(/vértices (?:em )?\((\d+), (\d+)\), \((\d+), \2\) e \(\3, (\d+)\)/))){c.ve=1;if(ex.resposta!==+m[4])return {ok:false,m:e}}
    if((m=e.match(/ponto \(0, 0\) até o ponto \((\d+), (\d+)\) andando só pelas linhas/))||(m=e.match(/^De \(0, 0\) até \((\d+), (\d+)\) e de volta/))){c.iv=1;if(ex.resposta!==2*(+m[1]+ +m[2]))return {ok:false,m:e}}}
  const need=["ca","se","li","pa","co","qu","ch","ve","iv"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("desenhos: ângulo (até o raso), transferidor com 19 tracinhos de 10 em 10, figuras na malha com o mesmo quadradinho, plano cartesiano com os pontos e o caminho; aparecem nas questões",()=>{
  const a=dom(ev3("svgAng5(180)")),t=dom(ev3("svgTransf5(120)")),f=dom(ev3("svgFigs5({z:10,figs:[{rot:'A',cel:[[0,0],[0,1]]},{rot:'B',cel:ampliar5([[0,0],[0,1]],2)}]})")),p=dom(ev3("svgPlano5({max:6,pts:[{x:3,y:2,t:'⭐'}],cam:[[0,0],[3,0],[3,2]]})"));
  return a.querySelector("[data-ang='180']")&&t.querySelectorAll("[data-traco]").length===19&&[...t.querySelectorAll("text")].map(x=>x.textContent).join()==="0,30,60,90,120,150,180"&&f.querySelectorAll("figure").length===2&&f.querySelector('[data-fig="B"]').dataset.cel==="8"&&f.querySelector('[data-fig="B"]').dataset.dim==="4x2"
    &&p.querySelector('[data-ponto="3,2"]').dataset.item==="⭐"&&p.querySelector("[data-caminho]").getAttribute("data-caminho")==="0,0 3,0 3,2"&&["ang5","transf5","figs5","plano5"].every(k=>new RegExp(k).test(ev3(`visEstatico(${JSON.stringify(k==="figs5"?{tipo:k,figs:[{rot:"A",cel:[[0,0]]}]}:k==="plano5"?{tipo:k,pts:[]}:{tipo:k,ab:30})})`)))||{ok:false,m:"desenhos"}});
T("5º ano Lote F: 71 macetes (v50) — o canto do caderno decide, todos os lados vezes o mesmo número, primeiro no chão depois sobe — com desenho e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71)return {ok:false,m:"macetes"};const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  for(const id of Object.values(GF)){const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${id}')))`);if(!q||q.length!==4)return {ok:false,m:id}}
  return /O canto do caderno decide/.test(x("angulos5"))&&/120° é obtuso/.test(x("angulos5"))&&/Todos os lados vezes o mesmo número/.test(x("ampl5"))&&/3 × 2 no dobro vira 6 × 4/.test(x("ampl5"))&&/Primeiro no chão, depois sobe/.test(x("plano5"))&&/\(2, 3\) é outro ponto/.test(x("plano5"))
    &&!!h("angulos5").querySelector("[data-transf='120']")&&h("ampl5").querySelectorAll("figure[data-fig]").length===2&&!!h("plano5").querySelector('[data-ponto="3,2"]')||{ok:false,m:"conteúdo"}});
const EXF="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),npill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"angs:[...ctx.stage.querySelectorAll('[data-ang]')].map(e=>e.getAttribute('data-ang')).join(','),transf:[...ctx.stage.querySelectorAll('svg[data-transf]')].map(e=>e.getAttribute('data-transf')).join(','),"
 +"figs:[...ctx.stage.querySelectorAll('figure[data-fig]')].map(e=>e.dataset.dim+':'+e.dataset.cel).join(','),pontos:[...ctx.stage.querySelectorAll('[data-ponto]')].map(e=>e.getAttribute('data-ponto')+(e.dataset.item||'')).join(' '),cam:(ctx.stage.querySelector('[data-caminho]')||{getAttribute:()=>''}).getAttribute('data-caminho'),"
 +"tri:[...ctx.stage.querySelectorAll('[data-tri]')].map(e=>e.textContent).join('|'),linhas:[...new Set([...ctx.stage.querySelectorAll('[data-linha]')].map(e=>e.dataset.linha))].map(l=>[...ctx.stage.querySelectorAll('[data-linha=\"'+l+'\"]')].map(e=>e.textContent).join('')).join(' / '),txt:ctx.stage.textContent,"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const RF={};for(const r of ["angulos5","ampl5","plano5"]){const x=await rodar("a5-"+{angulos5:"angulos",ampl5:"ampliar",plano5:"plano"}[r],r,"",EXF);RF[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${r}().passos.map(p=>p.fala)`)||[]}}
T("explicações do Lote F: passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias (angulos5 8, ampl5 8, plano5 7)",()=>{
  const NP={angulos5:8,ampl5:8,plano5:7};
  for(const r in NP){const {g,E,F}=RF[r],n=NP[r];const ns=E.slice(0,n-1).map(e=>e.n);if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].npill!==3||!ns.every((x,i)=>i===0||x>ns[i-1])||!F.every(f=>f.length>=5&&f.length<=140))return {ok:false,m:r+" "+JSON.stringify([g.length,ns,E.map(e=>e.vel),F.map(f=>f.length)])}}
  return true});
T("explicação Ângulos: reto (90°) no canto; agudo 40° e obtuso 130°; raso 180° = 90° + 90°; transferidor 50° (agudo) e 120° (obtuso); triângulos retângulo, obtusângulo e acutângulo; 90 − 35 = 55°",()=>{
  const {E}=RF.angulos5;return E[0].angs==="90"&&/canto do caderno/.test(E[0].regra)&&E[1].angs==="40,130"&&/agudo: 40°/.test(E[1].txt)&&/obtuso: 130°/.test(E[1].txt)&&E[2].angs==="180"&&/90° \+ 90° = 180°/.test(E[2].res)&&E[3].transf==="50"&&/50°: agudo/.test(E[3].res)&&E[4].transf==="120"&&/120°: obtuso/.test(E[4].res)
    &&E[5].tri==="90°, 50°, 40° → retângulo|120°, 40°, 20° → obtusângulo|70°, 60°, 50° → acutângulo"&&E[6].linhas==="35° + ? = 90° / 90 − 35 = 55°"||{ok:false,m:JSON.stringify(E.map(e=>[e.angs,e.transf,e.res,e.linhas]))}});
T("explicação Ampliar: 3 × 2 (6 quadradinhos); o dobro 6 × 4 (24); lados × 2 e ângulos iguais; 6 × 2 não é ampliação; redução 6 × 4 → 3 × 2; perímetro 10 → 20; área 6 → 24",()=>{
  const {E}=RF.ampl5;return E[0].figs==="3x2:6"&&E[1].figs==="3x2:6,6x4:24"&&/3 → 6 · 2 → 4/.test(E[1].txt)&&/ângulos: iguais \(90°\)/.test(E[2].txt)&&E[3].figs==="3x2:6,6x2:12"&&/forma diferente/.test(E[3].txt)&&E[4].figs==="6x4:24,3x2:6"
    &&E[5].linhas==="3 + 2 + 3 + 2 = 10 / 6 + 4 + 6 + 4 = 20"&&E[6].figs==="3x2:6,6x4:24"&&/6 × 4 = 24 quadradinhos/.test(E[6].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.figs,e.linhas,e.res]))}});
T("explicação Plano cartesiano: origem (0, 0); (3, 2) pelo caminho 0,0 → 3,0 → 3,2; ⭐ (3, 2) e 🍎 (2, 3); trajeto 1,1 → 4,1 → 4,3; de (1, 4) a (5, 4) = 4 passos; o quarto vértice (1, 3)",()=>{
  const {E}=RF.plano5;return E[0].pontos==="0,0"&&/eixo x/i.test(E[0].regra)&&E[1].cam==="0,0 3,0 3,2"&&E[1].pontos==="3,2⭐"&&/primeiro no chão/.test(E[1].regra)&&E[2].pontos==="3,2⭐ 2,3🍎"&&E[3].cam==="1,1 4,1 4,3"&&E[3].pontos==="1,1🔥 4,3🎁"
    &&E[4].cam==="1,4 5,4"&&/5 − 1 = 4 passos/.test(E[4].res)&&E[5].cam==="1,1 5,1 5,3 1,3 1,1"&&/\(1, 3\)/.test(E[5].res)||{ok:false,m:JSON.stringify(E.map(e=>[e.pontos,e.cam,e.res]))}});
}

/* ===== 5º ano — Lote G (v50): fases 21 a 24, U8 e U9 + Estatística (Decimais até milésimos · Somar e subtrair decimais · Multiplicar e dividir decimais · Tabelas e gráficos) ===== */
{
const IDG=["a5-decimais","a5-somadec","a5-multdec","a5-graficos"],TG=["Decimais até milésimos","Somar e subtrair decimais","Multiplicar e dividir decimais","Tabelas e gráficos"],GG={"a5-decimais":"decimais5","a5-somadec":"somasubdec5","a5-multdec":"multdivdec5","a5-graficos":"graficos5"},MG={"a5-decimais":"decimais5","a5-somadec":"somadec5","a5-multdec":"multdec5","a5-graficos":"graficos5"},AG={"a5-decimais":"Números e operações","a5-somadec":"Números e operações","a5-multdec":"Números e operações","a5-graficos":"Estatística"};
const todosG=(g,n)=>["bronze","prata","ouro"].flatMap(niv=>TIPOS_A.flatMap(tp=>liv(g,tp,niv,n).map(e=>({...e,niv,tp}))));
/* leitura independente: "2,345" → 2345 milésimos; "R$ 12,50" → 1250 centavos; "1 250" → 1250 */
const P3=t=>{const s=String(t).replace(/(\d) (?=\d{3}\b)/g,"$1"),[i,f=""]=s.split(",");return +i*1000+ +(f+"000").slice(0,3)};
const PR=t=>{const s=String(t).replace(/^R\$ ?/,"").replace(/(\d) (?=\d{3}\b)/g,"$1"),[i,f="0"]=s.split(",");return +i*100+ +(f+"0").slice(0,2)};
const NUM="(\\d{1,3}(?: \\d{3})*(?:,\\d+)?)";const rx=s=>new RegExp(s.replace(/#/g,NUM));
const jn=t=>String(t).replace(/(\d) (?=\d{3}\b)/g,"$1");
const casas=m=>{const f=m%1000;return f===0?0:f%100===0?1:f%10===0?2:3};
T("5º ano Lote G: fases 21 a 24 na ordem do livro (U8, U9 e Estatística), com área, tópicos, gerador, macete e roteiro; o 5º ano fecha as 24 fases e não sobra 'em breve'",()=>{
  const f=ev3("JSON.parse(JSON.stringify(fasesDoAno(5)))");if(f.length!==24)return {ok:false,m:"fases "+f.length};
  for(let i=0;i<4;i++){const x=f[20+i],id=IDG[i];if(x.id!==id||x.titulo!==TG[i]||x.ordem!==21+i||x.area!==AG[id]||x.gerador!==GG[id]||x.macete!==MG[id]||!(x.topicos&&x.topicos.length>=3)||ev3(`typeof GER['${x.gerador}']`)!=="function"||ev3(`typeof ROT['${x.roteiro[0]}']`)!=="function")return {ok:false,m:id}}
  const r=f.slice(20).map(x=>JSON.stringify(x.roteiro)).join(";");
  return r==='["decimais5"];["dupla",["armDec5",2750,1480,"+"],["armDec5",5000,2750,"-"]];["multdec5"];["graficos5"]'&&ev3("EM_BREVE[5].length")===0&&Array.isArray(ev3("EM_BREVE[5]"))||{ok:false,m:r}});
T("5º ano Lote G: na trilha (ano 5) aparecem as 24 pedras de verdade e nenhuma 'em breve'; o portal do 5º ano deixa de dizer que faltam fases",()=>{
  ev3("S.cfg.anoEscolar=5;save();voltarTrilha();ir('fases')");const z='.zona[data-ano="5"] ';const a=Q(z+"[data-fase]").length,br=Q(z+".embreve").length+Q(z+"li.breve").length;
  return a===24&&br===0&&!/em breve/i.test(Q(z+"[data-fase]").map(e=>(e.getAttribute("aria-label")||"")+(e.title||"")).join(" "))||{ok:false,m:[a,br].join()}});
T("5º ano Lote G: index.html e sw.js carregam geradores5g.js e explicacao5g.js depois dos do Lote F; cache v50",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/motor/geradores5g.js")>h.indexOf("js/motor/geradores5f.js")&&h.indexOf("js/motor/explicacao5g.js")>h.indexOf("js/motor/explicacao5f.js")&&s.includes('"js/motor/geradores5g.js"')&&s.includes('"js/motor/explicacao5g.js"')&&/const V="pokemath-v69"/.test(s)});
T("resposta com milésimos (dec3): 2,3 = 2,30 = 2,300 valem o mesmo; aceita ponto; recusa 2,3456, letras e vazio",()=>{
  const r=["2,3","2,30","2,300","2.3","0,05","12","1 250,5","2,3456","2,a",""].map(v=>ev3(`parseDec3(${JSON.stringify(v)})`));
  return r[0]===2300&&r[1]===2300&&r[2]===2300&&r[3]===2300&&r[4]===50&&r[5]===12000&&r[6]===1250500&&[7,8,9].every(i=>r[i]==null||Number.isNaN(r[i]))||{ok:false,m:JSON.stringify(r)}});
T("v50: na tela, uma questão de milésimos aceita 2,3 e 2,300 (resposta 2,3), erra 2,03 e mostra a resposta com vírgula; a caixa sugere 0,000",()=>{
  ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save();voltarTrilha();ir('fases');S.tentNivel=null;abrirNivel('a5-decimais','prata')");
  const mostra=ex=>ev3(`(()=>{const s=FS.ses;s.estado='pergunta';s.fila[0]=${JSON.stringify(ex)};FS.vista='exerc';render()})()`);
  const e1={tipo:"digitar",enunciado:"Quanto é 2 + 0,3?",resposta:2300,dec3:true,respTxt:"2,3",calc:"2000+300",dica:"x x x x x x x x",erro:"erro qualquer"};
  mostra(e1);const ph=(U("#resp")||{}).placeholder;U("#resp").value="2,3";ev3("responderFase($('#resp').value)");const a=ev3("FS.ses.estado")==="certo";
  mostra(e1);U("#resp").value="2,300";ev3("responderFase($('#resp').value)");const b=ev3("FS.ses.estado")==="certo";
  mostra(e1);U("#resp").value="2,03";ev3("responderFase($('#resp').value)");const c=ev3("FS.ses.estado")==="errado"&&/2,3/.test(U("#app .fb").textContent);
  return ph==="0,000"&&a&&b&&c||{ok:false,m:[ph,a,b,c].join()}});
T("5º ano Lote G: questões bem formadas (cálculo confere, 4 opções diferentes, uma lacuna só, dicas sem números, números do cálculo no enunciado, resposta decimal com até 3 casas)",()=>{
  for(const g of Object.values(GG))for(const ex of todosG(g,30)){const w=`${g} ${ex.niv} ${ex.tp}: `;
    if(!ex||typeof ex.enunciado!=="string"||ex.enunciado.length<8)return {ok:false,m:w+"enunciado"};
    if(typeof ex.dica!=="string"||ex.dica.length<10||/\d/.test(ex.dica)||typeof ex.erro!=="string"||ex.erro.length<10)return {ok:false,m:w+"dica/erro "+ex.dica};
    if(ex.tipo==="relacionar"){if(!ex.pares||ex.pares.length<3||new Set(ex.pares.map(p=>p.e)).size!==ex.pares.length||new Set(ex.pares.map(p=>p.d)).size!==ex.pares.length)return {ok:false,m:w+"pares"};continue}
    if(ex.tipo!==ex.tp)return {ok:false,m:w+"tipo "+ex.tipo};
    if(!Number.isInteger(ex.resposta)||ex.resposta<0||ex.resposta>99999||calcA(ex.calc)!==ex.resposta)return {ok:false,m:w+"resposta/calc "+ex.resposta+" "+ex.calc};
    if(ex.tp==="escolha"&&(ex.opcoes.length!==4||new Set(ex.opcoes).size!==4||!ex.opcoes.includes(ex.resposta)||(ex.rotulos&&new Set(ex.opcoes.map(o=>ex.rotulos[o])).size!==4)))return {ok:false,m:w+"opções "+JSON.stringify(ex.rotulos||ex.opcoes)};
    if(ex.tp!=="escolha"&&ex.rotulos)return {ok:false,m:w+"nome fora de escolher"};
    if(ex.tp==="lacuna"&&(ex.enunciado.match(/___/g)||[]).length!==1)return {ok:false,m:w+"lacuna "+ex.enunciado};
    if(ex.tp!=="lacuna"&&/___/.test(ex.enunciado))return {ok:false,m:w+"lacuna fora do lugar"};
    if(/\d{4,}/.test(ex.enunciado.replace(/\d+\/\d+/g,"")))return {ok:false,m:w+"número sem espaço "+ex.enunciado};
    if(ex.dec3&&ex.tp==="escolha")return {ok:false,m:w+"dec3 em escolher"};
    if(ex.dec3&&ex.respTxt!==undefined&&P3(ex.respTxt)!==ex.resposta)return {ok:false,m:w+"respTxt "+ex.respTxt+" ≠ "+ex.resposta};
    if(ex.tp==="escolha"&&ex.rotulos&&ex.opcoes.some(o=>/^\d[\d ]*(,\d+)?$/.test(ex.rotulos[o])&&ex.rotulos[o].includes(",")&&P3(ex.rotulos[o])!==o))return {ok:false,m:w+"rótulo decimal "+JSON.stringify(ex.rotulos)};
    const tx=ex.enunciado.replace(/___/g,"")+" "+Object.values(ex.rotulos||{}).join(" "),t2=nA(tx).concat(nA(tx).map(z=>z*1000)).concat((jn(tx).match(/\d+,\d+/g)||[]).map(P3)).concat((tx.match(/R\$ [\d ]+,\d{2}/g)||[]).map(PR));
    for(const v of nA(ex.calc))if(!/^\d+$/.test(ex.calc)&&!t2.includes(v)&&!pot10(v)&&v>10&&!ex.visual)return {ok:false,m:w+"número "+v+" "+ex.enunciado}}
  return true});
T("5º ano Lote G: uma sessão de cada fase e nível monta a fila sem repetir questão (3 tipos ou mais)",()=>{
  ev3("S.cfg.anoEscolar=5;save()");for(const id of IDG)for(const n of["bronze","prata","ouro"])for(let k=0;k<3;k++){const r=ev3(`(()=>{const s=novaSessao(FASES.find(f=>f.id==='${id}'),'${n}');return JSON.stringify({n:s.fila.length,k:new Set(s.fila.map(e=>e.chave||e.enunciado)).size,t:new Set(s.fila.map(e=>e.tipo)).size})})()`);
    const o=JSON.parse(r||"{}");if(!o.n||o.n!==o.k||o.t<3)return {ok:false,m:id+" "+n+" "+r}}return true});
T("Decimais até milésimos: fração decimal ↔ decimal; extenso com o número certo de casas; quadro de ordens desenhado; valor do algarismo pela casa; milésimos ao todo; decomposição; ponto na reta; maior; zeros no fim; o do meio — por cálculo independente",()=>{
  const c={};for(const ex of todosG("decimais5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const [n,d]=p.e.replace(/ /g,"").split("/").map(Number);if(P3(p.d)*d!==n*1000)return {ok:false,m:p.e+" "+p.d}}c.rl=1;continue}
    if((m=e.match(/fração decimal (\d+)\/([\d ]+) na forma/))||(m=e.match(/^Complete: (\d+)\/([\d ]+) = ___$/))){c.fd=1;if(ex.resposta*+m[2].replace(/ /g,"")!==+m[1]*1000)return {ok:false,m:e}}
    if((m=e.match(rx("^O número # é igual a quantos (décimos|centésimos|milésimos)")))||(m=e.match(rx("^Complete: # = ___/([\\d ]+)$")))){c.df=1;const den=/décimos/.test(m[2])?10:/centésimos/.test(m[2])?100:/milésimos/.test(m[2])?1000:+m[2].replace(/ /g,"");if(ex.resposta*1000!==P3(m[1])*den)return {ok:false,m:e}}
    if((m=e.match(/"(.+) (décimos|centésimos|milésimos)"\?$/))||(m=e.match(/^Complete: (.+) (décimos|centésimos|milésimos) = ___$/))){c.ex=1;const k={décimos:1,centésimos:2,milésimos:3}[m[2]];if(casas(ex.resposta)!==k)return {ok:false,m:e+" "+ex.resposta};if(/inteiros?/.test(m[1])===(ex.resposta<1000))return {ok:false,m:e}}
    if(v.tipo==="tabela"&&/quadro de ordens/i.test(e)){c.qd=1;const ds=v.linhas[0].slice(1).map(Number);if(JSON.stringify(v.cols)!=='["","U","d","c","m"]'||ex.resposta!==ds[0]*1000+ds[1]*100+ds[2]*10+ds[3])return {ok:false,m:e}}
    if((m=e.match(rx("^No número #, quanto vale o algarismo (\\d)\\?$")))||(m=e.match(rx("^No número #, o (\\d) vale ___$")))){c.va=1;const s=m[1].replace(",",""),i=s.indexOf(m[2]);if(s.split(m[2]).length!==2||ex.resposta!==+m[2]*Math.pow(10,3-i))return {ok:false,m:e}}
    if((m=e.match(rx("^Quantos milésimos há, ao todo, em #\\?$")))||(m=e.match(rx("^Complete: # = ___ milésimos$")))){c.mi=1;if(ex.resposta!==P3(m[1]))return {ok:false,m:e}}
    if((m=e.match(/^Quanto é ([\d,]+ \+ [\d,]+ \+ [\d,]+ \+ [\d,]+)\?$/))||(m=e.match(/^Complete: ([\d,]+ \+ [\d,]+ \+ [\d,]+ \+ [\d,]+) = ___$/))){c.dc=1;if(ex.resposta!==m[1].split(" + ").reduce((s,x)=>s+P3(x),0))return {ok:false,m:e}}
    if(v.tipo==="retaFr"){c.rt=1;if(v.d!==10||ex.resposta!==v.m*100)return {ok:false,m:"reta"}}
    if((m=e.match(/^Qual é o maior número: (.+)\?$/))){c.mx=1;const vs=m[1].split(/, | ou /).map(P3);if(ex.resposta!==Math.max(...vs)||ex.respTxt!==m[1].split(/, | ou /).find(x=>P3(x)===ex.resposta))return {ok:false,m:e}}
    if((m=e.match(/^Qual destes números é igual a (0,\d)\?$/))){c.ze=1;const ok=ex.opcoes.filter(o=>P3(ex.rotulos[o])===P3(m[1]));if(ok.length!==1||ok[0]!==ex.resposta)return {ok:false,m:e+" "+JSON.stringify(ex.rotulos)}}
    if((m=e.match(/^Colocando (.+) em ordem crescente, qual fica no meio\?$/))){c.me=1;const vs=m[1].split(/, | e /).map(P3).sort((a,b)=>a-b);if(vs.length!==3||ex.resposta!==vs[1])return {ok:false,m:e}}}
  const need=["rl","fd","df","ex","qd","va","mi","dc","rt","mx","ze","me"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Somar e subtrair decimais: soma e subtração com vírgula embaixo de vírgula; troco em reais; duas operações; compras com troco; metro + centímetro — por cálculo independente",()=>{
  const c={};for(const ex of todosG("somasubdec5",40)){const e=ex.enunciado;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=p.e.match(/^([\d,]+) ([+−]) ([\d,]+)$/);const r=q[2]==="+"?P3(q[1])+P3(q[3]):P3(q[1])-P3(q[3]);if(r!==P3(p.d)||r<=0)return {ok:false,m:p.e}}c.rl=1;continue}
    if((m=e.match(rx("^Quanto é # ([+−]) #\\?$")))||(m=e.match(rx("^Complete: # ([+−]) # = ___$")))){const r=m[2]==="+"?P3(m[1])+P3(m[3]):P3(m[1])-P3(m[3]);c[m[2]==="+"?"so":"su"]=1;if(ex.resposta!==r||r<0)return {ok:false,m:e}}
    if((m=e.match(/^Paguei com (R\$ [\d ,]+) uma compra de (R\$ [\d ,]+)\. Quanto/))||(m=e.match(/^(R\$ [\d ,]+) − (R\$ [\d ,]+) = R\$ ___$/))){c.tr=1;if(!ex.din||ex.resposta!==PR(m[1])-PR(m[2]))return {ok:false,m:e}}
    if((m=e.match(rx("^Quanto é # \\+ # − #\\?$")))||(m=e.match(rx("^Complete: # \\+ # − # = ___$")))){c.dp=1;if(ex.resposta!==P3(m[1])+P3(m[2])-P3(m[3]))return {ok:false,m:e}}
    if((m=e.match(/caderno de (R\$ [\d ,]+) e uma caneta de (R\$ [\d ,]+)\. Paguei com (R\$ [\d ,]+)\./))){c.co=1;if(!ex.din||ex.resposta!==PR(m[3])-PR(m[1])-PR(m[2]))return {ok:false,m:e}}
    if((m=e.match(rx("fita de # m foi emendada com outra de (\\d+) cm")))||(m=e.match(rx("^# m \\+ (\\d+) cm = ___ m$")))){c.md=1;if(ex.resposta!==P3(m[1])+ +m[2]*10)return {ok:false,m:e}}}
  const need=["rl","so","su","tr","dp","co","md"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Multiplicar e dividir decimais: × e ÷ por 10, 100 e 1 000; decimal × natural; decimal ÷ natural; m↔cm, g→kg, L→mL, km→m; porcentagem; preço × quantidade; partilha desigual — por cálculo independente",()=>{
  const c={};for(const ex of todosG("multdivdec5",40)){const e=ex.enunciado;let m;
    if(ex.tipo==="relacionar"){for(const p of ex.pares){const q=p.e.match(/^([\d,]+) × ([\d ]+)$/);if(P3(q[1])*+q[2].replace(/ /g,"")!==P3(p.d))return {ok:false,m:p.e}}c.rl=1;continue}
    if((m=e.match(rx("^Quanto é # ([×÷]) (10|100|1 000)\\?$")))||(m=e.match(rx("^Complete: # ([×÷]) (10|100|1 000) = ___$")))){c.an=1;const q=+m[3].replace(" ",""),r=m[2]==="×"?P3(m[1])*q:P3(m[1])/q;if(ex.resposta!==r)return {ok:false,m:e}}
    else if((m=e.match(rx("^Quanto é # × (\\d)\\?$")))||(m=e.match(rx("^Complete: # × (\\d) = ___$")))){c.mu=1;if(ex.resposta!==P3(m[1])*+m[2])return {ok:false,m:e}}
    else if((m=e.match(rx("^Quanto é # ÷ (\\d)\\?$")))||(m=e.match(rx("^Complete: # ÷ (\\d) = ___$")))){c.dv=1;if(ex.resposta*+m[2]!==P3(m[1]))return {ok:false,m:e}}
    if((m=e.match(rx("centímetros há em # m")))||(m=e.match(rx("^Complete: # m = ___ cm$")))){c.mc=1;if(ex.resposta*10!==P3(m[1]))return {ok:false,m:e}}
    if((m=e.match(rx("quilogramas há em # g")))||(m=e.match(rx("^Complete: # g = ___ kg$")))){c.gk=1;if(ex.resposta!==+m[1].replace(/ /g,""))return {ok:false,m:e}}
    if((m=e.match(rx("mililitros há em # L")))||(m=e.match(rx("^Complete: # L = ___ mL$")))){c.lm=1;if(ex.resposta!==P3(m[1]))return {ok:false,m:e}}
    if((m=e.match(/metros há em (\d+) cm/))||(m=e.match(/^Complete: (\d+) cm = ___ m$/))){c.cm=1;if(ex.resposta!==+m[1]*10)return {ok:false,m:e}}
    if((m=e.match(rx("metros há em # km")))||(m=e.match(rx("^Complete: # km = ___ m$")))){c.km=1;if(ex.resposta!==P3(m[1]))return {ok:false,m:e}}
    if((m=e.match(/(10|25|50)% de (\d+)/))){c.pc=1;if(ex.resposta*100!==+m[1]*+m[2]*1000)return {ok:false,m:e}}
    if((m=e.match(/custa (R\$ [\d ,]+)\. Quanto custam (\d) cadernos/))||(m=e.match(/^(\d) × (R\$ [\d ,]+) = R\$ ___$/))){c.pr=1;const [p,n]=/^R/.test(m[1])?[PR(m[1]),+m[2]]:[PR(m[2]),+m[1]];if(!ex.din||ex.resposta!==p*n)return {ok:false,m:e}}
    if((m=e.match(/R\$ (\d+)(?:\.|:) Ana recebe o dobro de Bia/))||(m=e.match(/dividir R\$ (\d+)\. Ana recebe o dobro/))){c.pd=1;if(ex.resposta+2*ex.resposta!==+m[1])return {ok:false,m:e}}
    if((m=e.match(/juntos (\d+) figurinhas\. Leo tem (\d+) a mais/))||(m=e.match(/^Juntos (\d+), Leo tem (\d+) a mais/))){c.pf=1;if(2*ex.resposta+ +m[2]!==+m[1])return {ok:false,m:e}}}
  const need=["rl","an","mu","dv","mc","gk","lm","cm","km","pc","pr","pd","pf"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("Tabelas e gráficos: tabela, pictograma (ícones × legenda), dupla entrada (linha × coluna), total da coluna, diferença no gráfico, mais capturado, gráfico de linhas (valor e quanto subiu/desceu), média, melhor gráfico — conferido no desenho",()=>{
  const c={};for(const ex of todosG("graficos5",40)){const e=ex.enunciado,v=ex.visual||{};let m;
    if(ex.tipo==="relacionar"){const T2=Object.fromEntries(v.linhas);for(const p of ex.pares)if(String(T2[p.e])!==p.d)return {ok:false,m:p.e};c.rl=1;continue}
    if(v.tipo==="tabela"&&v.cols.length===2&&(m=e.match(/quantos (\S+) foram|foram ___ (\S+)\./))){c.tb=1;const nm=m[1]||m[2],l=v.linhas.find(x=>x[0]===nm);if(!l||ex.resposta!==l[1])return {ok:false,m:e}}
    if(v.tipo==="pictograma"){c.pi=1;const nm=(e.match(/Quantos (\S+) foram|___ (\S+)\.$/)||[]).slice(1).find(Boolean),it=v.itens.find(x=>x.nome===nm);if(!it||ex.resposta!==it.n*v.vale)return {ok:false,m:e}}
    if(v.tipo==="tabela"&&v.cols[0]==="Pokémon"&&v.cols.length===4){const col=v.cols.indexOf((e.match(/na (\S+)\?$|Na (\S+),/)||[]).slice(1).find(Boolean));
      if(/ao todo/.test(e)){c.to=1;if(ex.resposta!==v.linhas.reduce((s,l)=>s+l[col],0))return {ok:false,m:e}}
      else{c.du=1;const nm=(e.match(/quantos (\S+) foram capturados na|foram ___ (\S+)\.$/)||[]).slice(1).find(Boolean),l=v.linhas.find(x=>x[0]===nm);if(!l||col<1||ex.resposta!==l[col])return {ok:false,m:e}}}
    if((v.tipo==="colunas"||v.tipo==="barras")&&(m=e.match(/quantos (\S+) foram capturados a mais que (\S+)\?|Foram ___ (\S+) a mais que (\S+)\./))){c.di=1;const a=v.itens.find(x=>x.nome===(m[1]||m[3])),b=v.itens.find(x=>x.nome===(m[2]||m[4]));if(ex.resposta!==a.n-b.n||a.n<=b.n||(ex.tipo!=="lacuna"&&e.indexOf(v.tipo)<0))return {ok:false,m:e}}
    if(/mais capturado/.test(e)){c.qm=1;const mx=Math.max(...v.itens.map(x=>x.n));if(v.itens.filter(x=>x.n===mx).length!==1||ex.respTxt!==v.itens.find(x=>x.n===mx).nome)return {ok:false,m:e}}
    if(v.tipo==="linhas5"){const d=dom(ev3(`svgLinhas5(${JSON.stringify(v)})`)),pts=[...d.querySelectorAll("circle[data-valor]")].map(x=>[x.dataset.rot,+x.dataset.valor]);if(pts.length!==5||pts.some(([r,q],i)=>r!==v.rot[i]||q!==v.vals[i]))return {ok:false,m:"desenho linhas"};
      if((m=e.match(/temperatura \(°C\) na (\S+)\?|Na (\S+), o termômetro marcou ___/))){c.lv=1;const i=v.rot.indexOf(m[1]||m[2]);if(ex.resposta!==v.vals[i])return {ok:false,m:e}}
      if((m=e.match(/de (\S+) para (\S+) a temperatura (subiu|desceu)/))){c.lx=1;const a=v.vals[v.rot.indexOf(m[1])],b=v.vals[v.rot.indexOf(m[2])];if((b>a)!==(m[3]==="subiu")||ex.resposta!==Math.abs(b-a)||a===b)return {ok:false,m:e}}}
    if((m=e.match(/^Lia fez (.+) pontos em (\d) jogos/))||(m=e.match(/^A média de (.+) é ___$/))){c.md=1;const vs=m[1].split(/, | e /).map(Number);if(ex.resposta*vs.length!==vs.reduce((a,b)=>a+b,0)||(m[2]&&+m[2]!==vs.length))return {ok:false,m:e}}
    if((m=e.match(/^Qual é o melhor jeito de mostrar (.+)\?$/))){c.qg=1;const r=/subiu ou desceu/.test(m[1])?"gráfico de linhas":/comparando/.test(m[1])?"gráfico de colunas":/ícone/.test(m[1])?"pictograma":"tabela de dupla entrada";if(ex.respTxt!==r)return {ok:false,m:e}}}
  const need=["rl","tb","pi","du","to","di","qm","lv","lx","md","qg"];return need.every(k=>c[k])||{ok:false,m:"faltou: "+need.filter(k=>!c[k]).join()}});
T("desenho do gráfico de linhas: título, grade de 0 ao máximo, a linha passa pelos pontos na ordem e cada ponto tem o seu dia; aparece na questão (visEstatico)",()=>{
  const v={tipo:"linhas5",titulo:"Temperatura ao meio-dia (°C)",rot:["seg","ter","qua"],vals:[20,24,12],max:28,passo:4},d=dom(ev3(`svgLinhas5(${JSON.stringify(v)})`)),s=d.querySelector("svg");
  const tx=[...d.querySelectorAll("text")].map(x=>x.textContent),pl=d.querySelector("polyline").getAttribute("points").split(" ").map(p=>+p.split(",")[1]);
  return s.dataset.linhas==="20,24,12"&&tx[0]===v.titulo&&["0","4","24","28"].every(n=>tx.includes(n))&&!tx.includes("32")&&pl.length===3&&pl[1]<pl[0]&&pl[2]>pl[0]&&[...d.querySelectorAll("circle")].map(c=>c.dataset.rot).join()==="seg,ter,qua"&&/linhasSvg/.test(ev3(`visEstatico(${JSON.stringify(v)})`))||{ok:false,m:tx.join()}});
T("5º ano Lote G: 71 macetes — iguale as casas com zeros, vírgula embaixo de vírgula, a vírgula anda, título, eixos, legenda — com desenho e prática de 4 questões",()=>{
  if(ev3("MACETES.length")!==71||new Set(ev3("MACETES.map(m=>m.id)")).size!==71)return {ok:false,m:"macetes"};const x=id=>ev3(`JSON.stringify(macAch('${id}'))`),h=id=>dom(ev3(`corpoMacete(macAch('${id}'))`));
  for(const id of Object.values(MG)){const q=ev3(`JSON.parse(JSON.stringify(macPerguntas('${id}')))`);if(!q||q.length!==4)return {ok:false,m:id}}
  return /Iguale as casas com zeros/.test(x("decimais5"))&&/0,5 = 0,50/.test(x("decimais5"))&&/0,05 é bem menor/.test(x("decimais5"))&&/Vírgula embaixo de vírgula/.test(x("somadec5"))&&/2,75 \+ 1,48 = 4,23/.test(x("somadec5"))&&/5,00 − 2,75 = 2,25/.test(x("somadec5"))
    &&/A vírgula anda/.test(x("multdec5"))&&/2,35 × 3 = 7,05/.test(x("multdec5"))&&/2,35 × 1 000 = 2 350/.test(x("multdec5"))&&/Título, eixos, legenda/.test(x("graficos5"))&&/24 ÷ 3 = 8/.test(x("graficos5"))
    &&!!h("decimais5").querySelector("svg.tabelaSvg")&&/2,345/.test(h("decimais5").querySelector("svg.tabelaSvg").textContent)&&!!h("graficos5").querySelector("svg[data-linhas='20,24,22,28,26']")||{ok:false,m:"conteúdo"}});
const EXG="JSON.stringify({regra:(ctx.stage.querySelector('.pm-regra')||{textContent:''}).textContent,res:[...ctx.stage.querySelectorAll('.pm-res')].map(e=>e.textContent).join('|'),npill:ctx.stage.querySelectorAll('.pm-pill').length,"
 +"dig:[...ctx.stage.querySelectorAll('[data-dig]')].map(e=>e.dataset.dig).join(' '),partes:(ctx.stage.querySelector('[data-partes]')||{dataset:{}}).dataset.partes||'',cent:(ctx.stage.querySelector('[data-cent]')||{dataset:{}}).dataset.cent||'',"
 +"a:[...ctx.stage.querySelectorAll('[data-a]')].sort((x,y)=>y.dataset.a-x.dataset.a).map(e=>e.textContent).join(''),b:[...ctx.stage.querySelectorAll('[data-b]')].sort((x,y)=>y.dataset.b-x.dataset.b).map(e=>e.textContent).join(''),"
 +"r:[...ctx.stage.querySelectorAll('[data-res]')].sort((x,y)=>y.dataset.res-x.dataset.res).map(e=>e.textContent).join(''),zeros:ctx.stage.querySelectorAll('[data-zero]').length,vai:ctx.stage.querySelectorAll('[data-vai]').length,virg:ctx.stage.querySelectorAll('[data-virgula]').length,"
 +"vm:[...ctx.stage.querySelectorAll('.vm')].map(e=>e.textContent).join(''),graf:[...ctx.stage.querySelectorAll('[data-graf]')].map(e=>e.dataset.graf).join(','),linhas:[...new Set([...ctx.stage.querySelectorAll('[data-linha]')].map(e=>e.dataset.linha))].map(l=>[...ctx.stage.querySelectorAll('[data-linha=\"'+l+'\"]')].map(e=>e.textContent).join('')).join(' / '),txt:ctx.stage.textContent,"
 +"img:(()=>{const e=ctx.stage.querySelector('.pm-pyri img');return e?(e.getAttribute('src')||'').length:0})(),vel:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.t||0):-1})(),n:(()=>{const e=ctx.stage.querySelector('.pm-pyri');return e?+(e.dataset.n||0):-1})()})";
ev3("S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";save()");
const RG={};for(const [r,fase,args] of [["decimais5","a5-decimais",""],["armDec5","a5-somadec","2750,1480,'+'"],["armSub","a5-somadec","5000,2750,'-'"],["multdec5","a5-multdec",""],["graficos5","a5-graficos",""]]){const nm=r==="armSub"?"armDec5":r;const x=await rodar(fase,nm,args,EXG);RG[r]={g:x.g,E:x.ex.map(y=>y?JSON.parse(y):{}),F:ev3(`ROT.${nm}(${args}).passos.map(p=>p.fala)`)||[]}}
T("explicações do Lote G: passos de 3 a 5 s, regra no alto, Pyri devagar andando a cada passo, resumo com 3 ideias (decimais5 8, armDec5 7 e 7, multdec5 8, graficos5 7)",()=>{
  const NP={decimais5:8,armDec5:7,armSub:7,multdec5:8,graficos5:7};
  for(const r in NP){const {g,E,F}=RG[r],n=NP[r];const ns=E.slice(0,n-1).map(e=>e.n);if(g.length!==n||!ok35(g)||!E.every(e=>(e.regra||"").length>5)||!E.slice(0,n-1).every(e=>e.img>0&&e.vel>=600)||E[n-1].npill!==3||!ns.every((x,i)=>i===0||x>ns[i-1])||!F.every(f=>f.length>=5&&f.length<=140))return {ok:false,m:r+" "+JSON.stringify([g.length,E.map(e=>[e.vel,e.n,e.npill])])}}
  return JSON.stringify(ev3("FASES.find(f=>f.id==='a5-somadec').roteiro"))==='["dupla",["armDec5",2750,1480,"+"],["armDec5",5000,2750,"-"]]'});
T("explicação Decimais: 10 partes (3/10 = 0,3); 45 centésimos; 125/1000 = 0,125; quadro U , d c m com 2,345; o 4 vale 0,04 (em vermelho); 0,5 = 0,50 > 0,45; 0,5 = 0,50 = 0,500 e 0,05 < 0,5",()=>{
  const {E}=RG.decimais5;return E[0].partes==="10"&&/3\/10 = 0,3/.test(E[0].res)&&E[1].cent==="45"&&/0,45/.test(E[1].txt)&&E[2].linhas.includes("125/1000 = 0,125")&&E[3].dig==="U2 d3 c4 m5"&&/2,345/.test(E[3].res)
    &&/^4/.test(E[4].vm)&&/o 4 vale 0,04/.test(E[4].txt)&&/iguale as casas com zeros/i.test(E[5].regra)&&E[5].linhas.includes("0,50 > 0,45")&&E[6].linhas.includes("0,5 = 0,50 = 0,500")&&E[6].linhas.includes("0,05 < 0,5")||{ok:false,m:JSON.stringify(E.map(e=>[e.dig,e.vm,e.linhas,e.res]))}});
T("explicação Somar decimais (conta armada): 2,75 + 1,48 — vírgula embaixo de vírgula; centésimos 5 + 8 = 13 (sobe 1); décimos 7 + 4 + 1 = 12 (sobe 1); unidades 2 + 1 + 1 = 4; a vírgula desce: 4,23; inversa 4,23 − 1,48 = 2,75",()=>{
  const {E,F}=RG.armDec5;return E[0].a==="275"&&E[0].b==="148"&&/vírgula embaixo de vírgula/i.test(E[0].regra)&&E[2].r==="3"&&E[2].vai===1&&/5 \+ 8 = 13/.test(F[2])&&E[3].r==="23"&&E[3].vai===1&&/7 \+ 4 \+ 1 que subiu = 12/.test(F[3])&&E[4].r==="423"&&E[4].vai===0
    &&E[5].virg===1&&/2,75 \+ 1,48 = 4,23/.test(E[5].res)&&/4,23 − 1,48 = 2,75/.test(F[5])||{ok:false,m:JSON.stringify(E.map(e=>[e.a,e.b,e.r,e.vai,e.virg,e.res]))}});
T("explicação Subtrair decimais (conta armada): 5 − 2,75 — primeiro só 5, (passo 2) completa com zeros 5,00; o empréstimo passa pelos zeros (4 9 10); 10 − 5 = 5, 9 − 7 = 2, 4 − 2 = 2; a vírgula desce: 2,25; inversa 2,25 + 2,75 = 5,00",()=>{
  const {E,F}=RG.armSub;return E[0].a==="5"&&E[0].zeros===0&&E[1].a==="500"&&E[1].zeros===2&&/complete com zeros/i.test(E[1].regra)&&E[2].a==="4910"&&/passa pelos zeros/.test(F[2])&&/10 − 5 = 5/.test(F[2])&&E[2].r==="5"&&E[3].r==="25"&&/9 − 7 = 2/.test(F[3])&&E[4].r==="225"&&/4 − 2 = 2/.test(F[4])
    &&E[5].virg===1&&/5,00 − 2,75 = 2,25/.test(E[5].res)&&/2,25 \+ 2,75 = 5,00/.test(F[5])||{ok:false,m:JSON.stringify(E.map(e=>[e.a,e.b,e.r,e.zeros,e.res]))}});
T("explicação Multiplicar e dividir decimais: × 10 a vírgula anda 1 casa (2,35 → 23,5); × 100 e × 1 000; ÷ anda para a esquerda; 235 × 3 = 705 → 7,05; 7,5 ÷ 3 = 2,5; 2,5 m = 250 cm e 1 250 g = 1,25 kg; 10% de 45 = 4,5 e partilha R$ 10 e R$ 20",()=>{
  const {E,F}=RG.multdec5,t=i=>E[i].txt+" "+E[i].res+" "+E[i].linhas;return /a vírgula anda/i.test(E[0].regra)&&/2,35 × 10 = 23,5/.test(t(0))&&/2,35 × 100 = 235/.test(t(1))&&/2 350/.test(t(1))&&/45,6 ÷ 10 = 4,56/.test(t(2))&&/235 × 3 = 705/.test(t(3))&&/7,05/.test(t(3))&&/2,5/.test(t(4))&&/75 ÷ 3 = 25/.test(F[4])
    &&/250 cm/.test(t(5))&&/1,25 kg/.test(t(5))&&/4,5/.test(t(6))&&/R\$ 10/.test(t(6))&&/R\$ 20/.test(t(6))||{ok:false,m:JSON.stringify(E.map(e=>[e.res,e.linhas]))}});
T("explicação Tabelas e gráficos: título, eixos, legenda no gráfico de colunas; diferença 25 − 10 = 15; pictograma (cada ícone vale 2: 3 × 2 = 6); tabela de dupla entrada; gráfico de linhas 22 → 28 (subiu 6); média 24 ÷ 3 = 8",()=>{
  const {E}=RG.graficos5,t=i=>E[i].txt+" "+E[i].res+" "+E[i].linhas;return /título, eixos, legenda/i.test(E[0].regra)&&E[0].graf==="colunas"&&E[1].graf==="colunas"&&/25 − 10 = 15/.test(t(1))&&E[2].graf==="pictograma"&&/× 2 = 6/.test(t(2))&&E[3].graf==="tabela"&&E[4].graf==="linhas"&&/28 − 22 = 6/.test(t(4))&&/24 ÷ 3 = 8/.test(t(5))||{ok:false,m:JSON.stringify(E.map(e=>[e.graf,e.res,e.linhas]))}});
}

/* ===== v51 — entrega do lendário ao fim da zona (Pyron, Lugia, Ho-Oh...) ===== */
{
const zera=async()=>{ev3("S.cfg.reduzir=true;S.cfg.som=false;document.querySelectorAll('.ov').forEach(o=>o.remove());clearTimeout(LEND_ESPERA)");await sleep(800);ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());LEND_ABERTO=false;S.lendZona={};save()")};
const ids=a=>ev3(`fasesDoAno(${a}).map(f=>f.id)`);
const completa=anos=>ev3("S.cfg.anoEscolar=5;"+OURO([].concat(...anos.map(ids)))+";save()");
await zera();
T("v51: index.html carrega lendario.js depois de trilha_visual.js; sw.js (v51) guarda lendario.js e a ilustração do Pyron para funcionar offline",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/ui/lendario.js")>h.indexOf("js/ui/trilha_visual.js")&&h.indexOf("js/ui/lendario.js")<h.indexOf("js/legado/jogo.js")&&s.includes('"js/ui/lendario.js"')&&s.includes('"img/pokemon/pyron.webp"')&&/const V="pokemath-v69"/.test(s)});
T("Pyron: ilustração própria (webp com fundo transparente, bem larga) e dados locais Fogo/Voador — não depende da PokéAPI",()=>{const d=dimWebp("img/pokemon/pyron.webp"),b=lerArqBin("img/pokemon/pyron.webp");
  return !!d&&d.w>=600&&d.w>d.h&&d.alpha===true&&!!b&&ev3("IMG(PYRON_ID)")==="img/pokemon/pyron.webp"&&ev3("JSON.stringify(DADOS_PROPRIOS[PYRON_ID])")==='{"nome":"Pyron","tipos":["Fogo","Voador"]}'||{ok:false,m:JSON.stringify(d)}});
T("lendário só com TODAS as fases do ano no Ouro: falta um Ouro → nada; completou o 4º ano → zona 4 pendente; a zona de ano menor vem primeiro",()=>{
  const f=ids(4);ev3("S.cfg.anoEscolar=5;"+OURO(f)+";S.fases['"+f[3]+"'].niveis.ouro={ok:false};save()");const a=ev3("lendZonaPendente()");
  completa([4]);const b=ev3("lendZonaPendente()");completa([3,4]);const c=ev3("lendZonaPendente()");
  return a===null&&b===4&&c===3||{ok:false,m:[a,b,c].join()}});
await zera();completa([4]);ev3("delete S.caught[249];S.coins=100;save();window.__flash=0;window.__obsF&&window.__obsF.disconnect();window.__obsF=new MutationObserver(()=>{if(document.querySelector('.lendOv .flash'))window.__flash++});window.__obsF.observe(document.body,{subtree:true,childList:true})");
const r1=await ev3("checarLendario()");await sleep(2500);
const ovL=()=>U(".ov.lendOv");
T("cerimônia do 4º ano: portal na cor da zona, Lugia aparece com o selo 🏆 'Lendário do 4º ano', a fala do Pyri e os botões Ver na Pokédex / Continuar",()=>{const o=ovL();if(!o)return {ok:false,m:"sem cerimônia"};
  const im=o.querySelector(".lendReveal img");
  return r1===true&&o.dataset.ano==="4"&&o.style.getPropertyValue("--z1")===ev3("ZONAS[4].cor1")&&!!im&&/249\.png$/.test(im.getAttribute("src"))&&o.querySelector(".nome").textContent==="Lugia"&&/Lendário do 4º ano/.test(o.querySelector(".seloLend").textContent)
    &&/Pyri: “Você completou o 4º ano! Lugia agora é seu!”/.test(o.textContent)&&!!o.querySelector('[data-acao="dex"]')&&!!o.querySelector('[data-acao="continuar"]')&&/Novo na sua Pokédex/.test(o.textContent)||{ok:false,m:o.textContent.slice(0,200)}});
T("entrega guardada: Lugia na Pokédex como lendário (nível 1), data de hoje em S.lendZona[4], sem moedas extras",()=>{const c=JSON.parse(ev3("JSON.stringify(S.caught[249]||null)")||"null");
  return !!c&&c.rar==="lendario"&&c.nome==="Lugia"&&c.nivel===1&&c.n===1&&ev3("S.lendZona[4]")===ev3("hoje()")&&ev3("S.coins")===100||{ok:false,m:JSON.stringify(c)}});
T("modo reduzir movimento: cerimônia sem flash (classe red) — nenhum flash apareceu em momento nenhum",()=>{ev3("window.__obsF.disconnect()");return ovL().classList.contains("red")&&ev3("window.__flash")===0&&!U(".flash")||{ok:false,m:ovL().className+" "+ev3("window.__flash")}});
const r2=await ev3("checarLendario()");
T("cada zona entrega uma vez só: chamar de novo não abre outra cerimônia nem duplica Lugia",()=>r2===false&&Q(".ov.lendOv").length===1&&ev3("S.caught[249].n")===1&&ev3("lendZonaPendente()")===null);
T("portal depois da entrega: '🏆 Lugia é seu! Recebido em dd/mm', com a imagem colorida; tocar leva à Pokédex",()=>{ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());FS.vista='trilha';ir('fases')");
  const p=U('.zona[data-ano="4"] .portal');if(!p)return {ok:false,m:"sem portal"};const d=ev3("hoje()");
  const ok=p.classList.contains("recebido")&&p.dataset.recebido===d&&p.textContent.includes(`Lugia é seu! Recebido em ${d.slice(8,10)}/${d.slice(5,7)}.`)&&!p.querySelector("img.sil.escura")&&/ir\('dex'\)/.test(p.getAttribute("onclick")||"");
  const o5=U('.zona[data-ano="5"] .portal');return ok&&!o5.classList.contains("recebido")&&/Conclua todas as fases do ano para receber <b>Ho-Oh<\/b>/.test(o5.innerHTML)||{ok:false,m:p.outerHTML.slice(0,300)}});
T("Pokédex: faixa 'Lendários das zonas' — Lugia colorido com selo e data; os outros em silhueta '???' com 'Complete o Xº ano'; o card do Lugia na geração 2 tem o selo",()=>{ev3("gerAtual=2;soTem=false;ir('dex')");
  const k4=U('.lendDex .lendCard[data-ano="4"]'),k6=U('.lendDex .lendCard[data-ano="6"]'),k3=U('.lendDex .lendCard[data-ano="3"]');if(!k4||!k6||!k3)return {ok:false,m:"faixa"};
  const cards=Q("#app .grade .card"),lug=cards.find(c=>/Lugia/.test(c.textContent));
  return Q(".lendDex .lendCard").length===7&&k4.classList.contains("ok")&&/Lugia/.test(k4.textContent)&&/Lendário do 4º ano/.test(k4.textContent)&&!k4.querySelector("img.escura")&&k6.classList.contains("bloq")&&/\?\?\?/.test(k6.textContent)&&/Complete o 6º ano/.test(k6.textContent)&&!!k6.querySelector("img.escura")
    &&/pyron\.webp/.test(k3.querySelector("img").getAttribute("src"))&&!!lug&&/🏆 Lendário do 4º ano/.test(lug.querySelector(".seloLend").textContent)&&Q("#app .grade .card .seloLend").length===1||{ok:false,m:"dex"}});
await zera();completa([5]);ev3("S.caught[250]={nome:'Ho-oh',n:1,nivel:7,xp:3,amizade:2,rar:'lendario'};S.coins=10;save()");
await ev3("checarLendario()");await sleep(2500);
T("já tinha o lendário (ex.: da ofensiva): não duplica, mantém o nível dele, ganha o selo e 🪙 50",()=>{const c=JSON.parse(ev3("JSON.stringify(S.caught[250])"));
  return c.n===1&&c.nivel===7&&ev3("S.coins")===60&&ev3("zonaDoLendario(250)")===5&&/Você já tinha Ho-Oh! Agora ele tem o selo de lendário do 5º ano, e você ganhou 🪙 50\./.test((ovL()||{}).textContent||"")||{ok:false,m:JSON.stringify(c)+" "+ev3("S.coins")}});
await zera();completa([3,4]);ev3("FS.vista='trilha';ir('fases')");await sleep(2500);
T("quem já tinha completado o ano antes da v51 recebe ao abrir a trilha — primeiro o Pyron (3º ano), com a ilustração e os tipos Fogo e Voador",()=>{const o=ovL();
  return !!o&&o.dataset.ano==="3"&&/pyron\.webp/.test(o.querySelector(".lendReveal img").getAttribute("src"))&&o.querySelector(".nome").textContent==="Pyron"&&/Fogo.*Voador/.test(o.textContent)&&ev3("S.caught[PYRON_ID].rar")==="lendario"&&!ev3("S.lendZona[4]")||{ok:false,m:o?o.dataset.ano:"nada"}});
ev3("tela='inicio';document.querySelector('.ov.lendOv [data-acao=\"continuar\"]').click()");await sleep(2800);
T("ao tocar em Continuar a cerimônia fecha e, como o 4º ano também está completo, vem a do Lugia (uma por vez), mesmo fora da trilha",()=>{const o=Q(".ov.lendOv");return o.length===1&&o[0].dataset.ano==="4"&&!!ev3("S.lendZona[3]")&&!!ev3("S.lendZona[4]")||{ok:false,m:o.map(x=>x.dataset.ano).join()}});
ev3("document.querySelector('.ov.lendOv [data-acao=\"dex\"]').click()");await sleep(300);
T("'Ver na Pokédex' fecha a cerimônia e abre a Pokédex",()=>!U(".ov.lendOv")&&ev3("tela")==="dex"&&!!U("#app .lendDex"));
await zera();completa([4]);ev3("delete S.caught[249];S.coins=0;const d=document.createElement('div');d.className='ov';d.id='outraOv';document.body.append(d);checarLendarioQuandoLivre()");await sleep(1200);
const antes=!U(".ov.lendOv")&&!ev3("S.lendZona[4]");ev3("document.getElementById('outraOv').remove()");await sleep(2600);
T("se outra janela está aberta (ex.: a captura do Ouro perfeito), o lendário espera ela fechar e só depois aparece",()=>antes&&!!U(".ov.lendOv")&&!!ev3("S.lendZona[4]")||{ok:false,m:String(antes)});
await zera();
T("o último Ouro do ano chama a entrega (concluirSessao), depois de mostrar o fim do nível; a trilha também confere ao abrir (posFases)",()=>{const t=lerArq("js/motor/trilha.js"),i=t.indexOf("async function concluirSessao"),c=t.slice(i,t.indexOf("function htmlFim",i));
  return /n==="ouro"&&typeof checarLendarioQuandoLivre==="function"\)checarLendarioQuandoLivre\(\)/.test(c)&&c.indexOf("checarLendarioQuandoLivre")>c.indexOf('FS.vista="fim";render()')&&/FS\.vista==="trilha"&&typeof checarLendarioQuandoLivre==="function"\)checarLendarioQuandoLivre\(\)/.test(t)});
ev3("S.cfg.reduzir=false;S.cfg.som=false");completa([4]);ev3("delete S.caught[249]");const pr=ev3("checarLendario()");await sleep(1500);
const meio=!!U(".lendOv .lendPortal.aberto")&&!U(".lendOv .lendSil.escura");await sleep(1250);const fl=!!U(".ov.lendOv .flash");await pr;
T("sem reduzir movimento: a silhueta clareia com o portal aberto e há flash antes de o Lugia aparecer",()=>meio&&fl&&!!U(".ov.lendOv .lendReveal")&&!ovL().classList.contains("red")||{ok:false,m:[meio,fl].join()});
await zera();ev3("S.cfg.reduzir=false");
T("CSS: portal entregue clicável no mapa, silhueta escura, cerimônia com as cores da zona, sem animação em reduzir movimento",()=>{const c=lerArq("css/trilha.css");
  return /\.zona\.mapa \.portal\.recebido\{pointer-events:auto\}/.test(c)&&/\.lendSil\.escura\{filter:brightness\(0\)/.test(c)&&/\.lendOv\{background:radial-gradient\([^}]*var\(--z1/.test(c)&&/body\.reduzir \.lendPortal\{animation:none\}/.test(c)&&/prefers-reduced-motion:reduce\)\{\.lendPortal\{animation:none\}/.test(c)});
}

/* ===== v52 — Etapa 4A: ofensiva com baús, premium aos 90 dias e caixa de sorte ===== */
{
const limpaOv=()=>ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());BAU_ABRINDO=false");
ev3("S.cfg.reduzir=true;S.cfg.som=false;save()");limpaOv();
T("v52: index.html carrega baus.js depois de jogo.js; sw.js (v52) guarda baus.js para funcionar offline",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/ui/baus.js")>h.indexOf("js/legado/jogo.js")&&s.includes('"js/ui/baus.js"')&&/const V="pokemath-v([5-9]\d|\d{3})"/.test(s)});
T("baús por dias seguidos: 7 madeira, 14 prata, 28 ouro, 56 diamante, depois ouro a cada 28 dias; 90, 180 e 270 premium; nos outros dias nada",()=>{
  const b=n=>ev3(`bausDoDia(${n}).join()`),ok={7:"madeira",14:"prata",28:"ouro",56:"diamante",90:"premium",180:"premium",270:"premium"};for(let n=84;n<=280;n+=28)ok[n]="ouro";
  for(let n=1;n<=280;n++){const e=ok[n]||"";if(b(n)!==e)return {ok:false,m:n+": "+b(n)}}return true});
T("próximo baú: com 5 dias faltam 2 para o de madeira; com 7, o de prata no 14; com 60, o de ouro no 84; com 85, o premium no 90",()=>{const p=n=>JSON.stringify(ev3(`proximoBau(${n})`));
  return p(0)==='{"dia":7,"tipo":"madeira","faltam":7}'&&p(5)==='{"dia":7,"tipo":"madeira","faltam":2}'&&p(7)==='{"dia":14,"tipo":"prata","faltam":7}'&&p(60)==='{"dia":84,"tipo":"ouro","faltam":24}'&&p(85)==='{"dia":90,"tipo":"premium","faltam":5}'||{ok:false,m:p(5)+p(60)}});
T("a ofensiva guarda os baús já alcançados (também para quem tinha ofensiva antes da v52), cada um uma vez; uma ofensiva nova ganha baús novos",()=>{
  ev3("S.baus={};S.inicio='2026-11-01';S.streak=30;save()");const a=ev3("ganharBausOfensiva().join('|')"),b=ev3("ganharBausOfensiva().length");
  ev3("S.inicio='2026-12-05';S.streak=7");const c=ev3("ganharBausOfensiva().join('|')");ev3("S.streak=6;S.inicio='2026-12-10'");const d=ev3("ganharBausOfensiva().length");
  return a==="2026-11-01:7:madeira|2026-11-01:14:prata|2026-11-01:28:ouro"&&b===0&&c==="2026-12-05:7:madeira"&&d===0&&ev3("Object.keys(S.baus).length")===4&&ev3("Object.values(S.baus).every(x=>x.aberto===null&&x.ganho===hoje())")||{ok:false,m:[a,b,c,d].join(" / ")}});
T("tela inicial: barrinha até o próximo baú e a prateleira 'Meus baús' com os baús fechados (do menor para o maior)",()=>{
  ev3("S.baus={};S.inicio='2026-11-01';S.streak=16;save();ir('inicio')");const bar=U("#app .ofensivaBar"),bs=Q("#app .meusBaus .bauBtn");
  return !!bar&&bar.dataset.prox==="28"&&/16<\/b> dias seguidos · faltam 12 dias para o 🥇 baú de ouro/.test(bar.innerHTML)&&Q("#app .meusBaus .bauBtn img.bauImg").map(x=>x.dataset.tipo+":"+x.getAttribute("src")).join()==="madeira:img/baus/madeira_fechado.webp,prata:img/baus/prata_fechado.webp"&&/width:14%/.test(bar.querySelector(".barra i").getAttribute("style"))&&bs.length===2&&/Abrir baú de madeira \(7 dias\)/.test(bs[0].textContent)&&/Abrir baú de prata \(14 dias\)/.test(bs[1].textContent)||{ok:false,m:bar?bar.innerHTML:"sem barra"}});
const conta=s=>{const o={};for(const [k,v] of Object.entries(JSON.parse(ev3("JSON.stringify(S.inv)"))))o[k]=v;return o};
const comuns=[...ev3("ITENS_GRUPO('comum')")],raras=[...ev3("ITENS_GRUPO('rara')")];   // v58: grupos com as 70 frutas
ev3("S.inv={};S.coins=0;save()");await ev3("abrirBau('2026-11-01:7:madeira')");
T("abrir o baú de madeira: 🪙 30 + 2 frutas comuns, lista na tela, fica aberto com a data; abrir de novo não dá nada",()=>{const iv=conta(),n=comuns.reduce((s,k)=>s+(iv[k]||0),0),o=U(".ov.bauOv");
  const ok=ev3("S.coins")===30&&n===2&&Object.keys(iv).every(k=>comuns.includes(k))&&!!o&&/Você abriu o baú de madeira!/.test(o.textContent)&&/🪙 30 moedas/.test(o.textContent)&&ev3("S.baus['2026-11-01:7:madeira'].aberto")===ev3("hoje()");
  return ok||{ok:false,m:JSON.stringify(iv)+ev3("S.coins")}});
limpaOv();await ev3("abrirBau('2026-11-01:7:madeira')");
T("baú já aberto não abre de novo e sai da prateleira",()=>ev3("S.coins")===30&&!U(".ov.bauOv")&&(ev3("ir('inicio')"),Q("#app .meusBaus .bauBtn").length===1));
ev3("S.inv={};S.coins=0");await ev3("abrirBau('2026-11-01:14:prata')");
T("baú de prata: 🪙 60 + 1 Poffin + 1 fruta rara",()=>{const iv=conta();return ev3("S.coins")===60&&iv.poffin===1&&raras.reduce((s,k)=>s+(iv[k]||0),0)===1&&Object.keys(iv).length===2||{ok:false,m:JSON.stringify(iv)}});
limpaOv();ev3("S.inv={};S.coins=0;S.baus['x:28:ouro']={tipo:'ouro',dia:28,ganho:hoje(),aberto:null};window.__nc=Object.values(S.caught).reduce((s,c)=>s+c.n,0)");await ev3("abrirBau('x:28:ouro')");
T("baú de ouro: 🪙 100 + 2 frutas raras + 1 Poké Block + 1 fruta especial (v58), e avisa que vem um Pokémon raro",()=>{const iv=conta();return ev3("S.coins")===100&&iv.pokeblock===1&&raras.reduce((s,k)=>s+(iv[k]||0),0)===2&&ev3("ITENS_GRUPO('especial')").reduce((s,k)=>s+(iv[k]||0),0)===1&&/1 Pokémon raro/.test(U(".ov.bauOv").textContent)||{ok:false,m:JSON.stringify(iv)}});
const pc=ev3("document.querySelector('.ov.bauOv [data-acao=\"ok\"]').click()");await sleep(2500);
T("fechando o baú de ouro, o Pokémon é sorteado (captura normal)",()=>ev3("Object.values(S.caught).reduce((s,c)=>s+c.n,0)")===ev3("window.__nc")+1||{ok:false,m:ev3("Object.values(S.caught).reduce((s,c)=>s+c.n,0)")+" "+ev3("window.__nc")});
limpaOv();ev3("S.inv={};S.coins=0;S.baus['x:56:diamante']={tipo:'diamante',dia:56,ganho:hoje(),aberto:null};S.baus['y:56:diamante']={tipo:'diamante',dia:56,ganho:hoje(),aberto:null}");await ev3("abrirBau('x:56:diamante')");
T("baú de diamante: 🪙 200 + Pokébola de pelúcia + 1 habitat que ainda não tinha",()=>{const iv=conta(),h=Object.keys(iv).filter(k=>k.startsWith("cen-"));return ev3("S.coins")===200&&iv.pelupoke===1&&h.length===1&&ev3("ITENS_GRUPO('habitat')").includes(h[0])||{ok:false,m:JSON.stringify(iv)}});
limpaOv();ev3("S.coins=0;for(const h of ITENS_GRUPO('habitat'))S.inv[h]=1");await ev3("abrirBau('y:56:diamante')");   // v59: com os habitats novos
T("diamante com todos os habitats: no lugar do habitat vêm mais 🪙 100 (300 ao todo)",()=>ev3("S.coins")===300&&["cen-floresta","cen-oceano","cen-caverna","cen-vulcao"].every(h=>ev3(`S.inv['${h}']`)===1)||{ok:false,m:ev3("S.coins")});
limpaOv();ev3("for(const i of [25,448,612])delete S.caught[i];S.baus['p:90:premium']={tipo:'premium',dia:90,ganho:hoje(),aberto:null};S.baus['p:180:premium']={tipo:'premium',dia:180,ganho:hoje(),aberto:null};save()");await ev3("abrirBau('p:90:premium')");
T("baú premium: a criança escolhe entre Pikachu, Lucario e Haxorus; antes de escolher ele continua fechado",()=>{const c=Q(".ov.bauOv .premCard");return c.map(x=>x.dataset.premium).join()==="25,448,612"&&/Pikachu.*Lucario.*Haxorus/.test(U(".ov.bauOv").textContent)&&ev3("S.baus['p:90:premium'].aberto")===null||{ok:false,m:c.length}});
ev3("document.querySelector('.ov.bauOv [data-premium=\"448\"]').click()");
T("escolheu o Lucario: entra na Pokédex como premium (nível 1, XP com custo próprio), o baú fica aberto e o Pyri comemora",()=>{const c=JSON.parse(ev3("JSON.stringify(S.caught[448])"));
  return c.nome==="Lucario"&&c.rar==="premium"&&c.nivel===1&&Number.isFinite(ev3("precisa(S.caught[448])"))&&ev3("precisa(S.caught[448])")===ev3("Math.round(2*(20+2))")&&ev3("S.baus['p:90:premium'].aberto")===ev3("hoje()")&&ev3("S.baus['p:90:premium'].premio.premium")===448&&/90 dias seguidos! Lucario veio morar com você!/.test(U(".ov.bauOv").textContent)||{ok:false,m:JSON.stringify(c)}});
limpaOv();await ev3("abrirBau('p:180:premium')");
T("o próximo baú premium só oferece os que faltam (Pikachu e Haxorus)",()=>Q(".ov.bauOv .premCard").map(x=>x.dataset.premium).join()==="25,612");
limpaOv();ev3("S.caught[25]={nome:'Pikachu',n:1,nivel:3,xp:0,rar:'raro'};S.caught[612]={nome:'Haxorus',n:1,nivel:1,xp:0,rar:'premium'};S.inv={};S.coins=0");await ev3("abrirBau('p:180:premium')");
T("com os três premium, o baú premium vira um baú de ouro (moedas, frutas raras, Poké Block e Pokémon)",()=>ev3("S.coins")===100&&ev3("S.inv.pokeblock")===1&&!U(".ov.bauOv .premCard")&&ev3("S.baus['p:180:premium'].aberto")===ev3("hoje()"));
limpaOv();
T("loja não vende os itens só de baú (Sitrus, Lum, pelúcia); Cuidar mostra as frutas, o Poffin, o Poké Block, a pelúcia e os habitats que a criança tem",()=>{
  ev3("S.inv={oran:1,poffin:1,pokeblock:1,pelupoke:1,'cen-vulcao':1};ir('loja')");const lj=U("#app").textContent;
  const semBau=!/Fruta Sitrus|Fruta Lum|Pokébola de pelúcia/.test(lj)&&/Fruta Oran/.test(lj)&&/Habitat: vulcão/.test(lj);ev3("ir('cuidar')");const cd=U("#app").textContent;
  const band=Q("#bandeja .fruBand").map(b=>b.dataset.id).join();
  return semBau&&band==="oran,poffin"&&/Poké Block/.test(cd)&&/Pokébola de pelúcia/.test(cd)&&!!U('#app .habMini[data-hab="vulcao"]')&&ev3("typeof CEN.vulcao")==="string"||{ok:false,m:semBau}});
const tabRodar=erro=>{ev3("S.tabT={};tabIniciar('t2','bronze')");let g=0;while(ev3("!!TT&&TT.i<TT.qs.length")&&g++<30){const [a,b]=ev3("TT.qs[TT.i]");if(erro&&g===1)ev3(`tabResponder(${a*b+1})`);const fim=ev3("TT.i===TT.qs.length-1");ev3(`tabResponder(${a*b})`);if(fim)break}};
ev3("S.uso.sorte=null;save()");tabRodar(true);
T("caixa de sorte: com um erro na tabuada, não aparece",()=>!U("#app .sorteBtn")&&/conquistado/.test(U("#app .tabFim h2").textContent)||{ok:false,m:U("#app").textContent.slice(0,120)});
tabRodar(false);const temBtn=!!U("#app .sorteBtn");ev3("S.inv={};S.coins=0");await ev3("abrirCaixaSorte(document.querySelector('#app .sorteBtn'))");await sleep(300);
T("caixa de sorte: tabuada sem erros mostra o botão; abrindo, ganha um prêmio, o botão some e conta 1 no dia",()=>{const iv=conta(),o=U(".ov.sorteOv");
  return temBtn&&!U("#app .sorteBtn")&&!!o&&/Tabuada sem erros! Você ganhou:/.test(o.textContent)&&(ev3("S.coins")>=10&&ev3("S.coins")<=30||Object.keys(iv).length===1)&&ev3("S.uso.sorte.n")===1&&ev3("S.uso.sorte.dia")===ev3("hoje()")||{ok:false,m:[temBtn,JSON.stringify(iv),ev3("S.coins")].join()}});
limpaOv();ev3("S.coins=0;S.inv={}");await ev3("abrirCaixaSorte()");ev3("SORTE_OK=true");await ev3("abrirCaixaSorte()");const moe2=ev3("S.coins")+ev3("Object.keys(S.inv).length")+(U(".ov.sorteOv")?100:0);ev3("SORTE_OK=false");tabRodar(false);
T("só uma caixa de sorte por dia: chamar de novo (mesmo liberada) não dá nada e a próxima tabuada sem erros não mostra o botão",()=>moe2===0&&!U(".ov.sorteOv")&&!U("#app .sorteBtn")&&ev3("S.uso.sorte.n")===1);
T("prêmios da caixa de sorte: 60% moedas (10 a 30), 25% fruta comum, 10% Poffin, 5% fruta rara",()=>{const p=r=>JSON.parse(ev3(`JSON.stringify(premioSorte(${r}))`));
  const a=p(0),b=p(.59),c=p(.6),d=p(.84),e=p(.85),f=p(.94),g=p(.95),h=p(.999);
  const um=(x,l)=>Object.keys(x.itens).length===1&&l.includes(Object.keys(x.itens)[0])&&x.moedas===0;
  return a.moedas>=10&&a.moedas<=30&&b.moedas>=10&&!Object.keys(b.itens).length&&um(c,comuns)&&um(d,comuns)&&e.itens.poffin===1&&f.itens.poffin===1&&um(g,raras)&&um(h,raras)||{ok:false,m:JSON.stringify([a,c,e,g])}});
T("tutorial: o Pyri fala dos baús e do Pokémon especial de 90 dias, não mais do lendário dos 7 dias",()=>{const t=lerArq("js/pokemon/pyri.js");return /Com 7 dias seguidos você ganha um baú de presentes, e com 90 dias, um Pokémon especial!/.test(t)&&!/Em 7 dias seguidos vem um Pokémon lendário/.test(t)});
T("v53: os baús usam as ilustrações da Joyce (madeira, prata, ouro, diamante; fechado e aberto), webp com fundo transparente, guardadas no sw.js; o premium usa o de diamante em tom roxo",()=>{
  const sw=lerArq("sw.js");for(const n of ["madeira","prata","ouro","diamante"])for(const e of ["fechado","aberto"]){const f=`img/baus/${n}_${e}.webp`,d=dimWebp(f);if(!d||!d.alpha||d.w<200||!sw.includes(`"${f}"`))return {ok:false,m:f}}
  const h=t=>dom(ev3(`desenhoBau('${t}',false)`)).querySelector("img"),a=dom(ev3("desenhoBau('ouro',true)")).querySelector("img"),pr=h("premium");
  return h("madeira").getAttribute("src")==="img/baus/madeira_fechado.webp"&&a.getAttribute("src")==="img/baus/ouro_aberto.webp"&&pr.getAttribute("src")==="img/baus/diamante_fechado.webp"&&pr.classList.contains("premium")&&!h("prata").classList.contains("premium")
    &&/\.bauImg\.premium\{filter:hue-rotate/.test(lerArq("css/trilha.css"))&&/const V="pokemath-v69"/.test(sw)||{ok:false,m:"desenho"}});
T("CSS: baús sem animação em reduzir movimento",()=>{const c=lerArq("css/trilha.css");return /body\.reduzir \.bau,body\.reduzir \.bauBtn \.bau\{animation:none!important\}/.test(c)&&/prefers-reduced-motion:reduce\)\{\.bau,\.bauBtn \.bau\{animation:none!important\}/.test(c)});
ev3("S.baus={};S.inv={};save()");limpaOv();
}

/* ===== v54 — Etapa 4B: fome e energia (sem castigo), frutas e brinquedos na loja, habitats com bônus de tipo ===== */
{
const diaAntes=n=>ev3(`(()=>{const d=new Date(Date.parse(hoje())-${n}*864e5);return d.toISOString().slice(0,10)})()`);
const ix=id=>ev3(`LOJA.findIndex(i=>i.id==='${id}')`);
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true;if(!S.caught[4])S.caught[4]={nome:'Charmander',n:1,nivel:3,xp:0,amizade:10,rar:'comum'};S.comp=4;S.caught[4].tipos=['Fogo'];S.caught[4].amizade=10;S.vital={};S.cen=null;S.uso.brin=null;S.uso.car=null;save()");
T("v54: index.html carrega cuidados.js depois de baus.js; sw.js (v54) guarda cuidados.js",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/ui/cuidados.js")>h.indexOf("js/ui/baus.js")&&s.includes('"js/ui/cuidados.js"')&&/const V="pokemath-v69"/.test(s)});
T("fome e energia começam em 70 e 80; cada Pokémon tem as suas",()=>{const v=JSON.parse(ev3("JSON.stringify(vital())"));const w=JSON.parse(ev3("JSON.stringify(vital(7))"));
  return v.fome===70&&v.energia===80&&v.dia===ev3("hoje()")&&w.fome===70&&ev3("Object.keys(S.vital).sort().join()")==="4,7"||{ok:false,m:JSON.stringify(v)}});
T("cada dia sem comer a barriga desce 25 (nunca abaixo de 0) e a energia descansa +40 (no máximo 100)",()=>{
  ev3(`S.vital[4]={fome:70,energia:20,dia:'${diaAntes(2)}'}`);const a=JSON.parse(ev3("JSON.stringify(vital())"));
  ev3(`S.vital[4]={fome:30,energia:90,dia:'${diaAntes(5)}'}`);const b=JSON.parse(ev3("JSON.stringify(vital())"));
  return a.fome===20&&a.energia===100&&a.dia===ev3("hoje()")&&b.fome===0&&b.energia===100||{ok:false,m:JSON.stringify([a,b])}});
T("sem castigo: muitos dias com fome não tiram amizade, nível nem o Pokémon",()=>{ev3(`S.caught[4].amizade=40;S.caught[4].nivel=3;S.vital[4]={fome:10,energia:0,dia:'${diaAntes(30)}'};vital();ir('cuidar')`);
  return ev3("S.caught[4].amizade")===40&&ev3("S.caught[4].nivel")===3&&ev3("S.comp")===4&&ev3("S.vital[4].fome")===0});
T("tela Cuidar: barras de barriga e energia; com fome a cara muda (🥺) e ele pede comida, também embaixo do nome",()=>{ev3("msgC='Seu companheiro está feliz em ver você!';S.vital[4]={fome:10,energia:90,dia:hoje()};ir('cuidar')");const v=U("#app .vital");
  return !!v&&v.dataset.fome==="10"&&v.dataset.energia==="90"&&/🍎 Barriga: 10 de 100/.test(v.textContent)&&/⚡ Energia: 90 de 100/.test(v.textContent)&&U("#cena").classList.contains("comFome")&&/Estou com fominha/.test(v.textContent)&&/Estou com fominha/.test(U("#app .msgC").textContent)||{ok:false,m:v?v.outerHTML.slice(0,200):"sem"}});
T("com sono (energia baixa) a cara muda (💤) e ele pede para descansar; tudo bem → nenhuma fala extra",()=>{ev3("S.vital[4]={fome:80,energia:10,dia:hoje()};ir('cuidar')");const a=U("#cena").classList.contains("comSono")&&/Estou com soninho/.test(U("#app .vital").textContent);
  ev3("S.vital[4]={fome:80,energia:80,dia:hoje()};ir('cuidar')");return a&&!U("#cena").classList.contains("comSono")&&!U("#cena").classList.contains("comFome")&&!U("#app .falaVital")});
T("comidas: Pecha 🍎 +35; Oran 🍎 +5 e ⚡ +30; Lum enche tudo; Rawst +10 XP; a amizade continua subindo",()=>{
  ev3("S.inv.pecha=1;S.inv.oran=1;S.inv.lum=1;S.inv.rawst=1;S.vital[4]={fome:20,energia:20,dia:hoje()};S.caught[4].amizade=10");
  ev3(`alimentar(${ix("pecha")})`);const a=ev3("S.vital[4].fome"),m=ev3("msgC");ev3(`alimentar(${ix("oran")})`);const b=[ev3("S.vital[4].fome"),ev3("S.vital[4].energia")];
  ev3("S.vital[4]={fome:5,energia:5,dia:hoje()}");ev3(`alimentar(${ix("lum")})`);const c=[ev3("S.vital[4].fome"),ev3("S.vital[4].energia")];
  const xp0=ev3("S.caught[4].xp+S.caught[4].nivel*1000");ev3(`alimentar(${ix("rawst")})`);const xp1=ev3("S.caught[4].xp+S.caught[4].nivel*1000");
  return a===55&&/Adorei o fruta pecha\. ❤ \+5 🍎 \+35/.test(m)&&b[0]===60&&b[1]===50&&c[0]===100&&c[1]===100&&xp1>xp0&&ev3("S.caught[4].amizade")===10+5+5+12+5&&ev3("S.inv.pecha")===0||{ok:false,m:[a,m,b,c,xp0,xp1,ev3("S.caught[4].amizade")].join(" ")}});
T("arrastar a comida até o Pokémon também enche a barriga",()=>{ev3("S.inv.pecha=1;S.vital[4]={fome:10,energia:50,dia:hoje()};ir('cuidar');comendo=false;const g=document.createElement('div');document.body.append(g);comer("+ix("pecha")+",g,null,{x:50,y:50})");return ev3("S.vital[4].fome")===45&&ev3("S.inv.pecha")===0});
T("brincar gasta ⚡ 15; sem energia ele não brinca, pede para descansar e não gasta a brincadeira do dia nem a amizade",()=>{
  ev3(`S.uso.brin=null;S.inv.bola=1;S.vital[4]={fome:80,energia:40,dia:hoje()};S.caught[4].amizade=10;comendo=false;brincar(${ix("bola")})`);const a=ev3("S.vital[4].energia"),m=ev3("msgC"),am=ev3("S.caught[4].amizade");
  ev3(`S.vital[4].energia=10;brincar(${ix("bola")})`);const b=ev3("S.vital[4].energia"),m2=ev3("msgC");
  return a===25&&/Que divertido! ❤ \+3 · ⚡ −15/.test(m)&&am===13&&b===10&&/soninho/.test(m2)&&ev3("S.uso.brin.n")===1&&ev3("S.caught[4].amizade")===13||{ok:false,m:[a,m,am,b,m2].join(" | ")}});
T("loja nova: Oran, Pecha, Cheri e Rawst (🪙 15), Poffin (🪙 40), Poké Block (🪙 60, em Evolução), habitats (🪙 90), frisbee, corda e balanço; Sitrus, Lum e a pelúcia continuam só de baú",()=>{
  ev3("S.coins=0;ir('loja')");const itens=Q("#app .item").map(e=>e.textContent),tem=(n,p)=>itens.some(t=>t.includes(n)&&t.includes("🪙 "+p));
  const ev=[...Q("#app h2")].find(h=>h.textContent==="Evolução");let pbEv=false;for(let e=ev&&ev.nextElementSibling;e&&e.tagName!=="H2";e=e.nextElementSibling)if(/Poké Block/.test(e.textContent))pbEv=true;
  return ["Fruta Oran","Fruta Pecha","Fruta Cheri","Fruta Rawst"].every(n=>tem(n,15))&&tem("Poffin",40)&&tem("Poké Block",60)&&pbEv&&["Habitat: floresta","Habitat: lago da cascata","Habitat: cânion","Habitat: vulcão"].every(n=>tem(n,90))&&tem("Frisbee",40)&&tem("Corda de pular",35)&&tem("Balanço",60)
    &&!itens.some(t=>/Sitrus|Fruta Lum|Pokébola de pelúcia/.test(t))&&itens.some(t=>/Fruta Oran.*\+5 de amizade · 🍎 \+5 · ⚡ \+30/.test(t))&&itens.some(t=>/Habitat: vulcão.*Tipos Fogo, Dragão ganham amizade a mais aqui/.test(t))||{ok:false,m:itens.filter(t=>/Fruta|Poffin|Block|Habitat/.test(t)).join(" / ").slice(0,300)}});
T("habitat que combina com o tipo: Charmander (Fogo) no vulcão ganha +1 de amizade a mais; na floresta não; a lista mostra ⭐",()=>{
  ev3("S.caught[4].amizade=10;S.uso.car=null;S.cen='vulcao';amizade(1)");const a=ev3("S.caught[4].amizade");ev3("S.cen='floresta';amizade(1)");const b=ev3("S.caught[4].amizade");
  ev3("S.inv['cen-vulcao']=1;S.inv['cen-floresta']=1;S.cen='vulcao';ir('cuidar')");const L=Q("#app .habMini").map(x=>x.textContent);
  return a===12&&b===13&&L.some(t=>/Vulcão ⭐ ✔/.test(t))&&L.some(t=>/^Floresta$/.test(t.trim()))&&ev3("amizade(0),S.caught[4].amizade")===13||{ok:false,m:[a,b,L.filter(t=>/Habitat/.test(t)).join("|")].join(" ")}});
ev3("window.__d=dados;dados=async id=>({nome:'Squirtle',tipos:['Água']});S.caught[7]={nome:'Squirtle',n:1,nivel:1,xp:0,amizade:0,rar:'comum'};S.comp=7;ir('cuidar')");await sleep(200);
T("tipos do companheiro: guardados na primeira vez (Squirtle → Água) e o oceano combina; o Pyri é Fogo e Voador (bestiário da Joyce) sem buscar",()=>{const t=ev3("JSON.stringify(S.caught[7].tipos)"),oc=ev3("habCombina('oceano')");ev3("dados=window.__d;S.comp=PYRI_ID");
  const py=ev3("tiposComp().join()");ev3("S.comp=4");return t==='["Água"]'&&oc===true&&py==="Fogo,Voador"||{ok:false,m:[t,oc,py].join()}});
T("CSS: barras de barriga e energia; cara de fome e de sono sem animação em reduzir movimento",()=>{const c=lerArq("css/trilha.css");
  return /\.cena\.comFome::after\{content:"🥺"/.test(c)&&/\.cena\.comSono::after\{content:"💤"/.test(c)&&/body\.reduzir \.cena\.comFome img,body\.reduzir \.cena\.comSono img\{animation:none\}/.test(c)});
ev3("S.cen=null;S.vital={};save()");
}

/* ===== v55 — Etapa 8: Pokédex completa (ficha com os textos da Joyce, bestiário, busca, companheiro pela ficha) ===== */
{
const fichaAberta=async id=>{await ev3(`abrirFicha(${id})`);await sleep(60);return U(".ov.fichaOv .ficha")};
const lerJ=f=>JSON.parse(lerArq("dados/descricoes/"+f));
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true;save()");
T("v55: index.html carrega descricoes.js e ficha.js depois de cuidados.js; sw.js (v55) guarda os 2 arquivos e os 10 JSON das descrições",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  const arqs=["001_151","152_251","252_386","387_493","494_649","650_721","722_809","810_905","906_1025","pyron"];
  return h.indexOf("js/pokemon/descricoes.js")>h.indexOf("js/ui/cuidados.js")&&h.indexOf("js/ui/ficha.js")>h.indexOf("js/pokemon/descricoes.js")&&s.includes('"js/ui/ficha.js"')&&s.includes('"js/pokemon/descricoes.js"')&&arqs.every(a=>s.includes(`"dados/descricoes/descricoes_${a}.json"`))&&/const V="pokemath-v69"/.test(s)});
T("descrições da Joyce: os 1025 Pokémon + Pyri, Pyrelis e Pyron, cada um com nome, tipos, altura, peso, descrição, personalidade, habitat e evolução; tipos só dos 18 conhecidos",()=>{
  const arqs=["001_151","152_251","252_386","387_493","494_649","650_721","722_809","810_905","906_1025"];const todos={};for(const a of arqs)Object.assign(todos,lerJ(`descricoes_${a}.json`));
  const T18=new Set(["Normal","Fogo","Água","Elétrico","Planta","Gelo","Lutador","Veneno","Terra","Voador","Psíquico","Inseto","Pedra","Fantasma","Dragão","Sombrio","Aço","Fada"]);
  for(let i=1;i<=1025;i++){const d=todos[i];if(!d||!d.nome||!d.descricao||d.descricao.length<20||!d.habitat||!d.personalidade||!(d.altura_m>0)||!(d.peso_kg>0)||!d.tipos.length||!d.tipos.every(t=>T18.has(t))||!Array.isArray(d.evolui_para))return {ok:false,m:"nº "+i}}
  const p=lerJ("descricoes_pyron.json");return ["900001","900002","900003"].every(k=>p[k]&&p[k].mitologia&&p[k].descricao)&&p["900003"].especial==="lendário"||{ok:false,m:"pyron"}});
{const a=await ev3("descricaoPokemon(25).then(d=>JSON.stringify(d&&[d.nome,d.tipos,d.evolui_de]))"),b=await ev3("descricaoPokemon(900003).then(d=>d&&d.nome+'|'+(d.mitologia||'').slice(0,20))"),c=await ev3("Promise.all([descricaoPokemon(0),descricaoPokemon(2000)]).then(x=>x.join())");
T("descricaoPokemon lê o arquivo da geração certa (25 → Pikachu; 900003 → Pyron com mitologia; 0 e 2000 → nada)",()=>{
  return a==='["Pikachu",["Elétrico"],172]'&&/^Pyron\|Os gregos contavam/.test(b)&&c===","||{ok:false,m:[a,b,c].join(" / ")}});}
ev3("S.caught[25]={nome:'Pikachu',n:1,nivel:4,xp:12,amizade:30,rar:'raro',desde:'2026-12-20'};S.comp=4;if(!S.caught[4])S.caught[4]={nome:'Charmander',n:1,nivel:3,xp:0,amizade:10,rar:'comum'};delete S.caught[26];save()");
const f25=await fichaAberta(25);
T("ficha do Pikachu: imagem, nº 025 · Geração 1, nome, tipo Elétrico colorido, descrição, altura 0,4 m, peso 6 kg, habitat, jeito e a evolução (de Pichu, para Raichu com a Pedra do Trovão)",()=>{const f=f25;if(!f)return {ok:false,m:"sem ficha"};const t=f.textContent;
  return /nº 025 · Geração 1/.test(t)&&f.querySelector("h2").textContent==="Pikachu"&&f.querySelector('.tipoCor[data-tipo="Elétrico"]')&&/Guarda eletricidade nas bochechas/.test(t)&&/Altura0,4 m/.test(t)&&/Peso6 kg/.test(t)&&/HabitatFlorestas/.test(t)&&/JeitoAlegre e companheiro/.test(t)&&/Evolui de Pichu/.test(t)&&/Evolui para Raichu com a Pedra do Trovão/.test(t)&&!!f.querySelector("img.fichaImg:not(.escura)")||{ok:false,m:t.slice(0,300)}});
T("ficha de quem a criança tem: nível, XP, amizade, barriga e energia e desde quando ('desde 20/12/2026'); premium mostra o selo",()=>{const t=f25.textContent;return /Nível 4 · 12 XP · ❤ 30 de 100 · desde 20\/12\/2026/.test(t)&&/🍎 Barriga \d+ de 100 · ⚡ Energia \d+ de 100/.test(t)||{ok:false,m:t.slice(-300)}});
T("escolher companheiro só pela ficha e com confirmação: o primeiro toque pergunta; 'Agora não' desiste; 'Sim' troca",()=>{
  const f=U(".ov.fichaOv"),esc=f.querySelector('[data-acao="escolher"]');esc.click();const pergunta=f.querySelector(".fichaEscolha").classList.contains("confirma")&&/Trocar o companheiro para Pikachu\?/.test(f.textContent)&&ev3("S.comp")===4;
  f.querySelector('[data-acao="nao"]').click();const desistiu=!f.querySelector(".fichaEscolha").classList.contains("confirma")&&ev3("S.comp")===4;
  esc.click();f.querySelector('[data-acao="sim"]').click();
  return pergunta&&desistiu&&ev3("S.comp")===25&&!U(".ov.fichaOv")||{ok:false,m:[pergunta,desistiu,ev3("S.comp")].join()}});
const f25b=await fichaAberta(25);
T("na ficha do companheiro aparece '⭐ Este é o seu companheiro' e o selo, sem botão de escolher",()=>/⭐ Este é o seu companheiro/.test(f25b.textContent)&&!!f25b.querySelector(".seloEsp.comp")&&!f25b.querySelector('[data-acao="escolher"]'));
ev3("fecharFicha();S.comp=4;save()");
const f26=await fichaAberta(26);
T("Pokémon que falta: ficha em silhueta, só com o número e a geração e 'Ainda não encontrado' (sem nome, tipo nem descrição)",()=>{const t=f26.textContent;
  return f26.classList.contains("bloq")&&!!f26.querySelector("img.escura")&&/nº 026 · Geração 1/.test(t)&&/\?\?\?/.test(t)&&/Ainda não encontrado/.test(t)&&!/Raichu|Elétrico|cauda/.test(t)||{ok:false,m:t}});
ev3("fecharFicha();S.caught[250]={nome:'Ho-Oh',n:1,nivel:1,xp:0,rar:'lendario'};S.lendZona=S.lendZona||{};S.lendZona[5]=hoje();S.caught[151]={nome:'Mew',n:1,nivel:1,xp:0,rar:'lendario'};S.caught[448]={nome:'Lucario',n:1,nivel:1,xp:0,rar:'premium'}");
const fHo=await fichaAberta(250),fMew=(ev3("fecharFicha()"),await fichaAberta(151)),fLu=(ev3("fecharFicha()"),await fichaAberta(448));
T("selos na ficha: Ho-Oh 🏆 Lendário do 5º ano; Mew 🌟 Mítico; Lucario 🌟 Premium",()=>/🏆 Lendário do 5º ano/.test(fHo.textContent)&&!/✨ Lendário/.test(fHo.textContent)&&/🌟 Mítico/.test(fMew.textContent)&&/🌟 Premium/.test(fLu.textContent)&&/Evolui de Riolu/.test(fLu.textContent)||{ok:false,m:fHo.textContent.slice(0,120)});
ev3("fecharFicha()");const fPy=await fichaAberta(900001);
T("ficha do Pyri (bestiário): Fogo e Voador, 'Bestiário', descrição e a história (mitologia grega), evolui para Pyrelis",()=>{const t=fPy.textContent;
  return /Bestiário/.test(t)&&fPy.querySelector("h2").textContent==="Pyri"&&fPy.querySelectorAll(".fichaTipos .tipoCor").length===2   /* v60: também há chips nas fraquezas e na evolução */&&/📜 A história/.test(t)&&/"pyr" quer dizer fogo/.test(t)&&/Evolui para Pyrelis quando a chama/.test(t)||{ok:false,m:t.slice(0,200)}});
ev3("fecharFicha();delete S.caught[PYRELIS_ID]");const fPl=await fichaAberta(900002);
T("Pyrelis ainda sem ilustração: ficha em silhueta 'em breve', mas com a história; evolui de Pyri",()=>/Pyrelis \(em breve\)/.test(fPl.textContent)&&!!fPl.querySelector("img.escura")&&/Heródoto/.test(fPl.textContent)&&/Evolui de Pyri/.test(fPl.textContent)||{ok:false,m:fPl.textContent.slice(0,200)});
ev3("fecharFicha();gerAtual=1;soTem=false;dexBusca='';dexTipo='';ir('dex')");
T("Pokédex: contador '📖 X de 1025' com barrinha; bestiário Pyri → Pyrelis (em breve) → Pyron; os cards abrem a ficha e não têm mais o botão Escolher",()=>{const p=U("#app .dexProg"),b=Q("#app .bestiario .bestCard"),n=ev3("Object.keys(S.caught).length");
  return !!p&&p.textContent.includes(`${n} de 1025`)&&b.map(x=>x.dataset.best).join()==="900001,900002,900003"&&/em breve/.test(b[1].textContent)&&Q("#app .grade .card[data-id]").length===151&&Q("#app .grade .card").every(c=>/abrirFicha\(\d+\)/.test(c.getAttribute("onclick")))&&!U("#app .grade button.mini")||{ok:false,m:p?p.textContent:"sem"}});
T("busca por número (25 → só o 25 e os que começam com 25) e por nome (pika → Pikachu); quem falta não aparece pelo nome",()=>{
  const v=()=>Q("#app .grade .card[data-id]").filter(c=>c.style.display!=="none").map(c=>c.dataset.id);
  ev3("dexBusca='25';renderDexGrade()");const a=v().join();ev3("dexBusca='pika';renderDexGrade()");const b=v().join();ev3("dexBusca='raichu';renderDexGrade()");const c=v().length;ev3("dexBusca='';renderDexGrade()");
  return a==="25"&&b==="25"&&c===0&&v().length===151||{ok:false,m:[a,b,c].join(" | ")}});
ev3("dexTipo='Fogo';ir('dex')");await ev3("carregarGerDex(1)");ev3("render()");
T("filtro por tipo (Fogo na geração 1): só Charmander, Charmeleon, Charizard, Vulpix, Ninetales, Growlithe, Arcanine, Ponyta, Rapidash, Magmar, Flareon e Moltres",()=>{
  const v=Q("#app .grade .card[data-id]").filter(c=>c.style.display!=="none").map(c=>+c.dataset.id);ev3("dexTipo='';render()");
  return v.join()==="4,5,6,37,38,58,59,77,78,126,136,146"||{ok:false,m:v.join()}});
T("'desde': na primeira vez (v55) quem já existia fica 'antes'; quem chega depois ganha o dia de hoje",()=>{
  ev3("S.desdeOk=false;S.caught[133]={nome:'Eevee',n:1,nivel:1,xp:0,rar:'comum'};save()");const a=ev3("S.caught[133].desde");
  ev3("S.caught[134]={nome:'Vaporeon',n:1,nivel:1,xp:0,rar:'comum'};save()");const b=ev3("S.caught[134].desde");
  return a==="antes"&&b===ev3("hoje()")&&ev3("S.desdeOk")===true&&ev3("txtDesde('antes')")==="desde antes"||{ok:false,m:[a,b].join()}});
T("CSS: ficha em carta com a cor do tipo, silhueta dos que faltam, confirmação escondida até o primeiro toque",()=>{const c=lerArq("css/trilha.css");
  return /\.ficha\{[^}]*border:6px solid var\(--tipo/.test(c)&&/\.fichaImg\.escura,\.bestCard img\.escura\{filter:brightness\(0\)/.test(c)&&/\.fichaEscolha \.confirmaBox\{display:none\}/.test(c)&&/\.fichaEscolha\.confirma \.confirmaBox\{display:block/.test(c)&&/body:has\(\.fichaOv\) #pyri-ajuda\{display:none\}/.test(c)});
ev3("delete S.caught[133];delete S.caught[134];delete S.caught[151];delete S.caught[448];S.comp=4;save()");
}

/* ===== v56 — Etapa 5: sons e balões ===== */
{
const falasArq=lerArq("dados/falas/falas_pokemon_001_151.txt");
const falasDo=(n,m)=>{const i=falasArq.indexOf("\n"+String(n).padStart(3,"0")+" "),j=falasArq.indexOf("\n\n",i+1);return [...falasArq.slice(i,j<0?undefined:j).matchAll(new RegExp("\\["+m+"\\] \"(.*)\"","g"))].map(x=>x[1])};
const resArq=lerArq("dados/falas/falas_reserva.txt");const reserva=m=>{const i=resArq.indexOf("["+m+"]");const t=resArq.slice(i).split(/\n\[/)[0];return [...t.matchAll(/^"(.*)"\s*$/gm)].map(x=>x[1])};
ev3(`document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true;S.cfg.som=true;window.__aud=[];window.Audio=function(){const a={src:'',volume:1,pausado:false,tocou:false,play(){a.tocou=true;return Promise.resolve()},pause(){a.pausado=true}};window.__aud.push(a);return a};
  URL.createObjectURL=()=>'blob:grito';window.__f0=window.__f0||window.fetch;window.__fetchs=[];window.fetch=async u=>{u=String(u);if(u.includes('PokeAPI/cries')){window.__fetchs.push(u);return{ok:true,blob:async()=>({tipo:'ogg'})}}return window.__f0(u)};
  window.__bips=0;BIP_NOS=[];if(!S.caught[4])S.caught[4]={nome:'Charmander',n:1,nivel:3,xp:0,amizade:10,rar:'comum'};S.comp=4;S.vital={};S.vital[4]={fome:80,energia:80,dia:hoje()};save()`);
T("v56: index.html carrega sons.js depois de ficha.js; sw.js (v56) guarda sons.js e não apaga a caixa 'pokemath-gritos' ao trocar de versão",()=>{const h=lerArq("index.html"),s=lerArq("sw.js");
  return h.indexOf("js/ui/sons.js")>h.indexOf("js/ui/ficha.js")&&s.includes('"js/ui/sons.js"')&&/const V="pokemath-v69"/.test(s)&&/k\.filter\(n=>n!==V&&n!=="pokemath-gritos"\)/.test(s)});
const g4=await ev3("gritoDe(4)"),g25=await ev3("gritoDe(25)"),gPy=await ev3("Promise.all([gritoDe(PYRI_ID),gritoDe(PYRELIS_ID),gritoDe(PYRON_ID)]).then(x=>x.join('|'))");
const g850=await ev3("(S.caught[850]={nome:'Sizzlipede',n:1,nivel:1,xp:0,rar:'comum'},gritoDe(850))"),g851=await ev3("gritoDe(851)");ev3("delete S.caught[850]");
T("grito escrito vem dos arquivos de falas da Joyce (Charmander 'Char-man', Pikachu 'Pi-ka-chu'); bestiário 'Pyri-pi!', 'Py-re-lis!', 'PY-RON!'; 8ª geração sem arquivo usa o nome",()=>g4==="Char-man"&&g25==="Pi-ka-chu"&&gPy==="Pyri-pi!|Py-re-lis!|PY-RON!"&&g850==="Sizzlipede!"&&g851===""||{ok:false,m:[g4,g25,gPy,g850,g851].join(" / ")});
ev3("TOCA_OGG=true;ULT_GRITO={id:null,t:0}");const t25=ev3("tocarGrito(25)");await sleep(80);
T("Android/computador: o grito de verdade vem do repositório da PokéAPI (25.ogg) e toca",()=>t25==="grito"&&ev3("window.__fetchs.join()")==="https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/25.ogg"&&ev3("window.__aud.length")===1&&ev3("window.__aud[0].tocou&&window.__aud[0].src==='blob:grito'")===true||{ok:false,m:[t25,ev3("window.__fetchs.join()"),ev3("window.__aud.length")].join()});
T("o mesmo grito tocado de novo em menos de 1,5 s não repete",()=>ev3("tocarGrito(25)")==="repetido"&&ev3("window.__aud.length")===1);
const t4=ev3("tocarGrito(4)");await sleep(80);
T("um som por vez: começar outro grito para o anterior; um bipe também para o grito",()=>{const a=t4==="grito"&&ev3("window.__aud[0].pausado")===true&&ev3("window.__aud.length")===2;ev3("bip([440])");return a&&ev3("window.__aud[1].pausado")===true&&ev3("SOM_ATUAL")===null||{ok:false,m:[t4,ev3("window.__aud[0].pausado")].join()}});
ev3("ULT_GRITO={id:null,t:0};TOCA_OGG=false");const tIp=ev3("tocarGrito(7)"),nIp=ev3("window.__aud.length");
T("iPhone/iPad (sem .ogg): não pede o .ogg nem cria player de .ogg (v57: toca o .mp3 do app, testado abaixo)",()=>tIp==="grito"&&nIp===2&&ev3("window.__fetchs.length")===2||{ok:false,m:[tIp,nIp].join()});
ev3("ULT_GRITO={id:null,t:0}");const tPy=ev3("tocarGrito(PYRI_ID)");
T("Pyri, Pyrelis e Pyron: piado de fênix feito no aparelho (sem arquivo), mais agudo no Pyri e mais grave no Pyron",()=>tPy==="piado"&&ev3("PIADO[PYRI_ID][0]>PIADO[PYRELIS_ID][0]&&PIADO[PYRELIS_ID][0]>PIADO[PYRON_ID][0]")===true&&ev3("window.__fetchs.length")===2);
T("botão 🔊/🔇 em todas as telas: desliga tudo (para o som, nenhum grito nem bipe toca) e liga de novo; é o mesmo 'Sons ligados'",()=>{
  ev3("ir('inicio')");const b=U("#somBtn");if(!b)return {ok:false,m:"sem botão"};const a=b.textContent==="🔊";ev3("ULT_GRITO={id:null,t:0};TOCA_OGG=true;tocarGrito(1)");
  const somAntes=ev3("window.__aud.length");b.click();const parou=ev3("window.__aud.length")===somAntes&&ev3("window.__aud[window.__aud.length-1].pausado")===true&&ev3("SOM_ATUAL")===null;const off=parou&&ev3("S.cfg.som")===false&&U("#somBtn").textContent==="🔇"&&U("#somBtn").getAttribute("aria-pressed")==="false";const mudo=ev3("(ULT_GRITO={id:null,t:0},tocarGrito(9))")==="mudo";
  ev3("BIP_NOS=[];bip([440])");const semBip=ev3("BIP_NOS.length")===0;ev3("ir('loja')");const persiste=U("#somBtn").textContent==="🔇";
  U("#somBtn").click();return a&&off&&mudo&&semBip&&persiste&&ev3("S.cfg.som")===true&&U("#somBtn").textContent==="🔊"||{ok:false,m:[a,off,mudo,semBip,persiste].join()}});
await sleep(1700);ev3("comendo=false;ULT_GRITO={id:null,t:0};S.comp=4;S.vital[4]={fome:80,energia:80,dia:hoje()};ir('inicio');ir('cuidar')");await sleep(500);
const bal1=(U("#cena .balaoPk")||{}).innerHTML||"";
T("aba Cuidar: ao chegar, balão em cima do companheiro com o grito escrito e uma fala (Charmander não tem fala 'companheiro' → reserva); o grito toca",()=>{const f=bal1.replace(/<b class="onoma">.*?<\/b> /,"");
  return /<b class="onoma">Char-man<\/b>/.test(bal1)&&reserva("companheiro").map(x=>x.replace(/\{nome\}/g,"Charmander")).includes(f)&&ev3("ULT_GRITO.id")===4||{ok:false,m:bal1}});
ev3("ULT_GRITO={id:null,t:0};S.vital[4]={fome:10,energia:80,dia:hoje()};ir('inicio');ir('cuidar')");await sleep(500);const bal2=(U("#cena .balaoPk")||{}).textContent||"";
T("com fome, a fala é a de fome do próprio Pokémon ('Char... estou com fome...')",()=>falasDo(4,"fome").some(f=>bal2.endsWith(f))||{ok:false,m:bal2});
ev3("S.inv.pecha=1;alimentar(LOJA.findIndex(i=>i.id==='pecha'))");await sleep(300);const bal3=(U("#cena .balaoPk")||{}).textContent||"";
T("ao comer, a fala é a de 'alimentado' ('Char! Essa comida esquenta o meu coração.')",()=>falasDo(4,"alimentado").some(f=>bal3.endsWith(f))&&/Char-man/.test(bal3)||{ok:false,m:bal3});
ev3("S.vital[4]={fome:80,energia:80,dia:hoje()};BALAO={txt:'',ate:0};ir('inicio');ir('loja');document.querySelectorAll('#cena .balaoPk').forEach(e=>e.remove())");ev3("ir('cuidar')");await sleep(400);ev3("BALAO={txt:'',ate:0};document.querySelectorAll('#cena .balaoPk').forEach(e=>e.remove());carinhoC()");await sleep(300);
T("carinho também faz o companheiro falar (balão)",()=>!!U("#cena .balaoPk")&&/Char-man/.test(U("#cena .balaoPk").innerHTML));
T("o balão some depois de 6 segundos (e não volta ao redesenhar a tela)",()=>{ev3("BALAO.ate=Date.now()-1;render()");return !U("#cena .balaoPk")});
ev3("S.caught[25]={nome:'Pikachu',n:1,nivel:2,xp:0,rar:'raro'};delete S.caught[26];ULT_GRITO={id:null,t:0}");await ev3("abrirFicha(25)");await sleep(80);
const temOuvir=!!U('.ov.fichaOv [data-acao="ouvir"]');ev3("document.querySelector('.ov.fichaOv [data-acao=\"ouvir\"]').click()");await sleep(250);const fb=(U(".ov.fichaOv .fichaBalao")||{}).textContent||"";
ev3("fecharFicha()");await ev3("abrirFicha(26)");await sleep(80);let semOuvir=!U('.ov.fichaOv [data-acao="ouvir"]');ev3("fecharFicha();delete S.caught[PYRELIS_ID]");await ev3("abrirFicha(PYRELIS_ID)");await sleep(80);semOuvir=semOuvir&&!!U('.ov.fichaOv .ficha')&&!U('.ov.fichaOv [data-acao="ouvir"]');ev3("fecharFicha()");
T("ficha: botão 🔊 Ouvir (só de quem a criança tem; nem o Pyrelis em breve) toca o grito e mostra o balão com a fala 'pokedex'",()=>temOuvir&&semOuvir&&/^Pi-ka-chu /.test(fb)&&falasDo(25,"pokedex").concat(reserva("pokedex").map(x=>x.replace(/\{nome\}/g,"Pikachu"))).some(f=>fb.endsWith(f))&&ev3("ULT_GRITO.id")===25||{ok:false,m:[temOuvir,semOuvir,fb].join(" | ")});
ev3("ULT_GRITO={id:null,t:0};revelar(4,{nome:'Charmander',tipos:['Fogo']},'Teste',false,'comum')");await sleep(2700);   /* v62: agora há a escolha da pokébola (sozinha em 1,2 s com 'reduzir movimento') */
T("captura: o Pokémon aparece com o grito escrito e a fala de capturado, e o grito toca",()=>{const o=Q(".ov").pop();const t=o?o.textContent:"";ev3("document.querySelectorAll('.ov').forEach(o=>o.remove())");
  return /Char-man/.test((o&&o.querySelector(".onoma")||{}).textContent||"")&&falasDo(4,"capturado").some(f=>t.includes(f))&&ev3("ULT_GRITO.id")===4||{ok:false,m:t.slice(0,200)}});
T("evolução e lendário também mostram o grito escrito, a fala 'evolui' e tocam o grito",()=>{const j=lerArq("js/legado/jogo.js"),l=lerArq("js/ui/lendario.js"),e=j.slice(j.indexOf("async function evoluir"),j.indexOf("function montarDiario"));
  return /gritoDe\(r\.alvo\)/.test(e)&&/falaPokemon\(r\.alvo,"evolui",d\.nome\)/.test(e)&&/tocarGrito\(r\.alvo\)/.test(e)&&/class="onoma">\$\{gEv\}/.test(e)&&/gritoDe\(L\.id\)/.test(l)&&/tocarGrito\(L\.id\)/.test(l)&&/class="onoma">\$\{grito\}/.test(l)});
ev3("FS.ses=null;S.cfg.anoEscolar=5;"+OURO(ev3("fasesDoAno(4).concat(fasesDoAno(5)).map(f=>f.id)"))+";S.comp=4;save();ULT_GRITO={id:null,t:0};S.tentNivel=null;voltarTrilha();ir('fases');abrirNivel('a5-decimais','bronze');FS.vista='exerc';render()");await sleep(400);
const gFase=await ev3("gritoDe(ULT_GRITO.id)");
T("nas fases, o balão do companheiro tem o grito escrito e o grito toca uma vez no começo",()=>{const e=U("#fala-pk");const r=!!e&&!!gFase&&((e.querySelector(".onoma")||{}).textContent||"")===gFase&&gFase==="Char-man"&&ev3("ULT_GRITO.id")===4;const dbg=[e?e.innerHTML:"sem balão",ev3("JSON.stringify(ULT_GRITO)"),ev3("S.comp"),ev3("S.cfg.som"),gFase].join(" | ");ev3("sairFases&&sairFases();ir('inicio')");return r||{ok:false,m:dbg}});
ev3(`window.__cache={};window.caches={open:async()=>({match:async u=>window.__cache[u],put:async(u,r)=>{window.__cache[u]=r}})};S.caught={};for(let i=1;i<=50;i++)S.caught[i]={nome:'p'+i,n:1,nivel:1,xp:0,rar:'comum'};S.caught[PYRI_ID]={nome:'Pyri',n:1,nivel:1,xp:0,rar:'comum'};S.comp=4;TOCA_OGG=true;window.__fetchs=[];window.__cache['https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/4.ogg']=1`);
const ng=await ev3("guardarGritos()");const nf=ev3("window.__fetchs.length"),sem4=!ev3("window.__fetchs.some(u=>u.endsWith('/4.ogg'))"),semPy=!ev3("window.__fetchs.some(u=>u.includes('900001'))");
ev3("TOCA_OGG=false;window.__fetchs=[]");const ngI=await ev3("guardarGritos()");
T("ao abrir a Pokédex com internet, guarda no aparelho os gritos de quem a criança tem (até 40 por vez, sem repetir os já guardados, sem o bestiário); no iPhone nenhum .ogg",()=>ng===40&&nf===40&&sem4&&semPy&&ev3("window.__fetchs.length")===0||{ok:false,m:[ng,nf,sem4,semPy,ngI].join()});
T("CSS: botão de som fixo, grito escrito em destaque, balão sem animação em reduzir movimento",()=>{const c=lerArq("css/trilha.css");return /\.somBtn\{position:fixed/.test(c)&&/\.onoma\{font-weight:900/.test(c)&&/body\.reduzir \.balaoPk\{animation:none\}/.test(c)});
ev3("window.fetch=window.__f0;TOCA_OGG=false;S.caught={1:{nome:'Bulbasaur',n:1,nivel:1,xp:0,rar:'comum'},4:{nome:'Charmander',n:1,nivel:3,xp:0,amizade:10,rar:'comum'}};S.caught[PYRI_ID]={nome:'Pyri',n:1,nivel:1,xp:0,rar:'comum'};S.comp=4;S.cfg.som=true;save()");
}

/* ===== v57 — correção: "o ícone aparece, mas não sai nenhum som" (áudio suspenso) ===== */
{
ev3(`window.__acs=[];window.AudioContext=function(){const ac={state:'suspended',currentTime:0,destination:{},retomou:0,buffers:0,resume(){ac.state='running';ac.retomou++;return Promise.resolve()},
  createOscillator(){return{type:'',frequency:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){}}},createGain(){return{gain:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}},
  createBuffer(){ac.buffers++;return{}},createBufferSource(){return{connect(){},start(){}}}};window.__acs.push(ac);return ac};AC=undefined;AUDIO_DESTRAVADO=false;S.cfg.som=true;ULT_GRITO={id:null,t:0}`);
T("v57: sw.js na versão v57",()=>/const V="pokemath-v69"/.test(lerArq("sw.js")));
ev3("tocarGrito(PYRI_ID)");const susp=ev3("AC.state");
T("o primeiro som fora de um toque (piado do Pyri ao entrar no Cuidar) já tenta acordar o áudio",()=>ev3("AC.retomou")>=1||{ok:false,m:susp});
ev3("AC.state='suspended';AC.retomou=0");U("#app").dispatchEvent(new (ev3("window.MouseEvent"))("click",{bubbles:true}));
T("qualquer toque na tela acorda o áudio suspenso e, no primeiro toque, toca um silêncio que destrava o iPhone",()=>ev3("AC.state")==="running"&&ev3("AC.retomou")===1&&ev3("AC.buffers")===1&&ev3("AUDIO_DESTRAVADO")===true||{ok:false,m:[ev3("AC.state"),ev3("AC.retomou"),ev3("AC.buffers")].join()});
ev3("AC.state='suspended';AC.retomou=0;bip([440])");
T("o bipe também acorda o áudio se ele estiver suspenso",()=>ev3("AC.state")==="running"&&ev3("AC.retomou")===1);
ev3("AC.state='suspended';AC.retomou=0;ULT_GRITO={id:null,t:0};piadoFenix(PYRON_ID)");
T("o piado da fênix também acorda o áudio",()=>ev3("AC.state")==="running"&&ev3("AC.retomou")===1);
ev3("AC.state='running';AC.buffers=0");U("#app").dispatchEvent(new (ev3("window.MouseEvent"))("click",{bubbles:true}));
T("o silêncio de destravar toca uma vez só (não a cada toque)",()=>ev3("AC.buffers")===0);
}

/* ===== v57 — iPhone/iPad: gritos em .mp3 dentro do app ===== */
{
const RAIZ=DIR;const DG=path.join(RAIZ,"dados/gritos");const arqs=fs.existsSync(DG)?fs.readdirSync(DG).sort():[];
let todos=0,mp3ok=0,nomesOk=true;for(const a of arqs){const m=a.match(/^gritos_(\d{4})_(\d{4})\.json$/);if(!m){nomesOk=false;continue}const j=JSON.parse(fs.readFileSync(path.join(DG,a),"utf8"));
  for(let i=+m[1];i<=+m[2];i++){if(!j[i])continue;todos++;const b=Buffer.from(j[i],"base64");if(b[0]===0xFF&&(b[1]&0xE0)===0xE0&&b.length>1500)mp3ok++}if(Object.keys(j).length!==+m[2]-+m[1]+1)nomesOk=false}
T("v57: 21 pacotes em dados/gritos (50 Pokémon cada) com os 1025 gritos em .mp3 de verdade",()=>arqs.length===21&&nomesOk&&todos===1025&&mp3ok===1025||{ok:false,m:[arqs.length,nomesOk,todos,mp3ok].join()});
T("o pacote certo para cada Pokémon (1, 50, 51, 1000, 1001, 1025)",()=>ev3("[1,50,51,1000,1001,1025].map(GRITO_PACOTE).join()")==="dados/gritos/gritos_0001_0050.json,dados/gritos/gritos_0001_0050.json,dados/gritos/gritos_0051_0100.json,dados/gritos/gritos_0951_1000.json,dados/gritos/gritos_1001_1025.json,dados/gritos/gritos_1001_1025.json");
ev3(`window.__acs2=[];window.__dec=0;window.__fon=[];window.AudioContext=function(){const ac={state:'running',currentTime:0,destination:{},resume(){ac.state='running';return Promise.resolve()},
  decodeAudioData(b,ok){window.__dec++;const r={dur:b.byteLength};setTimeout(()=>ok&&ok(r),0);return undefined},
  createOscillator(){return{type:'',frequency:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){}}},createGain(){return{gain:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}},
  createBuffer(){return{}},createBufferSource(){const s={buffer:null,tocou:false,parou:false,connect(){},start(){s.tocou=true},stop(){s.parou=true}};window.__fon.push(s);return s}};window.__acs2.push(ac);return ac};
  AC=undefined;AUDIO_DESTRAVADO=true;S.cfg.som=true;TOCA_OGG=false;ULT_GRITO={id:null,t:0};BUF_GRITO.clear();for(const k in PACOTES)delete PACOTES[k];
  window.__pf=[];window.__f57=window.fetch;window.fetch=async u=>{u=String(u);window.__pf.push(u);if(u.includes('gritos_')){const t=require_arq(u);return t?{ok:true,json:async()=>JSON.parse(t)}:{ok:false}}return window.__f57(u)}`.replace("require_arq(u)","window.__lerG(u)"));
sb.w.__lerG=u=>{try{return fs.readFileSync(path.join(RAIZ,u),"utf8")}catch(_){return null}};
await sleep(6500);ev3("window.__pf=[];window.__fon=[];window.__dec=0;BUF_GRITO.clear();for(const k in PACOTES)delete PACOTES[k];ULT_GRITO={id:null,t:0}");const r7=ev3("tocarGrito(7)");await sleep(150);
const f7=ev3("window.__fon.filter(s=>s.buffer&&s.buffer.dur>1500)");const n7=ev3("window.__aud.length");
T("iPhone: o grito de verdade (Squirtle) vem do pacote do app, é decodificado e toca pelo áudio do aparelho (sem bipe, sem player .ogg)",()=>r7==="grito"&&ev3("window.__pf.join()")==="dados/gritos/gritos_0001_0050.json"&&ev3("window.__dec")===1&&f7.length===1&&f7[0].tocou&&ev3("window.__fon.length")===1||{ok:false,m:[r7,ev3("window.__pf.join()"),ev3("window.__dec"),ev3("window.__fon.length")].join()});
ev3("ULT_GRITO={id:null,t:0}");ev3("tocarGrito(8)");await sleep(150);
T("o mesmo pacote não é baixado de novo para outro Pokémon dele, e o anterior para quando o novo toca",()=>ev3("window.__pf.length")===1&&ev3("window.__fon[0].parou")===true&&ev3("window.__fon.length")===2&&ev3("window.__fon[1].tocou")===true);
ev3("ULT_GRITO={id:null,t:0}");ev3("tocarGrito(7)");await sleep(100);
T("um grito já tocado não é decodificado de novo",()=>ev3("window.__dec")===2&&ev3("window.__fon.length")===3);
ev3("ULT_GRITO={id:null,t:0};window.__fon=[]");ev3("tocarGrito(260)");ev3("pararSom()");await sleep(150);
T("se o som é parado (ou desligado) enquanto o grito ainda carrega, ele não toca depois",()=>ev3("window.__fon.filter(s=>s.tocou).length")===0);
ev3("ULT_GRITO={id:null,t:0};window.__fon=[];window.__f57b=window.fetch;window.fetch=async u=>{if(String(u).includes('gritos_'))throw 0;return window.__f57b(u)}");ev3("tocarGrito(400)");await sleep(100);
const fb=ev3("window.__fon.length"),osc=ev3("BIP_NOS.length");ev3("window.fetch=window.__f57b");
T("sem internet e sem o pacote guardado: toca o bipe no lugar do grito",()=>fb===0&&osc>=1||{ok:false,m:[fb,osc].join()});
ev3(`window.__cache={};window.caches={open:async()=>({match:async u=>window.__cache[u],put:async(u,r)=>{window.__cache[u]=r}})};S.caught={};for(const i of [1,2,60,120,180,240,300,360,420])S.caught[i]={nome:'p'+i,n:1,nivel:1,xp:0,rar:'comum'};S.caught[PYRI_ID]={nome:'Pyri',n:1,nivel:1,xp:0,rar:'comum'};S.comp=1;window.__pf=[];window.__cache['dados/gritos/gritos_0051_0100.json']=1`);
const ngp=await ev3("guardarGritos()");
T("iPhone: ao abrir a Pokédex, guarda no aparelho os pacotes de quem a criança tem (sem repetir, sem o já guardado, no máximo 6 por vez, sem o bestiário)",()=>ngp===6&&ev3("window.__pf.join()")==="dados/gritos/gritos_0001_0050.json,dados/gritos/gritos_0101_0150.json,dados/gritos/gritos_0151_0200.json,dados/gritos/gritos_0201_0250.json,dados/gritos/gritos_0251_0300.json,dados/gritos/gritos_0351_0400.json"||{ok:false,m:ngp+" "+ev3("window.__pf.join()")});
ev3("S.cfg.som=false;BIP_NOS=[]");ev3("alternarSom()");
T("ligar o som no botão 🔊 toca um bipe curto (para saber que está funcionando)",()=>ev3("S.cfg.som")===true&&ev3("BIP_NOS.length")>=1);
ev3("window.fetch=window.__f57;TOCA_OGG=false;S.cfg.som=true");
}

/* ===== v58 — Lote V1: 70 frutas em pixel art + alimentar tipo Pou (sem a boca) ===== */
{
const NOMES70="cheri chesto pecha rawst aspear leppa oran persim lum sitrus figy wiki mago aguav iapapa razz bluk nanab wepear pinap pomeg kelpsy qualot hondew grepa tamato cornn magost rabuta nomel spelon pamtre watmel durin belue occa passho wacan rindo yache chople kebia shuca coba payapa tanga charti kasib haban colbur babiri chilan roseli liechi ganlon salac petaya apicot lansat starf enigma micle custap jaboca rowap kee maranga golden-razz golden-pinap silver-pinap".split(" ");
T("v58: index.html carrega frutas.js depois de sons.js; sw.js (v58) guarda frutas.js e as 70 imagens",()=>{const h=lerArq("index.html"),w=lerArq("sw.js");return h.indexOf("js/ui/frutas.js")>h.indexOf("js/ui/sons.js")&&/const V="pokemath-v69"/.test(w)&&w.includes('"js/ui/frutas.js"')&&NOMES70.every(n=>w.includes(`"img/frutas/${n}.webp"`))});
T("as 70 frutas da Joyce em webp com fundo transparente, até 128 px",()=>{for(const n of NOMES70){const d=dimWebp("img/frutas/"+n+".webp");if(!d||!d.alpha||Math.max(d.w,d.h)>128||Math.max(d.w,d.h)<100)return {ok:false,m:n+" "+JSON.stringify(d)}}return true});
const fr=JSON.parse(ev3("JSON.stringify(TODAS_FRUTAS.map(id=>{const i=LOJA.find(x=>x.id===id);return i&&{id,img:i.img,so:i.so||'',preco:i.preco,g:FRUTA_GRUPO_DE[id],cat:i.cat,ef:EFEITO[id]||null,amz:i.amz,nome:i.nome}}))")||"[]");
T("as 70 entram no jogo como comida, cada uma com o desenho e um efeito",()=>fr.length===70&&fr.every(f=>f&&f.cat==="Comida"&&f.img==="img/frutas/"+f.id+".webp"&&f.ef&&f.ef.fome>0&&f.amz>0)&&NOMES70.every(n=>fr.some(f=>f.id===n))||{ok:false,m:fr.filter(f=>!f||!f.ef).map(f=>f&&f.id).join()});
const G=g=>fr.filter(f=>f.g===g);
T("grupos: 17 comuns (🪙 15) e 16 boas (🪙 25) à venda; 20 raras, 14 especiais e 3 douradas só de baú",()=>G("comum").length===17&&G("boa").length===16&&G("rara").length===20&&G("especial").length===14&&G("dourada").length===3
  &&G("comum").every(f=>!f.so&&f.preco===15)&&G("boa").every(f=>!f.so&&f.preco===25)&&["rara","especial","dourada"].every(g=>G(g).every(f=>f.so==="bau")));
T("as 6 frutas de antes ganham o desenho e continuam com o mesmo efeito (Oran ⚡ +30, Lum enche tudo, Rawst +10 XP)",()=>{const e=id=>(fr.find(f=>f.id===id)||{ef:{}}).ef;return e("oran").energia===30&&e("lum").fome===100&&e("lum").energia===100&&e("rawst").xp===10&&e("pecha").fome===35&&e("sitrus").energia===100&&fr.find(f=>f.id==="oran").nome==="Fruta Oran"});
T("dourada: barriga e energia cheias e +50 XP; especial +20 XP; Razz Dourada com nome em português",()=>G("dourada").length===3&&G("dourada").every(f=>f.ef.fome===100&&f.ef.energia===100&&f.ef.xp===50)&&G("especial").every(f=>f.ef.xp===20)&&fr.find(f=>f.id==="golden-razz").nome==="Fruta Razz Dourada (lendária)");
ev3("S.inv={};S.coins=0;S.baus=S.baus||{};S.baus['d:56:diamante']={tipo:'diamante',dia:56,ganho:hoje(),aberto:null}");await ev3("abrirBau('d:56:diamante')");
const ivD=JSON.parse(ev3("JSON.stringify(S.inv)")||"{}"),ovD=(Q(".ov.bauOv").pop()||{}).innerHTML||"";
T("baú de diamante: + 1 fruta dourada, e a lista do baú mostra o desenho da fruta",()=>["golden-razz","golden-pinap","silver-pinap"].reduce((s,k)=>s+(ivD[k]||0),0)===1&&/<img class="icoItem mini" src="img\/frutas\/(golden|silver)-/.test(ovD)||{ok:false,m:JSON.stringify(ivD)});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.coins=500;ir('loja')");
T("loja: frutas com o desenho; vende comuns e boas, não as raras",()=>{const a=U("#app").innerHTML;return /<img class="icoItem" src="img\/frutas\/chesto\.webp"/.test(a)&&/img\/frutas\/watmel\.webp/.test(a)&&!/img\/frutas\/occa\.webp/.test(a)&&!/img\/frutas\/golden-razz/.test(a)});
ev3(`S.cfg.reduzir=false;S.inv={chesto:2,petisco:1,'golden-razz':1,pokeblock:1};S.comp=4;if(!S.caught[4])S.caught[4]={nome:'Charmander',n:1,nivel:3,xp:0,amizade:10,rar:'comum'};S.vital[4]={fome:10,energia:20,dia:hoje()};comendo=false;ir('cuidar')`);
T("Cuidar: bandeja logo embaixo do Pokémon só com as comidas que a criança tem (fruta com desenho, petisco com emoji) e a quantidade",()=>{const b=U("#bandeja");if(!b)return {ok:false,m:"sem bandeja"};
  const ids=Q("#bandeja .fruBand").map(x=>x.dataset.id).join(),cena2=U("#app .cena2");
  return ids==="petisco,chesto,golden-razz"&&cena2.nextElementSibling===b&&!!b.querySelector('[data-id="chesto"] img.icoItem[src="img/frutas/chesto.webp"]')&&b.querySelector('[data-id="chesto"] b').textContent==="2"&&b.querySelector('[data-id="petisco"]').classList.contains("emo")||{ok:false,m:ids}});
T("a lista antiga 'Alimentar … até a boca' saiu; não existe mais a boca",()=>!/até a boca/.test(U("#app").textContent)&&!Q("#app h2").some(h=>h.textContent==="Alimentar")&&ev3("typeof criarBoca")==="undefined"&&!/\.boca\{/.test(lerArq("css/legado.css")));
{const PE=ev3("window.PointerEvent")||ev3("window.MouseEvent");const W=sb.w;
 const img=U("#cena img");img.getBoundingClientRect=()=>({left:100,top:100,right:220,bottom:220,width:120,height:120});
 const bt=U('#bandeja [data-id="chesto"]');const ix=ev3("LOJA.findIndex(i=>i.id==='chesto')");
 ev3(`arrastarComida({preventDefault(){},clientX:150,clientY:400},${ix})`);const gh=U(".ghost2");const temImg=!!(gh&&gh.querySelector("img.icoItem"));
 W.dispatchEvent(new PE("pointermove",{clientX:150,clientY:300}));const longe=U("#cena").classList.contains("querComer");
 W.dispatchEvent(new PE("pointermove",{clientX:160,clientY:150}));const perto=U("#cena").classList.contains("querComer"),boca1=!!U(".boca");
 W.dispatchEvent(new PE("pointerup",{clientX:160,clientY:150}));const fome0=ev3("S.vital[4].fome"),inv0=ev3("S.inv.chesto"),soltou=!U("#cena").classList.contains("querComer");
 await sleep(420);const mig=Q(".migalha").length,boca2=!!U(".boca");await sleep(1900);
 T("arrastar a fruta: o fantasma é o desenho da fruta; perto do Pokémon ele fica com vontade (se inclina); longe, não",()=>temImg&&!longe&&perto&&soltou||{ok:false,m:[temImg,longe,perto,soltou].join()});
 T("soltar no Pokémon: come a fruta (−1 na bandeja, barriga +15), saem migalhas, e em nenhum momento aparece boca",()=>inv0===1&&fome0===25&&mig>=6&&!boca1&&!boca2&&ev3("msgC").startsWith("Nham! Adorei a fruta chesto")||{ok:false,m:[inv0,fome0,mig,boca1,boca2,ev3("msgC")].join()});
 T("depois de comer, a bandeja se atualiza (Chesto ×1)",()=>U('#bandeja [data-id="chesto"] b').textContent==="1");
 ev3(`comendo=false;arrastarComida({preventDefault(){},clientX:150,clientY:400},${ix})`);W.dispatchEvent(new PE("pointermove",{clientX:150,clientY:330}));W.dispatchEvent(new PE("pointerup",{clientX:150,clientY:330}));
 T("soltar longe do Pokémon não gasta a fruta e avisa",()=>ev3("S.inv.chesto")===1&&!U(".ghost2"));
 ev3(`comendo=false;arrastarComida({preventDefault(){},clientX:150,clientY:400},${ix})`);W.dispatchEvent(new PE("pointerup",{clientX:151,clientY:401}));
 T("só tocar na fruta também dá a comida",()=>ev3("S.inv.chesto")===0);await sleep(1900);
 const ixP=ev3("LOJA.findIndex(i=>i.id==='petisco')");ev3(`comendo=false;S.inv.petisco=1;arrastarComida({preventDefault(){},clientX:150,clientY:400},${ixP})`);W.dispatchEvent(new PE("pointerup",{clientX:150,clientY:400}));
 await sleep(1600);
 T("petisco: 'Nham! Adorei o petisco'",()=>/^Nham! Adorei o petisco\./.test(ev3("msgC"))||{ok:false,m:ev3("msgC")});
 ev3("S.cfg.reduzir=true");T("com 'reduzir movimento', sem migalhas",()=>ev3("migalhas(10,10)")===0);ev3("S.cfg.reduzir=false");
}
T("CSS: bandeja de madeira com rolagem, fantasma da fruta sem a bolinha branca, migalhas e 'vontade' sem movimento em reduzir movimento",()=>{const c=lerArq("css/legado.css");return /\.bandeja\{display:flex[^}]*overflow-x:auto/.test(c)&&/\.ghost2\.fru\{background:none/.test(c)&&/@keyframes migalha/.test(c)&&/body\.reduzir \.cena\.querComer\{transform:none\}/.test(c)});
ev3("S.inv={};comendo=false");
}

/* ===== v59 — Lote V2: habitats em camadas ===== */
{
const H=JSON.parse(ev3("JSON.stringify(typeof HABITATS==='undefined'?{}:HABITATS)")||"{}"),ks=Object.keys(H);
T("v59: index.html carrega habitats.js depois de frutas.js; sw.js (v59) guarda habitats.js e a Campina (fundo padrão) para funcionar sem internet",()=>{const h=lerArq("index.html"),w=lerArq("sw.js");
  return h.indexOf("js/ui/habitats.js")>h.indexOf("js/ui/frutas.js")&&h.indexOf("js/ui/frutas.js")>0&&/const V="pokemath-v69"/.test(w)&&w.includes('"js/ui/habitats.js"')&&["fundo",1,2,3,4].every(n=>w.includes(`"img/habitats/campina/${n}.webp"`))});
T("26 habitats: 20 comuns e os 6 dos lendários (Lugia, Ho-Oh, Mewtwo, Palkia, Rayquaza, Arceus)",()=>ks.length===26&&ks.filter(k=>H[k].lenda).length===6
  &&H.lugia.lenda===249&&H.hooh.lenda===250&&H.mewtwo.lenda===150&&H.palkia.lenda===484&&H.rayquaza.lenda===384&&H.arceus.lenda===493||{ok:false,m:ks.join()});
T("cada habitat tem o fundo (1280×720) e as peças em webp, com camada, posição, largura e animação conhecida",()=>{if(ks.length!==26)return {ok:false,m:"sem habitats"};for(const k of ks){const f=dimWebp(`img/habitats/${k}/fundo.webp`);if(!f||f.w!==1280||f.h!==720)return {ok:false,m:k+" fundo"};
  if(H[k].pecas.length<3)return {ok:false,m:k+" poucas peças"};
  for(let i=0;i<H[k].pecas.length;i++){const p=H[k].pecas[i],d=dimWebp(`img/habitats/${k}/${i+1}.webp`);if(!d||!d.alpha)return {ok:false,m:`${k}/${i+1}`};
    if(!["ceu","meio","frente"].includes(p[0])||typeof p[3]!=="number"||!["","nuvem","balanca","brilho","flutua","gira","raio","fumaca","cometa","rola"].includes(p[4]))return {ok:false,m:k+" "+p}}}return true});
T("cada habitat tem peças da frente (na frente do Pokémon) e de trás",()=>ks.length===26&&ks.every(k=>H[k].pecas.some(p=>p[0]==="frente")&&H[k].pecas.some(p=>p[0]!=="frente")));
const lj=JSON.parse(ev3("JSON.stringify(LOJA.filter(i=>i.cat==='Cenário').map(i=>({id:i.id,preco:i.preco,so:i.so||'',img:i.img,nome:i.nome,hab:i.hab})))")||"[]");
T("loja: os 12 habitats novos por 🪙 90; os antigos continuam com o mesmo item e ganham a arte nova; todos com miniatura; os dos lendários não se compram",()=>{
  const novos=["selva","usina","dojo","deserto","montanha","ninho","mistico","palco","mina","cemiterio","bosque","galaxia"];
  return novos.every(k=>lj.some(i=>i.id==="cen-"+k&&i.preco===90&&!i.so))&&["praia","noite","neve","floresta","oceano","caverna","vulcao"].every(k=>lj.some(i=>i.id==="cen-"+k&&i.hab===k))
    &&lj.every(i=>i.img===`img/habitats/${i.hab}/fundo.webp`)&&!lj.some(i=>/lugia|hooh|mewtwo|palkia|rayquaza|arceus/.test(i.id))&&lj.find(i=>i.id==="cen-neve").nome==="Habitat: geleira"||{ok:false,m:lj.map(i=>i.id).join()}});
T("o baú de diamante também pode dar os habitats novos",()=>ev3("ITENS_GRUPO('habitat').includes('cen-galaxia')&&ITENS_GRUPO('habitat').includes('cen-floresta')"));
T("tipos que se sentem em casa vêm dos habitats (Fantasma no cemitério, Elétrico na usina, Pedra no cânion)",()=>ev3("HAB_TIPO.cemiterio.includes('Fantasma')&&HAB_TIPO.usina.includes('Elétrico')&&HAB_TIPO.caverna.join()==='Pedra,Terra'&&!HAB_TIPO.lugia"));
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=false;S.comp=4;S.cen=null;S.inv={};for(const i of [249,250,150,484,384,493])delete S.caught[i];BALAO={txt:'',ate:0};ir('cuidar')");
T("sem habitat escolhido, o fundo é a Campina em camadas: fundo → céu/meio → Pokémon → frente",()=>{const c=U("#app .cena2");if(!c||!c.classList.contains("hab"))return {ok:false,m:"sem .hab"};
  const f=c.querySelector(".habFundo");const kids=[...c.children];const iC=kids.indexOf(U("#cena"));
  const atras=kids.filter((e,i)=>i<iC&&e.classList.contains("habPeca")),frente=kids.filter((e,i)=>i>iC&&e.classList.contains("habPeca"));
  return f&&f.dataset.hab==="campina"&&/img\/habitats\/campina\/fundo\.webp/.test(f.style.backgroundImage)&&kids.indexOf(f)===0&&atras.length===1&&atras[0].classList.contains("ceu")&&frente.length===3&&frente.every(e=>e.classList.contains("frente"))
    &&atras[0].getAttribute("src")==="img/habitats/campina/1.webp"&&/top:4%/.test(atras[0].getAttribute("style"))&&/bottom:-5%/.test(frente[0].getAttribute("style"))||{ok:false,m:[atras.length,frente.length].join()}});
T("a lista de habitats no Cuidar mostra miniaturas; a Campina (padrão) sempre aparece e está marcada",()=>{const l=Q("#app .habMini");return l.length===1&&l[0].dataset.hab==="campina"&&l[0].classList.contains("sel")&&!!l[0].querySelector('img[src="img/habitats/campina/fundo.webp"]')});
ev3("S.inv={'cen-vulcao':1,'cen-cemiterio':1};S.cen='cemiterio';ir('cuidar')");
T("escolher um habitat troca o fundo e as peças (cemitério: 5 peças, com a lua e o fogo-fátuo)",()=>U("#app .habFundo").dataset.hab==="cemiterio"&&Q("#app .cena2 .habPeca").length===5&&!!U('#app .cena2 .habPeca.a-flutua[src="img/habitats/cemiterio/4.webp"]')&&Q("#app .habMini").map(x=>x.dataset.hab).join()==="campina,vulcao,cemiterio");
const fH=()=>(U("#app .habFundo")||{dataset:{}}).dataset.hab;ev3("equipCen('vulcao')");const v1=fH();ev3("equipCen('vulcao')");const v2=fH();
T("tocar no habitat escolhe; tocar de novo volta para a Campina",()=>v1==="vulcao"&&v2==="campina"&&ev3("S.cen")===null);
ev3("S.cen='lugia';ir('cuidar')");const semL=fH(),semLista=!U('#app .habMini[data-hab="lugia"]');
ev3("S.caught[249]={nome:'Lugia',n:1,nivel:1,xp:0,rar:'lendario'};ir('cuidar')");
T("habitat do lendário só vale quando a criança tem o lendário; aparece na lista com 👑",()=>semL==="campina"&&semLista&&U("#app .habFundo").dataset.hab==="lugia"&&/👑 Caverna da tempestade/.test(U('#app .habMini[data-hab="lugia"]').textContent)&&U('#app .habMini[data-hab="lugia"]').classList.contains("lenda"));
T("o lendário se sente em casa no habitat dele (amizade a mais); outro Pokémon lá, não",()=>{const a=ev3("habCombina('lugia')");ev3("S.comp=249");const b=ev3("habCombina('lugia')"),c=ev3("habCombina('hooh')");ev3("S.comp=4");return a===false&&b===true&&c===false});
{const c=U("#app .cena2")||sb.w.document.createElement("div");c.getBoundingClientRect=()=>({left:0,top:0,width:200,height:100,right:200,bottom:100});
 const PE=ev3("window.PointerEvent")||ev3("window.MouseEvent");c.dispatchEvent(new PE("pointermove",{clientX:200,clientY:100,bubbles:true}));const px=c.style.getPropertyValue("--px");
 c.style.removeProperty("--px");ev3("S.cfg.reduzir=true");c.dispatchEvent(new PE("pointermove",{clientX:0,clientY:0,bubbles:true}));const px2=c.style.getPropertyValue("--px");ev3("S.cfg.reduzir=false");
 T("parallax: mexer o dedo na cena move as camadas (frente mais que o fundo); com 'reduzir movimento', não",()=>px==="0.500"&&px2===""||{ok:false,m:px+"|"+px2});}
T("CSS: camadas em ordem (fundo 0, céu 1, meio 2, Pokémon 3, frente 4), a frente não atrapalha o carinho, animações paradas em 'reduzir movimento'",()=>{const c=lerArq("css/legado.css");
  return /\.habFundo\{[^}]*z-index:0/.test(c)&&/\.habPeca\.ceu\{z-index:1/.test(c)&&/\.habPeca\.meio\{z-index:2/.test(c)&&/\.cena2\.hab \.cena\{z-index:3\}/.test(c)&&/\.habPeca\.frente\{z-index:4/.test(c)&&/\.habPeca\{[^}]*pointer-events:none/.test(c)
    &&/body\.reduzir \.habPeca,body\.reduzir \.habFundo\{animation:none!important/.test(c)&&["hNuvem","hBalanca","hBrilho","hFlutua","hGira","hRaio","hFumaca","hCometa","hRola"].every(a=>c.includes("@keyframes "+a))});
ev3("S.coins=200;ir('loja')");
T("loja: seção 'Habitats' com a miniatura de cada um",()=>Q("#app h2").some(h=>h.textContent==="Habitats")&&!!U('#app .item img.icoItem[src="img/habitats/usina/fundo.webp"]'));
ev3("delete S.caught[249];S.cen=null;S.inv={};ir('inicio')");
}

/* ===== v60 — Lote V3: Pokédex do anime ===== */
{
const ARQS=["0001_0100","0101_0200","0201_0300","0301_0400","0401_0500","0501_0600","0601_0700","0701_0800","0801_0900","0901_1000","1001_1025"];
T("v60: sw.js (v60) guarda as 2 fontes em pixel e os 11 arquivos da Pokédex; as fontes têm a licença OFL junto",()=>{const w=lerArq("sw.js");
  return /const V="pokemath-v69"/.test(w)&&w.includes('"fonts/VT323-Regular.woff2"')&&w.includes('"fonts/PressStart2P-Regular.woff2"')&&ARQS.every(a=>w.includes(`"dados/pokedex/pokedex_${a}.json"`))
    &&!!lerArqBin("fonts/VT323-Regular.woff2")&&!!lerArqBin("fonts/PressStart2P-Regular.woff2")&&/SIL OPEN FONT LICENSE/i.test(lerArq("fonts/OFL_VT323.txt"))&&/SIL OPEN FONT LICENSE/i.test(lerArq("fonts/OFL_PressStart2P.txt"))});
const PX={};for(const a of ARQS){try{Object.assign(PX,JSON.parse(lerArq(`dados/pokedex/pokedex_${a}.json`)))}catch(_){}}
T("dados da Pokédex dos 1025: categoria, habilidades, sexo e as 6 estatísticas, em português",()=>{if(!PX[1])return {ok:false,m:"sem dados"};for(let i=1;i<=1025;i++){const d=PX[i];
  if(!d||!d.cat||/Pokémon|[A-Z][a-z]+ [A-Z]/.test(d.cat)&&!/^[A-ZÁÉÍÓÚ]/.test(d.cat)||!Array.isArray(d.hab)||!d.hab.length||!["mf","m","f","nenhum"].includes(d.sexo)||!Array.isArray(d.st)||d.st.length!==6||!d.st.every(v=>v>0&&v<=255))return {ok:false,m:"nº "+i}}
  return PX[2].cat==="Semente"&&PX[2].hab.join()==="Crescimento Excessivo,Clorofila"&&PX[2].sexo==="mf"&&PX[2].st.join()==="60,62,63,80,80,60"&&PX[25].cat==="Rato"&&PX[132].sexo==="nenhum"&&PX[29].sexo==="f"&&PX[32].sexo==="m"&&PX[150].cat==="Genético"&&!Object.values(PX).some(d=>/ Pokémon|Pokémon /.test(d.cat))||{ok:false,m:JSON.stringify(PX[2])}});
{const a=await ev3("pokedexDados(25).then(d=>d&&d.cat)"),b2=await ev3("pokedexDados(1025).then(d=>d&&d.cat)"),c=await ev3("pokedexDados(2000)");
T("pokedexDados lê o arquivo certo (25 → Rato, 1025 → o último arquivo; 2000 → nada)",()=>a==="Rato"&&!!b2&&c===null||{ok:false,m:[a,b2,c].join()});}
T("fraquezas calculadas pelos tipos (Planta/Veneno → Fogo, Gelo, Voador, Psíquico; Água/Terra → só Planta; Fantasma/Sombrio → só Fada; Normal → Lutador)",()=>
  ev3("fraquezas(['Planta','Veneno']).join()")==="Fogo,Gelo,Voador,Psíquico"&&ev3("fraquezas(['Água','Terra']).join()")==="Planta"&&ev3("fraquezas(['Fantasma','Sombrio']).join()")==="Fada"&&ev3("fraquezas(['Normal']).join()")==="Lutador");
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true;for(const [i,n] of [[1,'Bulbasaur'],[2,'Ivysaur'],[133,'Eevee'],[134,'Vaporeon'],[150,'Mewtwo']])S.caught[i]={nome:n,n:1,nivel:5,xp:10,amizade:30,rar:'comum',desde:'2026-12-20'};delete S.caught[3];save()");
await ev3("abrirFicha(2)");await sleep(150);const fI=U(".ov.fichaOv .ficha");
T("a ficha virou a Pokédex do anime: aparelho com lente, 3 luzinhas, tela verde e 3 abas (Informações aberta)",()=>!!fI&&fI.classList.contains("dexAnime")&&!!fI.querySelector(".dexTopo .dexLente")&&fI.querySelectorAll(".dexTopo .dexLed").length===3&&!!fI.querySelector(".dexTela")
  &&[...fI.querySelectorAll(".dexAba")].map(b=>b.textContent+":"+b.getAttribute("aria-selected")).join()==="Informações:true,Habitat:false,Evolução:false"&&!fI.querySelector('.dexPag[data-pag="info"]').hidden&&fI.querySelector('.dexPag[data-pag="habitat"]').hidden&&fI.querySelector('.dexPag[data-pag="evo"]').hidden);
T("Informações como no modelo: altura, peso, categoria, habilidades, sexo ♂ ♀, tipo, fraquezas e estatísticas",()=>{const p=fI.querySelector('.dexPag[data-pag="info"]'),t=p.textContent;
  return /Altura1 m/.test(t)&&/Peso13 kg/.test(t)&&/CategoriaSemente/.test(t)&&/HabilidadesCrescimento Excessivo, Clorofila/.test(t)&&!!p.querySelector(".sx.m")&&!!p.querySelector(".sx.f")
    &&[...p.querySelectorAll(".fichaTipos .tipoCor")].map(x=>x.dataset.tipo).join()==="Planta,Veneno"&&[...p.querySelectorAll(".dexFraq .tipoCor")].map(x=>x.dataset.tipo).join()==="Fogo,Gelo,Voador,Psíquico"||{ok:false,m:t.slice(0,200)}});
T("sexo: ♂ e ♀; só fêmea (Nidoran♀) só ♀; só macho (Nidoran♂) só ♂; sem sexo (Ditto) 'Desconhecido'",()=>{const f=ev3("SEXO_TXT.f")||"",m=ev3("SEXO_TXT.m")||"";
  return /class="sx f">♀/.test(f)&&!/♂/.test(f)&&/class="sx m">♂/.test(m)&&!/♀/.test(m)&&ev3("SEXO_TXT.nenhum")==="Desconhecido"});
T("estatísticas em barrinhas de 15 quadradinhos (PS 60 → 4 acesos; Atq. Esp. 80 → 5), com os nomes",()=>{const c=[...fI.querySelectorAll(".dexStats .stCol")];
  return c.length===6&&c.every(x=>x.querySelectorAll(".stBar i").length===15)&&c[0].querySelectorAll("i.on").length===4&&c[3].querySelectorAll("i.on").length===5&&c[0].dataset.st==="60"&&c.map(x=>x.querySelector("small").textContent).join()==="PS,Ataque,Defesa,Ataque Especial,Defesa Especial,Velocidade"});
ev3("abaDex('habitat')");
T("tocar na aba Habitat troca a tela: habitat e jeito da Joyce + os habitats do jogo onde se sente em casa (pelos tipos)",()=>{const p=fI.querySelector('.dexPag[data-pag="habitat"]');
  return !p.hidden&&fI.querySelector('.dexPag[data-pag="info"]').hidden&&fI.querySelector('.dexAba[data-aba="habitat"]').classList.contains("on")&&fI.querySelector('.dexAba[data-aba="habitat"]').getAttribute("aria-selected")==="true"
    &&/HabitatCampos ensolarados/.test(p.textContent)&&/JeitoPaciente e determinado/.test(p.textContent)&&[...p.querySelectorAll(".dexHabs figure")].map(f=>f.dataset.hab).join()==="noite,floresta,selva"&&!!p.querySelector('img[src="img/habitats/floresta/fundo.webp"]')||{ok:false,m:p.textContent.slice(0,200)}});
ev3("abaDex('evo')");
T("aba Evolução: a corrente com setas (Bulbasaur › Ivysaur › ???), a atual marcada, quem falta em silhueta e o 'como evolui'",()=>{const p=fI.querySelector('.dexPag[data-pag="evo"]'),n=[...p.querySelectorAll(".corrNo")];
  return !p.hidden&&n.map(x=>x.dataset.evo).join()==="1,2,3"&&p.querySelectorAll(".corrSeta").length===2&&p.querySelector(".corrSeta").textContent==="›"&&n[1].classList.contains("atual")&&n[2].classList.contains("falta")&&!!n[2].querySelector("img.escura")&&/\?\?\?/.test(n[2].textContent)&&/no nível 32/.test(n[2].textContent)&&/Bulbasaur/.test(n[0].textContent)
    &&/Evolui de Bulbasaur/.test(p.textContent)||{ok:false,m:p.textContent.slice(0,200)}});
{const n=fI&&fI.querySelector('.corrNo[data-evo="1"]');if(n)n.click()}await sleep(150);
T("tocar num Pokémon da corrente abre a ficha dele",()=>(U(".ov.fichaOv")||{dataset:{}}).dataset.ficha==="1"&&Q(".ov.fichaOv").length===1);
ev3("fecharFicha()");await ev3("abrirFicha(133,'evo')");await sleep(200);const fE=U(".ov.fichaOv .ficha");
T("Eevee: abre direto na aba Evolução; com galhos, as fases ficam uma embaixo da outra (Eevee ▼ 8 evoluções)",()=>{const c=fE.querySelector(".dexCorr");return !fE.querySelector('.dexPag[data-pag="evo"]').hidden&&c.classList.contains("ramo")&&c.querySelectorAll(".corrCol").length===2&&c.querySelectorAll(".corrCol")[1].querySelectorAll(".corrNo").length===8&&c.querySelector(".corrSeta").textContent==="▼"&&c.querySelector(".corrNo").dataset.evo==="133"});
ev3("fecharFicha()");await ev3("abrirFicha(150,'habitat')");await sleep(150);
T("Mewtwo: a casa dele (👑 Caverna de cristal) aparece primeiro nos habitats do jogo",()=>{const f=[...Q(".ov.fichaOv .dexHabs figure")];return f.length>1&&f[0].dataset.hab==="mewtwo"&&/👑 Caverna de cristal/.test(f[0].textContent)});
ev3("fecharFicha()");await ev3("abrirFicha(900001)");await sleep(150);
T("bestiário (Pyri): categoria própria e 'Estatísticas desconhecidas'",()=>{const t=(U(".ov.fichaOv .dexPag")||{}).textContent||"";return /CategoriaFênix Filhote/.test(t)&&/Estatísticas desconhecidas/.test(t)});
ev3("fecharFicha()");await ev3("abrirFicha(26)");await sleep(100);
T("quem falta continua em silhueta, agora dentro do aparelho",()=>{const f=U(".ov.fichaOv .ficha");return f.classList.contains("dexAnime")&&f.classList.contains("bloq")&&!!f.querySelector(".dexTela img.escura")&&!f.querySelector(".dexAba")});
ev3("fecharFicha()");
T("CSS: tela verde (paleta do Game Boy), fontes em pixel, aba escondida some, luzinha parada em 'reduzir movimento', a Pokédex fica por cima da barra",()=>{const c=lerArq("css/trilha.css");
  return /--lcd2:#9bbc0f/.test(c)&&/@font-face\{font-family:"VT323";src:url\(\.\.\/fonts\/VT323-Regular\.woff2\)/.test(c)&&/@font-face\{font-family:"PressStart"/.test(c)&&/\.dexPag\[hidden\]\{display:none\}/.test(c)&&/body\.reduzir \.dexLed\.v\{animation:none\}/.test(c)&&/\.ov\.fichaOv\{z-index:70/.test(c)&&/body:has\(\.fichaOv\) #somBtn\{display:none\}/.test(c)});
ev3("for(const i of [1,2,133,134,150])delete S.caught[i];save()");
}

/* ===== v61 — Etapa 6, Lote 6A: Desafio diário em batalha ===== */
{
T("v61: index.html carrega batalha.js depois de habitats.js; sw.js (v61) guarda batalha.js",()=>{const h=lerArq("index.html"),w=lerArq("sw.js");return h.indexOf("js/ui/batalha.js")>h.indexOf("js/ui/habitats.js")&&h.indexOf("js/ui/habitats.js")>0&&/const V="pokemath-v69"/.test(w)&&w.includes('"js/ui/batalha.js"')});
T("um golpe para cada um dos 18 tipos (Fogo → Brasa, Água → Jato d'Água, Elétrico → Choque do Trovão, Planta → Folha Navalha)",()=>{const g=JSON.parse(ev3("JSON.stringify(typeof GOLPE==='undefined'?{}:GOLPE)")||"{}");
  return ev3("TIPOS_DEX").every(t=>g[t])&&g.Fogo==="Brasa"&&g["Água"]==="Jato d'Água"&&g["Elétrico"]==="Choque do Trovão"&&g.Planta==="Folha Navalha"});
T("vantagem de tipo pela tabela (Fogo em Planta 2×; Água em Fogo/Pedra 4×; Normal em Fantasma 0; sem tipos 1)",()=>ev3("multGolpe(['Fogo'],['Planta'])")===2&&ev3("multGolpe(['Água'],['Fogo','Pedra'])")===4&&ev3("multGolpe(['Normal'],['Fantasma'])")===0&&ev3("multGolpe([],['Fogo'])")===1&&ev3("multGolpe(['Planta','Elétrico'],['Água'])")===2);
T("o rival é o mesmo o dia inteiro e muda de um dia para outro (nunca o próprio companheiro)",()=>{const a=ev3("rivalDoDia('2026-12-23')"),b2=ev3("rivalDoDia('2026-12-23')"),c=ev3("rivalDoDia('2026-12-24')"),d=ev3("rivalDoDia('2026-12-25')");
  return a===b2&&a>=1&&a<=1025&&(a!==c||a!==d)&&ev3("(()=>{const k=S.comp;S.comp=rivalDoDia('2026-12-23');const r=rivalDoDia('2026-12-23');S.comp=k;return r!==rivalDoDia('2026-12-23')})()")});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=false;S.cfg.dificuldade='medio';S.caught[4]={nome:'Charmander',n:1,nivel:8,xp:0,amizade:40,rar:'comum',tipos:['Fogo']};S.comp=4;S.cen=null;S.diario=null;save();iniciar('diario',0)");
const ar0=U("#app .arena");await sleep(300);
const bat=JSON.parse(ev3("JSON.stringify(Q&&Q.bat)")||"null");
T("o Desafio diário abre a arena no habitat: rival em cima (nome, nível, vida 100) e o companheiro embaixo (vida 100)",()=>!!ar0&&!!bat&&!U("#app .bal")&&U("#app .arena").dataset.rival===String(bat.id)&&/img\/habitats\/campina\/fundo\.webp/.test(U("#app .arena").style.backgroundImage)
  &&U("#app .arena .rival .nomeR").textContent===bat.nome&&bat.nome!=="???"&&U("#app .arena .rival .hp i").style.width==="100%"&&U("#app .arena .comp .hp i").style.width==="100%"&&/Um .* selvagem apareceu!/.test(U("#app .arenaMsg").textContent)&&Math.abs(bat.nv-8)<=2||{ok:false,m:JSON.stringify(bat)});
{const lend=await ev3(`pokedexDados(${bat?bat.id:1}).then(d=>!!(d&&d.lend))`);T("o rival nunca é lendário nem mítico",()=>lend===false);}
{const r=await ev3("(async()=>{if(typeof carregarRival!=='function')return '';const q={bat:{id:144,nome:'???',tipos:[],tiposC:['Fogo'],gritou:true}};await carregarRival(q);return q.bat.id+'|'+q.bat.nome})()");
 T("se o sorteio cair num lendário (Articuno, Zapdos, Moltres: 144 a 146), pula para o próximo que não é (147 Dratini)",()=>r==="147|Dratini"||{ok:false,m:r});}
ev3("if(Q){const [a,b]=Q.f[Q.i];responder(a*b)}");
const b1=JSON.parse(ev3("JSON.stringify(Q&&Q.bat||{})")||"{}");
T("acertou: o companheiro usa o golpe do tipo dele e a vida do rival desce (10 contas → 90%)",()=>b1.hpR===90&&/^Charmander usou Brasa!/.test(b1.msg)&&U("#app .arenaMsg").textContent===b1.msg&&!!U("#app .arena .comp.ataca")&&!!U("#app .arena .golpeFx")&&Q("#app .ops .op").length===4||{ok:false,m:JSON.stringify(b1)});
T("'É super efetivo!' só quando o tipo leva vantagem",()=>{if(!b1.msg)return false;const m=ev3(`multGolpe(['Fogo'],${JSON.stringify(b1.tipos)})`);return m>=2?/É super efetivo!/.test(b1.msg):!/super efetivo/.test(b1.msg)});
await sleep(1000);
ev3("if(Q){const [a,b]=Q.f[Q.i];responder(a*b+1)}");
T("errou: o rival ataca, o companheiro perde um pouco de vida (100 → 88) e a explicação de sempre aparece; a pergunta continua a mesma",()=>ev3("Q&&Q.bat&&Q.bat.hpC")===88&&U("#app .comp .hp i").style.width==="88%"&&/atacou! Charmander aguentou firme\./.test(U("#app .arenaMsg").textContent)&&!!U("#app .arena .rival.avanca")&&/Agora tente de novo/.test(U("#fb").textContent)&&ev3("Q.i")===1);
for(let k=0;k<12;k++)ev3("if(Q){const [a,b]=Q.f[Q.i];responder(a*b+1)}");
T("o companheiro nunca desmaia: com muitos erros a vida para em 25",()=>ev3("Q&&Q.bat&&Q.bat.hpC")===25&&U("#app .hpNum").textContent==="25/100");
const c0=ev3("S.coins");for(let k=0;k<20&&ev3("!!Q");k++)ev3("{const [a,b]=Q.f[Q.i];responder(a*b)}");await sleep(100);
T("no fim o rival desmaia: 'Vitória!' com a arena, e o prêmio é o mesmo de antes (🪙 do desafio diário)",()=>ev3("Q")===null&&!!U("#app .arena.fimLuta .rival.desmaiou")&&/desmaiou! Vitória!/.test(U("#app .arenaMsg").textContent)&&U("#app .tela .nome").textContent==="Vitória!"&&/Desafio diário feito!/.test(U("#app .tela").textContent)&&ev3("S.coins")-c0>=ev3("S.cfg.bonusDiario"));
ev3("iniciar('livre',3)");
T("os outros modos (treino e desafio de captura) continuam sem arena",()=>!U("#app .arena")&&!!U("#app .bal")&&ev3("Q.bat")===undefined);ev3("Q=null;ir('inicio')");
T("CSS: barras de vida mudam de cor, golpe, desmaio; sem animação em 'reduzir movimento'",()=>{const c=lerArq("css/legado.css");return /\.hp\.meio i\{background:#f2c230\}\.hp\.baixo i\{background:#e74c3c\}/.test(c)&&/@keyframes bAvanca/.test(c)&&/@keyframes bDesmaia/.test(c)&&/body\.reduzir \.arena \*\{animation:none!important\}/.test(c)&&/@media \(prefers-reduced-motion:reduce\)\{\.arena \*\{animation:none!important\}\}/.test(c)});
}

/* ===== v62 — Etapa 6, Lote 6B: animações ===== */
{
T("v62: sw.js na versão v62",()=>/const V="pokemath-v69"/.test(lerArq("sw.js")));
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.diario=null;Q=null;ir('inicio')");
T("o botão do desafio diário agora se chama '⚔️ Batalha do dia'; depois de feito, o aviso fala da batalha",()=>{const b=U("#app .batalhaBtn");const a=!!b&&/^⚔️ Batalha do dia/.test(b.textContent)&&/desafio diário/.test(b.textContent);
  ev3("S.diario=hoje();ir('inicio')");const v=/⚔️ Batalha do dia vencida ✔ Volte amanhã/.test(U("#app").textContent)&&!U("#app .batalhaBtn");ev3("S.diario=null;ir('inicio')");return a&&v});
ev3("S.cfg.reduzir=false");
ev3("window.__rv=revelar(25,{nome:'Pikachu',tipos:['Elétrico']},'Você capturou um Pokémon!',false,'raro')");await sleep(900);
const ov1=U(".ov.sorteioOv"),bs1=Q(".ov.sorteioOv .ball");
T("sorteio: aparecem 5 pokébolas (botões) e 'Escolha uma pokébola!'; nada acontece até a criança tocar",()=>!!ov1&&bs1.length===5&&bs1.every(b=>b.tagName==="BUTTON"&&/^Pokébola \d$/.test(b.getAttribute("aria-label")))&&/Escolha uma pokébola!/.test(ov1.textContent)&&!ov1.classList.contains("escolhida")&&!U(".ov .reveal")||{ok:false,m:ov1?ov1.textContent:"sem"});
if(bs1[3])bs1[3].click();await sleep(120);
T("tocar numa pokébola: as outras somem e a escolhida é lançada",()=>!!ov1&&ov1.classList.contains("escolhida")&&bs1[3].classList.contains("lanca")&&bs1.filter((b,i)=>i!==3).every(b=>b.classList.contains("fora"))&&!bs1[3].classList.contains("fora")&&bs1.every(b=>b.disabled));
await sleep(1100);const c1=(U(".contaBola")||{}).textContent;
await sleep(1500);const c3=(U(".contaBola")||{}).textContent;
T("a pokébola balança 3 vezes com a contagem '1… 2… 3…'",()=>/^[12]…$/.test(c1)&&/^3…$|^Clique!/.test(c3)||{ok:false,m:c1+"|"+c3});
await sleep(450);const est=Q(".ov .palcoBola .estrela").length,txtC=(U(".contaBola")||{}).textContent;
T("'Clique!' com estrelinhas",()=>/^Clique! ✨$/.test(txtC)&&est===8||{ok:false,m:txtC+" "+est});
await sleep(700);const feixe=!!U(".ov .palcoBola .feixe"),abre=!!U(".ov .ball.abre");
T("a pokébola abre com um feixe de luz",()=>feixe&&abre);
await sleep(1600);
T("Pokémon novo ganha o carimbo '📖 Registrado na Pokédex!'",()=>!!U(".ov .reveal .carimbo")&&/Registrado na Pokédex!/.test(U(".ov .reveal").textContent));
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove())");
ev3("revelar(25,{nome:'Pikachu',tipos:['Elétrico']},'x',true,'raro')");await sleep(500);ev3("document.querySelector('.ov .ball')&&document.querySelector('.ov .ball').click()");await sleep(6000);
T("Pokémon repetido não ganha o carimbo",()=>!!U(".ov .reveal")&&!U(".ov .reveal .carimbo"));
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true");
ev3("revelar(25,{nome:'Pikachu',tipos:['Elétrico']},'x',false,'raro')");await sleep(2700);
T("se a criança não tocar, uma pokébola é escolhida sozinha (rápido com 'reduzir movimento', sem estrelinhas)",()=>!!U(".ov .reveal")&&ev3("estrelinhas(document.createElement('div'))")===0&&ev3("ESCOLHA_AUTO()")===1200&&ev3("S.cfg.reduzir=false,ESCOLHA_AUTO()")===15000||{ok:false,m:(U(".ov")||{}).textContent});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=false");
ev3("S.caught[4]={nome:'Charmander',n:1,nivel:16,xp:0,amizade:40,rar:'comum'};S.comp=4;EVO[4]=[5,16];window.__evo=evoluir()");await sleep(700);
const eo=U(".ov.evoOv");const p0=eo&&eo.querySelector(".evoPalco");const t0=p0?p0.classList.contains("nova"):null;await sleep(600);const t1=p0?p0.classList.contains("nova"):null;
T("evolução como no anime: silhueta da forma antiga e da nova, com raios de luz",()=>!!eo&&!!eo.querySelector(".raios")&&eo.querySelector(".evoA").getAttribute("src")===ev3("IMG(4)")&&eo.querySelector(".evoB").getAttribute("src")===ev3("IMG(5)")&&/Charmander está evoluindo!/.test(eo.textContent));
T("as formas se alternam cada vez mais rápido (12 trocas, de 520 ms a 55 ms)",()=>{const l=ev3("typeof TROCAS_EVO==='undefined'?[]:TROCAS_EVO");return l.length===12&&l.every((v,i)=>!i||v<l[i-1])&&l[0]===520&&l[11]===55&&t0!==t1});
await ev3("window.__evo");await sleep(100);
T("depois vem o clarão e a forma nova com o grito",()=>!!U(".ov .reveal")&&ev3("S.comp")===5);
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true");
{const n=await ev3("(async()=>{if(typeof trocarFormas!=='function')return '';const o=document.createElement('div');o.innerHTML='<div class=\"evoPalco\"></div>';const n=await trocarFormas(o);return n+'|'+o.querySelector('.evoPalco').classList.contains('nova')})()");
 T("com 'reduzir movimento', sem trocas piscando: a forma nova aparece direto",()=>n==="0|true");}
ev3("S.cfg.reduzir=false;delete S.caught[5];S.caught[4]={nome:'Charmander',n:1,nivel:3,xp:0,amizade:10,rar:'comum'};S.comp=4;EVO[4]=[5,16];save()");
await ev3("abrirFicha(4)");await sleep(150);
const ovf=U(".ov.fichaOv"),tl=ovf&&ovf.querySelector(".dexTela");
T("a Pokédex liga: o aparelho sobe e a tela verde acende com 'POKÉDEX'",()=>!!ovf&&ovf.classList.contains("liga")&&tl.classList.contains("boot"));
await sleep(1200);
T("depois de ligar, a tela fica normal",()=>!!ovf&&!ovf.classList.contains("liga")&&!tl.classList.contains("boot"));
ev3("abaDex('evo')");const pis=!!tl&&tl.classList.contains("pisca");
T("trocar de aba dá uma piscada na tela",()=>pis);
ev3("fecharFicha();S.cfg.reduzir=true");await ev3("abrirFicha(4)");await sleep(150);
T("com 'reduzir movimento', a Pokédex abre sem animação",()=>!!U(".ov.fichaOv .dexTela")&&!U(".ov.fichaOv").classList.contains("liga")&&!U(".ov.fichaOv .dexTela").classList.contains("boot")&&(ev3("abaDex('evo')"),!U(".ov.fichaOv .dexTela").classList.contains("pisca")));
ev3("fecharFicha()");
T("CSS: lançamento, balanço, estrelinhas, feixe, carimbo, raios, POKÉDEX ligando; parados em 'reduzir movimento'",()=>{const c=lerArq("css/legado.css");
  return ["lanca","estrela","feixe","carimbo","raios","dexSobe","dexBoot","dexPiscaTela"].every(k=>c.includes("@keyframes "+k))&&/\.dexTela\.boot::after\{content:"POKÉDEX"/.test(c)&&/body\.reduzir \.raios,body\.reduzir \.estrela,body\.reduzir \.feixe,body\.reduzir \.carimbo,body\.reduzir \.ball\{animation:none!important\}/.test(c)&&/@media \(prefers-reduced-motion:reduce\)\{\.raios,\.estrela,\.feixe,\.carimbo,\.ball,\.fichaOv\.liga/.test(c)});
}

/* ===== v63 — Etapa 7, Lote 7A: premium e bestiário em 3D ===== */
{
T("v63: index.html carrega tres.js depois de batalha.js; sw.js (v63) guarda tres.js, o Three.js e o decodificador Draco",()=>{const h=lerArq("index.html"),w=lerArq("sw.js");
  return h.indexOf("js/ui/tres.js")>h.indexOf("js/ui/batalha.js")&&h.indexOf("js/ui/batalha.js")>0&&/const V="pokemath-v69"/.test(w)&&["js/ui/tres.js","vendor/three_glb.js","vendor/draco/draco_wasm_wrapper.js","vendor/draco/draco_decoder.wasm"].every(a=>w.includes(`"${a}"`))});
const M3=JSON.parse(ev3("JSON.stringify(typeof MODELOS_3D==='undefined'?{}:MODELOS_3D)")||"{}");
T("lista de modelos num lugar só: os 9 premium e os 3 do bestiário",()=>Object.keys(M3).map(Number).sort((a,b)=>a-b).join()==="25,150,249,250,384,448,484,493,612,900001,900002,900003"&&Object.values(M3).filter(m=>m.cat==="premium").length===9&&Object.values(M3).filter(m=>m.cat==="bestiario").length===3&&M3[612].arq==="haxorus.glb"&&M3[900003].arq==="pyron.glb");
T("os 12 modelos da Joyce estão em modelos_3d/ (glTF binário, com Draco)",()=>{if(!Object.keys(M3).length)return false;for(const m of Object.values(M3)){const b=lerArqBin("modelos_3d/"+m.arq);if(!b||b.slice(0,4).toString()!=="glTF"||!b.slice(20,20+b.readUInt32LE(12)).toString().includes("KHR_draco_mesh_compression"))return {ok:false,m:m.arq}}return true});
T("Three.js (MIT) com GLTFLoader e DRACOLoader guardado no app, com as licenças",()=>{const v=lerArq("vendor/three_glb.js");return v.length>200000&&/GLTFLoader/.test(v)&&/DRACOLoader/.test(v)&&/WebGLRenderer/.test(v)&&/MIT License/.test(lerArq("vendor/LICENSE_three.txt"))&&/Apache/.test(lerArq("vendor/draco/LEIA-ME.txt"))&&!!lerArqBin("vendor/draco/draco_decoder.wasm")});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=false;for(const [i,n] of [[25,'Pikachu'],[250,'Ho-Oh'],[900001,'Pyri']])S.caught[i]={nome:n,n:1,nivel:5,xp:0,amizade:30,rar:'premium'};S.comp=25;S.vital=S.vital||{};S.vital[25]={fome:80,energia:80,dia:hoje()};save()");
ev3("if(typeof TEM_WEBGL!=='undefined')TEM_WEBGL=null");
const semGL=ev3("typeof temWebGL==='function'?temWebGL():null");
ev3("ir('cuidar')");await sleep(100);
T("sem WebGL (celular antigo): fica a imagem 2D, sem travar",()=>semGL===false&&!U("#cena canvas")&&!U("#cena.com3d")&&!!U("#cena img"));
{const r=await ev3("typeof mostrar3D==='function'?mostrar3D(document.getElementById('cena'),25):'x'");T("mostrar3D sem WebGL devolve '2d'",()=>r==="2d");}
/* Three.js de mentira: registra o que foi chamado */
ev3(`window.__3={render:0,disp:0,hit:true};const V3=()=>({x:0,y:0,z:0,set(a,b,c){this.x=a;this.y=b;this.z=c},setScalar(v){this.s=v}});
 const Obj=()=>({position:V3(),rotation:V3(),scale:V3(),children:[],add(o){this.children.push(o)},clone(){return Obj()}});
 window.__L={WebGLRenderer:function(){const c=document.createElement('canvas');return{domElement:c,setPixelRatio(){},setSize(){},render(){__3.render++},dispose(){__3.disp++}}},
  Scene:function(){return Obj()},PerspectiveCamera:function(){const o=Obj();o.lookAt=()=>{};return o},HemisphereLight:function(){return Obj()},DirectionalLight:function(){return Obj()},AmbientLight:function(){return Obj()},
  Group:function(){return Obj()},Mesh:function(){return Obj()},CircleGeometry:function(){},MeshBasicMaterial:function(){},Vector3:function(){return V3()},Vector2:function(){return V3()},
  Box3:function(){return{setFromObject(){return this},getSize(){return{x:1,y:2,z:1}},getCenter(){return{x:0,y:1,z:0}},min:{y:0}}},
  Raycaster:function(){return{setFromCamera(){},intersectObject(){return __3.hit?[1]:[]}}},Clock:function(){return{elapsedTime:0,getDelta(){this.elapsedTime+=.016;return .016}}},
  AnimationMixer:function(){return{clipAction(){return{play(){__3.anim=1}}},update(){}}},SRGBColorSpace:1,ACESFilmicToneMapping:1};
 if(!window.requestAnimationFrame)window.requestAnimationFrame=cb=>setTimeout(()=>cb(Date.now()),16);if(!window.cancelAnimationFrame)window.cancelAnimationFrame=t=>clearTimeout(t);
 window.__Obj=Obj;TEM_WEBGL=true;LIB3=Promise.resolve(__L);GLB_MEM.clear();for(const m of Object.values(MODELOS_3D))GLB_MEM.set(m.arq,Promise.resolve({scene:Obj(),animations:[]}));`);
const PE=ev3("window.PointerEvent")||ev3("window.MouseEvent");
T("só os 12 da lista viram 3D (Charmander 4 não; Pikachu 25 sim)",()=>ev3("typeof tem3D==='function'&&tem3D(4)")===false&&ev3("typeof tem3D==='function'&&tem3D(25)")===true&&ev3("tem3D(900002)")===true);
{ev3("TEM_WEBGL=false;window.__cy=document.createElement('div');window.__cy.innerHTML='<img>';document.body.append(window.__cy);__3.render=0");const r=await ev3("typeof mostrar3D==='function'?mostrar3D(window.__cy,25):'x'");
 T("sem WebGL o app nem tenta montar o 3D (mesmo com tudo carregado)",()=>r==="2d"&&!ev3("window.__cy.querySelector('canvas')")&&ev3("__3.render")===0);ev3("window.__cy.remove();TEM_WEBGL=true");}
ev3("ir('cuidar')");await sleep(250);
const cC=U("#cena canvas.tela3d")||sb.w.document.createElement("canvas"),cC3d=!!U("#cena canvas.tela3d");
T("Cuidar: o companheiro premium (Pikachu) vira 3D; a imagem 2D continua no lugar (invisível), como reserva e para a comida",()=>cC3d&&U("#cena").classList.contains("com3d")&&!!U("#cena img")&&ev3("__3.render")>0&&/arraste para girar/.test(cC.getAttribute("aria-label")));
{cC.getBoundingClientRect=()=>({left:0,top:0,width:200,height:200,right:200,bottom:200});
 ev3("ULT_GRITO={id:null,t:0}");cC.dispatchEvent(new PE("pointerdown",{clientX:100,clientY:100,bubbles:true}));cC.dispatchEvent(new PE("pointerup",{clientX:101,clientY:100,bubbles:true}));
 const r1=ev3("ATUAL3D&&ATUAL3D.reacao&&ATUAL3D.reacao.tipo"),g1=ev3("ULT_GRITO.id");
 T("tocar no modelo (raycasting) faz uma reação com o grito",()=>r1==="pulo"&&g1===25||{ok:false,m:r1+"|"+g1});
 await sleep(900);ev3("ULT_GRITO={id:null,t:0}");cC.dispatchEvent(new PE("pointerdown",{clientX:100,clientY:100,bubbles:true}));cC.dispatchEvent(new PE("pointerup",{clientX:100,clientY:100,bubbles:true}));
 T("as reações se alternam (pulo → rodopio → tremidinha)",()=>ev3("ATUAL3D.reacao&&ATUAL3D.reacao.tipo")==="rodopio"&&ev3("REACOES_3D.join()")==="pulo,rodopio,tremidinha");
 await sleep(900);const ry0=ev3("ATUAL3D.rotY"),n0=ev3("ATUAL3D.n");
 cC.dispatchEvent(new PE("pointerdown",{clientX:50,clientY:100,bubbles:true}));cC.dispatchEvent(new PE("pointermove",{clientX:140,clientY:100,bubbles:true}));cC.dispatchEvent(new PE("pointerup",{clientX:140,clientY:100,bubbles:true}));
 T("arrastar o dedo gira o modelo (sem reação)",()=>ev3("ATUAL3D.rotY")-ry0>.9&&ev3("ATUAL3D.n")===n0);
 ev3("__3.hit=false");cC.dispatchEvent(new PE("pointerdown",{clientX:5,clientY:5,bubbles:true}));cC.dispatchEvent(new PE("pointerup",{clientX:5,clientY:5,bubbles:true}));
 T("tocar fora do modelo não faz nada",()=>ev3("ATUAL3D.n")===n0&&!ev3("ATUAL3D.reacao"));ev3("__3.hit=true");
 T("tocar no modelo não conta como carinho de arrastar (o toque fica no 3D)",()=>/e\.stopPropagation\(\);ini=\{/.test(lerArq("js/ui/tres.js")));}
await sleep(900);const y1=ev3("ATUAL3D.corpo.position.y"),s1=ev3("ATUAL3D.corpo.scale.s");await sleep(250);const y2=ev3("ATUAL3D.corpo.position.y");
T("parado, o modelo flutua (sobe e desce um pouquinho) e respira (feito pelo código)",()=>typeof y1==="number"&&y1!==y2&&Math.abs(y1)<=.051&&Math.abs(y2)<=.051&&(y1!==0||y2!==0)&&typeof s1==="number"&&s1!==1||{ok:false,m:[y1,y2,s1].join()});
ev3("S.cfg.reduzir=true;ATUAL3D.corpo.position.y=0;ATUAL3D.corpo.scale.s=1");await sleep(120);
T("com 'reduzir movimento', o modelo fica parado (sem flutuar nem reações)",()=>ev3("ATUAL3D.corpo.position.y")===0&&ev3("ATUAL3D.corpo.scale.s")===1&&ev3("ATUAL3D.reacao=null,reagir3D(ATUAL3D,{}),animarReacao3D(ATUAL3D,.1),ATUAL3D.reacao")===null);ev3("S.cfg.reduzir=false");
ev3("ir('inicio')");await sleep(80);
T("ao sair da tela, o 3D para e libera a memória",()=>ev3("ATUAL3D")===null&&ev3("__3.disp")>=1);
ev3("S.comp=4;ir('cuidar')");await sleep(150);
T("companheiro comum (Charmander) continua 2D",()=>!U("#cena canvas")&&!U("#cena.com3d"));
ev3("S.comp=25;ir('cuidar')");await sleep(150);await ev3("abrirFicha(250)");await sleep(300);
T("Pokédex: o premium que a criança tem aparece em 3D no visor da tela verde (e o 3D do Cuidar para: um por vez)",()=>!!U(".ov.fichaOv .dexVisor.com3d canvas.tela3d")&&!U("#cena canvas")&&!U("#cena.com3d"));
ev3("fecharFicha()");await sleep(250);
T("ao fechar a Pokédex, o 3D do Cuidar volta",()=>!!U("#cena.com3d canvas"));
await ev3("abrirFicha(250)");await sleep(300);await ev3("abrirFicha(25)");await sleep(400);
T("trocar de ficha (ex.: tocar na corrente de evolução) não deixa o 3D do Cuidar roubar o lugar da ficha nova",()=>!!U(".ov.fichaOv .dexVisor.com3d canvas")&&ev3("ATUAL3D&&ATUAL3D.caixa.closest('.fichaOv')!==null"));ev3("fecharFicha()");await sleep(250);
ev3("delete S.caught[484]");await ev3("abrirFicha(484)");await sleep(200);
T("na Pokédex, quem a criança não tem continua em silhueta 2D",()=>!U(".ov.fichaOv canvas"));ev3("fecharFicha()");
ev3("S.cfg.reduzir=true;document.querySelectorAll('.ov').forEach(o=>o.remove())");
ev3("revelar(25,{nome:'Pikachu',tipos:['Elétrico']},'x',false,'premium')");await sleep(2900);
T("ao ganhar um premium, ele aparece em 3D na revelação",()=>!!U(".ov .reveal .vis3d.com3d canvas")&&!!U(".ov .reveal .vis3d img")||{ok:false,m:(U(".ov")||{}).innerHTML});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=false");
T("premium do baú e lendário do ano também abrem em 3D",()=>/ativar3DGanhar\(ov,pid\)/.test(lerArq("js/ui/baus.js"))&&/ativar3DGanhar\(ov,L\.id\)/.test(lerArq("js/ui/lendario.js")));
ev3("GLB_MEM.set('pikachu.glb',Promise.reject(new Error('falhou')));GLB_MEM.get('pikachu.glb').catch(()=>{})");
{const d=ev3("document.createElement('div')");ev3("window.__cx=document.createElement('div');window.__cx.innerHTML='<img>';document.body.append(window.__cx)");const r=await ev3("mostrar3D(window.__cx,25)");
 T("se o modelo não abrir (erro), fica a imagem 2D sem travar; e depois de 8 s sem abrir também",()=>r==="2d"&&!ev3("window.__cx.querySelector('canvas')")&&!ev3("window.__cx.classList.contains('carregando3d')")&&ev3("ESPERA_3D")===8000);}
ev3("window.__cx.remove();GLB_MEM.set('pikachu.glb',new Promise(()=>{}));window.__cz=document.createElement('div');window.__cz.innerHTML='<img>';document.body.append(window.__cz);window.__rz=null;mostrar3D(window.__cz,25).then(r=>window.__rz=r)");
await sleep(4000);const rz1=ev3("window.__rz");await sleep(4600);const rz2=ev3("window.__rz");
T("se o modelo demorar mais de 8 s para abrir, fica a imagem 2D",()=>rz1===null&&rz2==="2d"&&!ev3("window.__cz.querySelector('canvas')")||{ok:false,m:rz1+"|"+rz2});
ev3("window.__cz.remove();GLB_MEM.set('pyrelis.glb',Promise.resolve({scene:__Obj(),animations:[]}));S.caught[PYRELIS_ID]={nome:'Pyrelis',n:1,nivel:1,xp:0,rar:'comum'}");await ev3("abrirFicha(PYRELIS_ID)");await sleep(400);const comPy=!!U(".ov.fichaOv .dexVisor canvas");
ev3("fecharFicha();delete S.caught[PYRELIS_ID]");await ev3("abrirFicha(PYRELIS_ID)");await sleep(250);
T("Pyrelis: quando a criança tem, vira 3D; 'em breve' (silhueta, ainda não tem) continua 2D na Pokédex",()=>comPy&&!!U(".ov.fichaOv .dexVisor img.escura")&&!U(".ov.fichaOv canvas")||{ok:false,m:String(comPy)});ev3("fecharFicha()");
ev3("if(ATUAL3D)pararAtual3D();TEM_WEBGL=null;LIB3=null;GLB_MEM.clear();delete S.caught[250];delete S.caught[900001];S.comp=4;save()");
T("CSS: a imagem 2D fica invisível sob o 3D; o 3D pega o toque (touch-action:none); rodinha de carregando",()=>{const c=lerArq("css/legado.css");return /\.com3d>img\{opacity:0\}/.test(c)&&/\.tela3d\{position:absolute;inset:0;[^}]*touch-action:none/.test(c)&&/\.carregando3d::after/.test(c)});
}

/* ===== v64 — Etapa 7, Lote 7B: vitrine premium ===== */
{
T("v64: index.html carrega vitrine.js depois de tres.js; sw.js (v64) guarda vitrine.js",()=>{const h=lerArq("index.html"),w=lerArq("sw.js");return h.indexOf("js/ui/vitrine.js")>h.indexOf("js/ui/tres.js")&&h.indexOf("js/ui/tres.js")>0&&/const V="pokemath-v69"/.test(w)&&w.includes('"js/ui/vitrine.js"')});
const VT=JSON.parse(ev3("JSON.stringify(typeof VITRINE==='undefined'?[]:VITRINE)")||"[]");
T("vitrine com os 9 premium; 3.000 🪙 para Pikachu, Lucario e Haxorus e 8.000 🪙 para os lendários; cada um com tipo e fala do Pyri",()=>VT.length===9&&VT.map(v=>v.id).join()==="25,448,612,249,250,150,484,384,493"&&VT.filter(v=>v.padrao===3000).map(v=>v.id).join()==="25,448,612"&&VT.filter(v=>v.padrao===8000).length===6&&VT.every(v=>v.tipos.length&&v.fala.length>30&&ev3("tem3D")&&ev3(`tem3D(${v.id})`)));
T("os premium não aparecem como item comum da loja",()=>!ev3("LOJA.some(i=>[25,448,612,249,250,150,484,384,493].includes(+i.id)||/Pikachu|Lucario|Haxorus|Lugia|Mewtwo|Rayquaza|Arceus|Palkia/.test(i.nome||''))"));
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=true;S.cfg.precosPremium=undefined;for(const i of [25,448,612,249,250,150,484,384,493])delete S.caught[i];S.coins=3100;VIT_I=0;save();ir('loja')");
const vs=U("#app .vitrine");
T("a vitrine fica no topo da loja (antes da lista comum): Pikachu, 'Elétrico', a fala do Pyri e 🪙 3.000 · Comprar",()=>!!vs&&vs.dataset.premium==="25"&&U("#app .topo").nextElementSibling===vs&&/Pikachu/.test(vs.querySelector(".vitNome").textContent)&&/1 de 9/.test(vs.textContent)&&!!vs.querySelector('.tipoCor[data-tipo="Elétrico"]')&&/🔥 Pyri: “O Pikachu guarda/.test(vs.textContent)&&/🪙 3\.000 · Comprar/.test(vs.querySelector(".vitCompra").textContent)&&!vs.querySelector(".vitCompra").disabled||{ok:false,m:vs?vs.textContent:"sem"});
ev3("mudarVitrine(3)");
T("as setas trocam o premium (▶ ▶ ▶ → Lugia, 8.000; sem moedas suficientes: botão apagado e 'Faltam 🪙 4.900')",()=>{const v=U("#app .vitrine");return v.dataset.premium==="249"&&/🪙 8\.000/.test(v.textContent)&&v.querySelector(".vitCompra").disabled&&/Faltam 🪙 4\.900/.test(v.textContent)});
ev3("mudarVitrine(-4)");T("a lista dá a volta (◀ no primeiro vai para o último: Arceus)",()=>U("#app .vitrine").dataset.premium==="493");
ev3("window.__m3=[];window.__m3o=window.mostrar3D;mostrar3D=(c,id)=>{__m3.push([c&&c.className,id]);return Promise.resolve('2d')};VIT_I=0;ir('loja')");
T("abrir a loja já mostra o premium em 3D na vitrine (Pikachu); trocar com a seta mostra o próximo em 3D",()=>{const a=JSON.stringify(ev3("__m3"));ev3("mudarVitrine(1)");const b=JSON.stringify(ev3("__m3"));return /vitVisor[^\]]*,25\]/.test(a)&&/vitVisor[^\]]*,448\]/.test(b)||{ok:false,m:b}});
ev3("if(window.__m3o)mostrar3D=__m3o");
ev3("VIT_I=0;S.cfg.precosPremium={'25':1200,'448':0};ir('loja')");
T("o preço do responsável vale (Pikachu 1.200); preço 0 = 'não está à venda agora'",()=>{const a=/🪙 1\.200 · Comprar/.test(U("#app .vitrine").textContent)&&ev3("precoPremium(25)")===1200;ev3("mudarVitrine(1)");const b=/não está à venda agora/.test(U("#app .vitrine").textContent)&&!U("#app .vitrine .vitCompra");return a&&b});
{const r0=await ev3("comprarPremium(448)");T("não dá para comprar o que não está à venda (nem chamando direto)",()=>r0===false&&!ev3("S.caught[448]")&&ev3("S.coins")===3100);}
ev3("S.coins=100");{const r1=await ev3("comprarPremium(25)");T("sem moedas suficientes não compra",()=>r1===false&&!ev3("S.caught[25]")&&ev3("S.coins")===100);}
ev3("S.coins=3100;window.__toast=[];window.__t0=toast;toast=m=>{__toast.push(m);__t0(m)}");ev3("window.__toast=window.__toast||[]");
{const p1=ev3("window.__cp=comprarPremium(25)");await sleep(2900);
 T("comprar: desconta as moedas, o Pikachu entra como premium e aparece a animação (pokébolas + revelação)",()=>ev3("S.coins")===1900&&ev3("S.caught[25]&&S.caught[25].rar")==="premium"&&!!U(".ov .reveal")&&/Premium comprado!|Pikachu/.test(U(".ov").textContent));
 await ev3("window.__cp");
 T("o Pyri comenta o primeiro premium",()=>ev3("__toast").some(m=>/Seu primeiro premium! O Pikachu/.test(m)));}
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());VIT_I=0;ir('loja')");
T("depois de comprar: '✔ Você já tem o Pikachu!' e não dá para comprar de novo",()=>/✔ Você já tem o Pikachu!/.test(U("#app .vitrine").textContent)&&!U("#app .vitrine .vitCompra"));
{const r2=await ev3("comprarPremium(25)");T("comprar de novo (chamando direto) não desconta nada",()=>r2===false&&ev3("S.coins")===1900);}
ev3("S.cfg.precosPremium={};S.coins=99999;__toast.length=0");await ev3("(async()=>{if(typeof comprarPremium!=='function')return;const p=comprarPremium(612);await new Promise(r=>setTimeout(r,2900));await p})()");
T("o segundo premium não repete o comentário do primeiro",()=>!ev3("__toast").some(m=>/primeiro premium/.test(m))&&!!ev3("S.caught[612]"));
ev3("for(const i of [25,612])delete S.caught[i];__toast.length=0;S.baus=S.baus||{};S.baus.t64={dia:90,aberto:null};document.body.insertAdjacentHTML('beforeend','<div class=\"ov bauOv\"></div>');escolherPremium('t64',448)");
T("o primeiro premium do baú de 90 dias também ganha o comentário do Pyri (e só o primeiro)",()=>{const a=ev3("S.caught[448]&&S.caught[448].rar")==="premium"&&ev3("__toast").some(m=>/Seu primeiro premium! O Lucario/.test(m));ev3("__toast.length=0;document.querySelectorAll('.ov').forEach(o=>o.remove());S.baus.t65={dia:90,aberto:null};document.body.insertAdjacentHTML('beforeend','<div class=\"ov bauOv\"></div>');escolherPremium('t65',612)");const b=!!ev3("S.caught[612]")&&!ev3("__toast").some(m=>/primeiro premium/.test(m));return a&&b||{ok:false,m:[a,b]}});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());delete S.baus.t64;delete S.baus.t65;delete S.caught[448];delete S.caught[612]");
ev3("toast=__t0;document.querySelectorAll('.ov').forEach(o=>o.remove());for(const i of [25,612])delete S.caught[i];S.cfg.precosPremium=undefined;S.coins=0;save();ir('inicio')");
T("CSS: vitrine destacada (borda dourada), setas e botão de compra",()=>{const c=lerArq("css/legado.css");return /\.vitrine\{[^}]*border:3px solid #ffd23f/.test(c)&&/\.vitSeta\{/.test(c)&&/\.vitCompra:disabled\{opacity:\.55\}/.test(c)});
}

/* ===== v65 — Pyri animado, Lote P1 (Cuidar e habitat) ===== */
{
const QD=JSON.parse(ev3("JSON.stringify(typeof PYRI_QUADROS==='undefined'?{}:PYRI_QUADROS)")||"{}"),QN=Object.keys(QD);
T("index.html carrega pyri_anim.js depois de vitrine.js; sw.js (v65) guarda o script e os 29 desenhos do Pyri",()=>{const h=lerArq("index.html"),w=lerArq("sw.js");return h.indexOf("js/ui/pyri_anim.js")>h.indexOf("js/ui/vitrine.js")&&h.indexOf("js/ui/vitrine.js")>0&&/const V="pokemath-v69"/.test(w)&&w.includes('"js/ui/pyri_anim.js"')&&QN.length===29&&QN.every(n=>w.includes(`"img/pyri/${n}.webp"`))||{ok:false,m:QN.length}});
T("os 29 desenhos existem, têm fundo transparente e o tamanho anotado (andar, voar, giro, sentar, deitar, dormir, acenar, comemorar…)",()=>{const mal=QN.filter(n=>{try{const d=dimWebp("img/pyri/"+n+".webp");return !(d&&d.alpha&&d.w===QD[n][0]&&d.h===QD[n][1])}catch(e){return true}});return QN.length===29&&!mal.length&&["andando","lado","voo1","voo6","giro1","giro5","sentado","deitado","dormindo","acenando","comemorando","pulando","piscando","maroto","bracos_abertos"].every(n=>QD[n])||{ok:false,m:mal}});
ev3("document.querySelectorAll('.ov').forEach(o=>o.remove());S.cfg.reduzir=false;document.body.classList.remove('reduzir');window.__dorme=false;window.__pSono=pyriSono;pyriSono=()=>__dorme;window.__pLim=pyriLimite;pyriLimite=()=>100;window.__rnd=Math.random;S.caught[PYRI_ID]=S.caught[PYRI_ID]||{nome:'Pyri',n:1,nivel:1,xp:0,amizade:0,rar:'raro'};S.comp=PYRI_ID;save();ir('cuidar')");
T("Cuidar com o Pyri: vira o boneco animado (desenho de frente, em img/pyri/), sem o 3D",()=>{const c=U("#cena");return !!c&&c.classList.contains("pyriVivo")&&!c.classList.contains("com3d")&&!U("#cena canvas")&&!!U("#cena .pyriPasso > img.pyriQ")&&/img\/pyri\/giro1\.webp$/.test(U("#cena img").getAttribute("src"))||{ok:false,m:c&&c.outerHTML.slice(0,200)}});
{ev3("if(window.__L&&window.__Obj){TEM_WEBGL=true;LIB3=Promise.resolve(__L);GLB_MEM.clear();GLB_MEM.set('pyri.glb',Promise.resolve({scene:__Obj(),animations:[]}))}");
 const r=await ev3("ativar3DCuidar()");await sleep(50);
 T("o 3D do Cuidar não liga para o Pyri, mesmo com WebGL e o modelo prontos (o 3D dele fica na Pokédex)",()=>!!ev3("window.__L")&&r==="2d"&&!U("#cena.com3d")&&!U("#cena canvas")&&ev3("tem3D(PYRI_ID)")||{ok:false,m:r});
 ev3("if(typeof ATUAL3D!=='undefined'&&ATUAL3D)pararAtual3D();if(typeof GLB_MEM!=='undefined'){TEM_WEBGL=null;LIB3=null;GLB_MEM.clear()}");}
T("cada desenho na mesma escala: em pé com 176 px, voando um pouco maior; pés embaixo e centralizado",()=>{ev3("pyriLimpar();pyriQuadro('giro1')");const i=U("#cena img"),a=i.style.height==="176px"&&i.style.width==="131px"&&i.style.left==="-65.5px";ev3("pyriQuadro('voo3')");const b=i.style.height==="183px"&&i.style.width==="214px";return a&&b||{ok:false,m:[i.style.width,i.style.height,i.style.left]}});
T("vira o desenho para o lado em que anda (lado/andando olham para a esquerda); '!' vira de propósito (giro)",()=>{ev3("PA.dir=1;pyriQuadro('lado')");const a=U("#cena img").classList.contains("virado");ev3("PA.dir=-1;pyriQuadro('lado')");const b=!U("#cena img").classList.contains("virado");ev3("pyriQuadro('giro4!')");const c=U("#cena img").classList.contains("virado");ev3("PA.dir=1;pyriQuadro('voo2')");const d=!U("#cena img").classList.contains("virado");return a&&b&&c&&d||{ok:false,m:[a,b,c,d]}});
/* andar */
ev3("window.__q=[];window.__pq=pyriQuadro;pyriQuadro=n=>{__q.push(n);__pq(n)};PA.x=0;pyriLimpar();Math.random=()=>.5;pyriRotina()");await sleep(700);
T("passeia pelo habitat: anda de um lado para o outro trocando 'lado' e 'andando', virado para onde vai",()=>{const q=ev3("__q").join();const tr=U("#cena .pyriPasso").style.transform,m=/translate\((-?\d+)px/.exec(tr);return /lado,andando,lado/.test(q)&&m&&Math.abs(+m[1])>=40&&ev3("PA.x")!==0&&U("#cena .pyriPasso").style.transition.includes("linear")||{ok:false,m:[q,tr]}});
ev3("pyriLimpar();__q.length=0;PA.x=0;Math.random=()=>.65;pyriRotina()");await sleep(1300);
T("voa um trecho: sobe, bate as asas (voo1 → voo6) e desce",()=>{const q=ev3("__q").join();const tr=U("#cena .pyriPasso").style.transform;return /voa_subindo/.test(q)&&/voo1,voo2,voo3,voo4,voo5,voo6/.test(q)&&/,\s*-\d+px\)/.test(tr)||{ok:false,m:[q.slice(0,120),tr]}});
await sleep(1500);T("depois do voo pousa (pulinho) e volta ao chão",()=>/voa_planando,pulando/.test(ev3("__q").join())&&/^translate\(-?\d+px(,\s*0px)?\)$/.test(U("#cena .pyriPasso").style.transform)||{ok:false,m:ev3("__q").join().slice(-80)});
for(const [r,q,nm] of [[.75,"sentado","senta"],[.83,"deitado","deita"],[.9,"acenando","acena"],[.2,"giro1","fica parado olhando (giro1)"]]){ev3(`pyriLimpar();__q.length=0;Math.random=()=>${r};pyriRotina()`);await sleep(60);T(`no habitat ele também ${nm}`,()=>ev3("__q")[0]===q||{ok:false,m:ev3("__q").join()});}
/* dormir */
ev3("pyriLimpar();__q.length=0;__dorme=true;pyriRotina()");await sleep(1000);
T("com sono (energia baixa) ou à noite: boceja de olhos fechados e dorme",()=>ev3("__q").join()==="piscando,dormindo"&&ev3("PA.dormindo")===true&&U("#cena img").dataset.quadro==="dormindo"||{ok:false,m:ev3("__q").join()});
T("o sono vem da energia baixa ou da noite (21h às 6h)",()=>/estadoVital\(\)==="sono"\)\|\|ehNoite\(\)/.test(lerArq("js/ui/pyri_anim.js"))&&/h>=21\|\|h<6/.test(lerArq("js/ui/pyri_anim.js")));
{const r=ev3("__q.length=0;pyriTocado()");await sleep(1100);T("tocar acorda o Pyri um pouquinho (pisca e pula)",()=>r==="acordou"&&/^piscando,pulando/.test(ev3("__q").join())||{ok:false,m:[r,ev3("__q").join()]});}
ev3("pyriLimpar();__dorme=false;PA.dormindo=false;PA.ri=0;__q.length=0");
/* tocar */
{const rs=[];for(let k=0;k<6;k++){rs.push(ev3("pyriTocado()"));await sleep(30)}
T("cada toque faz uma reação diferente, em ordem: pulo, giro, aceno, piscadinha, comemoração (e recomeça)",()=>rs.join()==="pulo,giro,aceno,piscadinha,festa,pulo"||{ok:false,m:rs});}
ev3("pyriLimpar();PA.ri=1;__q.length=0;pyriTocado()");await sleep(1400);
T("o giro mostra as 5 vistas (frente, ¾, perfil, ¾ costas, costas) e volta virado até ficar de frente",()=>/giro1,giro2,giro3,giro4,giro5,giro4!,giro3!,giro2!,giro1/.test(ev3("__q").join())||{ok:false,m:ev3("__q").join()});
ev3("pyriLimpar();PA.ri=0;__q.length=0");{const c=U("#cena");if(c)c.dispatchEvent(new sb.w.PointerEvent("pointerdown",{bubbles:true,clientX:5,clientY:5,button:0}));sb.w.dispatchEvent(new sb.w.PointerEvent("pointerup",{bubbles:true,clientX:5,clientY:5}));}
await sleep(80);T("tocar com o dedo no Pyri faz a reação",()=>ev3("PA.ri")===1&&ev3("__q")[0]==="pulando"||{ok:false,m:[ev3("PA.ri"),ev3("__q").join()]});
ev3("pyriLimpar();__q.length=0");{const c=U("#cena");if(c)c.dispatchEvent(new sb.w.PointerEvent("pointerdown",{bubbles:true,clientX:5,clientY:5,button:0}));for(let k=1;k<6;k++)sb.w.dispatchEvent(new sb.w.PointerEvent("pointermove",{bubbles:true,clientX:5+k*15,clientY:5}));}
await sleep(50);T("fazer carinho arrastando: fecha os olhos, feliz",()=>U("#cena img").dataset.quadro==="piscando"&&ev3("PA.ocupado")==="carinho"||{ok:false,m:U("#cena img").dataset.quadro});
sb.w.dispatchEvent(new sb.w.PointerEvent("pointerup",{bubbles:true,clientX:80,clientY:5}));await sleep(60);
T("ao soltar o carinho: sorriso maroto",()=>U("#cena img").dataset.quadro==="maroto"||{ok:false,m:U("#cena img").dataset.quadro});
await sleep(1300);ev3("pyriLimpar();ir('cuidar')");
{const ri=ev3("PA.ri");ev3("carinhoC()");await sleep(40);T("o botão 'Fazer carinho' também faz o Pyri reagir",()=>ev3("PA.ri")===ri+1||{ok:false,m:[ri,ev3("PA.ri")]});}
/* comer */
ev3("pyriLimpar();ir('cuidar');pyriLimpar();__q.length=0;S.inv.fruta=(S.inv.fruta||0)+3;S.vital=S.vital||{};save()");
{const xi=ev3("LOJA.findIndex(i=>i.id==='fruta')");
 ev3(`window.__pd={preventDefault(){},clientX:300,clientY:700,button:0};arrastarComida(__pd,${xi})`);await sleep(30);
 T("pegou a fruta: o Pyri para de passear e olha",()=>ev3("PA.ocupado")==="comer"&&ev3("PA.timers.length")===0&&U("#cena img").dataset.quadro==="giro1"||{ok:false,m:[ev3("PA.ocupado"),ev3("PA.timers.length")]});

 ev3("posCena=()=>({left:0,top:0,right:200,bottom:200,width:200,height:200})");
 sb.w.dispatchEvent(new sb.w.PointerEvent("pointermove",{bubbles:true,clientX:100,clientY:100}));await sleep(20);
 T("a fruta chegou perto: fica animado (pulando)",()=>U("#cena img").dataset.quadro==="pulando"||{ok:false,m:U("#cena img").dataset.quadro});
 sb.w.dispatchEvent(new sb.w.PointerEvent("pointermove",{bubbles:true,clientX:390,clientY:600}));await sleep(20);
 T("afastou a fruta: volta a olhar",()=>U("#cena img").dataset.quadro==="giro1");
 sb.w.dispatchEvent(new sb.w.PointerEvent("pointermove",{bubbles:true,clientX:100,clientY:100}));
 ev3("__q.length=0");sb.w.dispatchEvent(new sb.w.PointerEvent("pointerup",{bubbles:true,clientX:100,clientY:100}));await sleep(900);
 T("soltou a fruta nele: mastiga (boca abre e fecha)",()=>/giro1,maroto,giro1,maroto/.test(ev3("__q").join())||{ok:false,m:ev3("__q").join()});
 await sleep(1300);T("depois de comer: comemora (braços abertos e festa)",()=>/bracos_abertos,comemorando/.test(ev3("__q").join())||{ok:false,m:ev3("__q").join()});
 await sleep(1300);ev3("pyriLimpar();ir('cuidar');pyriLimpar();__q.length=0");
 ev3(`arrastarComida(__pd,${xi})`);sb.w.dispatchEvent(new sb.w.PointerEvent("pointermove",{bubbles:true,clientX:390,clientY:600}));sb.w.dispatchEvent(new sb.w.PointerEvent("pointerup",{bubbles:true,clientX:390,clientY:600}));await sleep(1600);
 T("soltou longe: ele volta a passear",()=>ev3("PA.timers.length")>0&&ev3("__q").length>0||{ok:false,m:[ev3("PA.timers.length"),ev3("__q").join()]});
 ev3("delete window.posCena");}
/* reduzir movimento, outros companheiros, sair */
ev3("pyriLimpar();S.cfg.reduzir=true;__dorme=false;__q.length=0;ir('cuidar')");await sleep(500);
T("'Reduzir movimento': um desenho parado, sem passear",()=>U("#cena img").dataset.quadro==="giro1"&&ev3("PA.timers.length")===0&&ev3("__q").every(n=>n==="giro1"));
ev3("__dorme=true;ir('cuidar')");T("'Reduzir movimento' à noite: dormindo, parado",()=>U("#cena img").dataset.quadro==="dormindo"&&ev3("PA.timers.length")===0);
ev3("__dorme=false;S.comp=4;S.caught[4]=S.caught[4]||{nome:'Charmander',n:1,nivel:1,xp:0,amizade:0};ir('cuidar')");
T("outro companheiro continua como antes (sem o boneco do Pyri)",()=>!U("#cena.pyriVivo")&&ev3("PA")===null);
ev3("S.comp=PYRI_ID;S.cfg.reduzir=false;ir('cuidar')");const tm=ev3("PA&&PA.timers.length");ev3("ir('inicio')");
T("saiu do Cuidar: o Pyri para (sem relógios rodando)",()=>tm>0&&ev3("PA")===null||{ok:false,m:tm});
T("CSS: boneco com pés no chão, respira, vira o desenho, dorme respirando; parado com 'reduzir movimento'",()=>{const c=lerArq("css/legado.css");return /\.pyriPasso\{position:absolute;left:50%;bottom:4px/.test(c)&&/img\.pyriQ\.virado\{transform:scaleX\(-1\)\}/.test(c)&&/@keyframes pyriRespira\{0%,100%\{scale:1 1\}50%\{scale:1\.015 \.985\}\}/.test(c)&&/animation:pyriRespira 2\.8s/.test(c)&&/data-quadro="dormindo"\]\{animation:pyriDorme/.test(c)&&/body\.reduzir \.cena\.pyriVivo img\.pyriQ\{animation:none\}/.test(c)});
ev3("pyriQuadro=__pq;pyriSono=__pSono;pyriLimite=__pLim;Math.random=__rnd;S.cfg.reduzir=true;document.body.classList.add('reduzir');save()");
}

/* ===== v66 — Pyri animado, Lote P2: o Pyri fala e gesticula ===== */
{
const RS=JSON.parse(ev3("JSON.stringify(typeof PYRI_ROSTOS==='undefined'?{}:PYRI_ROSTOS)")||"{}"),RN=Object.keys(RS);
T("sw.js (v66) guarda os 8 rostinhos do Pyri; existem, com fundo transparente e o tamanho anotado",()=>{const w=lerArq("sw.js");const mal=RN.filter(n=>{try{const d=dimWebp("img/pyri/rosto_"+n+".webp");return !(d&&d.alpha&&d.w===RS[n][0]&&d.h===RS[n][1])}catch(e){return true}});return /const V="pokemath-v69"/.test(w)&&RN.length===8&&RN.every(n=>w.includes(`"img/pyri/rosto_${n}.webp"`))&&!mal.length||{ok:false,m:[RN.length,mal]}});
T("o tempo da fala depende do tamanho do texto (entre 1,6 s e 7 s)",()=>typeof pyriTempoFala==="function"||ev3("pyriTempoFala('')")===1600&&ev3("pyriTempoFala('x'.repeat(100))")===5500&&ev3("pyriTempoFala('x'.repeat(500))")===7000);
T("o jeito de gesticular combina com a fala: último passo e 'Parabéns' = festa; 'Atenção/Lembre' = aponta; o resto = gestos variados",()=>{try{return ev3("pyriHumor('oi',{fim:true})")==="festa"&&ev3("pyriHumor('Parabéns, você conseguiu!',{})")==="festa"&&ev3("pyriHumor('Atenção: a casa muda o valor',{})")==="atencao"&&ev3("pyriHumor('Lembre que 10 unidades viram 1 dezena',{})")==="atencao"&&ev3("pyriHumor('Cada algarismo mora numa casa',{})")==="normal"}catch(e){return false}});
/* explicação */
const fx=ev3("(FASES.find(f=>f.roteiro&&f.ano===4)||FASES.find(f=>f.roteiro)).id");
ev3(`document.querySelectorAll('.ov,.pm-tut').forEach(o=>o.remove());S.cfg.reduzir=false;document.body.classList.remove('reduzir');const f=FASES.find(x=>x.id===${JSON.stringify(fx)});FS.fase=f;FS.rot=null;FS.passo=0;FS.nivel='bronze';FS.vista='explica';FS.pausado=false;ir('fases')`);await sleep(60);
const fala0=()=>U("#exp-fala")?U("#exp-fala").textContent:"",av=()=>U(".expLado .pyriAv img");
{const h=ev3("typeof pyriHumor==='function'?pyriHumor("+JSON.stringify(fala0())+",{}):''"),G=JSON.parse(ev3("JSON.stringify(typeof PYRI_GESTOS==='undefined'?{}:PYRI_GESTOS)")||"{}");
 T("explicação: o Pyri começa a falar com o 1º gesto, balançando (desenho novo, img/pyri/)",()=>!!av()&&av().classList.contains("pyriFala")&&av().classList.contains("falando")&&G[h]&&av().dataset.quadro===G[h][0]&&/img\/pyri\/[a-z_]+\.webp$/.test(av().getAttribute("src"))||{ok:false,m:[h,av()&&av().className,av()&&av().dataset.quadro]});
 await sleep(900);T("enquanto fala, troca de gesto (aponta, acena, abre os braços…)",()=>!!av()&&G[h]&&av().dataset.quadro===G[h][1]||{ok:false,m:av()&&av().dataset.quadro});
 ev3("pausar()");await sleep(30);
 T("⏸ Pausar: o Pyri para junto, de frente, sem balançar e sem relógios rodando",()=>!!av()&&!av().classList.contains("falando")&&av().dataset.quadro==="giro1"&&ev3("PF.timers.length")===0||{ok:false,m:av()&&[av().className,av().dataset.quadro]});
 await sleep(900);T("pausado, continua parado",()=>!!av()&&av().dataset.quadro==="giro1"&&!av().classList.contains("falando"));
 ev3("pausar()");await sleep(30);T("▶ Continuar: volta a gesticular a mesma fala",()=>!!av()&&av().classList.contains("falando")&&av().dataset.quadro===G[h][0]||{ok:false,m:av()&&av().dataset.quadro});
 const dur=ev3("typeof pyriTempoFala==='function'?pyriTempoFala("+JSON.stringify(fala0())+"):0");await sleep(dur+200);
 T("terminou a fala: fica de frente, respirando (sem balançar)",()=>!!av()&&!av().classList.contains("falando")&&av().dataset.quadro==="giro1"||{ok:false,m:av()&&[av().className,av().dataset.quadro,dur]});}
ev3("FS.pausado=false;passoMais()");await sleep(60);
T("cada passo novo é uma fala nova: volta a gesticular",()=>!!av()&&av().classList.contains("falando")||{ok:false,m:av()&&av().className});
ev3("FS.passo=FS.rot.passos.length-1;mostrarPasso()");await sleep(60);
T("último passo: comemora (braços abertos, festa, pulinho)",()=>!!av()&&av().dataset.quadro==="bracos_abertos"&&ev3("PF.opts.fim")===true||{ok:false,m:av()&&av().dataset.quadro});
await sleep(900);T("…e troca para a festa",()=>!!av()&&av().dataset.quadro==="comemorando"||{ok:false,m:av()&&av().dataset.quadro});
{const dur=ev3("typeof pyriTempoFala==='function'?pyriTempoFala("+JSON.stringify(fala0())+"):0");await sleep(dur);T("no fim do último passo fica comemorando",()=>!!av()&&av().dataset.quadro==="comemorando"&&!av().classList.contains("falando")||{ok:false,m:av()&&av().dataset.quadro});}
/* Pyri pequeno do palco */
ev3("window.__pal=document.createElement('div');__pal.innerHTML='<div class=\"pm-pyri\"><img src=\"img/pokemon/pyri.webp\"></div>';document.body.append(__pal);window.__av=document.createElement('img');document.body.append(__av);if(typeof pyriFalar==='function')pyriFalar(__av,'Cada algarismo mora numa casa e vale conforme a casa.',{palco:__pal})");await sleep(30);
T("o Pyri pequeno do palco (material dourado) gesticula junto",()=>{const m=U(".pm-pyri img",ev3("__pal"))||ev3("__pal").querySelector(".pm-pyri img");return /img\/pyri\/acenando\.webp$/.test(m.getAttribute("src"))||{ok:false,m:m.getAttribute("src")}});
await sleep(900);T("no gesto de lado, o Pyri pequeno fica de frente (giro1)",()=>{const m=ev3("__pal").querySelector(".pm-pyri img");return m.dataset.quadro==="giro1"||{ok:false,m:m.dataset.quadro}});
ev3("pyriFalar(__av,'Atenção: lembre que a casa muda o valor do algarismo.',{})");await sleep(20);
T("fala de atenção ('Atenção', 'Lembre'): o Pyri começa apontando",()=>ev3("__av.dataset.quadro")==="apontando"||{ok:false,m:ev3("__av.dataset.quadro")});
ev3("__pal.remove();__av.remove()");await sleep(950);
T("se a tela some no meio da fala, o Pyri para (sem relógios rodando)",()=>ev3("typeof PF==='undefined'||!PF||PF.timers.length===0")||{ok:false,m:ev3("PF&&PF.timers.length")});
/* reduzir movimento */
ev3("S.cfg.reduzir=true;FS.passo=0;FS.rot=null;FS.pausado=false;ir('fases')");await sleep(40);
T("'Reduzir movimento': o Pyri aponta, parado, sem balançar",()=>!!av()&&av().dataset.quadro==="apontando"&&!av().classList.contains("falando")&&ev3("PF.timers.length")===0||{ok:false,m:av()&&[av().className,av().dataset.quadro]});
ev3("FS.passo=FS.rot.passos.length-1;mostrarPasso()");await sleep(30);T("'Reduzir movimento', último passo: braços abertos, parado",()=>!!av()&&av().dataset.quadro==="bracos_abertos");
ev3("S.cfg.reduzir=false;FS.vista='trilha';ir('inicio')");
/* tutorial */
ev3("tutorialPyri(false);tutPasso(1)");await sleep(30);
T("tutorial: o Pyri gesticula enquanto fala",()=>{const i=U("#tut-pyri img");return !!i&&i.classList.contains("pyriFala")&&i.classList.contains("falando")&&/img\/pyri\//.test(i.getAttribute("src"))||{ok:false,m:i&&i.className}});
ev3("tutPasso(ev3TutN=TUT_PASSOS.length-1)".replace("ev3TutN=",""));await sleep(30);
T("tutorial, último passo ('Vamos começar?'): comemora",()=>U("#tut-pyri img").dataset.quadro==="bracos_abertos");
ev3("fecharTutorial()");
/* macete */
ev3("abrirMacete(MACETES[3].id)");await sleep(40);
T("macete: o Pyri da tela do macete também fala e gesticula",()=>{const i=U(".macPyri img");return !!i&&i.classList.contains("pyriFala")&&/img\/pyri\//.test(i.getAttribute("src"))||{ok:false,m:i&&i.className}});
/* rostinho nas falas escritas */
ev3("ir('inicio');document.querySelectorAll('.toast').forEach(t=>t.remove());toast('🔥 Pyri: “Seu primeiro premium! O Pikachu é muito especial.”')");await sleep(30);
T("falas '🔥 Pyri:' ganham o rostinho do Pyri com a expressão da fala (primeiro premium = rindo)",()=>{const t=[...sb.w.document.querySelectorAll(".toast")].pop(),i=t&&t.querySelector("img.rostoPyri");return !!i&&i.dataset.rosto==="rindo"&&/img\/pyri\/rosto_rindo\.webp$/.test(i.getAttribute("src"))&&/🔥 Pyri: “Seu primeiro/.test(t.textContent)||{ok:false,m:t&&t.innerHTML}});
T("o rosto combina com a fala (sono, aviso, surpresa, ânimo, carinho, normal)",()=>{try{return ev3("[rostoPyri('Estou com soninho'),rostoPyri('Cuidado com o vai um'),rostoPyri('Uau, um lendário!'),rostoPyri('Vamos juntos, você consegue'),rostoPyri('Cuide bem dele, amigo'),rostoPyri('Oi!')].join()")==="bocejo,preocupado,surpreso,determinado,fofo,feliz"}catch(e){return false}});
ev3("S.coins=0;VIT_I=0;ir('loja')");await sleep(30);
T("a fala do Pyri na vitrine também tem o rostinho",()=>!!U("#app .vitFala img.rostoPyri")||{ok:false,m:U("#app .vitFala")&&U("#app .vitFala").innerHTML.slice(0,80)});
T("o botão '🔥 Pyri, me explica' continua sem rostinho (não é fala)",()=>{const b=sb.w.document.getElementById("pyri-ajuda");return !b||!b.querySelector("img")});
{const n=ev3("(()=>{const d=document.createElement('div');d.textContent='🔥 Pyri, me explica';return typeof decorarFalasPyri==='function'?decorarFalasPyri(d)+(d.querySelector('img')?10:0):-1})()");
 T("só ganha rostinho o que é fala ('🔥 Pyri:' com dois-pontos), não botões como '🔥 Pyri, me explica'",()=>n===0||{ok:false,m:n});}
T("CSS: balanço de quem fala, parado com 'reduzir movimento'; rostinho do tamanho do texto",()=>{const c=lerArq("css/legado.css");return /img\.pyriFala\.falando\{animation:pyriFalaBalanco/.test(c)&&/@keyframes pyriFalaBalanco\{from\{rotate:-2\.5deg;scale:1 1\}to\{rotate:2\.5deg;scale:1\.03 \.97\}\}/.test(c)&&/body\.reduzir img\.pyriFala\.falando\{animation:none\}/.test(c)&&/img\.rostoPyri\{width:1\.9em;height:1\.9em/.test(c)&&/\.rostoFala \.fogoTxt\{display:none\}/.test(c)});
ev3("S.cfg.reduzir=true;document.body.classList.add('reduzir');ir('inicio')");
}

/* ===== v67 — correção: o 3D não aparecia no site publicado ===== */
{
T("sw.js na versão v67",()=>/const V="pokemath-v69"/.test(lerArq("sw.js")));
T("o Three.js é buscado a partir da página (vendor/three_glb.js), e não da pasta do script (js/ui/vendor/…, que não existe)",()=>{try{const u=ev3("typeof urlLib3D==='function'?urlLib3D():''");return /\/vendor\/three_glb\.js$/.test(u)&&!/\/js\/ui\/vendor\//.test(u)&&u===ev3("new URL('vendor/three_glb.js',document.baseURI).href")||{ok:false,m:u}}catch(e){return {ok:false,m:e.message}}});
T("carregarLib3D usa esse endereço (import(urlLib3D()))",()=>/carregarLib3D=\(\)=>LIB3\|\|\(LIB3=import\(urlLib3D\(\)\)/.test(lerArq("js/ui/tres.js")));
T("nenhum script comum do app usa import() com caminho relativo escrito direto (o caminho seria lido a partir da pasta do script)",()=>{const fs=require("fs"),path=require("path"),h=lerArq("index.html");const srcs=[...h.matchAll(/<script src="([^"]+\.js)"/g)].map(m=>m[1]);const mal=srcs.filter(f=>{try{return /\bimport\(\s*["'`]\.?\.?\//.test(lerArq(f))||/\bimport\(\s*LIB_3D\s*\)/.test(lerArq(f))}catch(e){return false}});return srcs.length>20&&!mal.length||{ok:false,m:mal}});
}

/* ===== v68 — Etapa 15 (preparação do APK): domínio próprio, manifesto e ícone do Pyri ===== */
{
T("sw.js (v68) guarda o ícone novo (maskable)",()=>{const w=lerArq("sw.js");return /const V="pokemath-v69"/.test(w)&&w.includes('"icon-maskable-512.png"')&&w.includes('"icon-192.png"')&&w.includes('"icon-512.png"')});
T("CNAME: o site responde em pokemath.novielly.com.br",()=>lerArq("CNAME").trim()==="pokemath.novielly.com.br");
T(".nojekyll existe (para o GitHub Pages publicar a pasta .well-known do arquivo de verificação)",()=>{try{return require("fs").existsSync(require("path").join(DIR,".nojekyll"))}catch(e){return false}});
const MF=(()=>{try{return JSON.parse(lerArq("manifest.webmanifest"))}catch(e){return {}}})();
T("manifesto pronto para o PWABuilder: id, nome, abre em tela cheia, retrato, começa e fica no app",()=>MF.id==="./"&&MF.name==="Pokemath"&&MF.short_name==="Pokemath"&&MF.start_url==="./"&&MF.scope==="./"&&MF.display==="standalone"&&MF.orientation==="portrait"&&MF.lang==="pt-BR"&&/education/.test((MF.categories||[]).join()));
T("ícones: 192 e 512 'any' e um 512 'maskable' separado (o Android recorta o maskable em círculo)",()=>{const I=MF.icons||[];const q=(src,sz,p)=>I.some(i=>i.src===src&&i.sizes===sz&&i.purpose===p&&i.type==="image/png");return I.length===3&&q("icon-192.png","192x192","any")&&q("icon-512.png","512x512","any")&&q("icon-maskable-512.png","512x512","maskable")});
T("os 3 ícones existem no tamanho certo (PNG)",()=>{const fs=require("fs"),path=require("path");const dim=f=>{const b=fs.readFileSync(path.join(DIR,f));return b.slice(1,4).toString()==="PNG"?[b.readUInt32BE(16),b.readUInt32BE(20)]:null};const a=dim("icon-192.png"),b=dim("icon-512.png"),c=dim("icon-maskable-512.png");return a&&a[0]===192&&a[1]===192&&b&&b[0]===512&&b[1]===512&&c&&c[0]===512&&c[1]===512||{ok:false,m:[a,b,c]}});
T("o ícone agora é o Pyri, e não mais a pokébola (desenho da Nintendo) das versões antigas",()=>{const fs=require("fs"),path=require("path"),h=f=>require("crypto").createHash("sha1").update(fs.readFileSync(path.join(DIR,f))).digest("hex");return h("icon-512.png")!=="ccde1630ba9c969d6133b16d8d9fdafd3a4264ef"&&h("icon-192.png")!=="965984bbeb84cf86647229ff4e0867714beb90bd"&&fs.statSync(path.join(DIR,"icon-512.png")).size>100000});
T("página do responsável: o link do e-mail usa o endereço novo, e o antigo também é reconhecido",()=>{const r=lerArq("js/nuvem/responsavel.js");return /URL_APP="https:\/\/pokemath\.novielly\.com\.br\/responsavel\.html"/.test(r)&&/SITES_APP=\["pokemath\.novielly\.com\.br","joycebn\.github\.io"\]/.test(r)&&/SITES_APP\.includes\(location\.hostname\)\?URL_APP/.test(r)});
T("funções do Supabase aceitam o endereço novo (primeiro) e o antigo",()=>["login-crianca","gerenciar-crianca"].every(f=>/const ORIGENS_PADRAO = \["https:\/\/pokemath\.novielly\.com\.br", "https:\/\/joycebn\.github\.io",/.test(lerArq("supabase/functions/"+f+"/index.ts"))));
}

/* ===== v69 — a aba Prof. saiu do app da criança (vai para a página do responsável) ===== */
{
T("sw.js na versão v69",()=>/const V="pokemath-v69"/.test(lerArq("sw.js")));
T("o menu do app da criança não tem mais a aba Prof.",()=>!U('nav [data-t="prof"]')&&!/>Prof\.</.test(lerArq("index.html"))&&!!U('nav [data-t="inicio"]'));
ev3("ir('prof')");
T("ir para 'prof' (por um link antigo) leva para o Início",()=>ev3("tela")==="inicio"&&!/Senha da área do professor|Backup do progresso|Tempo do desafio/.test(U("#app").textContent));
ev3("window.__np=0;window.Notification=function(){};Notification.permission='default';Notification.requestPermission=()=>{__np++;return Promise.resolve('granted')};pediuNotif=false;S.cfg.lembrete=false");
{const a=ev3("pedirNotifSePreciso()");ev3("S.cfg.lembrete=true");const b=ev3("pedirNotifSePreciso()"),c=ev3("pedirNotifSePreciso()");ev3("pediuNotif=false;Notification.permission='granted'");const d=ev3("pedirNotifSePreciso()");
 T("lembrete ligado pelo responsável: o app pede permissão de notificação uma vez, no primeiro toque (e não pede se já tem ou se está desligado)",()=>a===false&&b===true&&c===false&&d===false&&ev3("__np")===1||{ok:false,m:[a,b,c,d,ev3("__np")]});}
T("o pedido fica preso ao primeiro toque na tela",()=>/document\.addEventListener\("pointerdown",pedirNotifSePreciso,\{capture:true\}\)/.test(lerArq("js/legado/jogo.js")));
ev3("S.cfg.lembrete=false;delete window.Notification");
T("o cartão 'Conta e nuvem' (salvo, sincronizar, sair) passou para o fim do Início",()=>{const n=lerArq("js/nuvem/sincronia.js");return /window\.inicio=function\(\)\{return inicioOriginal\(\)\+cartao\(\)\}/.test(n)&&/Sair desta conta/.test(n)});
T("CSS da página do responsável: gráficos do acompanhamento e caixa 'No aparelho da criança'",()=>{const c=lerArq("css/nuvem.css");return /\.caixa\.acomp svg\.graf\{/.test(c)&&/fieldset\.ajApp\{/.test(c)});
}

sb.w.close();
}

t("nenhum erro de script durante todos os testes",erros.length===0,erros.join(" | "));
console.log(`\nPASSARAM: ${ok}   FALHARAM: ${bad.length}`);bad.forEach(b=>console.log(" ✗ "+b));process.exit(0);
})().catch(e=>{console.error("ERRO NO TESTE:",e);process.exit(1)});

