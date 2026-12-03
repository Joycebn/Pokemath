const {JSDOM}=require("jsdom");const HTML=require("/tmp/claude-0/-home-claude/abca6ff8-4f0d-56a6-9002-b298c071cf46/scratchpad/pm/tests/montar.js")("/tmp/claude-0/-home-claude/abca6ff8-4f0d-56a6-9002-b298c071cf46/scratchpad/pm");
const d=new JSDOM(HTML,{runScripts:"dangerously",url:"https://app.test/",beforeParse(w){w.PM_TESTE_LOCAL=1;w.fetch=async()=>({ok:false,json:async()=>({}),text:async()=>""})}});
const w=d.window;for(let i=0;i<5;i++)console.log(JSON.stringify(w.eval("GER.dinheiro(1,'digitar')")).slice(0,300));
