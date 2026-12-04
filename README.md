# EUROFRUT

Site institucional oficial da **EUROFRUT**, empresa de frutas para o mercado interno e para exportação, com foco em seleção, classificação e rastreabilidade. Desenvolvido durante o Programa de Residência Tecnológica do Porto Digital.

- Site de teste: https://eurofrut.vercel.app
- Protótipo no Figma: https://www.figma.com/proto/KsoTtE1wciLwLmOmq0ws1i/Eurofrut

## Objetivo

- Apresentar a empresa, sua história e seus diferenciais de qualidade.
- Mostrar o catálogo de frutas, separado por mercado interno e exportação.
- Informar a disponibilidade sazonal pelo calendário de safra.
- Levar o visitante ao contato comercial, com solicitação de cotação e de visita.
- Atender dois públicos: compradores e produtores.

## Seções da página

| Seção | Descrição |
|---|---|
| Header e Hero | Navegação, menu mobile e chamada principal |
| Frutas | Catálogo com filtros por mercado interno e exportação |
| Qualidade | Seleção, classificação e rastreabilidade |
| Sou comprador / Sou produtor | Direciona cada público |
| Fluxo campo até o porto | Mostra o caminho do produto |
| História | Trajetória da empresa |
| FAQ | Perguntas frequentes, com botões de calendário e de solicitar visita |
| Calendário de safra e cotação | Disponibilidade e contato comercial |

## Tecnologias

- React Router v7 (modo framework, com SSR)
- TypeScript
- Tailwind CSS v4
- Vercel (deploy)
- Figma (design)

## Requisitos

- Git
- Node.js (versão LTS)
- VS Code (recomendado, com a extensão Tailwind CSS IntelliSense)

Para conferir a instalação:

```bash
git --version
node --version
```

## Como rodar localmente

```bash
git clone https://github.com/joaovictortvs/eurofrut.git
cd eurofrut
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |

## Variáveis de ambiente, chaves de API e serviços de IA

- **Variáveis obrigatórias:** nenhuma. O projeto não exige arquivo `.env` nem chaves de API para rodar ou gerar o build.
- **Serviços de IA em tempo de execução:** o site não usa APIs de IA. Portanto, não há chaves de IA para configurar.
- **Se novas integrações forem adicionadas** (APIs de IA, envio de formulário etc.):
  1. Crie um arquivo `.env` na raiz do projeto (mantenha-o fora do Git, no `.gitignore`).
  2. Nunca coloque chaves secretas no código nem em variáveis expostas ao navegador.
  3. Cadastre as mesmas variáveis no painel da Vercel antes do deploy.

## Uso de IA no desenvolvimento

A IA foi usada como apoio durante o desenvolvimento. A documentação está em:

- [`docs/IA.md`](docs/IA.md): ferramentas de IA usadas, contexto de uso e prompts centrais.
- [`docs/PROMPTS.md`](docs/PROMPTS.md): histórico cronológico dos prompts, ligado aos PRs e commits.
- [`docs/PROMPTS_QUE_FALHARAM.md`](docs/PROMPTS_QUE_FALHARAM.md): prompts que falharam, como foram ajustados e como validamos o resultado.

## Fluxo de desenvolvimento

1. Cada tarefa é um card no Trello, atribuído a um dev.
2. O dev cria uma branch própria: `feature/nome` ou `fix/nome`.
3. Os commits seguem o padrão Conventional Commits (`feat`, `fix`, `style`, `docs`).
4. O dev abre um Pull Request para a `main`, registrando no mesmo PR os prompts de IA usados em `docs/PROMPTS.md`.
5. Cada PR gera um preview na Vercel, que a equipe revisa (inclusive no celular) antes do merge.

## Equipe

| Integrante | Responsabilidade |
|---|---|
| joaovictortvs | Mantenedor; seções História e FAQ |
| pierremeloo | Seções Sou comprador/Produtor e fluxo campo até o porto |
| igor1209 | Filtros por mercado e novas frutas |
| cms7-bot | Ajustes de tipografia na seção de qualidade |
| Cdsilva-dev | Menu mobile (Header) e âncoras do hero |
| danianjosm | Formulário, rodapé, botão flutuante |

## Pendências

- Completar os dados de Melão, Melancia e Goiaba (foto, descrição, embalagem e disponibilidade).
- Definir o domínio de produção.
