/* v63 — Etapa 7, Lote 7A: Pokémon premium e bestiário em 3D.
   Decisões da Joyce (plano aprovado com as recomendações, 23/12/2026):
   - O 3D aparece no Cuidar (companheiro premium ou do bestiário), na Pokédex (visor da tela verde) e na hora de ganhar.
     Os outros Pokémon continuam 2D.
   - Modelos .glb da Joyce em modelos_3d/ (Draco + WebP), abertos com Three.js + GLTFLoader + DRACOLoader, que ficam
     guardados no app (vendor/three_glb.js e vendor/draco/), só carregados quando um 3D aparece.
   - Parado, o modelo flutua, respira e gira devagar (pelo código; se o .glb trouxer animação, ela toca pelo AnimationMixer).
     Arrastar o dedo gira o modelo; tocar nele (raycasting) faz uma reação (pulo, rodopio, tremidinha) com o grito.
   - Sem WebGL, com erro ou se demorar mais de 8 s, fica a imagem 2D, sem travar.
   - Um 3D por vez na tela; com "reduzir movimento" o modelo fica parado (só gira se a criança arrastar).
   PARA ADICIONAR UM MODELO NOVO: uma linha em MODELOS_3D (número do Pokémon: arquivo, categoria). */
const MODELOS_3D={
  25:{arq:"pikachu.glb",cat:"premium"},
  448:{arq:"lucario.glb",cat:"premium"},
  612:{arq:"haxorus.glb",cat:"premium"},
  249:{arq:"lugia.glb",cat:"premium"},
  250:{arq:"hooh.glb",cat:"premium"},
  150:{arq:"mewtwo.glb",cat:"premium"},
  484:{arq:"palkia.glb",cat:"premium"},
  384:{arq:"rayquaza.glb",cat:"premium"},
  493:{arq:"arceus.glb",cat:"premium"},
  900001:{arq:"pyri.glb",cat:"bestiario"},
  900002:{arq:"pyrelis.glb",cat:"bestiario"},
  900003:{arq:"pyron.glb",cat:"bestiario"}};
const DIR_3D="modelos_3d/",LIB_3D="./vendor/three_glb.js",DRACO_3D="vendor/draco/",ESPERA_3D=8000;
const REACOES_3D=["pulo","rodopio","tremidinha"];
const tem3D=id=>!!MODELOS_3D[+id];
let TEM_WEBGL=null;
function temWebGL(){
  if(TEM_WEBGL!==null)return TEM_WEBGL;
  try{const c=document.createElement("canvas");TEM_WEBGL=!!(window.WebGLRenderingContext&&(c.getContext("webgl2")||c.getContext("webgl")))}catch(_){TEM_WEBGL=false}
  return TEM_WEBGL;
}
/* v67: o endereço do Three.js é montado a partir da PÁGINA (document.baseURI). Um import() escrito num script comum
   procura o arquivo a partir da pasta do próprio script (js/ui/), e o site buscava js/ui/vendor/three_glb.js (não existe). */
const urlLib3D=()=>new URL(LIB_3D,(typeof document!=="undefined"&&document.baseURI)||location.href).href;
let LIB3=null;const carregarLib3D=()=>LIB3||(LIB3=import(urlLib3D()).catch(e=>{LIB3=null;throw e}));
const GLB_MEM=new Map();   // arquivo → promessa do gltf (fica na memória: reabrir o Cuidar não baixa de novo)
function abrirGLB(L,arq){
  if(GLB_MEM.has(arq))return GLB_MEM.get(arq);
  const p=new Promise((ok,er)=>{const g=new L.GLTFLoader(),d=new L.DRACOLoader();d.setDecoderPath(DRACO_3D);g.setDRACOLoader(d);g.load(DIR_3D+arq,ok,undefined,er)}).catch(e=>{GLB_MEM.delete(arq);throw e});
  GLB_MEM.set(arq,p);if(GLB_MEM.size>4)GLB_MEM.delete(GLB_MEM.keys().next().value);
  return p;
}
let ATUAL3D=null;
function pararAtual3D(){const a=ATUAL3D;ATUAL3D=null;if(!a)return;a.vivo=false;try{cancelAnimationFrame(a.raf)}catch(_){}try{a.renderer.dispose()}catch(_){}if(a.canvas&&a.canvas.parentNode)a.canvas.remove();if(a.caixa)a.caixa.classList.remove("com3d","carregando3d")}

/* mostra o modelo 3D dentro da caixa (que já tem a imagem 2D, que vira a reserva). Devolve "3d" ou "2d". */
async function mostrar3D(caixa,id,opts={}){
  id=+id;const m=MODELOS_3D[id];if(!caixa||!m)return "2d";
  if(!temWebGL())return "2d";
  pararAtual3D();
  const est={vivo:true,caixa,id,raf:0,reacao:null,n:0};ATUAL3D=est;caixa.classList.add("carregando3d");
  let L,gltf;
  try{
    L=await carregarLib3D();
    gltf=await Promise.race([abrirGLB(L,m.arq),new Promise((_,er)=>setTimeout(()=>er(new Error("demorou")),ESPERA_3D))]);
  }catch(e){if(ATUAL3D===est){ATUAL3D=null;caixa.classList.remove("carregando3d")}return "2d"}
  if(ATUAL3D!==est||!caixa.isConnected){if(ATUAL3D===est)ATUAL3D=null;return "2d"}
  try{iniciarCena3D(L,gltf,est,m,opts)}catch(e){pararAtual3D();return "2d"}
  return "3d";
}
function iniciarCena3D(L,gltf,est,m,opts){
  const caixa=est.caixa,r=caixa.getBoundingClientRect(),W=Math.max(80,r.width),H=Math.max(80,r.height);
  const renderer=new L.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(W,H);
  renderer.outputColorSpace=L.SRGBColorSpace;renderer.toneMapping=L.ACESFilmicToneMapping;
  const canvas=renderer.domElement;canvas.className="tela3d";canvas.setAttribute("aria-label","Modelo 3D: arraste para girar, toque para brincar");
  const cena=new L.Scene(),cam=new L.PerspectiveCamera(32,W/H,.05,100);
  cena.add(new L.HemisphereLight(0xffffff,0x445566,1.6));const sol=new L.DirectionalLight(0xffffff,2.2);sol.position.set(2,4,3);cena.add(sol);cena.add(new L.AmbientLight(0xffffff,.35));
  const base=gltf.scene.clone(true),grupo=new L.Group(),corpo=new L.Group();corpo.add(base);grupo.add(corpo);cena.add(grupo);
  /* centraliza e ajusta o tamanho: altura 1,6 */
  const caixaM=new L.Box3().setFromObject(base),tam=caixaM.getSize(new L.Vector3()),centro=caixaM.getCenter(new L.Vector3());
  const esc=1.6/Math.max(tam.y,tam.x*.8,tam.z*.8,1e-6);base.scale.setScalar(esc);base.position.set(-centro.x*esc,-caixaM.min.y*esc,-centro.z*esc);
  const sombra=new L.Mesh(new L.CircleGeometry(.55,32),new L.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.18}));sombra.rotation.x=-Math.PI/2;sombra.position.y=.002;grupo.add(sombra);
  grupo.position.y=-.8;cam.position.set(0,.25,4.4);cam.lookAt(0,0,0);
  const mixer=gltf.animations&&gltf.animations.length?new L.AnimationMixer(base):null;if(mixer)mixer.clipAction(gltf.animations[0]).play();
  Object.assign(est,{renderer,canvas,cena,cam,grupo,corpo,mixer,rotY:0,velY:0});
  caixa.append(canvas);caixa.classList.remove("carregando3d");caixa.classList.add("com3d");
  /* arrastar gira; tocar (sem arrastar) no modelo faz a reação */
  const ray=new L.Raycaster(),pt=new L.Vector2();let ini=null;
  canvas.addEventListener("pointerdown",e=>{e.stopPropagation();ini={x:e.clientX,y:e.clientY,ult:e.clientX,mov:0};try{canvas.setPointerCapture(e.pointerId)}catch(_){}});
  canvas.addEventListener("pointermove",e=>{if(!ini)return;e.stopPropagation();const dx=e.clientX-ini.ult;ini.ult=e.clientX;ini.mov+=Math.abs(dx);est.rotY+=dx*.012;est.velY=dx*.012});
  canvas.addEventListener("pointerup",e=>{if(!ini)return;e.stopPropagation();const mov=ini.mov;ini=null;if(mov>8)return;
    const b=canvas.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1);ray.setFromCamera(pt,cam);
    if(ray.intersectObject(base,true).length)reagir3D(est,opts)});
  canvas.addEventListener("pointercancel",()=>{ini=null});
  const relogio=new L.Clock();
  const passo=()=>{
    if(!est.vivo)return;if(!caixa.isConnected){if(ATUAL3D===est)pararAtual3D();return}
    est.raf=requestAnimationFrame(passo);if(document.hidden)return;
    const dt=Math.min(relogio.getDelta(),.05),t=relogio.elapsedTime,parado=typeof semMov==="function"&&semMov();
    if(mixer)mixer.update(dt);
    if(!parado){est.rotY+=dt*.35+est.velY;est.velY*=.92;corpo.position.y=Math.sin(t*1.6)*.05;corpo.scale.setScalar(1+Math.sin(t*2.2)*.012)}
    else{est.rotY+=est.velY;est.velY*=.85}
    corpo.rotation.y=est.rotY;animarReacao3D(est,dt);
    renderer.render(cena,cam);
  };
  passo();
}
/* reação ao toque: pulo, rodopio ou tremidinha (alternando), com o grito e corações */
function reagir3D(est,opts){
  if(est.reacao)return null;const r=REACOES_3D[est.n++%REACOES_3D.length];est.reacao={tipo:r,t:0};
  if(typeof opts.aoTocar==="function")opts.aoTocar(r);else if(typeof tocarGrito==="function")tocarGrito(est.id);
  return r;
}
function animarReacao3D(est,dt){
  const R=est.reacao;if(!R)return;R.t+=dt;const k=Math.min(1,R.t/.7),c=est.corpo;
  if(typeof semMov==="function"&&semMov()){est.reacao=null;return}
  if(R.tipo==="pulo")c.position.y+=Math.sin(k*Math.PI)*.45;
  else if(R.tipo==="rodopio")c.rotation.y=est.rotY+k*Math.PI*2;
  else c.position.x=Math.sin(k*Math.PI*8)*.05*(1-k);
  if(k>=1){c.position.x=0;est.reacao=null}
}

/* ---------- onde o 3D aparece ---------- */
/* Cuidar: o companheiro premium ou do bestiário vira 3D (a imagem 2D fica invisível, mas no lugar: comer continua funcionando) */
function ativar3DCuidar(){
  const c=document.getElementById("cena");if(!c||!tem3D(S.comp))return Promise.resolve("2d");
  if(typeof ativarPyriCuidar==="function"&&typeof PYRI_ID!=="undefined"&&S.comp===PYRI_ID)return Promise.resolve("2d");   // v65: no Cuidar o Pyri é 2D animado (o 3D dele fica na Pokédex)
  return mostrar3D(c,S.comp,{aoTocar:()=>{if(typeof tocarGrito==="function")tocarGrito(S.comp);if(typeof expressao==="function")expressao("🥰");
    const r=c.getBoundingClientRect();if(typeof particula==="function"){particula("💕",r.left+r.width/2,r.top+r.height*.3);particula("✨",r.left+r.width*.7,r.top+r.height*.2)}}});
}
/* Pokédex: no visor da tela verde, só de quem a criança tem */
function ativar3DFicha(ov,id){
  const v=ov&&ov.querySelector(".dexVisor");if(!v||!tem3D(id)||!S.caught[id]||v.querySelector("img.escura"))return Promise.resolve("2d");
  return mostrar3D(v,id);
}
/* hora de ganhar (captura, premium do baú, lendário do ano): a imagem do Pokémon vira 3D */
function ativar3DGanhar(ov,id){
  if(!ov||!tem3D(id))return Promise.resolve("2d");
  const img=ov.querySelector(".reveal > img");if(!img)return Promise.resolve("2d");
  let v=img.parentNode.classList.contains("vis3d")?img.parentNode:null;
  if(!v){v=document.createElement("div");v.className="vis3d";img.replaceWith(v);v.append(img)}
  return mostrar3D(v,id,{aoTocar:()=>{if(typeof tocarGrito==="function")tocarGrito(id)}});
}
