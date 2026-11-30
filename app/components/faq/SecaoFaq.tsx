import { useState } from "react";
import { Botao } from "../componentsReutilizaveis/Botao";
import { introFaq, perguntas, tituloFaq } from "./dadosFaq";

export function SecaoFaq() {
  // Primeiro item já abre aberto; clicar em outro fecha o anterior.
  const [aberto, setAberto] = useState<string | null>(perguntas[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="titulo-faq"
      className="px-6 py-16"
      style={{ backgroundColor: "var(--faq-fundo)" }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p
            className="font-bold"
            style={{
              color: "var(--texto-escuro)",
              fontSize: "clamp(1.25rem, 2.1vw, 2.375rem)",
              letterSpacing: "-0.05em",
            }}
          >
            Para quem produz
          </p>
          <h2
            id="titulo-faq"
            className="mt-2 font-bold text-white"
            style={{ fontSize: "clamp(2rem, 4.2vw, 4.5rem)", lineHeight: 1, letterSpacing: "-0.05em" }}
          >
            {tituloFaq}
          </h2>
          <p className="mt-6 text-white" style={{ fontSize: "clamp(1rem, 1.5vw, 1.75rem)" }}>
            {introFaq}
          </p>

          {/* No celular os dois botões ficam lado a lado (fonte menor, texto quebra em 2 linhas) */}
          <div className="mt-8 flex flex-nowrap gap-2 max-md:[--btn-faq-fonte:0.9375rem] max-md:[&>*]:flex-1 md:flex-wrap md:gap-4">
            <Botao text="Calendário de safra" tamanho="faq" href="#safra" />
            <Botao
              text="Solicitar visita técnica"
              tamanho="faq"
              variante="secundario"
              href="#cotacao"
            />
          </div>
        </div>

        <div
          className="w-full justify-self-center"
          style={{
            maxWidth: "var(--card-faq-largura)",
            backgroundColor: "var(--card-faq-bg)",
            borderRadius: "var(--card-faq-raio)",
            padding: "var(--card-faq-padding)",
          }}
        >
          {perguntas.map((p) => {
            const isOpen = aberto === p.id;
            return (
              <div key={p.id} className="border-t border-white/70 last:border-b">
                <h3>
                  <button
                    type="button"
                    id={`faq-botao-${p.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-painel-${p.id}`}
                    onClick={() => setAberto(isOpen ? null : p.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{ fontSize: "var(--card-faq-titulo-fonte)", letterSpacing: "-0.05em" }}
                  >
                    <span>{p.pergunta}</span>
                    <span aria-hidden="true" style={{ fontSize: "var(--card-faq-icone)" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-painel-${p.id}`}
                  role="region"
                  aria-labelledby={`faq-botao-${p.id}`}
                  hidden={!isOpen}
                  className="pb-6 font-normal text-white"
                  style={{
                    fontSize: "var(--card-faq-corpo-linha)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {p.resposta}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}