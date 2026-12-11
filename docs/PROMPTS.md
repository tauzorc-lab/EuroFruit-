# Prompts utilizados no projeto Eurofrut

Cada registro mantém o prefixo de ID dos seus prompts: **P** (Registro A), **M** (B), **F** (C), **S** (D) e **Q** (E). Os prompts do Gemini (Registro A) não constam nesta lista.

## Resumo quantitativo

| Registro | Prompts | Tipos principais |
| --- | --- | --- |
| A | 93 | 74 de código, 18 de apoio (Git, deploy, acesso ao repositório) e 1 de documentação |
| B | 6 | 1 de código (menu mobile) e 5 de Git, deploy e Pull Request |
| C | 5 | 2 de entendimento da tarefa, 1 de layout (rodapé) e 2 de formulário |
| D | 2 | 1 de implementação das seções e 1 de entrega por Git |
| E | 90 | 17 de planejamento, 4 de análise do repositório, 10 de ambiente, 12 de código da Qualidade, 16 de Trello, 16 de Git e refatoração e 15 de Seis Dimensões |
| **Total** | **196** | |

## Registro A: base do site, FAQ, História, Calendário, componentes e SEO

Legenda: "Prompt" é o texto enviado (resumido quando longo); "Entrada" é o que acompanhou o prompt; "Saída" é o que a IA produziu; "Resultado" é o que se sabe sobre o uso. Os prompts das seções A.1 e A.2 são da conversa de 24/11 a 03/12; os das seções A.3 a A.9, da conversa de 26/10 a 10/11, quando a IA ainda não via o repositório.

### A.1 Seções FAQ, História e Depoimentos (P1 a P10)

**P1 · 24/11 21:13 · FAQ, História e Depoimentos**
- **Prompt:** "veja esse repositório e me guie para fazer essa seção que está na print e com base nas histórias de usuário que eu enviar" (branches `feature/faq`, `feature/historia`, `feature/depoimentos`, com checklists).
- **Entrada:** link do repositório, 3 prints do protótipo, histórias de usuário (incluindo US1.3, de depoimentos).
- **Saída:** leitura do repositório (estrutura, README, `app.css`, `Botao`, seções existentes) e código para as três seções: `types/faq.ts`, `faq/dadosFaq.ts`, `faq/SecaoFaq.tsx` (accordion acessível com `aria-expanded`, primeiro item aberto); `historia/dadosHistoria.ts`, `historia/SecaoHistoria.tsx` (3 fotos, legendas, mobile); `types/depoimento.ts`, `depoimentos/dadosDepoimentos.ts`, `depoimentos/SecaoDepoimentos.tsx` (dados estáticos, estado vazio oculta a seção).
- **Resultado:** o FAQ foi para a `main` (PR #21). Status de Depoimentos a confirmar no repositório. A IA sinalizou como pendências as respostas do FAQ (só a 1ª aparecia no print) e as fotos (ausentes do repositório).

**P2 · 24/11 21:36 · Botão reutilizável**
- **Prompt:** "ajeite a parte do botão que você falou"
- **Entrada:** print da árvore de arquivos e o `Botao.tsx` completo.
- **Saída:** `Botao` com prop `href` opcional (vira `<a>` e navega para a âncora; sem `href`, comportamento antigo). Alerta sobre o arquivo `secaoFaq.tsx` com "s" minúsculo (quebra no deploy em Linux).
- **Resultado:** adotado (o `Botao` da `main` tem `href`).

**P3 · 24/11 21:45 · Correção visual do FAQ**
- **Prompt:** "ficou assim a parte de FAQ, corrija o que falta para deixar igual"
- **Entrada:** print do resultado e o código do `SecaoFaq`.
- **Saída:** causa do fundo transparente (token `--faq-fundo` inexistente no `app.css`, texto branco sobre fundo claro), ajustes de fonte do "Para quem produz" e do peso do texto das respostas, e checagem do primeiro item aberto.
- **Resultado:** adotado (`--faq-fundo` e o estilo do "Para quem produz" estão na `main`).

**P4 · 24/11 21:54 · Ajuste fino do FAQ no desktop**
- **Prompt:** apenas um print (sem texto).
- **Saída:** espaçamento entre letras (`-0.05em`) no botão do FAQ, para os dois botões caberem lado a lado, e sugestão de largura máxima maior.
- **Resultado:** o `letterSpacing` foi adotado no `Botao`; a largura máxima não (a `main` mantém `max-w-7xl`).

**P5 · 24/11 21:59 · "cade as imagens"**
- **Saída:** explicação de que as fotos não estavam no repositório, passo a passo de exportação do Figma e alternativa de placeholder para o build não quebrar.

**P6 · 24/11 22:00 · "exporte elas" (link do Figma)**
- **Entrada:** link do protótipo.
- **Saída:** a IA tentou abrir o link; o Figma bloqueou o acesso automatizado. Ela declarou que não conseguia exportar e passou o caminho manual (modo de design, aba Export).

**P7 · 24/11 22:02 · Análise das 3 fotos**
- **Entrada:** as três imagens da seção História.
- **Saída:** identificação de qual arquivo é qual (`historia-1/2/3.jpg`), alerta de baixa resolução das parreiras (700 px), compressão da foto da estufa (~2576 px → 1600 px, qualidade 80), `objectPosition` para o recorte e lembrete de licença de uso.

**P8 · 24/11 22:19 · Sobreposição e legendas**
- **Prompt:** "altere para que esteja sobreposto e complete o resto da 'legenda'"
- **Entrada:** print do resultado no navegador.
- **Saída:** layout com a 3ª foto sobrepondo a 2ª, legendas completadas por sugestão da IA e aviso de que as fotos 1 e 2 estavam trocadas.
- **Resultado:** as legendas sugeridas estavam **erradas** e a sobreposição era um defeito do protótipo (ver o ponto 1.5 do relatório geral, Exemplo 2).

**P9 · 24/11 22:20 · Legendas e proporções do Figma**
- **Entrada:** print do Figma com as legendas inteiras (sem texto no prompt).
- **Saída:** legendas corrigidas ("regiões e culturas.", "cadeia de alimentos."), layout com percentuais medidos do print, legenda em 3 linhas.

**P10 · 24/11 22:27 · Visual final da História**
- **Prompt:** "faça uma personalização mais bonitinha (não precisa sobrepor era erro mesmo)"
- **Entrada:** print do resultado.
- **Saída:** `SecaoHistoria.tsx` com três "pílulas" lado a lado, foto do meio mais baixa, sombra, selo numerado em laranja, zoom no hover (respeitando `prefers-reduced-motion`) e legenda abaixo.
- **Resultado:** entregue; adoção final a confirmar no repositório.

### A.2 Calendário de safra e ajustes mobile do FAQ (P11 a P16, P73 e P74)

**P11 · 30/11 14:21 · Criar a seção Calendário de safra**
- **Prompt:** "me ajude a criar uma seção para que quando a pessoa clique em calendário de safra essa seção apareça [...] crie para que eu jogue isso no terminal do repositório [...] e me mande apenas o que preciso adicionar na seção de faq"
- **Entrada:** nenhuma além do texto. A IA consultou a `main` (dados das frutas, `home.tsx`, busca por "safra", `app.css`).
- **Saída:** script de terminal (heredocs) que cria `safra/calendarioSafra.ts` e `safra/SecaoSafra.tsx` e injeta `<SecaoSafra />` no `home.tsx` com `sed`. A seção fica oculta e abre quando o endereço tem `#safra`; lê o período de `disponibilidade` em `dadosFrutas.ts` (ex.: "Jun — Mar", "Ano Todo"); tabela acessível com textos para leitor de tela. No FAQ nenhuma mudança nova: o `href="#safra"` já existia.

**P12 · 30/11 14:28 · Frutas sem período**
- **Prompt:** "adicione algo genérico para as frutas faltantes"
- **Saída:** linha "Disponibilidade sob consulta" para frutas sem `disponibilidade` (Melão, Melancia, Goiaba), sem inventar datas.

**P13 · 30/11 14:29 · Versão para copiar e colar**
- **Prompt:** "esse código é para apenas a seção? se for mande para eu copiar e colar no arquivo mesmo"
- **Saída:** o `SecaoSafra.tsx` completo, sem mudança de lógica.

**P14 · 30/11 14:38 · Botões lado a lado no mobile**
- **Prompt:** "me ajude a ajustar essa parte do faq: os botões na versão mobile estão ficando assim, quero que fique um ao lado do outro"
- **Entrada:** print do celular. A IA leu `Botao.tsx` e `SecaoFaq.tsx` da `main`.
- **Saída:** `Botao` com `whitespace-normal md:whitespace-nowrap` no tamanho `faq`, `lineHeight` menor e `<a>` com `inline-flex`; no `SecaoFaq`, `flex-nowrap`, `flex-1` e fonte menor só abaixo de 768 px (variável CSS `--btn-faq-fonte` sobrescrita no wrapper). Também achou duas `div` com `mt-8` aninhadas, que dobravam a margem acima dos botões.

**P15 · 30/11 14:40 · FAQ corrigido**
- **Prompt:** "já me envie corrigido"
- **Entrada:** o `SecaoFaq.tsx` completo.
- **Saída:** arquivo completo com a `div` duplicada removida e os botões ajustados.

**P16 · 30/11 14:49 · Overflow do calendário no mobile**
- **Prompt:** "agora reajuste o código para que o calendário de safra não dê overflow na tela e crie aquela barra de rolagem no mobile"
- **Saída:** área de rolagem `relative` (para prender os textos `sr-only`), `overflow-x-clip` na seção, coluna da fruta fixa (sticky), dica "Deslize para ver todos os meses" e barra fina.
- **Resultado:** **não resolveu** o estouro da página; foi corrigido em iterações posteriores, documentadas no ponto 1.5 do relatório geral (Exemplo 1). Ver P73 e P74 abaixo.

Os dois prompts a seguir continuam o P16 e foram enviados em 03/12/2026 (horário não preservado). Receberam os números P73 e P74 para não renumerar os prompts já citados em outros relatórios.

**P73 · 03/12 · Calendário ainda estoura a página no mobile**
- **Prompt:** "o calendario continua abrindo barra de rolagem: https://github.com/joaovictortvs/eurofrut"
- **Entrada:** link do repositório e a resposta anterior (P16) com o `SecaoSafra.tsx`.
- **Saída:** a IA tentou abrir o repositório; o GitHub devolveu erro e a busca não o encontrou, e ela declarou que não conseguia ver o código do projeto. Sem isso, propôs como hipótese um elemento pai `flex` ou `grid` esticando a seção (o `overflow-x-clip` não evita isso) e uma correção com `w-full min-w-0 max-w-full overflow-x-hidden` na seção e `min-w-0` no wrapper. Também sugeriu um script de console para listar os elementos que ultrapassam a largura da tela e ofereceu uma versão sem rolagem.
- **Resultado:** hipótese **não confirmada** no repositório. Em seguida a equipe pediu uma versão sem barra de rolagem (P74).

**P74 · 03/12 · Calendário sem barra de rolagem no mobile**
- **Prompt:** "mande o código completo com base nesse código que vou lhe enviar para ajustar o tamanho na versão mobile sem dar barra de rolagem"
- **Entrada:** `SecaoSafra.tsx` completo (versão do P16).
- **Saída:** `SecaoSafra.tsx` completo. Abaixo de 768 px, cada fruta vira um bloco com uma grade de 12 colunas com a inicial dos meses (J F M A...), em 100% da largura e sem rolagem; a faixa tem `role="img"` e `aria-label` com os meses disponíveis. A partir de 768 px (`md:`), continua a tabela com os meses por extenso, sem largura mínima. A seção ganhou `w-full min-w-0 max-w-full overflow-x-hidden`; a dica "Deslize..." e a coluna fixa (sticky) saíram, e `calendarioSafra.ts` e `home.tsx` não mudaram.
- **Resultado:** entregue; funcionamento no celular a confirmar pela equipe.

### A.3 Medições do protótipo e variáveis do CSS (P17 a P20)

Os prompts das seções A.3 a A.7 foram enviados entre 26/10 (data da gravação de tela do protótipo) e 10/11/2026. O horário exato de cada um não foi registrado; as exceções trazem a hora.

| ID | Prompt | Entrada | Saída | Resultado |
| --- | --- | --- | --- | --- |
| P17 | "Pegue as medições em padding dos botões em laranja e branco, e coloque específico para cada botão que existe (se tiverem um grupo de botões iguais só coloque uma medição para esse grupo). Diga exatamente quais são os botões daquele padding" | Gravação de tela do protótipo (mp4) | Padding e fonte por grupo de botões (catálogo, cotação, FAQ, enviar, filtro), medidos nos quadros do vídeo, com a lista de quais botões pertencem a cada grupo | Adotado |
| P18 | "coloque em variáveis do css" | — | Tokens `--btn-*-fonte` e `--btn-*-padding` no `app.css` | Adotado; depois convertidos para rem/em/clamp (P66) |
| P19 | "traga as medições padrões para os campos de texto para colocar as variaveis no css" | Mesma gravação | Tokens `--campo-*` (altura, raio, padding, fonte, label, espaçamentos, campo curto) | Adotado. Cor do texto digitado e do placeholder foram **sugestão**: o vídeo não mostrava texto nos campos |
| P20 | "faça as medições para os cards em geral (você já fez o da parte de email, nome, empresa la embaixo)" | Mesma gravação | Tokens dos cards: perfil (Comprador/Produtor), fruta, qualidade, FAQ, tags e card do formulário | Adotado; alguns nomes de token não batiam com o componente (ver P60) |

### A.4 Componente `Botao` (P21 a P33)

| ID | Prompt | Entrada | Saída | Resultado |
| --- | --- | --- | --- | --- |
| P21 | "como faço para colocar nesse código aqui:" | `Botao.tsx` | Como ligar os tokens ao componente com `style` e `var()`, escolhendo o padrão pela prop `tamanho` | Adotado |
| P22 | "mas pq ja deixar definido cotacao" | — | Explicação sobre o valor padrão `cotacao` da prop `tamanho` | Esclarecimento |
| P23 | (código colado, sem texto) | `Botao.tsx` com `;` dentro do objeto `style` | Erro apontado e corrigido | Adotado |
| P24 | "porque a cor nao esta indo:" | Chamada na Home com `corFundo="--laranja-botao"` | Causa: o valor não estava dentro de `var()` e `corFundo` sem padrão gerava `var(undefined)`. Corrigido com valor padrão | Adotado |
| P25 | "Veja se este código está suficiente para ser reutilizado para criação dos botões da página" | `Botao.tsx` (colado em seguida) | Revisão do componente (props, variantes, padrões) | Ajustes adotados |
| P26 | "onde que essas cores novas estão, coloque em comentario" | — | Comentários no código indicando onde cada cor é definida | Adotado |
| P27 | "o que está errado:" | `Botao.tsx` com chave do `style` mal fechada | Erro de chaves apontado e corrigido | Adotado |
| P28 | "faça um chamado para o botao" | — | Chamadas do `Botao` na Home (tamanhos e variantes) | Adotado |
| P29 | "Faltou só alterar a cor do que ta escrito no texxt" | — | Cor do texto por variante (`primario`, `secundario`, `verde`) | Adotado |
| P30 | (código colado, sem texto) | `Botao.tsx` | Revisão e correção | Adotado |
| P31 | "a cor está preta" | — | Causa: `color` montado com texto que virava "undefined". Removido; a cor passou a vir de `variantes` | Adotado |
| P32 | "mas no 'Ver catalogo e...' era pra ser branco" | — | Texto branco (`#FFFFFF`) no botão primário | Adotado |
| P33 | (código colado + checklist: repassar `type`, ter variantes, `disabled`, evitar "undefined") | `Botao.tsx` | Versão final: `tamanho` (catalogo, cotacao, faq, enviar, filtro), `variante` (primario, secundario, verde), `type`, `disabled` | Adotado; a prop `href` veio depois (P2) |

### A.5 Componente `CampoText` (P34 a P39)

| ID | Prompt | Entrada | Saída | Resultado |
| --- | --- | --- | --- | --- |
| P34 | "adapte para ser reutilizavel:" | `CampoText` | Props `label`, `value`, `onChange`, `placeholder`, `type`, `name`; `id` gerado a partir do nome; estilo por tokens | Adotado |
| P35 | (trecho colado, sem texto) | `className="outline-none focus:ring-2 focus:ring-[var(--laranja-botao)]"` | Ajuste para `focus:ring-[color:var(--laranja-botao)]`, forma que o Tailwind reconhece como cor | Adotado |
| P36 | "nao esta ficando curto que nem no prototipo" | Print do protótipo | Prop `curto` com `--campo-curto-largura` e `--campo-curto-altura` | Adotado |
| P37 | Branch `feature/campo-texto` com checklist (estado de erro, versão multilinha para "mensagem", token `--campo-label-cor` no rótulo, contraste sobre o fundo verde) e "ja n fizemos isso?" | — | `CampoText` com `erro` (contorno e mensagem com `role="alert"`), `multilinha`/`linhas` (textarea), rótulo com `--campo-label-cor` e texto escuro. A IA explicou que o token do rótulo já era usado e que o contraste era novo: o texto claro sugerido antes dava 2,73:1 | Entregue |
| P38 | "ja mande alterado:" | `app.css` atual da equipe | `app.css` só com os tokens do `CampoText` alterados (texto `#0A1A10`, placeholder `#153220`, erro `#FFB4AB` e tokens do textarea), quebras de linha do Windows preservadas e conferidas por diff. Um primeiro envio com quebras trocadas foi descartado | Entregue |
| P39 · 10/11 19:47 | (print, sem texto) | Erros do editor em `home.tsx` (`nome`, `setNome`, `mensagem`, `setMensagem`, `erros` não definidos) | Estados com `useState` e um botão de teste do estado de erro | Entregue |

### A.6 Componente `Card` (P40 a P64)

| ID | Prompt | Entrada | Saída | Resultado |
| --- | --- | --- | --- | --- |
| P40 | "para fazer o card, quais propriedades vão ser necessarias (você ja me deu medidas, como coloco para fazer um card reutilizável?)" | — | Props e variantes `perfil`, `fruta` e `qualidade`, cada uma com seus tokens | Adotado |
| P41 | "qual do prototipo é esse de qualidade?" | — | Identificação do card de qualidade (Seleção, Classificação etc.) no protótipo | Esclarecimento |
| P42 | "o que seria a arrow function const v = (p: string) => ..." | Trecho do `Card` | Explicação do helper `v`, que monta `var(--card-<variante>-<medida>)` | Esclarecimento |
| P43 | "tags eu vou fazer por fora ou acha que é melhor ja no proprio card?" | — | Recomendação sobre onde ficam as tags; no código final elas são uma lista dentro do card | Adotado |
| P44 | "o que seria "bloco"?" | — | Explicação do bloco: a área clara dentro do card de perfil, onde fica a lista | Esclarecimento |
| P45 | "faltou personlizar o titulo" | — | Cor e fonte do título por tokens | Adotado |
| P46 | "onde que essa fonte ta definida?" | — | Indicação dos tokens de fonte no `app.css` | Esclarecimento |
| P47 | "para colocar no h3, faço oq" | — | Estilo do `<h3>` por `style` com os tokens | Adotado |
| P48 | "cores do bloco" | — | Tokens `--card-perfil-bloco-comprador` e `--card-perfil-bloco-produtor` | Adotado |
| P49 | "onde q tem bege?" | — | Localização do bege (bloco do card Comprador, `#F8EDDE`) | Esclarecimento |
| P50 | "as cores do que está contido no bloco estão sem cor definida (a lista)" | — | Tokens `--card-perfil-lista-cor`, `--card-perfil-lista-fonte` e valores padrão no componente | Adotado |
| P51 | "mas não é essa parte aqui?" | Trecho JSX `{bloco && (...)}` | Indicação de onde aplicar a cor, no próprio trecho do bloco | Adotado |
| P52 | "preciso adicionar algo na parte de css?" | — | Lista dos tokens a incluir no `app.css` | Adotado |
| P53 | "#0F2617 represente qual cor é essa" | — | Explicação: verde muito escuro, que parece quase preto | Esclarecimento |
| P54 | "gere uma imagem" | — | Imagem de apoio gerada pela IA | Não faz parte do código |
| P55 | "faça um chamado desse Card na home, para o perfil" | — | Chamadas do `Card` variante `perfil` (Comprador e Produtor) na Home, com ícones SVG | Adotado |
| P56 | "a cor da descrição do bloco está assim" | Print do card de perfil estreito | Correção da cor da descrição do bloco | Adotado |
| P57 | "o que está faltando:" | `Card.tsx` | Erros de digitação apontados: `calc(-1, * ...` sem `)`, `----card-desc-tracking` com hífens a mais, `translate(-50%, 50%)` no lugar de `-50%, -50%` | Adotado |
| P58 | "falta algo ainda?" | `Card.tsx` | Nova revisão (por exemplo `var(--tag-gap` sem `)`) | Adotado |
| P59 | "onde que devo ajustar o maringInLine" | — | Indicação do `marginInline: calc(-1 * padding-x)` no bloco | Adotado |
| P60 | "imagem grudando em todo o card, botao nao aparecendo na cor certa, e ainda está com os textos colados no card na esquerda" | Print do card de fruta | Causa: nomes de variável diferentes entre componente e CSS (`--card-fruta-padding` x `--card-fruta-padding-x`) e tokens ausentes. Renomeados e acrescentados | Adotado |
| P61 | (CSS colado, sem texto) | Bloco de variáveis do card de fruta | Conferência dos nomes contra o componente | Adotado |
| P62 | "Para o botão, verifica ai:" | `app.css` | Verificação das variáveis do botão no card de fruta | Adotado |
| P63 | "ajeitei" | Print do resultado | Conferência do resultado e próximo passo (card de qualidade) | Adotado |
| P64 | "agora faça uma chamada para eu tentar exibir os de "qualidade" me de o icone necessario em arquivo para eu adicionar" | — | Chamadas do `Card` variante `qualidade` e 6 ícones SVG brancos (`selecao`, `classificacao`, `embalagem`, `rastreabilidade`, `seguranca`, `logistica`) | Adotado |

Os cards ficaram com um ajuste pendente apontado pela IA: o conteúdo de `children` precisa de um wrapper com `marginTop: v("tags-botao")`. Há também uma troca de imagens a conferir (card de manga mostrando a foto do maracujá), que a IA atribuiu a nome de arquivo ou ao mapeamento do array.

### A.7 `app.css` e SEO (P65 a P72)

| ID | Prompt | Entrada | Saída | Resultado |
| --- | --- | --- | --- | --- |
| P65 | "Ajuste o que for necessário aqui" | `app.css` | Revisão e ajustes dos tokens | Adotado |
| P66 | "Deixar o `app.css` com um único conjunto de tokens e tamanhos que funcionem em telas pequenas." Checklist: remover tokens duplicados; converter px para rem/clamp; configurar as fontes do protótipo; usar `--fundo-pagina` e remover o modo escuro | `app.css` | Um único `:root`, tamanhos em `clamp(mínimo, vw, máximo)` (máximo = medida do protótipo; preferido = máximo/18 em vw), `--fonte-principal`, `--fundo-pagina`, `color-scheme: light` | Adotado. A fonte real do protótipo não foi confirmada: a IA assumiu Helvetica Neue/Arial. O `letter-spacing` de -0,1em é estimativa |
| P67 | "Onde achar a parte de meta description do site" | — | Indicação do export `meta` em `home.tsx` | Esclarecimento |
| P68 | "Para o projeto, qual melhor descrição" | — | Propostas de descrição | Adotado |
| P69 | "para home" | — | Título e descrição para a Home: "Eurofrut \| Frutas para mercado interno e exportação" | Adotado |
| P70 | Branch `feature/seo` com checklist: título e descrição; imagem de compartilhamento; favicon; página 404 simples | — | `meta` com Open Graph e Twitter card, favicon, imagem 1200x630 e `ErrorBoundary` com a página 404 no `root.tsx`. A IA avisou que `SITE_URL` precisa ser a URL real | Adotado; `SITE_URL` a conferir |
| P71 | (arquivo, sem texto) | Logo da Eurofrut em SVG | `favicon.svg` (só o ícone do logo), `favicon.ico` e `og-image.png` com o logo real | Adotado |
| P72 | (print, sem texto) | Arquivos baixados no VS Code (`favicon (1).svg`, `favicon (3).ico`, `og-image (1).png`) | Orientação para renomear e colocar em `public/` | Adotado |

### A.8 Prompts de apoio: Git, deploy e acesso ao repositório (18)

Não geraram código do site; ajudaram a integrar o trabalho.

| Data/hora | Situação enviada | Resposta da IA |
| --- | --- | --- |
| 29/11 20:59 | `git pull` sem rastreamento na `feature/faq` | Publicar com `git push -u origin feature/faq`; usar `git pull origin main` para atualizar |
| 29/11 21:02 | Branch atrás da `main` | Merge ou rebase, resolução de conflito e checagem com `npm run typecheck` |
| 29/11 21:04 | "não está com os mesmos arquivos na home já" | Conferiu a `main` (chegaram `SecaoPersona` e `SecaoFluxo`), mostrou o `home.tsx` esperado após o merge |
| 29/11 21:10 | Erro de `git checkout main` com mudanças locais | Commitar ou usar `stash`; fazer o merge sem trocar de branch |
| 29/11 21:27 | `git pull origin main` falhou em `dadosFaq.ts` | Identificou que o FAQ já estava na `main` (PR #21) e orientou guardar ou descartar a mudança local |
| 29/11 21:28 | `git status` e `git diff` | Diagnóstico: só um comentário mudou; instrução para descartar com `git restore` |
| 29/11 21:29 | Conflito de merge no `home.tsx` | Como manter os dois lados e fechar o merge |
| 26/10 a 10/11 | "me guie para: Conectar o repositório a Vercel ou Netlify e gerar um link de teste para a equipe." Checklist: criar conta e conectar o repositório; ajustar o build (SSR ou SPA); colocar o link de teste no README | Passo a passo na Vercel (conta, importar o repositório, deploy) |
| 26/10 a 10/11 | "team name é qual?" | Explicou que, no plano gratuito (Hobby), o nome do time é só o da conta pessoal |
| 26/10 a 10/11 | Print da tela "Choose a Plan" | Orientou a escolher o plano Hobby |
| 26/10 a 10/11 | Print dos Deployments (Ready, Production) | Confirmou que o deploy de produção estava no ar |
| 26/10 a 10/11 | "assim, eu n fiz nada de ssr e tals, so entrei, coloquei meu github e o repositorio e ja fiz deploy" | Explicou que a Vercel reconhece o React Router sem configuração e que o SSR já vale por padrão; mencionou o preset opcional `@vercel/react-router` |
| 26/10 a 10/11 | "com isso isso aqui ta feito tbm? Depende do cliente: domínio e conta de hospedagem. Checklist: apontar o domínio para a hospedagem; conferir o HTTPS; publicar a `main`" | Publicar a `main` já estava feito; domínio e HTTPS dependem do domínio do cliente |
| 24/11 20:57 | "adicione esse repositorio a conversa" (link) | Tentativa com acesso de escrita; falhou porque a conta do GitHub não estava vinculada |
| 24/11 20:59 | Mesmo pedido, de novo | A confirmação de acesso foi recusada; nada foi adicionado |
| 24/11 20:59 | "so analisar, sem fazer push" | Nova tentativa só de leitura; falhou pelo mesmo motivo |
| 24/11 21:03 | Link do repositório | Primeira tentativa pelo conector do GitHub; o GitHub respondeu 404 |
| 24/11 21:04 | Link do repositório, de novo | Leu a raiz e a pasta `app` do repositório (público); as leituras seguintes foram recusadas |

### A.9 Prompts de documentação (1)

| Data/hora | Prompt | Saída |
| --- | --- | --- |
| 10/11 19:59 | "O README tem hoje só duas linhas. Ele precisa explicar o projeto para a equipe inteira." Checklist: requisitos e como rodar; regras de branch e Pull Request; lista de IDs das seções; link do Figma e do site de teste | `README.md` com requisitos (Git, Node.js LTS, VS Code), `npm install` e `npm run dev`, estrutura de pastas, regras de branch e PR, tabela de IDs das seções (proposta pela IA, a confirmar no `home.tsx`) e espaços para os links do Figma e da Vercel |

## Registro B: Menu e Hero (Carlos Daniel)

Fonte: PDF "Repositório de Prompts". O registro informa o objetivo, o contexto enviado e os problemas encontrados de cada prompt.

| ID | Objetivo | Contexto enviado | Problemas encontrados e resultado |
| --- | --- | --- | --- |
| M1 | Consultar os `id` das seções dos colegas na `main` sem merge e reorganizar `Header.tsx`, `Hero.tsx` e `VoltarAoTopo.tsx` em pastas | Estrutura de diretórios e necessidade de manter a branch isolada | Nenhum problema; arquivos reorganizados e enviados sem conflito |
| M2 | Validar o primeiro Pull Request e diagnosticar o bloqueio da Vercel | Prints do PR (`feature/menu-hero` contra `main`) e do erro de autorização | A Vercel bloqueou o preview por permissão em repositório privado da conta do proprietário; não havia falha de compilação |
| M3 | Corrigir o corte da gaveta do menu mobile no Safari/iOS e alinhar o link "Produtos" e os botões às seções reais | Gravação de tela e o `Header.tsx` | O `backdrop-blur` no `<header>` criava um novo contexto de empilhamento no iOS e limitava a altura da gaveta. A correção usou `100dvh` e moveu a gaveta para fora do `<header>` |
| M4 | Listar todos os `id` de `origin/main` sem fazer merge | Necessidade de manter o histórico limpo | A primeira consulta saiu paginada; foi preciso `--no-pager` no `git grep`. IDs obtidos: `#historia`, `#frutas`, `#qualidade`, `#persona`, `#rodape` e `#cotacao` |
| M5 | Testar `Header.tsx` e `Hero.tsx` localmente antes dos commits | Validar âncoras entre as seções e o mobile no DevTools | Nenhum problema; as âncoras rolaram até as seções e o menu mobile funcionou sem cortes |
| M6 | Abrir novo PR depois do encerramento do anterior e descrever as correções | Print das Pull Requests: o anterior já estava mergeado e havia novos commits | Novo PR criado sem conflitos ("Able to merge") e enviado para revisão do Tech Leader |

## Registro C: Parte 7 (formulário, rodapé e WhatsApp)

Fonte: documento "Prompts utilizados no desenvolvimento da parte 7". O documento lista só os prompts, sem as respostas da IA nem o que foi adotado, e descreve a ferramenta como apoio para entender a tarefa e tirar dúvidas pontuais.

| ID | Tema | Prompt |
| --- | --- | --- |
| F1 | Entendimento da tarefa | "Vou compartilhar o protótipo no Figma e o documento de divisão de tarefas da equipe. Sou responsável pela parte 7. Me ajude a entender o escopo dessa parte." |
| F2 | Entendimento da tarefa | "O botão flutuante de WhatsApp também faz parte da minha atividade?" |
| F3 | Rodapé | "Estou com um problema: o rodapé não está ocupando toda a largura da tela em todos os formatos de PC. Quais são as possíveis soluções para que ele ocupe a largura toda?" |
| F4 | Formulário de contato | "Como o projeto é em equipe e será apresentado para uma empresa, não quero que as mensagens cheguem no meu email pessoal. Quais são as alternativas?" |
| F5 | Formulário de contato | "O editor está apontando erros nesse trecho e não estou conseguindo identificar o que está causando isso." |

## Registro D: seções Persona e Fluxo (Dev 3)

**S1 · Implementar as duas seções da home**

```text
CONTEXTO
Projeto: site institucional Eurofrut (acadêmico, em equipe).
Stack: React 19, React Router v7 (SSR), TypeScript, Tailwind CSS v4, Vite.
Repositório: github.com/joaovictortvs/eurofrut
Design: Figma, frame de 1280px, nós PersonaChooserSection (1:51) e ProcessFlowSection (1:209).

OBJETIVO
Implementar duas seções da home, de responsabilidade do Dev 3:
1. "Você está comprando ou fornecendo?": dois cards, "Sou Comprador" e "Sou Produtor". Cada um tem texto curto, lista de itens e botão.
2. "Cada etapa, com o mesmo padrão de controle": fluxo campo → porto, com as etapas em sequência. Cada etapa tem ícone, nome e descrição, ligadas por linha ou seta. Ao tocar numa etapa, exibir a explicação dela.

REQUISITOS
- Reproduzir o Figma com fidelidade (medidas, cores, tipografia, espaçamentos, ícones). Usar os textos exatos do design.
- Responsivo: o layout de 6 colunas do Figma deve virar 2 colunas e depois 1 coluna em telas menores. Sem rolagem horizontal da página.
- Acessível: elementos interativos como <button>/<a>, estado ativo via aria-pressed/aria-expanded, foco visível e navegação por teclado.
- Dados separados da apresentação (arquivo de dados por seção), no padrão dos componentes existentes.
- Reutilizar tokens e padrões já existentes no projeto (app.css, estrutura de seção com id e aria-labelledby).
- Inserir as seções na home sem remover nem alterar seções de outros desenvolvedores.

RESTRIÇÕES
- Não inventar conteúdo. O que o Figma não define (texto de explicação por etapa, destino dos botões) deve ficar sinalizado como pendência, sem preenchimento fictício.
- Não alterar arquivos fora do escopo nem sobrescrever trabalho de colegas.
- Não adicionar dependências. Não incluir package-lock.json no commit.

CRITÉRIOS DE ACEITE
- npm run typecheck e npm run build passam sem erros.
- Verificado em 1280, 768 e 390 px, sem overflow horizontal.
- Clique e teclado funcionam em cada etapa.
- Relatório final com: arquivos criados e alterados, o que foi validado, o que não foi validado e as pendências.
```

**S2 · Preparar a entrega (Git e Pull Request)**

```text
OBJETIVO
Preparar a entrega do trabalho seguindo o fluxo do README do projeto.

PROCEDIMENTO
1. Atualizar a main (git pull).
2. Criar branch no padrão feature/<nome> ou fix/<nome>. Nunca commitar na main.
3. Stagear somente os arquivos relacionados à tarefa. Excluir package-lock.json e qualquer arquivo não relacionado.
4. Commit em mensagem objetiva (Conventional Commits), por exemplo:
   feat(home): adiciona seções Comprador/Produtor e fluxo campo → porto
5. Push da branch e abertura do PR para a main.

RESTRIÇÕES
- Sem force push, sem reset destrutivo, sem alteração na main.
- Sem linhas de coautoria ou atribuição ao Claude nas mensagens de commit.
- Autoria do commit corresponde a quem de fato o realiza.

CRITÉRIOS DE ACEITE
- npm run build passa antes do push.
- git status limpo após o commit.
- O PR descreve o que mudou, como foi validado e as pendências conhecidas.
```

## Registro E: Qualidade, Seis Dimensões, planejamento, Trello e Git (Dev 5)

Fonte: PDF "Registro de Uso Consciente de IA". A coluna "Resposta e uso" resume o que a autora registrou. Prompts com "(print)" ou "(anexo)" levaram captura de tela ou arquivo.

### E.A Entendimento do protótipo e divisão da equipe (Q1 a Q17)

| ID | Prompt | Resposta e uso |
| --- | --- | --- |
| Q1 | Pediu para a IA acessar o protótipo pelo link do Figma | Informou que o acesso é bloqueado e orientou exportar os frames em PNG ou PDF |
| Q2 | Enviou captura da página inteira e pediu análise de arquitetura de informação, hierarquia visual, acessibilidade e contraste | Apontou pontos fortes (segmentação B2B/Produtor, paleta) e melhori |