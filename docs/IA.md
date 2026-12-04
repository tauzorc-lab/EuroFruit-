# Relatório de uso de IA e ferramentas utilizadas

*Projeto Eurofrut · site institucional · resumo geral do grupo* 

## 1. Ferramentas utilizadas

### 1.1 Inteligência artificial

| Item | Descrição | 
| ----- | ----- | 
| Modelo | **Claude Opus 5.5** (Anthropic), nos cinco registros, conforme informado pelo grupo | 
| Gemini | Google. Usado também no Registro A; versão não informada | 
| Interface | Chat do claude.ai (Registro A). Nos demais registros a interface não é informada | 
| Conector do GitHub | Somente leitura, usado no Registro A a partir de 24/11. A IA nunca fez commit ou push | 
| Conector do Trello | Usado no Registro E (Dev 5) para criar e atualizar cards. A permissão de escrita foi controlada pela desenvolvedora | 
| IA no site | Nenhuma. O site não chama IA em produção: o `package.json` não tem SDK de IA (Registro A) e o prompt do Dev 3 proíbe novas dependências | 

### 1.2 Ferramentas de apoio citadas nos registros

| Ferramenta | Uso | 
| ----- | ----- | 
| Figma | Protótipo do site. A IA não conseguiu abri-lo, então a equipe enviou prints, exportações e uma gravação de tela | 
| GitHub | Repositório privado, branches, Pull Requests e code review | 
| Git e VS Code | Fluxo de branches, `stash`, merge e resolução de conflitos | 
| Node.js (LTS), npm e Vite | Instalação e servidor local (`npm run dev`, `http://localhost:5173`) | 
| React 19, React Router v7 (SSR), TypeScript e Tailwind CSS v4 | Stack do site | 
| Vercel | Deploy e preview (o preview automático foi bloqueado por permissão no repositório privado) | 
| Trello | Quadro de gestão, backlog e cronograma | 
| DevTools do navegador | Testes de responsividade e inspeção visual | 

## 2. Relatório de uso

### 2.1 Resumo por registro

| Registro | Escopo | Prompts | Para que a IA foi usada | 
| ----- | ----- | ----- | ----- | 
| A | FAQ, História, Depoimentos, Calendário de safra, `Botao`, `CampoText`, `Card`, `app.css`, SEO e deploy | 93 | Código das seções e componentes (74), apoio de Git, deploy e acesso ao repositório (18) e documentação (1) | 
| B | Menu e Hero (Carlos Daniel) | 6 | Depuração do menu mobile no Safari/iOS, âncoras entre as seções, commits e Pull Requests | 
| C | Parte 7: formulário, rodapé e botão de WhatsApp | 5 | Entender o escopo, resolver a largura do rodapé, escolher onde receber as mensagens do formulário e achar erros no editor | 
| D | Seções Persona e Fluxo (Dev 3) | 2 | Implementar as duas seções com critérios de aceite e preparar a entrega por Git e Pull Request | 
| E | Qualidade, Seis Dimensões, planejamento e Trello (Dev 5) | 90 | Análise do protótipo e divisão da equipe, ambiente e Git, código das seções, cards e cronograma no Trello | 
| **Total** |  | **196** |  | 

### 2.2 Principais usos da IA

* **Construção de código:** seções, componentes reutilizáveis e tokens de CSS, sempre aplicados pela equipe nos arquivos do projeto.

* **Medidas e textos do protótipo:** extraídos de prints e de uma gravação de tela, já que a IA não acessava o Figma.

* **Depuração:** erros de sintaxe, nomes de variáveis CSS, overflow no celular e problemas de empilhamento no iOS.

* **Git e entrega:** branches, `stash`, merge, Pull Requests e deploy na Vercel.

* **Planejamento e gestão:** divisão do trabalho entre 7 devs, backlog e cronograma no Trello, README e documento de estrutura do quadro.

### 2.3 Como a equipe validou o que a IA entregou

* Execução local (`npm run dev`) e inspeção no navegador, em desktop e celular.

* `npm run typecheck` e build antes de enviar o código.

* Code review do Dev 1, que levou à refatoração da seção de Qualidade para usar o `Card` compartilhado.

* Conferência visual contra o Figma (cores, grid, tipografia). A IA valida sintaxe, tipagem e build, mas não vê a tela renderizada.

### 2.4 Limites observados

* A IA não abriu o Figma nem o repositório privado. O contorno foi enviar prints, gravação de tela, um `.zip` da `main` e arquivos pontuais.

* Algumas cores, medidas e a fonte do protótipo são estimativas feitas a partir de imagens e precisam ser conferidas no Figma. Houve legendas inventadas na seção História.

* Os textos das Seis Dimensões são provisórios, e respostas do FAQ, períodos de safra e depoimentos dependem do cliente.

* Os prompts do Gemini (Registro A) não constam nas contagens deste relatório.

* Os Registros C e D trazem só os prompts, sem as respostas da IA nem o resultado.