/* v65 — Pyri animado, Lote P1 (pedido da Joyce: "anime o Pyri com ele se mexendo, quando come, quando mexe, quando está no habitat").
   Os desenhos da Joyce viraram quadros com fundo transparente (img/pyri/<nome>.webp), todos na mesma escala:
   o Pyri em pé tem PYRI_ALT px de altura no arquivo, e os pés ficam embaixo.
   No Cuidar, quando o Pyri é o companheiro, a imagem do #cena vira um boneco que troca de quadro:
   - parado: respira, olha para o lado e pisca;
   - passeia pelo habitat: anda de um lado para o outro, voa um trecho batendo as asas, senta, deita e acena;
   - com sono (energia baixa) ou à noite (21h às 6h): dorme; tocar acorda um pouquinho;
   - tocar: pula, dá um giro completo, acena, pisca ou comemora; fazer carinho: fecha os olhos, feliz;
   - comer: ao chegar a fruta fica animado, ao soltar mastiga e depois comemora.
   "Reduzir movimento": um quadro parado, sem passear.
   O 3D do Pyri continua só na Pokédex (decisão da Joyce: 2D animado no Cuidar e no habitat). */
const PYRI_DIR="img/pyri/",PYRI_ALT=410,PYRI_TAM=176;   // PYRI_TAM: altura do Pyri em pé na tela (px)
/* nome: [largura, altura, para onde olha: -1 esquerda, 1 direita, 0 de frente] */
const PYRI_QUADROS={acenando:[383,408,-1],sentado:[326,375,-1],andando:[358,401,-1],comemorando:[397,393,0],dormindo:[354,296,-1],pulando:[389,390,0],
  deitado:[347,300,-1],lado:[319,409,-1],voo1:[420,429,1],voo2:[467,429,1],voo3:[498,427,1],voo4:[487,429,1],voo5:[385,467,1],voo6:[478,429,1],
  voa_planando:[529,334,1],voa_subindo:[448,381,1],voa_virando:[473,395,1],voa_feliz:[451,370,0],voa_mergulho:[469,348,-1],voa_rindo:[418,383,0],
  giro1:[306,410,0],giro2:[285,413,-1],giro3:[276,413,-1],giro4:[228,408,-1],giro5:[299,408,0],apontando:[305,416,-1],maroto:[266,415,-1],
  piscando:[270,417,-1],bracos_abertos:[321,426,0]};
const PYRI_VOO=["voo1","voo2","voo3","voo4","voo5","voo6"];
/* reações ao toque: listas de [quadro, ms]; "!" no fim do nome = desenho virado */
const PYRI_REACOES={
  pulo:[["pulando",520],["comemorando",420]],
  giro:[["giro1",130],["giro2",130],["giro3",130],["giro4",130],["giro5",150],["giro4!",130],["giro3!",130],["giro2!",130],["giro1",200]],
  aceno:[["acenando",900]],
  piscadinha:[["piscando",650],["maroto",450]],
  festa:[["bracos_abertos",520],["comemorando",520]]
};
const PYRI_ORDEM_REACOES=["pulo","giro","aceno","piscadinha","festa"];
let PA=null;   // o boneco atual: {cena, passo, img, x, dir, timers, ocupado, dormindo, quadro, ri}

function ehNoite(){const h=new Date().getHours();return h>=21||h<6}
function pyriSono(){return (typeof estadoVital==="function"&&estadoVital()==="sono")||ehNoite()}
function pyriLimpar(){if(!PA)return;PA.timers.forEach(clearTimeout);PA.timers=[];}
function pyriDepois(ms,fn){if(!PA)return;const t=setTimeout(()=>{if(!PA||!PA.cena.isConnected)return pararPyri();fn()},ms);PA.timers.push(t);return t}
function pararPyri(){if(PA){PA.timers.forEach(clearTimeout)}PA=null}

/* mostra um quadro: tamanho na escala certa, pés embaixo, virado para PA.dir */
function pyriQuadro(nome){
  if(!PA)return;const vira=nome.endsWith("!"),n=vira?nome.slice(0,-1):nome,q=PYRI_QUADROS[n];if(!q)return;
  const k=PYRI_TAM/PYRI_ALT,w=Math.round(q[0]*k),h=Math.round(q[1]*k),img=PA.img;
  const olha=q[2]||-1,flip=(olha!==PA.dir)!==vira;
  img.src=PYRI_DIR+n+".webp";img.dataset.quadro=nome;img.style.width=w+"px";img.style.height=h+"px";img.style.left=(-w/2)+"px";
  img.classList.toggle("virado",flip);PA.quadro=nome;
}
function pyriMover(x,y,seg){
  if(!PA)return;PA.x=x;const p=PA.passo;
  p.style.transition=seg?`transform ${seg}s linear`:"none";p.style.transform=`translate(${Math.round(x)}px,${Math.round(y||0)}px)`;
}
/* toca uma lista de quadros e depois chama fim */
function pyriSeq(lista,fim){
  let t=0;for(const [q,ms] of lista){pyriDepois(t,()=>pyriQuadro(q));t+=ms}
  pyriDepois(t,()=>{if(fim)fim()});return t;
}
/* até onde o Pyri pode andar para cada lado (sem sair do habitat) */
function pyriLimite(){const c2=PA&&PA.cena.closest(".cena2");const w=c2?c2.clientWidth:0;return Math.max(0,Math.min(150,w/2-80))}

/* a rotina: escolhe o que fazer a seguir */
function pyriRotina(){
  if(!PA)return;pyriLimpar();PA.ocupado=false;
  if(semMov()){PA.dormindo=pyriSono();pyriMover(0,0,0);pyriQuadro(PA.dormindo?"dormindo":"giro1");return}
  if(pyriSono()){return pyriDormir()}
  PA.dormindo=false;
  const lim=pyriLimite(),r=Math.random();
  if(r<.36)return pyriParado();
  if(r<.58&&lim>20)return pyriAndar(lim);
  if(r<.70&&lim>20)return pyriVoar(lim);
  if(r<.80)return pyriPose("sentado",4200+Math.random()*2500);
  if(r<.86)return pyriPose("deitado",4500+Math.random()*2500);
  if(r<.92)return pyriPose("acenando",1400);
  return pyriPose(Math.random()<.5?"maroto":"apontando",1600);
}
function pyriParado(){
  const olhar=Math.random()<.5;
  pyriSeq([["giro1",1800+Math.random()*1200],[olhar?"giro2":"piscando",olhar?1100:260],["giro1",1500+Math.random()*1000]],pyriRotina);
}
function pyriPose(q,ms){pyriSeq([[q,ms],["giro1",500]],pyriRotina)}
function pyriAndar(lim){
  let alvo=(Math.random()*2-1)*lim;if(Math.abs(alvo-PA.x)<40)alvo=PA.x>0?-lim*.7:lim*.7;
  PA.dir=alvo>PA.x?1:-1;const seg=Math.abs(alvo-PA.x)/55;pyriMover(alvo,0,seg);
  const passos=Math.max(2,Math.round(seg*1000/280)),lista=[];for(let i=0;i<passos;i++)lista.push([i%2?"andando":"lado",280]);
  pyriSeq(lista,()=>{PA.dir=Math.random()<.5?-1:1;pyriSeq([["giro1",700]],pyriRotina)});
}
function pyriVoar(lim){
  let alvo=(Math.random()*2-1)*lim;if(Math.abs(alvo-PA.x)<60)alvo=PA.x>0?-lim:lim;
  PA.dir=alvo>PA.x?1:-1;const meio=(alvo+PA.x)/2;
  pyriQuadro("voa_subindo");pyriMover(PA.x,-20,.35);
  const bater=[];for(let i=0;i<18;i++)bater.push([PYRI_VOO[i%6],85]);
  pyriDepois(350,()=>{pyriMover(meio,-46,.75)});
  pyriDepois(1100,()=>{pyriMover(alvo,-24,.75)});
  pyriDepois(350,()=>pyriSeq(bater.concat([["voa_planando",350]]),()=>{pyriMover(alvo,0,.3);pyriSeq([["pulando",300],["giro1",600]],pyriRotina)}));
}
function pyriDormir(){
  PA.dormindo=true;pyriMover(PA.x,0,0);
  if(PA.quadro!=="dormindo")pyriSeq([["piscando",900],["dormindo",1]],()=>{});
  pyriDepois(20000,pyriRotina);   // olha de novo se ainda é hora de dormir
}

/* chamado pelo render quando a tela é o Cuidar */
function ativarPyriCuidar(){
  const c=document.getElementById("cena");
  if(!c||typeof PYRI_ID==="undefined"||S.comp!==PYRI_ID){pararPyri();return false}
  const img=c.querySelector("img");if(!img)return false;
  const antes=PA;pyriLimpar();
  const passo=document.createElement("span");passo.className="pyriPasso";img.replaceWith(passo);passo.append(img);
  img.classList.add("pyriQ");img.alt="Pyri";img.draggable=false;c.classList.add("pyriVivo");
  PA={cena:c,passo,img,x:0,dir:-1,timers:[],ocupado:false,dormindo:false,quadro:"",ri:antes?antes.ri:0};
  pyriQuadro(semMov()&&pyriSono()?"dormindo":"giro1");
  if(!semMov())pyriDepois(400,pyriRotina);else pyriRotina();
  return true;
}
/* tocar no Pyri (ou o botão "Fazer carinho") */
function pyriTocado(){
  if(!PA||!PA.cena.isConnected)return null;
  pyriLimpar();pyriMover(PA.x,0,.15);PA.ocupado="tocar";
  if(PA.dormindo&&!semMov()){PA.dormindo=false;pyriSeq([["piscando",500],["pulando",450],["giro1",4000]],pyriRotina);return "acordou"}
  const nome=PYRI_ORDEM_REACOES[PA.ri%PYRI_ORDEM_REACOES.length];PA.ri++;
  if(semMov()){pyriQuadro(PYRI_REACOES[nome][0][0]);pyriDepois(1200,pyriRotina);return nome}
  pyriSeq(PYRI_REACOES[nome].concat([["giro1",900]]),pyriRotina);return nome;
}
/* fazer carinho arrastando o dedo: olhos fechados de felicidade */
function pyriCarinho(on){
  if(!PA||!PA.cena.isConnected)return;
  if(on){pyriLimpar();pyriMover(PA.x,0,.15);PA.ocupado="carinho";pyriQuadro("piscando")}
  else{pyriLimpar();pyriSeq([["maroto",700],["giro1",900]],pyriRotina)}
}
/* comer: "espera" (pegou a fruta), "quer" (a fruta chegou perto), "nao" (afastou), "nham" (mastigando), "festa" (comeu) */
function pyriComer(fase){
  if(!PA||!PA.cena.isConnected)return;
  if(fase==="espera"){pyriLimpar();pyriMover(PA.x,0,.2);PA.ocupado="comer";PA.dormindo=false;pyriQuadro("giro1");return}
  if(fase==="quer"){pyriLimpar();pyriQuadro("pulando");return}
  if(fase==="nao"){pyriLimpar();pyriQuadro("giro1");return}
  if(fase==="solta"){pyriLimpar();pyriDepois(1500,pyriRotina);return}
  if(fase==="nham"){pyriLimpar();const l=[];for(let i=0;i<6;i++)l.push([i%2?"maroto":"giro1",170]);pyriSeq(l,()=>pyriQuadro("maroto"));return}
  if(fase==="festa"){pyriLimpar();if(semMov()){pyriQuadro("bracos_abertos");pyriDepois(1500,pyriRotina);return}pyriSeq([["bracos_abertos",450],["comemorando",450],["pulando",350],["giro1",800]],pyriRotina)}
}
