/* 5º ano (Torre Arco-íris, lendário Ho-Oh) — fases na ordem do livro A Conquista Matemática 5 (plano aprovado pela Joyce em 15/12/2026).
   As fases entram aos poucos, em lotes. Enquanto uma fase não está pronta, ela aparece na trilha como "em breve";
   quando o lote fica pronto, o título sai de EM_BREVE[5] e a fase passa a existir em FASES. */
FASES.push(
{id:"a5-numeros",macete:"classes5",ano:5,ordem:1,area:"Números e operações",icone:"🔢",titulo:"Números até 999 999",curto:"Números",resumo:"Classes e ordens até a centena de milhar",gerador:"numeros5",
 topicos:["Centena de milhar: ler e escrever números até 999 999","Classes e ordens: valor de cada algarismo","Composição e decomposição; o zero que guarda a casa"],roteiro:["classes5",482315]},
{id:"a5-arredondar",macete:"arred5",ano:5,ordem:2,area:"Números e operações",icone:"🎯",titulo:"Arredondar e comparar",curto:"Arredondar",resumo:"Comparar, arredondar e estimar",gerador:"arred5",
 topicos:["Comparar e ordenar números até 999 999","Arredondar para a dezena, a centena e o milhar mais próximos","Aproximações e estimativas; antecessor e sucessor"],roteiro:["arred5",482315,482351,48276]},
{id:"a5-somasub",macete:"somasub5",ano:5,ordem:3,area:"Números e operações",icone:"➕",titulo:"Somar e subtrair",resumo:"Conta armada até 6 algarismos",gerador:"somasub5",
 topicos:["Adição com reagrupamento até 6 algarismos","Subtração com trocas, inclusive com zeros","Propriedades da adição e problemas de duas etapas"],roteiro:["dupla",["somaA",128457,245368],["subA",300000,128457]]},
{id:"a5-expressoes",macete:"expr5",ano:5,ordem:4,area:"Álgebra",icone:"⚖️",titulo:"Expressões, igualdade e calculadora",curto:"Expressões",resumo:"Parênteses, igualdade e calculadora",gerador:"expr5",
 topicos:["Expressões numéricas com adição e subtração, com e sem parênteses","Igualdade: o que se faz de um lado, faz do outro; valor desconhecido","Uso da calculadora para conferir resultados"],roteiro:["igual5"]},
{id:"a5-solidos",macete:"solidos5",ano:5,ordem:5,area:"Geometria",icone:"🧊",titulo:"Sólidos e planificações",curto:"Sólidos",resumo:"Faces, arestas, vértices, prismas, pirâmides e planificações",gerador:"solidos5",
 topicos:["Faces, arestas e vértices","Poliedros e corpos redondos; prismas e pirâmides (o nome vem da base)","Planificações (até cilindro e cone)"],roteiro:["solidos5"]},
{id:"a5-poligonos",macete:"poligonos5",ano:5,ordem:6,area:"Geometria",icone:"🔷",titulo:"Polígonos",resumo:"Reta e segmento, régua, polígonos, triângulos e quadriláteros",gerador:"poligonos5",
 topicos:["Reta e segmento de reta; medir com a régua (cm e mm)","Polígonos: nome pelo número de lados; triângulos pelos lados","Quadriláteros: trapézio, paralelogramo, retângulo, losango e quadrado"],roteiro:["poligonos5"]}
);
EM_BREVE[5]=["Multiplicar","Possibilidades e chance","Dividir","Expressões com × e ÷","Comprimento","Área e perímetro","Volume","Capacidade, massa, tempo e temperatura",
 "Ideias de fração","Frações equivalentes","Probabilidade e porcentagem","Ângulos","Ampliar e reduzir","Plano cartesiano","Decimais até milésimos","Somar e subtrair decimais","Multiplicar e dividir decimais","Tabelas e gráficos"];
