import type { PerguntaFaq } from "~/types/faq";

export const tituloFaq = "Quatro perguntas que todo produtor faz antes de fechar.";
export const introFaq =
  "Antes de decidir, produtores costumam validar legitimidade, operação, prazos e risco — muitas vezes conversando com outros produtores antes mesmo de acessar o site. Estas respostas existem para confirmar o que a conversa informal já indicou.";

// PENDENTE: o print só mostra a resposta da 1ª pergunta. Peça as outras ao cliente/Figma.
export const perguntas: PerguntaFaq[] = [ 
  {
    id: "quem-e",
    pergunta: "Quem é a EuroFrut?",
    resposta:
      "Grupo agrocomercial em operação desde 2000, com origem na produção rural e atuação em toda a cadeia — da originação à exportação. Jundal é a unidade do grupo voltada à exportação.",
  },
  { id: "parceria", pergunta: "Como funciona a parceria?", resposta: "TODO" },
  { id: "pagamento", pergunta: "Quando eu recebo?", resposta: "TODO" },
  { id: "confianca", pergunta: "Posso confiar?", resposta: "TODO" },
];