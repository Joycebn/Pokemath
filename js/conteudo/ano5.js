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
 topicos:["Reta e segmento de reta; medir com a régua (cm e mm)","Polígonos: nome pelo número de lados; triângulos pelos lados","Quadriláteros: trapézio, paralelogramo, retângulo, losango e quadrado"],roteiro:["poligonos5"]},
{id:"a5-multiplicar",macete:"multiplicar5",ano:5,ordem:7,area:"Números e operações",icone:"✖️",titulo:"Multiplicar",resumo:"Conta armada com 2 algarismos, ×10/100/1000 e propriedades",gerador:"multiplicar5",
 topicos:["Multiplicação por 10, 100 e 1000 e por dezenas redondas","Algoritmo com 2 algarismos ou mais (125 × 32)","Propriedades (comutativa, associativa e distributiva) e proporcionalidade"],roteiro:["dupla",["zeros5",37],["multN2",125,32,true]]},
{id:"a5-possib",macete:"possib5",ano:5,ordem:8,area:"Probabilidade",icone:"🌳",titulo:"Possibilidades e chance",curto:"Possibilidades",resumo:"Árvore, quadro, princípio multiplicativo e chance",gerador:"possib5",
 topicos:["Árvore de possibilidades e quadro de dupla entrada","Princípio multiplicativo: multiplicar as escolhas","Chance: mais provável, menos provável, certo, impossível e \"1 em 6\""],roteiro:["possib5"]},
{id:"a5-dividir",macete:"dividir5",ano:5,ordem:9,area:"Números e operações",icone:"➗",titulo:"Dividir",resumo:"Chave com divisor de 2 algarismos e quociente de 3",gerador:"dividir5",
 topicos:["Divisão exata e não exata: quociente e resto","Algoritmo com divisor de 2 algarismos e quociente de 3 (3 648 ÷ 24 = 152)","Propriedade da divisão, problemas e prova real"],roteiro:["dupla",["divN",936,4],["divN",3648,24,true]]},
{id:"a5-exprx",macete:"exprx5",ano:5,ordem:10,area:"Álgebra",icone:"🧮",titulo:"Expressões com × e ÷",curto:"Expressões × ÷",resumo:"Ordem das operações, parênteses e calculadora",gerador:"exprx5",
 topicos:["Expressões com as quatro operações: × e ÷ primeiro, na ordem em que aparecem","Expressões com parênteses","Calculadora: tecla que falta e conferir pela operação inversa"],roteiro:["exprx5"]},
{id:"a5-comprimento",macete:"comprimento5",ano:5,ordem:11,area:"Grandezas e medidas",icone:"📏",titulo:"Comprimento",resumo:"km, m, cm e mm no quadro de transformação",gerador:"comprimento5",
 topicos:["Unidade adequada: km, m, cm e mm","Conversões no quadro: cada casa × 10 ou ÷ 10 (m ↔ cm, cm ↔ mm, km ↔ m)","Medidas misturadas, comparar e problemas de 2 passos"],roteiro:["compr5",2,350]},
{id:"a5-area",macete:"area5",ano:5,ordem:12,area:"Grandezas e medidas",icone:"🟨",titulo:"Área e perímetro",curto:"Área e perímetro",resumo:"Malha, cm² e m², figura em L e lado que falta",gerador:"area5",
 topicos:["Perímetro: o contorno, somando os lados","Área: quadradinhos da malha, linhas × colunas (cm² e m²)","Figura em L, mesma área com perímetros diferentes e lado que falta"],roteiro:["area5",6,4]},
{id:"a5-volume",macete:"volume5",ano:5,ordem:13,area:"Grandezas e medidas",icone:"🧊",titulo:"Volume",resumo:"Cubinhos, camadas e cm³",gerador:"volume5",
 topicos:["Contar cubinhos em pilhas e paredes","Camada × número de camadas","Volume de caixas em cm³ (comprimento × largura × altura)"],roteiro:["volume5",3,2,4]},
{id:"a5-medidas",macete:"medidas5",ano:5,ordem:14,area:"Grandezas e medidas",icone:"⏱️",titulo:"Capacidade, massa, tempo e temperatura",curto:"Massa e tempo",resumo:"L e mL; g, kg e t; h, min e s; °C",gerador:"medidas5",
 topicos:["Capacidade (L e mL) e massa (g, kg e t): quilo = mil","Tempo: h, min e s; duração e horário de término (60 min = 1 h)","Temperatura em °C: ler o termômetro, subiu e desceu"],roteiro:["dupla",["massacap4",2,300,true],["tempo5"]]},
{id:"a5-fracoes",macete:"fracoes5",ano:5,ordem:15,area:"Números e operações",icone:"🍕",titulo:"Ideias de fração",curto:"Frações",resumo:"Ler, comparar com o inteiro, impróprias e números mistos",gerador:"fracoes5",
 topicos:["Ler e escrever frações; a parte pintada; comparar com o inteiro","Frações próprias, impróprias e aparentes; fração de uma quantidade","Número misto ↔ fração imprópria; comparar frações"],roteiro:["fracideia5"]},
{id:"a5-equiv",macete:"equiv5",ano:5,ordem:16,area:"Números e operações",icone:"🟰",titulo:"Frações equivalentes",curto:"Equivalentes",resumo:"Equivalentes, simplificar e irredutíveis",gerador:"equiv5",
 topicos:["Frações equivalentes no desenho (1/2 = 2/4 = 4/8)","Multiplicar ou dividir em cima e embaixo pelo mesmo número","Simplificar até a irredutível e comparar com denominadores diferentes"],roteiro:["equiv5"]},
{id:"a5-porcent",macete:"porcent5",ano:5,ordem:17,area:"Probabilidade",icone:"💯",titulo:"Probabilidade e porcentagem",curto:"Porcentagem",resumo:"Chance em fração e 10%, 25%, 50%, 75%, 100%",gerador:"porcent5",
 topicos:["Chance como fração: casos bons sobre todos os casos","Porcentagem como parte de 100: 10%, 25%, 50%, 75% e 100%","Calcular porcentagens de quantidades e descontos"],roteiro:["porcent5"]}
);
EM_BREVE[5]=[
 "Ângulos","Ampliar e reduzir","Plano cartesiano","Decimais até milésimos","Somar e subtrair decimais","Multiplicar e dividir decimais","Tabelas e gráficos"];
