# Pokemath — Lote 1 (base + 3º ano funcionando)

## O que já funciona
- **Aba Fases:** trilha do 3º ano com 6 fases (casas dos números, somar, somar com "vai um", subtrair, multiplicar, dividir).
- **Explicação com o Pyri:** em cada fase, passos com fala, termos explicados e animação: os números "viajam" na conta armada (como no exemplo da adição), as frutas se juntam, saem, se repartem em pratos e os grupos se somam.
- **Exercícios:** escolher ou digitar; erro mostra a explicação e a questão volta no fim da fila.
- **Recompensas:** moedas e XP por acerto de primeira, bônus na primeira vez que conclui uma fase, e **Pokémon ao terminar sem nenhum erro** (também ao repetir).
- **Limite de 3 tentativas de fase por dia** e liberação por ano escolar (ajustáveis na área do professor).
- Tudo o que já existia continua: tabuada, ofensiva, captura, evolução, loja, cuidar (boca, carinho), Pokédex, área do professor, backup e senha.

## O que ainda NÃO está nesta versão (próximos lotes)
Contas na nuvem (Supabase), login da criança, controle externo, Pyri em 3D, modelos premium 3D, falas e gritos dos Pokémon no jogo, fases do 3º ano restantes e dos anos 4 a 9, trilha da tabuada nova, APK.
O Pyri aparece por enquanto como um ícone de fogo (🔥), até entrar o modelo 3D.

## Arquivos
- `index.html` — só a casca; carrega os módulos.
- `css/legado.css`, `css/novo.css` — visual.
- `js/conteudo/matriz.js` — anos, áreas, liberação das fases. `js/conteudo/ano3.js` — as fases do 3º ano (texto das explicações e qual gerador usar).
- `js/motor/geradores.js` — gera as questões. `js/motor/explicacao.js` — player e animações. `js/motor/trilha.js` — trilha, exercícios, recompensas e tentativas.
- `js/legado/jogo.js` — o app que já existia, movido sem mudar (com 4 ligações pequenas para a aba Fases).
- `dados/falas/` — falas dos Pokémon **com acentos corrigidos** (1.100 trocas), `falas_reserva.txt` (para quem não tem fala) e `RELATORIO_ACENTOS.txt`. `tools/corrigir_acentos.py` repete a correção em novos arquivos.
- `tests/` — testes automáticos.

## Como publicar (mesmo endereço do app atual)
1. Descompacte o zip.
2. No GitHub, abra o repositório do Pokemath → **Add file → Upload files**.
3. Arraste **todo o conteúdo da pasta** (arquivos e pastas `css`, `js`, `dados`, `tools`, `docs`, `tests`). Os arquivos com o mesmo nome são substituídos.
4. **Commit changes**, espere 1 a 2 minutos e abra o app. O progresso salvo continua (o endereço é o mesmo).
5. No celular, feche e abra o app duas vezes.

## Roteiro de teste (5 minutos)
1. Abra **Fases** e toque na 1ª fase. Passe os passos e veja as animações. Nas fases 2 e 3, confira os números viajando na conta.
2. Toque em "Vamos praticar!", erre uma questão de propósito e veja a explicação.
3. Termine a fase. Repita sem errar: deve aparecer a captura de um Pokémon.
4. Em **Prof.**, mude "Tentativas de fase por dia" para 1 e confira o bloqueio.
5. Feche e abra: o progresso das fases continua.

## Observações
- Não consegui ver as telas num celular de verdade: o visual, o tamanho dos botões e a fluidez das animações precisam ser conferidos por você.
- Suposição: o limite de 3 tentativas vale para o total do dia (todas as fases juntas), e cada vez que se começa os exercícios conta uma tentativa.

## Trilha por zonas (Etapa 1)
A aba **Fases** agora é uma trilha: cada **ano** é uma **zona** com cenário próprio e o lendário do fim do ano em silhueta (3º Pyron, 4º Lugia, 5º Ho-Oh, 6º Palkia, 7º Mewtwo, 8º Rayquaza, 9º Arceus). Cada **fase** é um círculo no caminho; tocar nele abre a folha com os 3 níveis (Bronze, Prata, Ouro). As regras (vidas, tentativas, liberação por ano) não mudaram.
- Para trocar o lendário, o nome ou as cores de uma zona: edite UMA linha em `js/conteudo/zonas.js`.
- Desenho da trilha: `js/ui/trilha_visual.js` e `css/trilha.css`. O lendário ainda NÃO é entregue (isso é a Etapa 7); o portal só mostra a silhueta e fica ✅ quando o ano está completo.

### Zona ilustrada (3º ano — Ninho de Fogo)
A zona do 3º ano usa uma ilustração (`img/zonas/ano3.webp`) como cenário; os círculos ficam sobre a trilha de tijolos da imagem, de baixo (1ª fase) para cima (vulcão e portal do Pyron). As posições estão em `js/conteudo/zonas.js` (`pontos`, em % da imagem, um para cada fase e cada "em breve"). Ao concluir a Etapa 2 (novas fases), ajuste/adicione pontos; se faltar ponto, a zona volta sozinha ao degradê (nenhuma fase some). Outros anos: acrescentar `fundo` e `pontos` na linha do ano. Ao abrir a aba Fases, a tela rola até a fase atual. O `sw.js` (v11) guarda a imagem para funcionar offline.

### Folha dos níveis (laje de pedra com 3 medalhas)
Ao tocar numa fase abre, no MEIO da tela, uma laje de pedra com folhagem e as 3 medalhas (bronze, prata e ouro, desenhadas em SVG). O estado aparece no selo de cada medalha (✔ concluído, 🔒 bloqueado, 🔁 refazer; a disponível brilha) e em texto embaixo. O visual está em `js/ui/trilha_visual.js` (`medalhaSvg`, `laje`) e `css/trilha.css` (`.laje`). `sw.js` v12.

## Etapa 3 — Pyri 2D, Macetes e Tabuada em trilha

- **Pyri**: `img/pokemon/pyri.webp` (WebP transparente, ~106 KB). `IMG(PYRI_ID)` devolve essa figura em todas as telas; Pyrelis e Pyron continuam com o desenho provisório até terem figura. A figura 3D fica para depois.
- **Macetes** (`js/conteudo/macetes.js`, `js/ui/macetes.js`): medidas de comprimento (frase "Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos") e tabuadas do 4, 5, 9, 10 e 11. Prática: ordem das palavras, lacuna e aplicação (medidas) ou 5 contas com a explicação do truque. Sem vidas; erro mostra explicação e deixa tentar de novo. XP pequeno **uma vez por dia por macete** (`S.macetes`). Acesso: botão 💡 na aba Tabuada, na laje dos círculos ×4/×5/×9, e campo opcional `macete` em qualquer fase.
- **Tabuada em trilha** (`js/conteudo/tabuada_trilha.js`, `js/ui/tabuada_trilha.js`): círculos ×2 a ×9, depois 2×1, 3×1, 2×2 fácil e 2×2. Cada círculo abre a laje: 🥉 8 de 10 de primeira; 🥈 9 de 10 e tempo médio ≤ meta; 🥇 10 de 10 e tempo médio ≤ meta. Metas de 1 algarismo: Prata 6 s, Ouro 3 s por conta (outras: 2×1 12/7 s, 3×1 20/12 s, 2×2 fácil 15/9 s, 2×2 30/20 s). Ajustáveis em `S.cfg.tabMetas = {t7:{prata:5}}`. Bronze abre a próxima tabuada; Prata exige Bronze; Ouro exige Prata. O tempo vai da conta aparecer até o acerto (errar não zera). Progresso em `S.tabT` (últimas 30 sessões; gráfico de evolução na laje). Aprender/Treinar/Desafio ficam em "Livre". Sem SQL: o progresso já sincroniza dentro do `S`.
- `sw.js`: `pokemath-v13` com os arquivos novos e a figura do Pyri.

### Ajustes após a Etapa 3
- O Pyri (figura) aparece no tutorial inicial, na introdução da trilha de fases e na explicação animada (antes eram um círculo com 🔥).
- Macetes nas fases: campo `macete` da fase aceita um id ou uma lista; a laje da fase mostra 💡 e abre só os macetes dela. A Multiplicação do 3º ano já traz as tabuadas do 4, 5, 9, 10 e 11. O macete das medidas será ligado à fase de medidas quando ela existir.

## Etapa 2, Lote A — 3º ano: Comparar e ordenar, Pares e ímpares, Sequências
- Fases novas (ordens 7, 8 e 9 do 3º ano): `a3-comparar` (⚖️), `a3-paresimpares` (👯) e `a3-sequencias` (🔁), cada uma com 3 níveis, 2 vidas, os 4 tipos de questão (escrever, escolher, completar e ligar) e explicação animada do Pyri.
- Geradores em `js/motor/geradores.js` (`GER.comparar`, `GER.parImpar`, `GER.sequencia`): respostas sempre numéricas. Comparar: 3 algarismos (Bronze/Prata) e 4 (Ouro), números parecidos para comparar casa por casa. Pares e ímpares: último algarismo, contagem e "par/ímpar logo antes/depois de". Sequências: de 2 em 2 até de 10 em 10; no Ouro também de 20, 25 e 50 e sequências que diminuem.
- Roteiros em `js/motor/explicacao.js` (`ROT.comparar`, `ROT.parImpar`, `ROT.sequencia`), cada passo de 3 a 5 s.
- "Tabuadas" saiu da lista "Em breve" (a aba Tabuada é a trilha da tabuada); a tela de fases ganhou o atalho 🔢 para ela. Restavam em "Em breve" 4 itens; o Lote B tirou Figuras e Tempo/dinheiro, restam Tabelas e gráficos e Acaso e probabilidade (Lote C).
- Campo opcional `curto` na fase: nome curto da etiqueta na trilha ilustrada (o nome inteiro continua no rótulo de acessibilidade).

## Lâmpada 💡 com macetes (no lugar da dica escrita)
- Nos exercícios das fases (Bronze, Prata e Ouro), no Treino/Desafio da aba Tabuada e na trilha da Tabuada, a dica escrita saiu. No lugar há um botão 💡; só se a criança tocar abre o cartão com o macete e o Pyri. Abrir a lâmpada não custa vida, moeda nem tentativa, e a questão continua a mesma.
- Qual macete abre: cada fase tem o campo `macete` (um id ou uma lista) em `js/conteudo/ano3.js`. Na Multiplicação a lâmpada escolhe pelos números da conta (ordem 9, 6, 8, 7, 4, 3, 5, 10, 11, 2); os geradores de conta guardam os fatores no campo `fat`. Fase sem macete mostra um "Lembrete" com a dica antiga.
- 19 macetes em `js/conteudo/macetes.js`: medidas de comprimento (frase da Katia), casas dos números ("Um Dia Comi Mangas"), somar, "vai um", empréstimo, tabuadas do 2 ao 11, dividir, comparar (boca do sinal), pares e ímpares e sequências. Os da pesquisa (tabuadas e boca do sinal) vêm de Toda Matéria, Valor Final, Só Matemática e Psicopedagogia.com.br; os demais são propostas do projeto para ajuste.
- Prática de cada macete (💡 Macetes na aba Tabuada): os de tabuada usam 5 contas; os conceituais usam 4 questões de escolha do gerador da fase; as medidas têm ordem, lacuna e aplicação.

## Etapa 2, Lote B — 3º ano: Figuras geométricas, Medidas de comprimento, Medidas de tempo e Dinheiro
- Fases novas (ordens 10 a 13 do 3º ano): `a3-figuras` 🔷, `a3-comprimento` 📏, `a3-tempo` 🕒 e `a3-dinheiro` 💰 (tempo e dinheiro são duas fases separadas). Cada uma tem 3 níveis, 2 vidas, os 4 tipos de questão (escrever, escolher, completar e ligar), respostas **sempre numéricas e inteiras** (dinheiro só em reais inteiros ou centavos, sem vírgula) e explicação animada do Pyri com passos de 3 a 5 s.
- Geradores em `js/motor/geradores.js` (`GER.figuras`, `GER.comprimento`, `GER.tempo`, `GER.dinheiro`), todos montados por `montarFam`, que junta "famílias" de questões (enunciado, versão com ___, texto para ligar, resposta, explicação e desenho opcional). Bronze/Prata usam o nível fácil e o Ouro o difícil:
  - Figuras: lados e vértices de triângulo, quadrado, retângulo, pentágono e hexágono; cubo (faces no Bronze/Prata; faces, vértices e arestas no Ouro).
  - Comprimento: m↔cm, cm↔mm e km↔m; no Ouro também "2 m e 35 cm em cm", fitas juntas e diferença entre fios.
  - Tempo: horas↔minutos, dias↔horas, semanas↔dias, anos↔meses, meia hora, relógio (Bronze/Prata: :00, :15, :30 e :45; Ouro: de 5 em 5 minutos, "1 hora e meia" e "quantos minutos faltam").
  - Dinheiro: reais↔centavos, somar valores, troco (em reais e em centavos), somar moedas e notas desenhadas.
- Desenhos em SVG feitos no próprio código (`svgFigura`, `svgRelogio`, `svgDinheiro` em `js/motor/trilha.js`, chamados por `visEstatico`), sem imagens de terceiros. Questões com desenho guardam o desenho na chave para não repetir. Estilos em `css/novo.css` (`.visSvg`, `.pm-txt`, `.pm-moeda`, `.pm-nota`).
- Roteiros em `js/motor/explicacao.js` (`ROT.figuras`, `ROT.comprimento`, `ROT.tempo`, `ROT.dinheiro`): vértices acendem e o cubo aparece; a régua de 1 m se divide em 100 cm; o ponteiro grande dá a volta de 60 minutos; moedas e notas se juntam e o troco é completado.
- Macetes novos em `js/conteudo/macetes.js` (agora 22): `figuras` (tri = 3, quadri = 4, penta = 5, hexa = 6; cubo como um dado), `tempo` (cada número do ponteiro grande vale 5 minutos) e `dinheiro` (troco: complete do preço até o valor pago). A fase de comprimento usa o macete que já existia (frase da Katia), com uma frase a mais explicando "1 m = 100 cm" e "1 km = 1000 m". A prática dos macetes agora também mostra o desenho da questão.
- Em breve (3º ano): só restam Tabelas e gráficos e Acaso e probabilidade (Lote C).
- Trilha ilustrada: 15 círculos (13 fases + 2 cadeados). Foi acrescentado 1 ponto no caminho de cima do vulcão em `js/conteudo/zonas.js`, e cada ponto aceita um 3º valor opcional (`"e"` ou `"d"`) para escolher o lado da etiqueta e evitar que ela cubra o círculo vizinho. Nomes curtos: Figuras, Comprimento, Tempo, Dinheiro.
- `sw.js`: `pokemath-v14`.

## Ajustes das fases — Entrega 1 (Comparar, Pares e ímpares, Sequências)
- **Comparar, "ligar"**: agora é "Ligue o sinal correto em cada situação" (`568 ▢ 477` ↔ maior que (>), menor que (<), igual (=)), três situações, uma de cada sinal. Em `montarComparar` (`js/motor/geradores.js`).
- **Comparar, Ouro**: no lugar de "qual número falta", vem o tipo novo **ordenar** (4 ou 5 números, crescente ou decrescente): a criança toca nos números na ordem, vê a fila, pode desfazer e só então verifica. Bronze e Prata mantêm o completar. Tela em `htmlOrdenar`/`ordenarNum`/`desfazerOrd`/`verificarOrd` (`js/motor/trilha.js`); estilo em `css/novo.css`.
- **Pares e ímpares, "ligar"**: quatro números ligados a "par" ou "ímpar" (um cartão "par" ou "ímpar" para cada número).
- **Explicação de Comparar** (`ROT.comparar`): três passos novos — maior que / menor que / igual, crescente e decrescente. **Macete de Comparar** também completo.
- **Sequências**: macete e explicação (`ROT.sequencia`, 2 passos novos) com a regra: aumentando = soma, quanto = segundo − primeiro; diminuindo = subtrai, quanto = primeiro − segundo.
- `sw.js`: `pokemath-v17`. Arquivos alterados: js/motor/geradores.js, js/motor/trilha.js, js/motor/explicacao.js, js/conteudo/macetes.js, css/novo.css, sw.js, tests/teste_lote1.js, tests/teste_nuvem.js, docs/LEIA-ME_LOTE1.md.

## Ajustes das fases — Entrega 2 (🪙 Dica da resposta)
- Em todas as fases, ao lado da 💡 (macete, que continua **de graça**), há o botão **🪙 Dica da resposta · 3**. Gasta **3 moedas** (`PRECO_DICA` em `js/motor/trilha.js`), uma compra por questão; sem moedas suficientes o botão fica apagado mostrando o preço.
- A dica **não conta como erro**: medalha, "perfeito" e o Pokémon do Ouro não mudam.
- O que cada tipo de questão recebe: escolher → 2 opções erradas ficam apagadas; ligar → 1 par certo já vem ligado; ordenar → o próximo número certo entra na fila; escrever/completar → o texto diz quantos algarismos tem a resposta. Em todos aparece o conselho da fase (`ex.dica`), numa caixa amarela.
- Funções: `dicaTextoResp`, `aplicarDicaResp`, `comprarDica`, `htmlDicaMoeda` (`js/motor/trilha.js`). A questão repetida depois de um erro mantém a dica já paga (não cobra de novo). Estilos em `css/novo.css`. `sw.js`: `pokemath-v18`.
- Limite diário de tentativas: está **desligado** por enquanto (`SEM_LIMITE_TENTATIVAS=true` em `js/conteudo/matriz.js`); voltar para `false` antes de entregar às crianças.

## Ajustes das fases — Entrega 3 (Figuras, Comprimento, Tempo, Dinheiro)
- **Figuras:** o cubo saiu das questões e da explicação (o desenho `cubo` continua guardado em `svgFigura`, para quando for pedido de volta). Figuras do jogo: triângulo, quadrado, retângulo, quadrilátero, pentágono, hexágono, heptágono, octógono, eneágono e decágono (Bronze e Prata até o hexágono; o Ouro vai até o decágono). Explicação completa (`ROT.figuras`, 10 passos): quadrado, retângulo e triângulo com vértices e lados; **cada lado fica vermelho ao ser contado**; quadrilátero (quadri + látero); o corte na diagonal que faz **2 triângulos**; pentágono ao decágono; resumo dos prefixos. Macete atualizado.
- **Comprimento:** explicação nova (`ROT.comprimento`, 8 passos) com o **quadro de ordem** (km, hm, dam, m, dm, cm, mm), a **frase da Katia**, "direita = × 10" e "esquerda = ÷ 10", e o **Pyri andando pelas casas** (3 m → 300 cm; 300 cm → 3 m; 1 km → 1000 m). O macete também traz o quadro de ordem e a volta (÷ 10).
- **Tempo:** o ponteiro grande **não girava** porque havia duas funções `girar` com o mesmo nome (a segunda cobria a primeira); a do relógio agora é `girarMao`. O ponteiro pequeno começa no 4 (não esconde mais o grande), a **legenda** "ponteiro pequeno = horas / ponteiro grande = minutos" fica na tela, e há um passo novo com a hora quebrada **3:55**. **Horas quebradas** (minutos de 5 em 5): só na Prata e no Ouro; o Bronze fica com :00, :15, :30 e :45. Para isso `novaSessao` agora passa o nível ao gerador (`GER.xxx(dif, tipo, nivel)`).
- **Dinheiro:** cédulas e moedas redesenhadas em SVG **próprio e estilizado** (`svgCedula`, `svgMoeda`, `bichoNota` em `js/motor/trilha.js`): cada cédula tem cor, "BRASIL", "R$ n" grande, "REAL" e um animal desenhado por mim (tartaruga, garça, arara, mico-leão, onça, garoupa); moedas com os tons certos (R$ 1 dourada com miolo prateado, 50 centavos prateada, 25 e 5 cobre, 10 dourada). **Não são cópias das cédulas** do Banco Central: levam a marca "ILUSTRAÇÃO" e não repetem o texto "Banco Central do Brasil". A explicação animada usa os mesmos desenhos.
- `sw.js`: `pokemath-v18` (mesma versão da Entrega 2; os arquivos novos entram junto). Arquivos alterados: js/motor/geradores.js, js/motor/trilha.js, js/motor/explicacao.js, js/conteudo/macetes.js, js/conteudo/ano3.js, css/novo.css, tests/teste_lote1.js, docs/LEIA-ME_LOTE1.md.

## Lote C — Tabelas e gráficos e Acaso e probabilidade (as duas últimas fases do 3º ano)
- **Duas fases novas** em `js/conteudo/ano3.js`: `a3-tabelas` (ordem 14, área Estatística, 📊) e `a3-acaso` (ordem 15, área Probabilidade, 🎲). A lista "Em breve" do 3º ano ficou **vazia** (`EM_BREVE={3:[]}` em `js/conteudo/matriz.js`). A trilha continua com **15 círculos**: os dois lugares que eram cadeados agora são as fases (nenhum ponto novo em `js/conteudo/zonas.js`).
- **Tabelas e gráficos** (`GER.tabelas`, `montarTabelas` em `js/motor/geradores.js`), com os Pokémon do jogo (Pikachu, Charmander, Squirtle, Bulbasaur, Eevee, Jigglypuff) e valores sem empate:
  - Bronze: tabela simples e pictograma (cada ícone vale 1); ler, maior/menor, total, "quantos a mais".
  - Prata: tabela de dupla entrada (ler a célula, somar linha, somar coluna) e **gráfico de colunas** (régua de 1 em 1 ou de 2 em 2).
  - Ouro: **gráfico de barras** (régua de 5 em 5 ou de 10 em 10), pictograma em que cada ícone vale 2, 5 ou 10, soma das duas maiores barras e total da tabela de dupla entrada.
  - "Ligar": um só desenho e três perguntas, cada uma com um valor diferente.
- **Acaso e probabilidade** (`GER.acaso`, `montarAcaso`), só com palavras e números inteiros (sem fração nem porcentagem):
  - Bronze: **certo / possível / impossível** (botões com as palavras) e contagem de bolinhas na urna.
  - Prata: **mais e menos provável** (botões com o nome da cor), quantas bolinhas a mais, total; a urna sempre tem 3 cores com quantidades diferentes.
  - Ouro: resultados possíveis de **dado, moeda e roleta**, quantas partes da roleta têm a cor, quantas chances tem uma cor da urna.
  - Tipo de apoio novo: `ex.rotulos` (em `htmlResposta`, `js/motor/trilha.js`) mostra palavras nos botões da questão de escolher; por baixo a resposta continua sendo um número (1 = certo, 2 = possível, 3 = impossível).
- **Desenhos em SVG feitos no próprio código** (`js/motor/trilha.js`, chamados por `visEstatico`): `svgTabela`, `svgPictograma`, `svgColunas`, `svgBarras` (a régua e a altura/largura são proporcionais ao valor; o número não vem escrito em cima da barra), `svgUrna`, `svgDado`, `svgMoedaSorte` (cara e coroa), `svgRoleta` e `svgIconePk` (carinha de Pokémon própria). Sem imagens de terceiros.
- **Explicações do Pyri** em `js/motor/explicacao.js`: `ROT.tabelas` (7 passos: tabela, ler um valor, linha × coluna, pictograma, colunas crescendo, ler a altura com linha pontilhada, comparar e somar) e `ROT.acaso` (7 passos: certo, impossível, possível, mais provável, dado, moeda, roleta). Passos de 3 a 5 s, resultados em destaque e **sem a legenda de unidades/dezenas** (que não faz sentido aqui). Funções novas de apoio: `svgBox`, `caixaG`, `bolaG`, `crescer`, `semLegenda`.
- **Macetes novos** (agora 24) em `js/conteudo/macetes.js`: `tabelas` (1º o título, 2º a linha e a coluna, 3º o número ou a altura da barra) e `acaso` (mais bolinhas da mesma cor = mais chance). O treino do macete do acaso usa palavras (`js/ui/macetes.js`).
- 💡 e 🪙 funcionam nas fases novas sem mudança; a 🪙 nunca entrega a resposta.
- `sw.js`: `pokemath-v19`. Arquivos alterados: js/motor/geradores.js, js/motor/trilha.js, js/motor/explicacao.js, js/conteudo/ano3.js, js/conteudo/macetes.js, js/conteudo/matriz.js, js/ui/macetes.js, css/novo.css, sw.js, tests/teste_lote1.js, tests/teste_nuvem.js, docs/LEIA-ME_LOTE1.md.
- Lembrete: `SEM_LIMITE_TENTATIVAS=true` (js/conteudo/matriz.js) continua ligado só para a programação; voltar para `false` antes de dar às crianças.

## Ajustes pós-Lote C — dado completo, imagens reais e dinheiro em reais com vírgula
- **Dado (Acaso):** `svgDadoTodos()` desenha as **6 faces** (1 a 6, com os pontinhos); as questões de dado e o passo 5 da explicação do Acaso mostram todas as faces (a explicação as acende uma a uma). `svgDado(n)` (uma face) continua existindo, usado dentro do desenho.
- **Imagens reais dos Pokémon (Tabelas e gráficos):** arte oficial de Pikachu, Charmander, Squirtle, Bulbasaur, Eevee e Jigglypuff em `img/pokemon/*.webp` (128 px, ~6 KB cada). Entram na tabela, no pictograma (cada ícone é a imagem), nas colunas (imagem sob a base) e nas barras (imagem ao lado do nome). `PKS[i].img`, `imgPk()` e `svgIconePk()` em `js/motor/geradores.js` / `trilha.js`. A legenda do pictograma agora é uma Pokébola desenhada. As imagens são arte da Nintendo/Game Freak, usadas só para fins educacionais.
- **Dinheiro em reais, com vírgula** (`js/motor/geradores.js`): o valor é guardado em **centavos** e mostrado como `R$ 2,30` (`Rs()`); a criança digita `2,30` (também vale `2.30`, `R$ 2,30`, `3,5`, `2`) — `parseDin()`. Campo de texto decimal com "R$" ao lado (no "completar" o R$ já está no enunciado). Botões de escolha mostram `R$ x,xx` (`ex.rotulos`); ao errar, "A resposta certa é R$ 2,30".
  - Bronze: reais inteiros e meios (R$ 2,00 · 3,50 · 0,50). Prata: de 10 em 10 centavos (R$ 2,30). Ouro: de 5 em 5 centavos, compra de 3 itens, quanto falta, notas + moedas.
  - Tipos de questão: converter centavos ↔ reais, escrever "2 reais e 30 centavos" em dinheiro, somar, troco, quanto falta, moedas e notas (soma em R$). Dica 🪙 fala da vírgula sem entregar a resposta.
  - Explicação do Pyri (`ROT.dinheiro`, agora 8 passos): novos passos "R$ 2,30 = 2 reais e 30 centavos", "somar alinhando a vírgula" e "troco com centavos". Macete Dinheiro e a prática do macete atualizados (`js/ui/macetes.js` usa os rótulos).
- `sw.js`: `pokemath-v20` (imagens no cache offline). **Depois de publicar, limpar o cache do site** (como na vez anterior) para ver tudo.
- Arquivos alterados: js/motor/geradores.js, js/motor/trilha.js, js/motor/explicacao.js, js/conteudo/macetes.js, js/conteudo/ano3.js, js/ui/macetes.js, css/novo.css, sw.js, img/pokemon/*.webp (6 novos), tests/teste_lote1.js, tests/teste_nuvem.js, docs/LEIA-ME_LOTE1.md.

## Tábuas de madeira na trilha (ponte até o vulcão)
- Cada fase da trilha é agora uma **tábua de madeira** (botão `button.circulo.tabua`, em `js/ui/trilha_visual.js` e `css/trilha.css`), no formato da imagem que a Joyce enviou: retângulo grosso, moldura escura, face lisa com veios, espessura embaixo e 2 pregos. Desenhada só em CSS (sem arquivo novo).
- Na zona ilustrada (Ninho de Fogo) o tamanho usa `cqw` (`container-type:inline-size` em `.zona.ilus`): 15% da largura × 8,6% — cresce e diminui junto com a imagem; fica nas mesmas posições (`pontos` em `js/conteudo/zonas.js`). O nome curto continua na etiqueta ao lado (a tábua é pequena demais para o nome; ícone, medalha, ✔ e cadeado ficam nela). Área de toque ampliada em 6 px por `::before`.
- Estados: disponível (madeira clara que brilha), concluída (madeira esverdeada + selo ✔ + medalha), para refazer (laranja), bloqueada (cinza + 🔒), em breve (apagada). Fora da zona ilustrada (zigue-zague) a tábua tem 96 × 48 px.
- Regras, folha com as 3 medalhas e a aba Tabuada em trilha não mudaram. `sw.js`: `pokemath-v21`.
- Arquivos alterados: js/ui/trilha_visual.js, css/trilha.css, sw.js, tests/teste_lote1.js, tests/teste_nuvem.js, docs/LEIA-ME_LOTE1.md.


## 4º ano — Lote 0: zona Mar Profundo com o cenário e as pedras da Joyce (23 fases "em breve")
- **Cenário:** `img/zonas/ano4.webp` (768×1376, 110 KB) — a ilustração do Mar Profundo com a escada e a silhueta do Lugia. `ZONAS[4]` (`js/conteudo/zonas.js`) ganhou `fundo`, `aspecto:"768/1376"` (a zona usa essa proporção em vez de 800/1732), `botao:"pedra"` e `pontos` (23 posições em serpentina sobre a escada, de baixo para cima, 3 por degrau).
- **Botão de pedra:** `img/zonas/pedra.webp` (disco de pedra recortado da imagem da Joyce, com transparência). `button.circulo.pedra` (`css/trilha.css`, fim do arquivo): tamanho em `cqw` (11% × 8,94% da largura), área de toque ampliada (`::before`), estados: disponível (brilho azul pulsando), concluída (brilho verde + ✔ + medalha), para refazer (brilho laranja), bloqueada (cinza + 🔒) e em breve (apagada, desativada). A tábua continua sendo o padrão das outras zonas (`botao` por zona).
- **Nomes escondidos:** zona com mais de 16 pontos recebe a classe `semrot`: o nome da fase só aparece na fase atual (nas outras fica no `aria-label` e no `title`).
- **23 fases "Em breve":** `js/conteudo/ano4.js` (`EM_BREVE[4]`, na ordem do livro). A zona do 4º ano aparece com as pedras mesmo sem fases prontas; sem o ano escolar 4 liberado, fica cinza com 🔒 e "Libera quando o ano escolar for 4º". A lista antiga de reserva (`htmlTrilhaLista`) também mostra as 23 "Em breve". Os anos 5 a 9 seguem "As fases deste ano chegam nos próximos lotes."
- Quando um lote entregar fases, o título sai de `EM_BREVE[4]` e a fase entra em `FASES` — a pedra vira jogável sem mexer em mais nada (a ordem de `pontos` é a ordem das fases).
- `index.html` carrega `ano4.js` (depois de `ano3.js`); `sw.js`: `pokemath-v22` com `ano4.js`, `ano4.webp` e `pedra.webp` no cache offline. **Depois de publicar, limpar o cache do site.**
- Testes: teste_lote1 498 (eram 485; 2 testes antigos do 4º ano ajustados para a nova realidade), os outros 4 sem mudança, todos FALHARAM: 0. 20 sabotagens, todas pegas.
- Arquivos alterados: js/conteudo/ano4.js (novo), js/conteudo/zonas.js, js/ui/trilha_visual.js, js/motor/trilha.js, css/trilha.css, index.html, sw.js, img/zonas/ano4.webp (novo), img/zonas/pedra.webp (novo), tests/teste_lote1.js, tests/teste_nuvem.js, docs/LEIA-ME_LOTE1.md.

## 4º ano — Lote A (fases 1 a 5)
Fases: Casas dos números, Comparar e ordenar, Somar, Subtrair, Propriedades e inversas (zona Mar Profundo).
- Novos: `js/motor/geradores4.js`, `js/motor/explicacao4.js`, `js/conteudo/macetes4.js`.
- Alterados: `js/conteudo/ano4.js` (5 fases; "Em breve" com 18), `js/motor/trilha.js` e `css/novo.css` (classe `.enun.longo` para enunciados com número de 5 algarismos), `index.html`, `sw.js` (v23), `tests/teste_lote1.js`, `tests/teste_nuvem.js`.
- Macetes: 29 no total (+5). Números até 99999, escritos sem separador de milhar.
- Testar: limpar cache (sw v23); jogar as 5 pedras nos 3 níveis; abrir a 💡 e a explicação animada de cada fase.
- Testes: lote1 537, nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 31 sabotagens, todas pegas (3 escaparam, os testes foram reforçados e repetidos).

## 4º ano — Lote B (fases 6 a 9)
Fases: Medidas de comprimento, Perímetro e área, Multiplicar, Propriedades da multiplicação (zona Mar Profundo; agora 9 pedras jogáveis e 14 "em breve").
- Novos: `js/motor/geradores4b.js`, `js/motor/explicacao4b.js`.
- Alterados: `js/conteudo/ano4.js` (4 fases; "Em breve" com 14), `js/conteudo/macetes4.js` (+4 macetes, total 33), `js/motor/explicacao4.js` (cartões aceitam o sinal ×), `js/motor/trilha.js` (desenhos novos: régua, malha, arranjo; classe `.enun.longo` também para enunciados com mais de 60 letras no 4º ano), `css/novo.css`, `index.html`, `sw.js` (v24), `tests/teste_lote1.js`, `tests/teste_nuvem.js`.
- A fase 6 reaproveita a explicação do quadro de ordem (km…mm) já usada no 3º ano.
- Testar: limpar cache (sw v24); jogar as 4 pedras novas nos 3 níveis; ver a régua (Bronze de comprimento), a malha (perímetro e área) e o arranjo (Multiplicar Bronze); abrir a 💡 e a explicação animada de cada fase.
- Testes: lote1 568, nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 52 sabotagens, todas pegas (2 escaparam: uma era defeito equivalente, outra o teste foi reforçado e repetido).

## Temporário — fases liberadas (01/12/2026)
`LIBERAR_FASES=true` em `js/conteudo/matriz.js`: todas as fases do ano liberado ficam abertas (sem fechar a anterior), para a Joyce revisar. O ano continua dependendo da liberação do responsável. **Voltar para `false` antes de entregar às crianças** (junto com `SEM_LIMITE_TENTATIVAS`). Os testes montam o jogo com a regra normal.

## 4º ano — material dourado só onde faz sentido + figuras nas outras explicações (02/12/2026, sw v25)
Pedido da Joyce: material dourado **só em Comparar, Somar e Subtrair** (e Casas dos números, que ela confirmou manter), **junto com a conta em números**; nas outras fases, números e figuras, com a regra e o porquê. cubinho = unidade, barra = dezena, placa = centena, cubo = milhar, bloco grande "10 cubos" = dezena de milhar.
- **Novo:** `js/motor/dourado4.js` (colunas de peças, trocas 10 → 1 e 1 → 10, conta em números alinhada às colunas, legenda). Carregado no `index.html` antes de `explicacao4.js`; no cache do `sw.js` (**pokemath-v25**).
- **Alterados:** `js/motor/explicacao4.js`, `js/motor/explicacao4b.js`, `js/conteudo/ano4.js` (Comparar usa `comparar4`), `css/novo.css`, `index.html`, `sw.js`, `tests/teste_lote1.js`, `tests/teste_nuvem.js`.
- **Casas dos números (1):** peças por casa (47382 → 4 blocos grandes, 7 cubos, 3 placas, 8 barras, 2 cubinhos) e um passo com 10 cubinhos = 1 barra.
- **Comparar (2):** os dois números escritos no alto e em peças, um embaixo do outro, com os algarismos de cada casa; casas iguais riscadas, sinal entre as linhas.
- **Somar (3) e Subtrair (4):** a **conta armada em números fica na mesma cena, alinhada às colunas das peças**: o vai-um aparece escrito em cima ao mesmo tempo em que 10 peças viram 1; na subtração o empréstimo risca o algarismo e escreve o novo valor (4, 9, 9, 13 em 5003 − 1468) enquanto 1 peça se parte em 10.
- **Propriedades e inversas (5):** sem material dourado; **fita** (barra de partes e todo) com largura proporcional ao valor e chave com o total: soma, inversa (o segmento sai), comutativa (os segmentos trocam de lugar), associativa, 25 + 75 = 100 e valor desconhecido. A fala explica o porquê (maçãs, "subtrair desfaz somar", "só mudou a ordem").
- **Multiplicar (8):** sem material dourado; **caixa de áreas** (200 | 30 | 6 vezes 4), cada parte enche uma célula com o porquê ("2 centenas × 4 = 8 centenas"), depois a soma 800 + 120 + 24 = 944 e a conferência 944 ÷ 4 = 236.
- **Propriedades da multiplicação (9):** sem material dourado; **fileiras de maçãs** (7 × 12 = 84): a comutativa gira, ×1, ×0, a associativa em cartões ((2 × 5) × 7 = 10 × 7 e 2 × (5 × 7) = 2 × 35), a distributiva corta em 7 × 10 e 7 × 2 e o fator desconhecido.
- **Sem mudança:** fases 6 e 7 e o 3º ano.
- Testar (limpar o cache): 💡 ▸ explicação animada de cada fase do 4º ano; conferir se a conta em números e as peças andam juntas na soma e na subtração, e se a fita, a caixa de áreas e as maçãs ficam claras.
- Testes: lote1 596 (antes da mudança 13 testes novos falhavam), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 21 sabotagens (uma por vez): 1 escapou (soma sem destacar as células da caixa), o teste foi reforçado e a sabotagem repetida e pega.

## Explicação: Pyri ao lado, nomes dentro das pedras e Propriedades e inversas com números (02/12/2026, sw v26)
Pedido da Joyce (3 pontos) e como ficou:
- **Pyri e balão ao lado da animação** (`js/motor/explicacao.js` `htmlExplica`, `css/novo.css`): em tela larga, coluna à esquerda com o balão (com setinha apontando para o Pyri) e os termos; a animação fica à direita com os botões embaixo dela. No celular, a animação fica em cima e o Pyri + balão numa faixa logo abaixo (a conta continua visível no alto). O balão "pula" de novo a cada passo (`.fala-nova`; desligado em "reduzir movimento"). Vale para **todas** as explicações do jogo.
- **(substituído em 02/12 à noite, v27 — ver abaixo)** nome da fase dentro da tábua/pedra.
- **Propriedades e inversas só com números** (`ROT.propriedades4`, 7 passos): regra escrita no alto de cada passo; os números **voam**: 38 passa para o outro lado do = e o + vira − (25 + 38 = 63 → 25 = 63 − 38); comutativa (os dois cartões trocam de lugar); associativa (duas formas, 63 + 75 e 25 + 113, dão 138); agrupar fácil (25 + 75 = 100 → 100 + 38); valor desconhecido (☐ + 38 = 63 → ☐ = 25); resumo com 4 etiquetas. Falas curtas com o porquê.
- Testar (limpar o cache): 💡 ▸ qualquer explicação (Pyri ao lado, balão novo a cada passo); trilha do 3º e do 4º ano (nomes dentro, nada cortado); 4º ano ▸ Propriedades e inversas (passo a passo, também no celular).
- **Ainda não revisadas neste formato:** Casas, Comparar, Somar, Subtrair, Multiplicar, Propriedades da multiplicação e Perímetro — próximo passo, uma de cada vez.
- Testes: lote1 604 (antes do código, 12 testes novos falhavam), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 19 sabotagens (uma por vez): 2 escaparam (setinha do balão e fala sem o porquê) e os testes foram reforçados; repetidas, foram pegas.

## Trilha só com o símbolo + Pyri anda no Perímetro e área (02/12/2026 à noite, sw v27 → v28)
- **Trilha (3º e 4º ano):** a tábua/pedra mostra só o símbolo (maior) e a medalha; nenhum nome por fora nem por dentro. O nome da fase aparece, grande, no alto da **folha das medalhas** (🥉🥈🥇) que abre ao tocar na fase. O nome inteiro continua no `aria-label`. Arquivos: `js/ui/trilha_visual.js`, `css/trilha.css`, `css/novo.css`.
- **Perímetro e área (`ROT.perimarea4`, `js/motor/explicacao4b.js`):** o Pyri aparece na figura, **anda o contorno** (20 passos de 1 cm, cada um acende o trecho e conta "1 cm … 20 cm"), mostra os 4 lados (6 + 4 + 6 + 4 = 20), depois **anda por dentro, fileira por fileira em zigue-zague**, enchendo os 24 quadradinhos (contagem 1…24) e fecha com 4 × 6 = 24 e o contraste contorno × dentro.
- Testar (limpar o cache): trilha do 3º e 4º ano (só símbolos); tocar numa fase (nome no alto da folha); 4º ano ▸ Perímetro e área (Pyri andando, celular e computador).
- Testes: lote1 610 (12 novos falhavam antes), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 14 sabotagens: 2 escaparam (Pyri parado; mutação mal feita da trilha), teste reforçado (contagem de passos) e repetidas, pegas.

## Pyri anda devagar, um lado por vez (03/12/2026, mesmo sw v27 → v28)
- **Perímetro e área (`ROT.perimarea4`, 12 passos):** início; **um passo por lado** — o Pyri anda devagar (cerca de 0,45 s por centímetro), conta 1, 2, 3… e a fala termina com "Esse lado tem 6 cm" (depois 4, 6 e 4), com o número escrito ao lado da figura; a soma 6 + 4 + 6 + 4 = 20; **um passo por fileira** na área ("Fileira 1: 6 quadradinhos", "mais 6, já são 12", 18, 24); resultado 4 × 6 = 24 e o contraste.
- Arquivos: `js/motor/explicacao4b.js`, `tests/teste_lote1.js`, `docs/LEIA-ME_LOTE1.md` (sw sobe para v28).
- Testar: 4º ano ▸ Perímetro e área (12 passos; o Pyri devagar; a fala diz o tamanho de cada lado e de cada fileira).
- Testes: lote1 611 (6 novos falhavam antes), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 9 sabotagens (3 escaparam: velocidade e fala da fileira); teste reforçado e repetidas, pegas.

## Casas dos números refeita: Pyri anda de casa em casa (03/12/2026, sw v29)
- **`ROT.posicional4` (47382), 10 passos**, com a regra escrita no alto de cada passo e o material dourado **junto com os números**: (1) as casas e os algarismos entram; (2–6) **o Pyri anda devagar da casa das unidades para a esquerda**, uma casa por passo: o algarismo é destacado, as peças entram na casa (2 cubinhos, 8 barras, 3 placas, 7 cubos, 4 blocos grandes) e o valor aparece embaixo (2, 80, 300, 7000, 40000); (7) valor da posição: 4 × 10000 = 40000 e 7 × 1000 = 7000 (mais à esquerda, maior o valor); (8) os valores voam para uma linha e somam: 47382 = 40000 + 7000 + 300 + 80 + 2; (9) troca 10 → 1 (10 cubinhos viram 1 barra); (10) resumo com 3 etiquetas.
- Arquivos: `js/motor/explicacao4.js`, `sw.js` (v29), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ Casas dos números (10 passos; Pyri devagar, valor embaixo de cada casa, soma no fim), no celular e no computador.
- Testes: lote1 615 (7 novos falhavam antes), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 14 sabotagens: 2 escaparam (valores voando até a linha e a regra da troca); testes reforçados e repetidas, pegas.

## Comparar e ordenar refeita: Pyri compara casa por casa (03/12/2026, sw v30)
- **`ROT.comparar4` (35420 × 35240), 8 passos**, regra escrita no alto de cada passo e dourado **junto com os números**: (1) os dois números em peças e algarismos, um embaixo do outro; (2–4) **o Pyri anda devagar da esquerda para a direita**, uma casa por passo: casas iguais são riscadas ("passamos para a próxima casa", "ainda não dá para decidir") até a **primeira casa diferente** (centenas, 4 > 2), que é circulada; (5) o sinal voa entre os números: 35420 > 35240 ("a primeira casa diferente decide"); (6) segundo exemplo só com números, 4087 < 4807; (7) ordenar três números (35420, 34980, 35240) que voam para 34980 < 35240 < 35420 com as etiquetas menor, do meio e maior; (8) resumo com 3 etiquetas.
- Arquivos: `js/motor/explicacao4.js`, `sw.js` (v30), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ Comparar e ordenar (8 passos), no celular e no computador.
- Testes: lote1 621 (8 novos falhavam antes), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0. 12 sabotagens (uma por vez): todas pegas de primeira.

## v31 — Somar (fase 3) no formato didático
- `ROT.somaN` (js/motor/explicacao4.js) refeito com 4 829 + 3 476 em 9 passos: regra escrita no alto (“Some da direita para a esquerda”), Pyri andando devagar da direita para a esquerda (unidades → dezenas → centenas → unidades de milhar), uma coluna por passo; nas unidades a soma (9 + 6 = 15, “não cabe numa casa só”) e a troca (10 cubinhos = 1 barra, escreve 5 e vai 1) são passos separados; o vai-um aparece em cima; resultado lido da esquerda para a direita; conta inversa (8305 − 3476 = 4829, “subtrair desfaz somar”) e resumo com 3 etiquetas.
- Cena com faixa superior (regra + Pyri) e a conta/casas numa caixa interna deslocada 70 px.
- css/novo.css: `.pm-inv`. sw.js → pokemath-v31.
- Testes: teste_lote1 624, teste_nuvem 199 (teste do sw atualizado), demais iguais. Sabotagens: 14, todas pegas.

## v32 — Subtrair (fase 4) no formato didático
- `ROT.subN` (js/motor/explicacao4.js) refeito com 5 003 − 1 468 em 12 passos: regra no alto ("Subtraia da direita para a esquerda"); Pyri anda devagar da direita para a esquerda; unidades "3 − 8: não dá", um passo para cada zero que não tem de onde emprestar (dezenas, centenas), empréstimo nas unidades de milhar (5 vira 4, zeros viram 9, unidades ficam com 13), depois 13 − 8 = 5, 9 − 6 = 3, 9 − 4 = 5, 4 − 1 = 3; resultado 3535 lido da esquerda para a direita; conferência 3535 + 1468 = 5003 ("somar desfaz subtrair"); resumo com 3 etiquetas.
- sw.js → pokemath-v32. Os testes de versão do sw (9 verificações antigas em teste_lote1) foram atualizados para v32; os testes novos do Somar/Subtrair agora também exigem a figura do Pyri, a posição inicial e a fala "não cabe numa casa só".
- Testes: teste_lote1 630, demais iguais. Sabotagens: 16 (subtração) + 4 reforçadas (soma/subtração), todas pegas.

## v33 — Multiplicar (fase 8) no formato didático
- `ROT.multN` (js/motor/explicacao4b.js) refeito com 236 × 4 em 10 passos: (1) multiplicar é somar grupos iguais (4 grupos de 3, 3 + 3 + 3 + 3 = 12, Pyri conta grupo a grupo); (2) quebrar 236 em 200 + 30 + 6; (3) montar a caixa; (4–6) unidades, dezenas, centenas — o Pyri anda devagar da direita para a esquerda e cada célula se enche (24, 120, 800) com o porquê na fala; (7) juntar 800 + 120 + 24 = 944; (8) ler 944 da esquerda para a direita com o Pyri; (9) conferir 944 ÷ 4 = 236 ("dividir desfaz multiplicar"); (10) resumo com 3 etiquetas. Regra escrita no alto em todos os passos. Sem material dourado (não há valor posicional a mostrar).
- Cena: faixa superior (regra + Pyri) e caixa interna deslocada 70 px. css/novo.css: `.pm-grp`. sw.js → pokemath-v33.
- Testes: teste_lote1 635 (rodado inteiro depois de subir a versão), demais iguais. Sabotagens: 16, 15 pegas; a M5 (Pyri começa 50 px mais baixo) é equivalente — o primeiro movimento já o coloca na altura certa.

## v34 — Propriedades da multiplicação (fase 9) no formato didático
- `ROT.propmult4` (js/motor/explicacao4b.js) refeito com 7 × 12 em 12 passos, com a regra no alto em todos e o Pyri andando devagar sobre as maçãs: (1) fileiras iguais, o Pyri conta uma fileira; (2) comutativa (as maçãs giram); (3) × 1; (4) × 0 (Pyri olha o vazio); (5) associativa, 1º jeito (2 × 5) × 7 = 10 × 7; (6) 2º jeito 2 × (5 × 7) = 2 × 35; (7) distributiva: o corte 12 = 10 + 2; (8) parte da esquerda 7 × 10 = 70 (acende; a outra apaga); (9) parte da direita 7 × 2 = 14; (10) juntar 70 + 14 = 84; (11) valor desconhecido ☐ × 7 = 84 → 84 ÷ 7 = 12; (12) resumo com 3 etiquetas.
- css/novo.css: `.pm-fr.pm-hl2` (brilho) e `.pm-fr.pm-dim` (apagada). sw.js → pokemath-v34.
- Testes: teste_lote1 639 (rodado inteiro depois de subir a versão), demais iguais. Sabotagens: 16, todas pegas.

## v35 — Lote C do 4º ano: fases 10 a 13 (Dividir, Multiplicar e dividir, Massa e capacidade, Tempo e temperatura)
- **4 fases novas jogáveis** (ordem 10–13, bronze/prata/ouro, com tópicos, resumo, macete, gerador e explicação do Pyri). O 4º ano passa a ter **13 pedras jogáveis + 10 "em breve"** (Frações … Acaso e possibilidades) e **37 macetes** (+ dividir4, multdiv4, massacap4, tempotemp4). A zona continua com 23 pontos.
- **Geradores (`js/motor/geradores4c.js`)**: `divisao4` (divisor de 1 algarismo, dividendo até 4 algarismos; bronze só exatas; prata com resto, quociente e caixas; ouro com 2 passos, dividendo, sobra e viagens), `multdiv4` (inversas, **calculadora desenhada**: visor, tecla quebrada, estimar e conferir; expressões com as 4 operações), `massacap4` (t, kg, g, mg, L e mL: converter, juntar partes, frasco e balança desenhados), `tempotemp4` (h, min e s; semanas, dias e anos; duração; relógio; **termômetro** em °C positivos). Toda questão traz `calc`, que os testes recalculam; as dicas não trazem números.
- **Desenhos novos** (`js/motor/trilha.js` + `css/novo.css`): `calc` (calculadora, teclas, tecla quebrada com X vermelho), `termometro` (mercúrio sobe com a temperatura), `frasco` (líquido) e `balanca` (ponteiro).
- **Explicações do Pyri já no formato didático** (`js/motor/explicacao4c.js`): `divN` 156 ÷ 4 em 10 passos (junta/baixa o algarismo, quanto cabe, quanto sobra e a prova quociente × divisor + resto), `multdiv4` 24 × 15 em 10 passos (inversas, estimar, o Pyri aperta as teclas da calculadora, compara o visor, confere pela inversa, ordem das contas), `massacap4` 2 kg e 300 g em 7 passos e `tempo4` 2 h 15 min em 8 passos (com calendário, duração de um filme e termômetro subindo de 22 para 27 °C). Regra no alto, uma ideia por passo, Pyri devagar, resumo com 3 ideias.
- **Erros de gerador que os testes novos acharam e que eu corrigi antes de entregar:** (1) "dois passos" da divisão podia dar resposta quebrada (25,5); (2) "meio quilo" tinha o cálculo errado (1 000 000/2); (3) "ovos que sobram" usava divisor de 2 algarismos; (4) "meses em N anos" não avisava que 1 ano = 12 meses.
- Arquivos: `js/motor/geradores4c.js`, `js/motor/explicacao4c.js` (novos), `js/motor/trilha.js`, `css/novo.css`, `js/conteudo/ano4.js`, `js/conteudo/macetes4.js`, `index.html`, `sw.js` (v35, com os 2 arquivos novos), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ a trilha mostra 13 pedras e 10 cadeados; abrir cada uma das 4 fases (Pyri me explica, depois bronze/prata/ouro): Dividir (conta passo a passo), Multiplicar e dividir (calculadora e tecla quebrada), Massa e capacidade (frasco e balança), Tempo e temperatura (termômetro e relógio). A lâmpada 💡 abre o macete da fase.
- Testes: teste_lote1 670 (o novo conjunto tinha 53 falhas rodando contra a v34), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0 (lote1 rodado inteiro depois de subir a versão).
- Sabotagens: 29 (uma por vez, em cópias descartadas), todas pegas (resultados em loteC_v35_sabotagens.txt).

## v36 — Trilha no estilo "mapa de aventura" (referência: mapa do Angry Birds 2), com o habitat de cada lendário
Decisões da Joyce ("Okay" ao plano, com os padrões recomendados): rolagem vertical; cenários = as ilustrações dela (vulcão e Mar Profundo), e os prompts para os outros anos estão no Projeto; o 3º ano troca as tábuas por pedestais redondos; o JOGAR! abre direto o próximo nível que falta.
- **Pedestais do habitat** (`botao:"pedestal"` em `js/conteudo/zonas.js`, com `tema` por zona): 3º ano rocha vulcânica com borda de lava; 4º ano coral e concha. Cada pedestal mostra o símbolo, o **número da fase** e **3 medalhas** (Bronze, Prata, Ouro) que acendem quando o nível é concluído; o Ouro vazio mostra a Pokébola (o prêmio do Ouro).
- **Caminho brilhante** (SVG atrás dos pedestais): curva suave passando por todas as fases; a parte já feita, até a fase atual, brilha.
- **Fase atual**: o Pyri (ou o companheiro) fica em cima dela, pulando; ao lado, o **marcador** Bronze/Prata/Ouro com o próximo nível piscando; do outro lado, a **carta do macete 💡** (abre o macete da fase). A fase atual é a 1ª não completa do ano escolar da criança.
- **Névoa** sobre as fases "em breve"; **Pokémon de enfeite** do habitat (Slugma e Magby no vulcão; Wingull e Mantine no mar — só enfeite, precisam de internet para aparecer); **lendário flutuando** no fim da zona (o Pyron agora aparece com a silhueta do Pyri, não mais como um círculo preto).
- **Topo** da trilha com a ofensiva 🔥 e as moedas 🪙; **botão JOGAR!** grande, fixo à esquerda acima do menu (o "Pyri, me explica" continua à direita). Regras de bloqueio e de tentativas continuam em `abrirNivel`.
- "Reduzir movimento" desliga todas as animações novas. Zonas 5–9 (ainda sem fases) e a tábua da lista de reserva continuam como estavam.
- Arquivos: `js/ui/trilha_visual.js`, `css/trilha.css`, `js/conteudo/zonas.js`, `sw.js` (v36), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): aba Fases no celular, com ano escolar 3 e 4 — Pyri em cima da fase atual, medalhas nos pedestais, caminho brilhando, névoa nas "em breve", carta 💡, botão JOGAR! (abre o nível que falta), toque no pedestal abre Bronze/Prata/Ouro.
- O menu de baixo agora fica sempre por cima do mapa (antes, pedestais e enfeites podiam aparecer por cima dele ao rolar).
- Testes: teste_lote1 688 (o conjunto novo tinha 38 falhas rodando contra a v35; os testes antigos das tábuas e pedras viraram testes de pedestal), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0.
- Sabotagens: 23 (uma por vez, em cópias descartadas), todas pegas (resultados em trilha_mapa_v36_sabotagens.txt).

## v37 — Conta armada passo a passo, com o número da vez colorido (Dividir e Multiplicar do 4º ano)
Pedido da Joyce (11/12): explicar as contas mais complicadas montando a conta, com o número ficando colorido a cada passo (exemplo dela: 24 ÷ 3 na chave, "Não dá, pois o 2 é menor que o 3" → "Agora sim, 24 é maior que o 3"), "quanto mais explicativo e mostrando macetes, melhor".
- **Cores iguais nas duas contas:** vermelho = o que estamos usando agora; azul = o que acabou de ser escrito; cinza = o que já foi usado.
- **Dividir (`ROT.divN`, 156 ÷ 4, 14 passos):** monta a conta na chave; **macete da tabuada do 4 ao lado**; "Não dá, pois o 1 é menor que o 4" (1 vermelho); "Agora sim, 15 é maior que 4" (15 vermelho); quantas vezes cabe pela tabuada (4 × 3 = 12 acende azul, 4 × 4 = 16 vermelho e riscado) e o 3 aparece embaixo da chave; multiplica (12 com o sinal de menos); subtrai (sobra 3, menor que o divisor); baixa o 6 com seta (36); 36 ÷ 4 = 9; 36 − 36 = 0; quociente 39 brilhando; **macete da prova real** 39 × 4 = 156; resumo com 3 macetes. Funciona para qualquer divisão do gerador (zero no meio, resto, 4 algarismos).
- **Multiplicar (`ROT.multN`, 236 × 4, 9 passos):** grupos iguais; **macete de estimar** (236 está entre 200 e 300 → o resultado fica entre 800 e 1200); conta em pé com C D U em cima ("unidade embaixo de unidade"); unidades 4 × 6 = 24 (escreve 4, o "vai 2" sobe azul); dezenas 4 × 3 + 2 = 14 (o 2 que subiu fica vermelho); centenas 4 × 2 + 1 = 9; resultado 944 confere com a estimativa; conferência 944 ÷ 4 = 236; resumo. O multN antigo (caixa de áreas) saiu de `explicacao4b.js`; o novo mora em `explicacao4c.js`.
- 3º ano (3 × 4 e 12 ÷ 3) continua com figuras.
- Arquivos: `js/motor/explicacao4c.js`, `js/motor/explicacao4b.js`, `css/novo.css`, `sw.js` (v37), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ Dividir ▸ 📖 (14 passos) e Multiplicar ▸ 📖 (9 passos), no celular; usar "Anterior/Próximo" para ver que a conta continua montada.
- Testes: teste_lote1 693 (o conjunto novo tinha 26 falhas rodando contra a v36; os testes antigos da caixa de áreas e da divisão em etiquetas foram trocados pelos da conta armada), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0.
- Sabotagens: 20 (uma por vez). 18 pegas de primeira; a A9 (prova real sem o resto) escapou porque 156 ÷ 4 não tem resto → teste novo com 157 ÷ 4 e repetida: pega; a A11 tinha o padrão errado → corrigida e repetida: pega. Resultado: 20 de 20 pegas.

## v38 — × e ÷ na ordem em que aparecem + quadro de transformação de massa e capacidade
Pedido da Joyce (11/12): deixar claro que × e ÷ são resolvidos na ordem em que aparecem; mostrar a tabela de transformação de massa e capacidade e por que a frase do comprimento funciona para elas.
- **Multiplicar e dividir (`ROT.multdiv4`, 12 passos):** depois de "a divisão desfaz a multiplicação", 4 passos novos com a conta colorida: (1) "desfazer não é pular": × e ÷ têm a mesma força, na ordem em que aparecem — 24 ÷ 4 vermelho vira 6 azul; (2) 6 × 2 = 12, com o jeito errado riscado: 24 ÷ (4 × 2) = 24 ÷ 8 = 3 ✗; (3) 10 + 6 × 5 − 8 ÷ 2: primeiro 6 × 5, depois 8 ÷ 2, na ordem; (4) + e − também na ordem: 10 + 30 − 4 = 36 e 10 − 4 + 3 = 9. Resumo novo.
- **Gerador `multdiv4` (Ouro):** questão nova do tipo 24 ÷ 4 × 2 (resposta pela ordem em que aparecem; o erro explica que fazer o × antes dá errado). Dica e macete dizem "na ordem em que aparecem".
- **Massa e capacidade (`ROT.massacap4`, 11 passos):** a frase Katia Herdou DA Mãe Dois Cachorrinhos Muito Mansinhos em cima do quadro; por que ela serve (cada letra é o começo do nome — quilo, hecto, deca, meio, deci, centi, mili — e só muda a unidade do meio: m, g ou L; as três linhas km…mm, kg…mg, kL…mL alinhadas); quilo = 1000 nas três; quadro da massa com × 10 → e ← ÷ 10; o Pyri anda 3 casas de kg até g (× 1000) e volta de g até kg (÷ 1000); 2000 + 300 = 2300 g; tonelada fora do quadro (1 t = 1000 kg); quadro da capacidade de L até mL; resumo.
- **Macete `massacap4`:** mostra os dois quadros (frase, prefixos e unidades, com a unidade do meio em destaque) e explica por que a frase serve (`quadros` em macetes4.js, desenhados por `quadrosMacete` em js/ui/macetes.js).
- Arquivos: `js/motor/explicacao4c.js`, `js/motor/geradores4c.js`, `js/conteudo/macetes4.js`, `js/ui/macetes.js`, `css/novo.css`, `css/trilha.css`, `sw.js` (v38), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ Multiplicar e dividir ▸ 📖 (passos 8 a 12) e o Ouro (contas tipo 24 ÷ 4 × 2); Massa e capacidade ▸ 📖 (11 passos) e a lâmpada 💡 (os dois quadros).
- Testes: teste_lote1 704 (o conjunto novo tinha 27 falhas rodando contra a v37), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0.
- Sabotagens: 19 (uma por vez). 15 pegas de primeira; O8 (dica sem a ordem) e Q8 (tonelada errada no desenho) escaparam → testes reforçados e repetidas: pegas; O9 e Q9 não rodaram por um erro no meu script de sabotagem (variável com o mesmo nome) → corrigido e repetidas: pegas. Resultado: 19 de 19 pegas.

## v39 — Lote D do 4º ano: fases 14 e 15 (Frações e Fração de uma quantidade)
Plano aprovado pela Joyce ("pode"), com o pedido dela: explicar que a parte de baixo representa o todo, com a pizza inteira, depois repartida e o Pyri comendo um pedaço. Decisões: fração em pé nas respostas (escolher/ligar) e duas caixinhas para digitar; equivalentes só como ideia; denominadores de 2 a 10; as 2 fases juntas.
- **4º ano:** 15 fases jogáveis + 8 "em breve" (Retas e ângulos … Acaso e possibilidades); **39 macetes** (+ fracoes4, fracq4).
- **Geradores (`js/motor/geradores4d.js`):** `fracoes4` — bronze: fração pintada na pizza/barra, em quantas partes iguais, número de baixo (o todo) e de cima, o Pyri comeu…, escrever "três quartos" com números; prata: fração na reta de 0 a 1, maior/menor com o mesmo de baixo ou o mesmo de cima, quanto sobrou; ouro: quem comeu mais, quanto falta para o inteiro, qual fica no meio, o que sobrou depois de dois comerem; ligar nome ↔ fração. `fracq4` — bronze: 1/2, 1/3, 1/4 de uma quantidade com os grupos desenhados e metade; prata: n/d de t (t ÷ d × n); ouro: quanto sobrou, caminho de volta (1/d de um número é k; n/d de um número é m), meninos e meninas.
- **Respostas-fração:** guardadas como n × 100 + d (3/4 → 304); na tela aparecem em pé (`fracHtml`), e digitar/completar mostram duas caixinhas (em cima as partes pegas, embaixo o todo). A dica de moedas diz "escreva a fração…" (não fala de algarismos).
- **Desenhos (`js/motor/trilha.js`):** pizza (fatias iguais, pintadas, comidas pontilhadas; ou desiguais com X), barra de chocolate, reta de 0 a 1, grupos.
- **Explicações (`js/motor/explicacao4d.js`):** `frac4` 3/4, 12 passos — pizza INTEIRA = o todo (traço vazio); partes iguais (desiguais ✗); repartida em 4 → o 4 vai embaixo em vermelho ("o número de baixo mostra o todo"); 4/4 = 1 inteiro; **nham!** o Pyri come 1 pedaço (fatia voa até ele e fica pontilhada) → o 1 em cima, azul: comeu 1/4; sobraram 3/4, o de baixo continua 4 porque o todo não mudou; leitura com macete (meio, terço… décimo, avos); reta numérica; comparar (mesmo de baixo; mesmo de cima — "pizza dividida para mais gente, pedaço menor"); 1/2 = 2/4; resumo. `fracq4` 3/4 de 20, 8 passos — o de baixo reparte o todo em 4 grupos; 20 ÷ 4 = 5; pega 3 grupos, 5 × 3 = 15; 20 ÷ 4 × 3 na ordem em que aparecem; macete "o de baixo divide, o de cima multiplica"; confere 15 + 5 = 20; caminho de volta 5 × 4 = 20; resumo.
- **Macetes:** fracoes4 (o de baixo representa o todo, com a pizza desenhada) e fracq4 (divide pelo de baixo, multiplica pelo de cima). A prática dos macetes mostra as frações em pé.
- Arquivos: `js/motor/geradores4d.js`, `js/motor/explicacao4d.js` (novos), `js/motor/trilha.js`, `js/ui/macetes.js`, `css/novo.css`, `js/conteudo/ano4.js`, `js/conteudo/macetes4.js`, `index.html`, `sw.js` (v39), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ trilha com 15 pedestais e 8 na névoa; Frações ▸ 📖 (12 passos: pizza inteira, repartida, Pyri comendo) e bronze/prata/ouro (frações em pé; digitar com as duas caixinhas); Fração de uma quantidade ▸ 📖 (8 passos) e os 3 níveis; as lâmpadas 💡.
- Testes: teste_lote1 722 (o conjunto novo tinha 31 falhas rodando contra a v38), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0.
- Sabotagens: 22 (uma por vez, em cópias descartadas), todas pegas de primeira.

## v40 — Lote E do 4º ano: fases 16 a 19 (Retas e ângulos, Figuras planas, Sólidos geométricos, Localização e simetria)
Plano aprovado pela Joyce ("okay"), com os padrões recomendados: ângulos sem graus (reto, agudo, obtuso pelo canto do caderno); respostas que são nomes só em escolher e ligar (digitar e completar só com números); corpos redondos só no "rola ou não rola"; as 4 fases juntas.
- **4º ano:** 19 fases jogáveis + 4 "em breve" (Decimais e dinheiro, Padrões e múltiplos, Tabelas e gráficos, Acaso e possibilidades); **43 macetes** (+ retas4, figuras4, solidos4, local4).
- **Geradores e desenhos (`js/motor/geradores4e.js`):** `retas4` (segmento/reta/semirreta, paralelas/perpendiculares/concorrentes, pontas, tipo de ângulo, giros de quartos de volta, ângulos retos numa figura), `figuras4` (é polígono?, lados e vértices contados no desenho, nome pelo número de lados, triângulos pelas marquinhas, quadriláteros, pistas, total de lados), `solidos4` (rola?, nome, faces/arestas/vértices de prismas e pirâmides de base 3 a 6, prisma × pirâmide, moldes, pistas), `local4` (casa na malha A–F × 1–5, trajeto, caminho de volta, giro, casa espelhada no eixo, completar a figura simétrica, eixos de simetria). Desenhos em SVG por `svgGeo4` (linhas, pares de retas, ângulo, giro, polígonos com vértices e marcas, sólidos em perspectiva, planificações, malha com eixo e itens), chamados pelo `visEstatico` ({tipo:"geo"}).
- **Explicações (`js/motor/explicacao4e.js`, 8 passos cada):** `retas4` (segmento AB, reta e semirreta, paralelas como trilhos, perpendiculares com o canto marcado, macete "o ângulo reto é o canto do caderno", agudo × obtuso, quartos de volta); `figuras4` (polígono × não polígono, o Pyri conta os 5 lados e os 5 vértices, macete dos nomes — tri como triciclo, hexa como favo de mel, octo como o polvo —, triângulos pelas marquinhas, quadrado/retângulo, losango/trapézio); `solidos4` (rola × não rola, no cubo 6 faces, 12 arestas e 8 vértices, macete "a pirâmide termina em ponta", planificações do cubo e da pirâmide); `local4` (malha, macete "primeiro a letra, depois o número" com a estrela em C4, trajeto B2 → E2 → E4 contando 3 + 2 = 5 casas, giro, simetria e a casa gêmea do outro lado do eixo).
- **Macetes:** cada fase com desenho na lâmpada 💡.
- Arquivos: `js/motor/geradores4e.js`, `js/motor/explicacao4e.js` (novos), `js/motor/trilha.js`, `css/novo.css`, `js/conteudo/ano4.js`, `js/conteudo/macetes4.js`, `index.html`, `sw.js` (v40), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpar o cache): 4º ano ▸ trilha com 19 pedestais e 4 na névoa; as 4 fases (📖 + bronze/prata/ouro) e as lâmpadas 💡.
- Testes: teste_lote1 740 (o conjunto novo tinha 29 falhas rodando contra a v39), nuvem 199, funcoes 106, regras 25, jogo_antigo 80 — FALHARAM: 0.
- Sabotagens: 22 (uma por vez). 20 pegas de primeira; E7 (marquinha do isósceles errada) e E11 (cone deixando de rolar) escaparam → testes reforçados (as marquinhas são conferidas com o tamanho real dos lados; o 'rola?' precisa mostrar os três corpos redondos) e repetidas: pegas. Resultado: 22 de 22.

## v41 — Lote F do 4º ano: fases 20 a 23 (Decimais e dinheiro, Padrões e múltiplos, Tabelas e gráficos, Acaso e possibilidades) — o 4º ano fica completo
A Joyce aprovou o plano ("ok") com os padrões recomendados: decimais até os centésimos, digitados com vírgula; tabelas e gráficos só para ler; chance só em palavras; as 4 fases juntas.
- **4º ano completo:** 23 fases jogáveis e 0 "em breve" (sem névoa no mapa). São **47 macetes** (+ decimais4, padroes4, graficos4, acaso4).
- **Resposta decimal:** fica guardada em centésimos inteiros (0,25 → 25) com `dec`. A criança digita numa caixa só, com vírgula e sem "R$" (0,3 e 0,30 valem). É lida por `parseDin`, a mesma função do dinheiro, e a dica fala da vírgula. Em escolher, os botões mostram 0,25 etc. Dinheiro continua com `din`, em centavos.
- **Geradores (`js/motor/geradores4f.js`):**
  - `decimais4`: décimos (barra de 10), extenso, fração /10, centavos, centésimos (quadro de 100 — novo desenho `svgCent4`, `{tipo:"cent"}`), fração /100, reta de 0 a 1, comparar com a pegadinha 0,5 × 0,45 × 0,07, soma de dinheiro (com vai-um nos centavos), troco, subtração.
  - `padroes4`: par/ímpar, próximo, termo que falta, regra (+, −, ×), próximo par/ímpar, "qual é múltiplo de…", "é múltiplo?", dias, quantos múltiplos.
  - `tabgraf4`: tabela, pictograma com legenda (2, 5 ou 10), dupla entrada, colunas, barras, quantos a mais, total do dia, mais capturado. Reaproveita os desenhos do 3º ano.
  - `acaso4`: certo, possível ou impossível (urna, dado); cores; mais chance; muito e pouco provável; quantas bolinhas para empatar; combinações (roupas, sorvete, lanche); moedas, dados e roleta.
- **Explicações (`js/motor/explicacao4f.js`):**
  - `decimais4` (11 passos): barra 3/10 = 0,3; macete "a vírgula separa o inteiro das partes"; quadro 25/100 = 0,25; macete "centavo é o centésimo do real"; reta 0,7; macete "complete com zero" (0,50 > 0,45); e a **conta armada R$ 2,35 + R$ 1,80** casa por casa até R$ 4,15. Na conta: vírgula embaixo de vírgula em vermelho, depois os centésimos, os décimos com o vai-um ("10 décimos viram 1 real") e os reais, com a vírgula descendo. Cores: vermelho = da vez, azul = recém-escrito, cinza = já usado.
  - `padroes4` (8 passos): o Pyri pula 3, 7, 11, 15 com +4 aceso; próximo 19; o que falta 15; macete "o último algarismo decide"; múltiplos de 3 = tabuada; macetes de 2, 5 e 10.
  - `graficos4` (8 passos): macete "título → linha e coluna → número"; o Pyri anda pela linha do Pikachu e pela coluna da Terça até o encontro (7); pictograma 4 × 2 = 8; colunas; quantos a mais (30 − 10 = 20); total (4 + 6 + 2 = 12).
  - `acaso4` (8 passos): certo, impossível e possível na urna; 5 × 2 (muito/pouco provável); 4 × 4 (mesma chance); macete "conte todos os casos" (moeda = 2; duas moedas = 2 × 2 = 4, numa tabela).
- Arquivos: `js/motor/geradores4f.js`, `js/motor/explicacao4f.js` (novos), `js/motor/trilha.js`, `css/novo.css`, `js/conteudo/ano4.js`, `js/conteudo/macetes4.js`, `index.html`, `sw.js` (v41), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, `docs/LEIA-ME_LOTE1.md`.
- Testar (limpe o cache):
  - Abra 4º ano ▸ trilha. Devem aparecer 23 pedestais, nenhum na névoa.
  - Jogue as 4 fases novas (📖 e Bronze, Prata e Ouro) e abra as lâmpadas 💡.
  - Em Decimais, digite com vírgula (0,3 / 2,35).
- Testes:
  - teste_lote1: 759. O conjunto novo tinha 61 falhas rodando contra a v40.
  - nuvem: 199; funcoes: 106; regras: 25; jogo_antigo: 80.
  - Todos com FALHARAM: 0.
- Sabotagens: 26, uma por vez. Todas foram pegas de primeira (26 de 26).

## v42 — Ajustes do 4º ano pela verificação com o livro A Conquista Matemática 4
A Joyce pediu para conferir o conteúdo com o livro. O relatório está no projeto, em `claude/verificacao_livro4.md`. Ela aprovou com "ok" e os milésimos continuam fora, como ela decidiu antes.

**Faltas cobertas**
- **Dividir (fase 10), divisor de 2 algarismos** (livro, U5 p. 139):
  - Prata: 946 ÷ 11, quociente e resto com divisor de 11 a 25.
  - Ouro: turmas de 18 alunos e o preço de 12 mochilas.
  - A explicação agora tem as duas contas: 156 ÷ 4 e depois **864 ÷ 24**, com a tabuadinha do 24 ao lado. Ao todo são 27 passos.
- **Multiplicar (fase 8), fatores de 2 algarismos** (U4 p. 106):
  - Prata: 77 × 14 e a decomposição 41 × 15 = 41 × 10 + 41 × ___.
  - Explicação nova `multN2` com **36 × 24** em duas linhas: macete 24 = 20 + 4; 1ª linha 144 com o vai-um colorido; "o zerinho guarda a casa"; 2ª linha 720; soma 864; e confere com 864 ÷ 24 = 36. Ao todo são 18 passos (236 × 4 e depois 36 × 24).
- **Decimais maiores que 1** (U9 p. 243):
  - Bronze: "três inteiros e quatro décimos" = 3,4.
  - Prata: quadro de ordens U, d, c e "um inteiro e dois centésimos" = 1,02.
  - Ouro: quantos décimos há em 9,8 (98) e quantos centésimos há em 5,64.
  - A explicação ganhou o passo do quadro de ordens com 1,74; agora são 12 passos.
- **Linhas simples e não simples, abertas e fechadas** (U8 p. 196):
  - Desenho novo `svgGeo4` do tipo `curva` e 4 tipos de questão.
  - Passo novo na explicação de Retas e ângulos; agora são 9 passos.
- **Década e século** (U6 p. 176):
  - Bronze: décadas → anos.
  - Prata: séculos → anos e quantas décadas há em um século.
  - Ouro: "1 século e 8 décadas".

**Erros de texto corrigidos**
- "azuls" → "azuis" (e o mesmo para as outras cores no plural).
- "1 dias" → "1 dia".
- "3 triângulos, 3 quadrados" → "3 triângulos e 3 quadrados".
- "moedas juntos" → "ao mesmo tempo".
- "quantas biscoitos" → "quantos biscoitos".
- "virado para direita" → "virado para a direita".

**Macetes atualizados:** multiplicar (36 × 24), dividir (864 ÷ 24), tempo (década e século), retas (linhas simples) e decimais (quadro de ordens).

**Arquivos**
- Novo: `js/motor/explicacao4g.js` (com `multN2` e `dupla`).
- Alterados:
  - `js/motor/geradores4b.js`, `4c.js`, `4e.js` e `4f.js`;
  - `js/motor/explicacao4e.js` e `4f.js`;
  - `js/conteudo/ano4.js` e `macetes4.js`;
  - `index.html` e `sw.js` (v42);
  - `tests/teste_lote1.js` e `tests/teste_nuvem.js`;
  - este LEIA-ME.

**Testes**
- teste_lote1: 774 passaram. Contra a v41, 37 falhavam.
- As outras suítes passaram com FALHARAM: 0: nuvem 199, funções 106, regras 25, jogo antigo 80.
- Sabotagens: 17, uma por vez. 14 foram pegas de primeira. Em 3 casos reforcei o teste e repeti a sabotagem, e aí todas foram pegas (17 de 17):
  - a Prata sem divisor de 2 algarismos: agora o teste olha só a Prata;
  - a 2ª linha na casa errada: agora o teste confere a posição de cada algarismo (144, 720 e 864 alinhados);
  - a linha não simples sem desenho: agora o teste confere o traçado de cada linha.

## v43 — 5º ano: Lote 0 + Lote A (fases 1 a 4, livro A Conquista Matemática 5, U1 e U2)
A Joyce mandou o livro do 5º ano e aprovou o plano refeito pela ordem do livro (`claude/ano5_plano.md` e `claude/ano5_lote0a_plano.md`). Decisões: números até 999 999 (sem milhão); arredondar para a dezena, a centena e o milhar.
- **Lote 0:** `js/conteudo/ano5.js` com 4 fases e 20 "em breve" (24 ao todo, na ordem do livro). `js/conteudo/macetes5.js` (são 51 macetes agora). A zona Torre Arco-íris usa o degradê enquanto a imagem não chega, com o Ho-Oh no portal. Os números grandes aparecem como no livro, com espaço entre as classes (482 315), inclusive nas opções de escolher; a criança digita só os algarismos.
- **Geradores (`js/motor/geradores5a.js`):**
  - `numeros5`: valor do algarismo, soma das partes, por extenso (`porExtenso5`), CM…U, decomposição, classes, quantos inteiros, maior e menor número.
  - `arred5`: comparar, arredondar (5 ou mais sobe), ordenar, sucessor e antecessor, estimar, "qual arredonda para".
  - `somasub5`: soma até 6 algarismos, subtração pelos zeros, comutativa, 3 parcelas, problemas de 2 etapas, conferir pela inversa.
  - `expr5`: expressões com e sem parênteses, ☐, igualdade, balança, calculadora com tecla quebrada, problema.
- **Explicações (`js/motor/explicacao5a.js`):**
  - `classes5(482315)`, 9 passos: separe de 3 em 3; quadro CM DM UM | C D U; leitura; valor pela casa; decomposição; zero (305 040).
  - `arred5`, 7 passos: a primeira casa diferente; reta 48 200–48 300; "5 ou mais, sobe"; milhar e dezena; estimar.
  - `somaA` + `subA` (fase 3 = `dupla`), 18 passos: conta armada colorida até 6 algarismos; na subtração 300 000 − 128 457, o empréstimo passa pelos zeros, riscados como no caderno, com o número novo pequeno em cima.
  - `igual5`, 8 passos: balança da igualdade; parênteses; calculadora.
- Arquivos novos: `js/conteudo/ano5.js`, `js/conteudo/macetes5.js`, `js/motor/geradores5a.js`, `js/motor/explicacao5a.js`.
- Arquivos alterados: `index.html`, `sw.js` (v43), `css/novo.css` (algarismo riscado), `tests/teste_lote1.js`, `tests/teste_nuvem.js`, este LEIA-ME.
- Testar:
  - Ponha o ano escolar no 5º ano e limpe o cache.
  - Na trilha, a zona Torre Arco-íris deve mostrar 4 fases e 20 "em breve".
  - Jogue as 4 fases (📖 e Bronze, Prata e Ouro) e abra as lâmpadas.
- Testes:
  - teste_lote1: 792. Contra a v42, 45 falhavam.
  - nuvem 199, funções 106, regras 25 e jogo antigo 80.
  - Todas com FALHARAM: 0.
- Sabotagens: 20, uma por vez.
  - 16 foram pegas de primeira.
  - Uma mutação deu erro de digitação e foi refeita.
  - Uma, a da tecla quebrada, não mudava nada no código e foi refeita de verdade.
  - Em 2 casos reforcei o teste: posição das classes no quadro e o "menos de 5, fica".
  - No fim, as 20 foram pegas.

## v44 — 5º ano, Lote B (fases 5 e 6, livro A Conquista Matemática 5, U3 Geometria)
A Joyce aprovou o plano (`claude/ano5_lote_b_plano.md`) com os padrões recomendados:
- régua em cm no Bronze e em cm + mm na Prata;
- padrões de faces, arestas e vértices no Ouro;
- quadriláteros classificados pelos lados paralelos, pelos lados iguais e pelo "canto reto", sem graus.

**Fases**
- **5 · Sólidos e planificações** (`solidos5`):
  - contar faces, arestas e vértices no sólido desenhado;
  - poliedro ou corpo redondo; prisma ou pirâmide;
  - nome pela base; qual sólido a planificação forma (até cilindro e cone);
  - padrões (prisma: lados + 2 faces, 3 × lados arestas, 2 × lados vértices; pirâmide: lados + 1, 2 × lados, lados + 1);
  - "tem 24 arestas, quantos lados tem a base?";
  - palitos e bolinhas.
- **6 · Polígonos** (`poligonos5`):
  - régua nova `svgRegua5` (visual `regua5`, de 0 a 10 cm, segmento AB em mm), em cm e em mm;
  - cm + mm convertido em mm;
  - reta ou segmento; é polígono?; nome pelos lados;
  - triângulos pelas marquinhas e pelas medidas;
  - quadriláteros (nome, "Ele é um…", pegadinhas como "todo quadrado é retângulo?", pares de lados paralelos e cantos retos);
  - lados de vários polígonos juntos.
- **Restam 18 "em breve".** São 53 macetes ao todo.

**Explicações (`js/motor/explicacao5b.js`)**
- **`solidos5`**, 9 passos:
  - cubo, com a planificação e as 6 faces acesas;
  - 6 faces, 12 arestas e 8 vértices;
  - poliedro e cilindro; prisma e pirâmide;
  - "o nome vem da base";
  - tabela do macete de contar;
  - planificações do cilindro e do cone.
- **`poligonos5`**, 9 passos:
  - segmento e reta;
  - régua de 0 a 5;
  - "comece no zero" (de 2 a 7: 7 − 2 = 5);
  - 45 mm;
  - o que é polígono;
  - tri, quadri, penta, hexa, octo;
  - triângulos com marquinhas;
  - árvore dos quadriláteros: o quadrado é retângulo e losango.

**Arquivos**
- Novos: `js/motor/geradores5b.js` e `js/motor/explicacao5b.js`.
- Alterados: `js/conteudo/ano5.js`, `js/conteudo/macetes5.js`, `js/motor/trilha.js` (visual `regua5`), `css/novo.css`, `index.html`, `sw.js` (v44), `tests/teste_lote1.js`, `tests/teste_nuvem.js` e este LEIA-ME.

**Testes**
- teste_lote1: 803 passaram. Rodando os testes novos contra a v43, 42 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 20, uma por vez.
  - 19 foram pegas de primeira.
  - A da "tabela de contagem errada" escapou. Reforcei o teste para conferir a tabela inteira e repeti; aí foi pega.
  - Total: 20 de 20.

## v45 — Cenário do 5º ano: Torre Arco-íris

**O que mudou**
- A zona do 5º ano agora usa o cenário enviado pela Joyce: o caminho de pedras subindo até a torre, com o arco-íris ao fundo. A imagem entra inteira, sem corte, com aspecto 768/1376.
- Cada fase fica numa pedra com musgo, que é a imagem dela com o fundo branco tirado. Em cima da pedra ficam o ícone e o número da fase.
- Os estados são os mesmos das outras zonas:
  - disponível: brilho amarelo pulsando;
  - concluída: brilho verde;
  - refazer: laranja;
  - trancada: cinza;
  - em breve: cinza, com a nuvem por cima.
- Há 24 pontos (6 fases prontas e 18 em breve). Eles sobem em zigue-zague pelo caminho de pedras, de baixo (95,5%) até perto da torre (50%), três por fileira e sem encostar umas nas outras.
- Continuam como no 3º e no 4º ano: o caminho brilhante, o Pyri na fase atual com as 3 medalhas, a carta 💡 de macetes, o botão JOGAR! e o topo com ofensiva e moedas.
- O Ho-Oh voa devagar no céu, perto da torre e do arco-íris, no lugar do passarinho do desenho. Ele para quando "menos movimento" está ligado.
- Natu e Hoothoot enfeitam os lados do caminho.

**Arquivos**
- Novos:
  - `img/zonas/ano5.webp` (cenário);
  - `img/zonas/pedra5.webp` (pedra com fundo transparente).
- Alterados:
  - `js/conteudo/zonas.js`: zona 5 com fundo, aspecto, tema, pontos e o Ho-Oh;
  - `js/ui/trilha_visual.js`: classe `pdimg` quando o tema tem `img`, e o lendário voando (`tema.voa`);
  - `css/trilha.css`: pedra como botão e animação `pm-voa`;
  - `sw.js`: v45, com as 2 imagens no cache offline;
  - `tests/teste_lote1.js`, `tests/teste_nuvem.js` e este LEIA-ME.

**Testes**
- teste_lote1: 814 passaram, com 11 testes novos da v45. Rodando os testes novos contra a v44, 29 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 20, uma por vez. Todas foram pegas de primeira: 20 de 20.

## v46 — 5º ano, Lote C (fases 7 a 10, U4 Multiplicação e divisão)

**Decisões da Joyce ("ok" no plano)**
- Na fase 10, só parênteses, sem colchetes.
- Na fase 8, a chance aparece em palavras e como "1 em 6", sem fração. A fração entra na fase 17.

**As 4 fases**

**7. Multiplicar** (`multiplicar5`)
- Bronze: 3 algarismos × 1, com reserva; ×10, ×100 e ×1000.
- Prata: 2 algarismos × 2; dezenas redondas; problemas de grupos iguais.
- Ouro: 3 algarismos × 2; propriedades comutativa, associativa e distributiva; proporção.
- Explicação (16 passos):
  - `zeros5(37)`: no quadro de ordens, os algarismos andam de casa e o zero guarda a casa (370, 3 700, 37 000); depois 30 × 40 → 3 × 4 = 12 → 1 200;
  - em seguida, `multN2(125, 32)` em duas linhas, com o zerinho guardando a casa (4 000).

**8. Possibilidades e chance** (`possib5`)
- Bronze: árvore de possibilidades desenhada (visual novo `arvore5`).
- Prata: quadro de dupla entrada, três escolhas, números com e sem repetir, dados e moedas.
- Ouro: chance "1 em 6", "a em (a + b)", pares e ímpares no dado; urna e roleta com "mais provável", "menos provável", "certo" e "impossível".
- Explicação `possib5` (8 passos):
  - árvore galho por galho e "galhos multiplicam";
  - quadro 3 × 4, que vai se enchendo;
  - 3 × 4 × 2 = 24;
  - dado: 1 em 6 e par 3 em 6;
  - urna.

**9. Dividir** (`dividir5`)
- Bronze: divisor de 1 algarismo e quociente de 3 algarismos, exata e com resto.
- Prata: divisor de 2 algarismos, exata e com resto; problemas de grupos.
- Ouro: quociente de 3 algarismos com divisor de 2 (3 648 ÷ 24 = 152); propriedade da divisão; sobra; prova real.
- Explicação (34 passos): `divN(936, 4)` + `divN(3648, 24)` na chave, com a tabuadinha do divisor.

**10. Expressões com × e ÷** (`exprx5`)
- Bronze: as 4 operações sem parênteses, com × e ÷ na ordem em que aparecem.
- Prata: com parênteses.
- Ouro: expressões maiores; calculadora (tecla que falta, visor, conferir pela inversa).
- Explicação `exprx5` (8 passos):
  - a pirâmide das operações;
  - as expressões reescritas linha por linha, com a conta da vez em vermelho e o resultado em azul;
  - 48 ÷ 6 × 2 = 16;
  - 24 × ☐ = 96, resolvido pela operação inversa.

**Outras mudanças**
- No 5º ano, os números grandes aparecem com espaço também nas contas armadas: `divN` e `multN2` ganharam o parâmetro `sep`. No 4º ano, nada mudou.
- 4 macetes novos, num total de 57: "Zero passeia para o fim", "Galhos multiplicam", "Quantas vezes cabe?" e "Pirâmide das operações".
- Restam 14 fases "em breve".

**Arquivos**
- Novos:
  - `js/motor/geradores5c.js`
  - `js/motor/explicacao5c.js`
- Alterados:
  - `js/conteudo/ano5.js`
  - `js/conteudo/macetes5.js`
  - `js/motor/trilha.js` (visual `arvore5`)
  - `js/motor/explicacao4c.js` (`divN` com `sep`)
  - `js/motor/explicacao4g.js` (`multN2` com `sep`)
  - `index.html`
  - `sw.js` (v46)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME
- `js/motor/geradores5a.js`: correção de um erro raro do 5º ano. Em "Arredondar e comparar" (Bronze), o número vizinho às vezes passava de 999 999. Ganhou um teste com 3 000 questões.

**Testes**
- teste_lote1: 830 passaram (16 testes novos). Rodando os testes novos contra a v45, 51 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 27, uma por vez.
  - 26 foram pegas de primeira.
  - A do "quadro com 6 sabores apertados" escapou. Reforcei o teste para exigir no máximo 5 colunas com nomes curtos, porque precisam caber no celular, e repeti; aí foi pega.
  - Total: 27 de 27.

## v47 — 5º ano, Lote D (fases 11 a 14, U5 Números e medidas)

**Decisões da Joyce ("ok" no plano)**
- Só números inteiros nas medidas; a vírgula fica para as fases 21 a 23.
- Volume no Ouro como comprimento × largura × altura, explicado como "camada × camadas".
- Temperatura só acima de zero.

**As 4 fases**

**11. Comprimento** (`comprimento5`)
- Bronze: unidade certa para cada objeto; m ↔ cm e cm ↔ mm.
- Prata: km ↔ m, m ↔ mm e comparar.
- Ouro: medidas misturadas, trechos e quanto falta.
- Explicação `compr5(2, 350)` (9 passos):
  - a frase sobre o quadro km … mm;
  - o Pyri anda casa por casa: m → cm (2 casas), cm → mm, km → m (3 casas);
  - 2 km e 350 m = 2 350 m;
  - m → km para a esquerda;
  - 3 m > 280 cm.

**12. Área e perímetro** (`area5`)
- Bronze: malha (área, perímetro e figura em L) e soma dos lados.
- Prata: retângulo, quadrado e piso em m².
- Ouro: L por medidas, lado que falta (pela área ou pelo perímetro) e mesma área.
- Explicação `area5(6, 4)` (8 passos):
  - os 4 lados acendem um por um;
  - as fileiras se pintam (4 × 6 = 24 cm²);
  - cm × cm²;
  - 6 × 4 e 12 × 2;
  - L = 12 + 4;
  - 36 ÷ 4 = 9.

**13. Volume** (`volume5`)
- Bronze: camada ou parede, sem cubinhos escondidos (visual novo `cubos5`).
- Prata: blocos com camadas.
- Ouro: caixas em cm³, altura que falta e comparar volumes.
- Explicação `volume5(3, 2, 4)` (7 passos):
  - 1 cm³;
  - a 1ª camada;
  - as camadas subindo;
  - 6 × 4 = 24 e 3 × 2 × 4 = 24 cm³;
  - outra caixa com o mesmo volume.

**14. Capacidade, massa, tempo e temperatura** (`medidas5`)
- Bronze: L ↔ mL, g ↔ kg e h ↔ min.
- Prata: t ↔ kg, min → s, duração e termômetro.
- Ouro: medidas misturadas, garrafas, horário de término (60 min viram 1 h) e subiu/desceu.
- Explicação (16 passos): `massacap4(2, 300, sep)`, o quadro da massa e da capacidade do 4º ano agora com 1 000 e 2 300 com espaço, mais `tempo5`:
  - 60 em 60;
  - 3 h = 180 min;
  - 150 min = 2 h 30 min;
  - 14 h 20 min + 1 h 50 min = 16 h 10 min;
  - termômetro 15 → 30 °C.

**Outras mudanças**
- 4 macetes novos, num total de 61: "Cada casa, × 10", "Linhas × colunas", "Camada × camadas" e "60 minutos viram 1 hora".
- Restam 10 fases "em breve".

**Arquivos**
- Novos:
  - `js/motor/geradores5d.js`
  - `js/motor/explicacao5d.js`
- Alterados:
  - `js/conteudo/ano5.js`
  - `js/conteudo/macetes5.js`
  - `js/motor/trilha.js` (visual `cubos5`)
  - `js/motor/explicacao4c.js` (`massacap4` com `sep`; o 4º ano não muda)
  - `css/novo.css`
  - `index.html`
  - `sw.js` (v47)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 846 passaram (16 testes novos). Rodando os testes novos contra a v46, 54 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 28, uma por vez.
  - 27 foram pegas de primeira.
  - A do "macete sem a frase" escapou. Reforcei o teste para conferir a frase no título do quadro do desenho, e repeti; aí foi pega.
  - Total: 28 de 28.

## v48 — 5º ano, Lote E (fases 15 a 17, U6 Frações)

**Decisões da Joyce ("ok" no plano)**
- Número misto só em escolher e em "complete": falta o inteiro (numa caixinha) ou a fração (nas duas caixinhas).
- A chance em fração aceita também a simplificada: a questão tem `aceita` e o erro mostra as duas formas (3/6 = 1/2).
- Porcentagem só com 10%, 25%, 50%, 75% e 100%, de quantidades redondas.

**As 3 fases**

**15. Ideias de fração** (`fracoes5`)
- Bronze:
  - parte pintada na pizza ou na barra;
  - escrever e ler frações, com avos de 11 em diante;
  - comparar com o inteiro;
  - quantos quintos formam 2 inteiros.
- Prata:
  - própria, imprópria e aparente;
  - aparente em inteiros;
  - fração de quantidade;
  - pizzas com fração imprópria (visual novo `pizzas5`).
- Ouro:
  - número misto → imprópria;
  - imprópria → número misto (escolher);
  - "complete" com o inteiro ou com a fração;
  - qual é a maior.
- Explicação `fracideia5` (9 passos):
  - "o de baixo divide, o de cima pega" com 3/4;
  - leitura com avos;
  - < 1, = 1, > 1;
  - própria, imprópria e aparente;
  - 7/3 nas pizzas;
  - 2 × 3 + 1 = 7;
  - 3/4 de 20;
  - comparar.

**16. Frações equivalentes** (`equiv5`)
- Bronze: barras (visual novo `barras5`) e qual é equivalente.
- Prata: ?/D, multiplicar em cima e embaixo, com o denominador dado.
- Ouro: simplificar até a irredutível, qual é irredutível, comparar com denominadores diferentes e dividir.
- Explicação `equiv5` (7 passos):
  - 1/2 = 2/4 = 4/8;
  - × 2 em cima e embaixo;
  - 2/3 = 8/12;
  - 12/18 → 6/9 → 2/3;
  - irredutível;
  - 8/12 < 9/12.

**17. Probabilidade e porcentagem** (`porcent5`)
- Bronze: chance em fração no dado e na urna.
- Prata: quadro de 100 e % ↔ fração.
- Ouro: % de quantidade, desconto, alunos e urna de 3 cores.
- Explicação `porcent5` (9 passos):
  - 1/6;
  - 3/8 e 5/8;
  - 3/6 = 1/2;
  - 25% no quadro;
  - os 5 macetes;
  - 25% e 75% de 80;
  - desconto de 10% em R$ 120.

**Outras mudanças**
- `js/motor/trilha.js`:
  - `responderFase` também aceita as respostas da lista `aceita`;
  - visuais `pizzas5` e `barras5`.
- 3 macetes novos, num total de 64: "O de baixo divide, o de cima pega", "O que faz em cima, faz embaixo" e "50% é metade, 25% é metade da metade".
- Restam 7 fases "em breve".

**Arquivos**
- Novos:
  - `js/motor/geradores5e.js`
  - `js/motor/explicacao5e.js`
- Alterados:
  - `js/conteudo/ano5.js`
  - `js/conteudo/macetes5.js`
  - `js/motor/trilha.js`
  - `css/novo.css`
  - `index.html`
  - `sw.js` (v48)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 860 passaram (14 testes novos). Rodando os testes novos contra a v47, 55 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 27, uma por vez.
  - A "unitária também certa" escapou: 1/d podia ter duas respostas certas, "própria" e "unitária". Reforcei o teste para não aceitar duas opções certas e repeti; aí foi pega.
  - Uma mutação mal escrita quebrava o próprio código. Troquei por "fração de quantidade sem multiplicar"; foi pega.
  - Total: 27 de 27.

## v49 — 5º ano, Lote F (fases 18 a 20, U7 Mais sobre Geometria)

**Decisões da Joyce ("ok" no plano)**
- Transferidor de 10° em 10°.
- O par ordenado (3, 2) aparece só em escolher (código x × 10 + y, rótulo "(3, 2)"). Ao digitar, a criança responde uma coordenada por vez.
- Área da ampliação só no Ouro, contando os quadradinhos.

**As 3 fases**

**18. Ângulos** (`angulos5`)
- Bronze:
  - nome do ângulo desenhado (visual novo `ang5`, que mostra até o raso);
  - graus do reto, do raso e da volta;
  - quantos retos tem cada figura.
- Prata: ler o transferidor (visual novo `transf5`) e o nome pelos graus.
- Ouro: triângulos retângulo, acutângulo e obtusângulo; quanto falta para 90° ou 180°; o relógio (30° por hora).
- Explicação `angulos5` (8 passos):
  - o canto do caderno (90°);
  - agudo 40° e obtuso 130°;
  - raso 180°;
  - transferidor 50° e 120°;
  - os triângulos;
  - 90 − 35 = 55°.

**19. Ampliar e reduzir** (`ampl5`)
- Bronze: qual é o dobro ou a metade (visual novo `figs5`, todas as figuras com o mesmo quadradinho) e a medida dos lados.
- Prata: lados × k ou ÷ 2 e os ângulos que não mudam.
- Ouro: perímetro × k, área × 4 na malha e qual NÃO tem a mesma forma.
- Explicação `ampl5` (8 passos):
  - 3 × 2 → 6 × 4;
  - lados × 2 e ângulos iguais;
  - 6 × 2 não é ampliação;
  - a redução;
  - perímetro 10 → 20;
  - área 6 → 24.

**20. Plano cartesiano e trajetos** (`plano5`)
- Bronze: casa da malha (como no 4º ano), passos das setas e a mesma linha.
- Prata: par ordenado do objeto (visual novo `plano5`), com o par trocado sempre entre as opções; coordenada x ou y; objeto no ponto.
- Ouro: ponto de chegada, vértice que falta do retângulo e ida e volta.
- Explicação `plano5` (7 passos):
  - os eixos x e y;
  - (3, 2): primeiro no chão, depois sobe;
  - (3, 2) × (2, 3);
  - trajeto (1, 1) → (4, 3);
  - 4 passos na mesma linha;
  - o quarto vértice (1, 3).

**Outras mudanças**
- 3 macetes novos, num total de 67: "O canto do caderno decide", "Todos os lados vezes o mesmo número" e "Primeiro no chão, depois sobe".
- Restam 4 fases "em breve".

**Arquivos**
- Novos:
  - `js/motor/geradores5f.js`
  - `js/motor/explicacao5f.js`
- Alterados:
  - `js/conteudo/ano5.js`
  - `js/conteudo/macetes5.js`
  - `js/motor/trilha.js` (visuais `ang5`, `transf5`, `figs5` e `plano5`)
  - `css/novo.css`
  - `index.html`
  - `sw.js` (v49)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 873 passaram (13 testes novos). Rodando os testes novos contra a v48, 57 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 27, uma por vez. Todas foram pegas: 27 de 27. A do "par ordenado invertido" estava mal escrita na primeira vez; foi refeita e pega.

---

## v50 — 5º ano, Lote G (fases 21 a 24): o 5º ano fica completo

Livro A Conquista Matemática 5: unidades 8 e 9 e as seções de Estatística. Com este lote as 24 fases do 5º ano estão prontas e não sobra nenhuma "em breve".

**Decisões da Joyce (plano aprovado)**
- Resposta com milésimos: a criança digita com vírgula, até 3 casas (2,345). 2,3, 2,30 e 2,300 valem o mesmo (também aceita ponto). Por dentro o número fica guardado em milésimos (`dec3`, função `parseDec3` em `trilha.js`); a caixinha mostra 0,000.
- Só decimal × número natural e decimal ÷ número natural.
- Gráfico de linhas e média só no Ouro.
- 4 macetes novos.

**21. Decimais até milésimos** (`decimais5`)
- Bronze: fração decimal ↔ número decimal, número por extenso e quadro de ordens U , d c m.
- Prata: valor do algarismo pela casa, quantos milésimos ao todo, decomposição (2 + 0,3 + 0,04 + 0,005) e ponto na reta de 0 a 1.
- Ouro: o maior número, zeros no fim (0,5 = 0,500, mas 0,05 é outro número) e o do meio em ordem crescente.
- Explicação `decimais5` (8 passos): décimo (3/10 = 0,3), centésimo (45/100), milésimo (125/1000), quadro de ordens com 2,345, o 4 vale 0,04, macete "iguale as casas com zeros" (0,5 = 0,50 > 0,45), zero no fim não muda o valor, resumo.

**22. Somar e subtrair decimais** (`somasubdec5`)
- Bronze: somas.
- Prata: subtrações (com empréstimo passando pelos zeros) e troco em reais.
- Ouro: duas operações, compras com troco e metro + centímetro.
- Explicação em dupla com a conta armada nova `armDec5`, montada como no caderno e colorida passo a passo (vermelho = da vez, azul = recém-escrito, cinza = já usado):
  - 2,75 + 1,48 = 4,23 (sobe 1 duas vezes);
  - 5 − 2,75: primeiro completa com zeros (5,00), depois o empréstimo passa pelos zeros (4 9 10) e dá 2,25;
  - a vírgula desce no mesmo lugar e a conta é conferida pela operação inversa.

**23. Multiplicar e dividir decimais** (`multdivdec5`)
- Bronze: × e ÷ por 10, 100 e 1 000 (a vírgula anda).
- Prata: decimal × número natural, decimal ÷ número natural e medidas (m↔cm, g→kg, L→mL, km→m).
- Ouro: porcentagem (10%, 25%, 50%), preço × quantidade e partilha desigual.
- Explicação `multdec5` (8 passos): 2,35 × 10, × 100 e × 1 000; ÷ anda para a esquerda; 2,35 × 3 = 7,05 (faz sem a vírgula e conta as casas); 7,5 ÷ 3 = 2,5; medidas; 10% de 45 e partilha; resumo.

**24. Tabelas e gráficos** (`graficos5`, área Estatística)
- Bronze: tabela, pictograma e o mais capturado.
- Prata: tabela de dupla entrada, total de uma coluna e diferença no gráfico de colunas ou barras.
- Ouro: gráfico de linhas (visual novo `linhas5`: valor do dia e quanto subiu ou desceu), média e qual o melhor gráfico.
- Explicação `graficos5` (7 passos): título, eixos e legenda; diferença 25 − 10; pictograma (cada ícone vale 2); dupla entrada; gráfico de linhas 22 °C → 28 °C; média 24 ÷ 3 = 8; resumo.

**Outras mudanças**
- 4 macetes novos, num total de 71: "Iguale as casas com zeros", "Vírgula embaixo de vírgula", "A vírgula anda" e "Título, eixos, legenda".
- `EM_BREVE[5]` ficou vazio: a Torre Arco-íris mostra as 24 pedras.

**Arquivos**
- Novos:
  - `js/motor/geradores5g.js`
  - `js/motor/explicacao5g.js`
- Alterados:
  - `js/conteudo/ano5.js`
  - `js/conteudo/macetes5.js`
  - `js/motor/trilha.js` (resposta `dec3` e visual `linhas5`)
  - `index.html`
  - `sw.js` (v50)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 892 passaram (19 testes novos). Rodando os testes novos contra a v49, 66 falhavam.
- nuvem 199, funções 106, regras 25 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 31, uma por vez. Todas foram pegas: 31 de 31.

---

## v51 — Entrega do lendário ao fim da zona

Primeiro item da lista "o que falta antes do 6º ano". Plano aprovado pela Joyce com "ok", seguindo as recomendações. Ela também mandou a ilustração do Pyron.

**Como funciona**
- Quando todas as fases de um ano estão com o Ouro, o portal da zona se abre e o lendário daquele ano é entregue: 3º ano Pyron, 4º Lugia, 5º Ho-Oh.
- A entrega acontece logo depois do último Ouro, quando a tela de captura (se houver) fecha.
- Quem já tinha completado o ano antes da v51 recebe ao abrir a trilha.
- Se mais de um ano estiver completo, vem um lendário por vez, do ano menor para o maior.
- Cada zona entrega uma vez só. A data fica em `S.lendZona` (ex.: `{4:"2026-12-21"}`).

**A cerimônia** (`js/ui/lendario.js`) é diferente do sorteio de pokébolas:
- o portal brilha nas cores da zona;
- a silhueta clareia e vem o flash;
- o lendário aparece com o selo 🏆 "Lendário do Xº ano", o nome, os tipos e a fala do Pyri;
- no fim, os botões "Ver na Pokédex" e "Continuar".

Com "reduzir movimento", a cerimônia é curta e sem flash. O som segue o botão de som.

**Pokédex**
- O lendário entra com raridade "lendario", no nível 1.
- No alto da Pokédex aparece a faixa "Lendários das zonas": os que já chegaram ficam coloridos, com a data; os outros aparecem em silhueta "???" com "Complete o Xº ano".
- O card do lendário na geração também ganha o selo.

**Se a criança já tinha o lendário** (por exemplo, da ofensiva): não duplica e o nível dele continua o mesmo. Ele ganha o selo e a criança ganha 🪙 50.

**Portal depois da entrega:** mostra "🏆 Lugia é seu! Recebido em dd/mm", com a imagem colorida. Tocar no portal abre a Pokédex.

**Nuvem:** `regras.js` junta o `lendZona` dos dois aparelhos e vale a data mais antiga. Não precisou de SQL.

**Pyron:** a ilustração enviada pela Joyce, com o fundo retirado, está em `img/pokemon/pyron.webp`. Os dados ficam no próprio app (Fogo/Voador), sem depender da PokéAPI.

**O que não mudou:** o lendário dos 7 dias de ofensiva continua como estava (fica para a Etapa 4), assim como as fases, as vidas e as medalhas.

**Arquivos**
- Novos:
  - `js/ui/lendario.js`
  - `img/pokemon/pyron.webp`
- Alterados:
  - `js/ui/trilha_visual.js` (portal)
  - `js/motor/trilha.js` (chamadas da entrega)
  - `js/legado/jogo.js` (imagem do Pyron e Pokédex)
  - `js/pokemon/pyri.js` (`PYRON_FOTO`)
  - `js/nuvem/regras.js`
  - `css/trilha.css`
  - `index.html`
  - `sw.js` (v51)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - `tests/teste_regras.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 909 passaram (17 testes novos e 3 antigos ajustados para a imagem do Pyron e a v51). Contra a v50, 43 falhavam.
- teste_regras: 29 (4 novos). Contra a v50, 2 falhavam.
- nuvem 199, funções 106 e jogo antigo 80.
- Todas com FALHARAM: 0.
- Sabotagens: 23, uma por vez, e todas foram pegas (23 de 23).
  - Na primeira rodada escaparam 2: "flash mesmo em reduzir movimento" e "Continuar não traz a próxima zona".
  - Reforcei os dois testes: um vigia o flash durante toda a cerimônia e o outro fecha a cerimônia fora da trilha. Repetidas, as 2 foram pegas.

---

## v52 — Etapa 4, Lote A: ofensiva com baús, premium e caixa de sorte

Plano em `claude/etapa4_plano.md`, aprovado pela Joyce com "ok", seguindo as recomendações.

**O que mudou**
- **O lendário sorteado a cada 7 dias acabou.** Os lendários agora são o prêmio do fim de cada ano (v51).
  - Quem tinha um lendário dos 7 dias pendente da versão antiga recebe um baú de madeira no lugar, uma vez só.
  - A fala do Pyri no tutorial mudou para: "Com 7 dias seguidos você ganha um baú de presentes, e com 90 dias, um Pokémon especial!"
- **Baús da ofensiva** (`js/ui/baus.js`):

  | Dias seguidos | Baú | O que vem dentro |
  |---|---|---|
  | 7 | madeira | 🪙 30 + 2 frutas comuns |
  | 14 | prata | 🪙 60 + Poffin + 1 fruta rara |
  | 28 | ouro | 🪙 100 + 2 frutas raras + Poké Block + 1 Pokémon sorteado |
  | 56 | diamante | 🪙 200 + Pokébola de pelúcia + 1 habitat que ainda não tinha (se já tem todos, mais 🪙 100) |
  | 84, 112, 140... | ouro | o mesmo do baú de ouro |
  | 90, 180, 270 | premium | a criança escolhe Pikachu, Lucario ou Haxorus |

  - O baú premium só oferece os que ela ainda não tem. Com os três, ele vira um baú de ouro.
  - O baú premium só conta como aberto depois da escolha.
  - O prêmio é sorteado na hora de abrir. O desenho do baú é próprio, em SVG, numa cor para cada tipo.
  - Cada baú vem uma vez só por ofensiva. Quem já tinha ofensiva antes da v52 recebe os baús dos dias que já passou.
  - Fica guardado em `S.baus`. Na nuvem, nenhum baú some e um baú aberto em qualquer aparelho conta como aberto (vale a abertura mais antiga). Não precisou de SQL.
- **Tela inicial:**
  - barrinha "🔥 16 dias seguidos · faltam 12 dias para o 🥇 baú de ouro";
  - prateleira "Meus baús", com os baús fechados.
- **Caixa de sorte:** aparece ao terminar um nível da trilha da tabuada sem nenhum erro, uma vez por dia (`usoDia("sorte",1)`).

  | Chance | Prêmio |
  |---|---|
  | 60% | 🪙 10 a 30 |
  | 25% | fruta comum |
  | 10% | Poffin |
  | 5% | fruta rara |

- **Itens novos**, que por enquanto só saem de baú ou da caixa de sorte (`so:"bau"`; a loja não os vende):
  - frutas Oran, Pecha, Cheri e Rawst (comuns), Sitrus e Lum (raras);
  - Poffin, Poké Block (+20 XP) e Pokébola de pelúcia;
  - habitats floresta, oceano, caverna e vulcão.

  Tudo aparece na aba Cuidar. A fome, a energia e a venda na loja ficam para o Lote 4B.
- **Pokémon premium:** raridade "premium", com custo de XP entre o raro e o lendário.

**Arquivos**
- Novo:
  - `js/ui/baus.js`
- Alterados:
  - `js/legado/jogo.js` (fim do lendário dos 7 dias, tela inicial, loja e raridade premium)
  - `js/ui/tabuada_trilha.js` (caixa de sorte)
  - `js/pokemon/pyri.js` (fala do tutorial)
  - `js/nuvem/regras.js`
  - `css/trilha.css`
  - `index.html`
  - `sw.js` (v52)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - `tests/teste_regras.js`
  - `tests/teste_jogo_antigo.js` (os testes do lendário dos 7 dias viraram testes dos baús)
  - este LEIA-ME

**Testes**
- teste_lote1: 932 passaram (23 testes novos). Contra a v51, 47 falhavam.
- teste_regras: 34 (5 novos). Contra a v51, 1 falhava.
- teste_jogo_antigo: 81 (os 5 testes do lendário dos 7 dias viraram 6 testes de baús). Na v51 ele trava.
- nuvem 199 e funções 106.
- Todas com FALHARAM: 0.
- Sabotagens: 26, uma por vez, e todas foram pegas (26 de 26).
  - Uma tinha escapado na primeira rodada: "caixa de sorte sem limite no dia".
  - Reforcei o teste, que agora tenta abrir uma segunda caixa mesmo liberada. Repetida, a sabotagem foi pega.

---

## v53 — Ilustrações dos baús

Pedido da Joyce: trocar o desenho dos baús pelas ilustrações que ela enviou (madeira, ouro, prata e diamante).

- De cada folha usei as vistas "de frente (fechado)" e "aberto de frente". Tirei o fundo branco, mantive a sombrinha e salvei em `img/baus/<tipo>_fechado.webp` e `img/baus/<tipo>_aberto.webp` (8 arquivos).
- `desenhoBau(tipo, aberto)` em `js/ui/baus.js` substitui o desenho em SVG da v52.
- O baú premium (90 dias) ainda não tem ilustração própria: usa a de diamante com um tom roxo (classe `premium`). Basta mandar uma imagem que eu troco.
- `sw.js` (v53) guarda as 8 imagens para funcionar offline.

**Arquivos**
- Novos: as 8 imagens em `img/baus/`.
- Alterados:
  - `js/ui/baus.js`
  - `css/trilha.css`
  - `sw.js`
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- lote1 933 (1 teste novo e 1 ajustado), nuvem 199, funções 106, regras 34 e jogo antigo 81. Todas com FALHARAM: 0.
- Contra a v52, 27 falhavam.
- Sabotagens: 5 de 5 pegas.

---

## v54 — Etapa 4, Lote B: fome, energia, loja nova e habitats

Plano em `claude/etapa4_plano.md`, aprovado pela Joyce. Decisão importante: **sem castigo**.

**Fome e energia** (`js/ui/cuidados.js`)
- Cada Pokémon tem a sua barriga 🍎 e a sua energia ⚡, de 0 a 100, guardadas em `S.vital`. Começam em 70 e 80.
- A barriga desce 25 por dia sem comer (nunca abaixo de 0). A energia descansa +40 por dia (no máximo 100).
- Cada brincadeira gasta ⚡ 15. Sem energia, o Pokémon pede para descansar e não brinca; isso não gasta a brincadeira do dia.
- Com fome (abaixo de 30), a cara muda (🥺) e ele pede comida. Com sono, a cara muda (💤) e ele pede para descansar. A fala aparece também embaixo do nome.
- **Nunca perde amizade, nível nem vai embora.**
- A tela Cuidar mostra as barras de barriga e energia.

**O que cada comida faz** (além da amizade que já dava)

| Comida | Efeito |
|---|---|
| Petisco | 🍎 +15 |
| Fruta fresca | 🍎 +20 |
| Oran | 🍎 +5 e ⚡ +30 |
| Pecha | 🍎 +35 |
| Cheri | 🍎 +10 |
| Rawst | 🍎 +10 e +10 XP |
| Poffin | 🍎 +20 |
| Sitrus (só de baú) | 🍎 +10 e energia cheia |
| Lum (só de baú) | barriga e energia cheias |

Vale tanto tocando quanto arrastando a comida até a boca.

**Loja nova**

| Item | Preço |
|---|---|
| Frutas Oran, Pecha, Cheri e Rawst | 🪙 15 |
| Poffin | 🪙 40 |
| Poké Block (+20 XP, na seção Evolução) | 🪙 60 |
| Habitats floresta, oceano, caverna e vulcão | 🪙 90 |
| Frisbee | 🪙 40 |
| Corda de pular | 🪙 35 |
| Balanço | 🪙 60 |

- As descrições mostram o que cada item faz.
- Sitrus, Lum e a Pokébola de pelúcia continuam só de baú.

**Habitat com bônus de tipo**
- Os tipos que combinam com cada habitat:
  - floresta: Planta e Inseto;
  - oceano: Água e Gelo;
  - caverna: Pedra, Terra, Aço, Fantasma e Sombrio;
  - vulcão: Fogo e Dragão.
- Se o fundo combina com o tipo do companheiro, cada carinho, comida ou brincadeira dá +1 de amizade a mais. A lista de cenários mostra "⭐ combina com …".
- Os tipos são buscados na PokéAPI uma vez e guardados no Pokémon. O Pyri é Fogo.

Não precisou de SQL: tudo fica no estado que já vai para a nuvem.

**Arquivos**
- Novo:
  - `js/ui/cuidados.js`
- Alterados:
  - `js/legado/jogo.js` (amizade com bônus, comer, brincar e tela Cuidar)
  - `css/trilha.css`
  - `index.html`
  - `sw.js` (v54)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 946 (13 testes novos e 2 ajustados para a loja nova). Contra a v53, 40 falhavam.
- nuvem 199, funções 106, regras 34 e jogo antigo 81.
- Todas com FALHARAM: 0.
- Sabotagens: 23 de 23 pegas, incluindo uma que coloca castigo (a fome tirar amizade).

---

## v55 — Etapa 8: Pokédex completa

Plano em `claude/etapa8_pokedex_plano.md`. A Joyce mandou as descrições de todos os Pokémon e o leitor `descricoes.js`. Com isso, a descrição, o habitat e a história do bestiário são os textos dela, e não frases montadas.

**Dados**
- `dados/descricoes/descricoes_*.json` tem 10 arquivos: um por geração e um com a família Pyron.
- São 1025 Pokémon + Pyri, Pyrelis e Pyron. Cada um tem nome, tipos, altura, peso, descrição, personalidade, habitat, evolução e se é lendário ou mítico. Os três do bestiário também têm a mitologia.
- `js/pokemon/descricoes.js` (da Joyce) lê o arquivo da geração só quando precisa.
- O `sw.js` guarda os 10 arquivos para funcionar sem internet.

**Ficha** (`js/ui/ficha.js`), aberta ao tocar no card
- Imagem, número e geração, nome, tipos (com a cor de cada um), selos (🏆 lendário do ano, ✨ lendário, 🌟 mítico, 🌟 premium, ⭐ companheiro), descrição, altura, peso, habitat e jeito.
- Evolução: de quem ele evolui e para quem evolui, com o como.
- Para os Pokémon que a criança tem: nível, XP, amizade, barriga, energia e desde quando ela o tem.
- Pokémon que falta: silhueta, número, geração e "Ainda não encontrado", sem nome, tipo nem descrição.
- O Pyrelis ainda não tem ilustração e aparece em silhueta "em breve", mas com a história.

**Companheiro**
- Escolhe-se só pela ficha (o botão saiu da grade): "⭐ Escolher como companheiro" → "Trocar o companheiro para X?" → Sim ou Agora não.
- Com a ficha aberta, o botão "Pyri, me explica" se esconde.

**Pokédex**
- Contador "📖 X de 1025 Pokémon" com barrinha.
- Busca por nome (só entre os conquistados) ou por número.
- Filtro por tipo.
- Faixa "🔥 Bestiário do Pyri": Pyri → Pyrelis → Pyron.

**Data de chegada:** o app passou a guardar o dia em que cada Pokémon chega (`desde`). Os que a criança já tinha antes da v55 aparecem como "desde antes".

**Pyri e Pyrelis** são Fogo e Voador, como no bestiário.

**Arquivos**
- Novos:
  - `js/ui/ficha.js`
  - `js/pokemon/descricoes.js`
  - `dados/descricoes/` (10 JSON)
- Alterados:
  - `js/legado/jogo.js` (Pokédex e `save`)
  - `js/ui/lendario.js`
  - `css/trilha.css`
  - `index.html`
  - `sw.js` (v55)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 962 (17 testes novos). Contra a v54, 44 falhavam.
- nuvem 199, funções 106, regras 34 e jogo antigo 81.
- Todas com FALHARAM: 0.
- Sabotagens: 25 de 25 pegas.

---

## v56 — Etapa 5: sons e balões

Plano em `claude/etapa5_sons_plano.md`, aprovado pela Joyce com "ok", seguindo as recomendações.

**Grito de verdade** (`js/ui/sons.js`, `tocarGrito(id)`)
- O som original vem do repositório público da PokéAPI: `cries/pokemon/latest/<nº>.ogg`.
- Ele é guardado no aparelho na primeira vez que toca. Ao abrir a Pokédex com internet, os gritos dos Pokémon da criança são guardados na caixa `pokemath-gritos`, até 40 por vez e sem repetir. Essa caixa não é apagada quando o app muda de versão.
- iPhone e iPad não tocam .ogg: lá toca só um bipe curto, e o grito escrito aparece no balão.
- Pyri, Pyrelis e Pyron têm um piado de fênix feito no próprio aparelho: mais agudo no Pyri e mais grave no Pyron.
- O mesmo grito não repete em menos de 1,5 s.

**Um som por vez:** `pararSom()` para o som anterior quando outro começa, inclusive os bipes (`bip` passa pelo mesmo tocador).

**Botão 🔊/🔇:** fica fixo em todas as telas (embaixo, à esquerda) e usa o mesmo "Sons ligados" das Configurações. Desligado, não toca nada: nem grito, nem piado, nem bipe. Os balões continuam aparecendo.

**Balões com o grito escrito** (dos arquivos de falas da Joyce; `falas.js` agora também guarda o grito) **e a fala do momento**
- Aba Cuidar: ao chegar (companheiro, ou fome se estiver com fome), ao comer (alimentado) e no carinho. O balão fica em cima do Pokémon e some depois de 6 s.
- Ficha da Pokédex: botão "🔊 Ouvir", só para quem a criança tem, com a fala "pokedex".
- Captura (capturado), evolução (evolui) e cerimônia do lendário: grito escrito e som.
- Fases: o balão do companheiro mostra o grito escrito, e o grito toca uma vez no começo.
- As falas não são lidas em voz alta.
- A 8ª geração (810 a 905), que não tem arquivo de falas, usa as falas de reserva; o grito escrito é o nome do Pokémon.

**Arquivos**
- Novo:
  - `js/ui/sons.js`
- Alterados:
  - `js/legado/jogo.js` (bip, render, ir, Cuidar, captura e evolução)
  - `js/pokemon/falas.js`
  - `js/ui/ficha.js`
  - `js/ui/lendario.js`
  - `js/motor/trilha.js`
  - `css/trilha.css`
  - `index.html`
  - `sw.js` (v56)
  - `tests/teste_lote1.js`
  - `tests/teste_nuvem.js`
  - este LEIA-ME

**Testes**
- teste_lote1: 981 (19 testes novos). Contra a v55, 46 falhavam.
- nuvem 199, funções 106, regras 34 e jogo antigo 81.
- Todas com FALHARAM: 0.
- Sabotagens: 25 de 25 pegas.
  - Na primeira rodada escaparam 2: "Ouvir também para quem falta" e "desligar não para o som". Reforcei os testes: o primeiro agora confere o Pyrelis em breve, e o segundo, que o grito tocando para ao desligar. Repetidas, as duas foram pegas.
  - A sabotagem "comer não fala" tinha sido escrita errado na primeira rodada; refeita, foi pega.
