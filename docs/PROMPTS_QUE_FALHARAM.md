# 1.5 Exemplos de prompts que falharam

*Projeto Eurofrut · Seções analisadas: Calendário de safra (SecaoSafra.tsx) e História (SecaoHistoria.tsx) · 03/12/2026*

Abaixo estão três prompts em que a primeira resposta da IA não resolveu o problema, o que foi ajustado e como o resultado foi validado.

## Exemplo 1: Overflow horizontal da página no mobile

**Prompt:** "Reajuste o código para que o calendário de safra não dê overflow na tela e crie aquela barra de rolagem no mobile."

**O que falhou:** A IA culpou os textos `sr-only` (posição absoluta) das células e propôs `relative` na área de rolagem, `overflow-x-clip` na seção e coluna fixa (sticky). Ao testar, a equipe constatou que a página continuava com rolagem lateral ("o calendário continua abrindo barra de rolagem").

**Causa provável:** A IA diagnosticou só a partir de um componente isolado, sem ver o `home.tsx` e o layout. O estouro vinha, com grande chance, de um elemento pai `flex` ou `grid`, e `overflow-x-clip` não impede que a seção seja esticada pela largura mínima da tabela.

**Ajuste:** O prompt seguinte trouxe o link do repositório. Como ele era privado e a IA não conseguiu abri-lo, ela declarou isso, em vez de inventar o conteúdo, e propôs uma correção mais robusta (`w-full min-w-0 max-w-full overflow-x-hidden` na seção e no wrapper), além de um script de console para localizar o elemento que ultrapassa a largura da tela.

## Exemplo 2: Requisito ambíguo (rolagem desejada ou proibida?)

**Prompt:** O primeiro pedia "criar aquela barra de rolagem no mobile", e o seguinte reclamava que ela "continua abrindo".

**O que falhou:** O requisito ficou contraditório. A IA manteve a tabela com largura mínima de 40rem e rolagem interna, enquanto a intenção real era não ter rolagem nenhuma no celular.

**Ajuste:** O prompt foi reescrito com o arquivo completo anexado e a restrição explícita: "ajustar o tamanho na versão mobile **sem dar barra de rolagem**". A IA entregou um layout em que, abaixo de 768px, cada fruta vira um bloco com 12 colunas (J F M A...) em 100% da largura, e a tabela completa aparece apenas em telas maiores.

## Exemplo 3: Legendas inventadas para completar um texto cortado (seção História)

**Prompt:** "Altere para que esteja sobreposto e complete o resto da 'legenda'." (enviado junto com um print do protótipo em que duas legendas apareciam cortadas)

**O que falhou:** No print, duas legendas terminavam em reticências ("Da produção regional à expansão para novas ..." e "Tecnologia, inovação e integração para ampliar a ..."). A IA completou com textos plausíveis, mas inventados: "novas regiões e mercados" e "ampliar a eficiência da cadeia". Os textos reais do Figma eram "novas regiões e culturas." e "ampliar a cadeia de alimentos.". A IA avisou que o final era uma sugestão e deixou um comentário PENDENTE no código, mas entregou o texto como se estivesse pronto para uso. No mesmo pedido, a sobreposição das fotos foi copiada do print, e depois a equipe constatou que ela era um defeito do protótipo (as imagens não deviam se sobrepor).

**Causa provável:** O texto completo só existia no Figma. A IA não conseguiu abrir o protótipo (o Figma bloqueia acesso automatizado) e só tinha o print cortado. Sem a fonte, ela preencheu a lacuna com o texto mais provável em vez de pedir o conteúdo, e o próprio prompt ("complete o resto") incentivava isso. Pelo mesmo motivo, ela tratou um defeito visual do print como requisito de layout.

**Ajuste:** A equipe enviou um novo print do Figma com as legendas inteiras. A IA trocou os dois textos pelos reais e removeu o comentário PENDENTE. Em seguida, a equipe pediu para abandonar a sobreposição, e o layout foi substituído por três "pílulas" lado a lado, com a legenda abaixo de cada foto.

## Como a equipe validou o output da IA

- **Teste visual no navegador:** abrir a seção (`#safra`) em largura de celular (DevTools) e verificar se a página rola para o lado.
- **Diagnóstico por script:** usar o script de console sugerido para listar elementos que passam da largura da tela, em vez de confiar só na explicação da IA.
- **Revisão contra o código real:** comparar o código gerado com o `SecaoSafra.tsx` do projeto (colar o arquivo inteiro no prompt) e conferir que `calendarioSafra.ts` e `home.tsx` não precisaram mudar.
- **Acessibilidade:** conferir que cada faixa mensal no celular tem `aria-label` com os meses disponíveis (por exemplo, "Manga: disponível em Out, Nov, Dez").
- **Conferência de textos com a fonte:** comparar cada legenda e texto do código com o Figma (ou com o texto do cliente). Todo trecho que a IA "completou" fica marcado como PENDENTE até ser confirmado.

**Lições:** enviar o arquivo completo e o contexto do layout; declarar o requisito de forma inequívoca; testar no navegador antes de aceitar a resposta; não pedir à IA que complete conteúdo que ela não tem (pedir que sinalize o que falta); e não tratar como requisito um defeito que aparece no print do protótipo.
