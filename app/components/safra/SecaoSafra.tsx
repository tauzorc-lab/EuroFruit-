import { useEffect, useRef, useState } from "react";
import { Botao } from "../componentsReutilizaveis/Botao";
import { frutas } from "../frutas/dadosFrutas";
import { MESES, mesesDisponiveis } from "./calendarioSafra";

/*
 * Calendário de safra (id "safra").
 * Fica oculto até o endereço ter #safra (botão "Calendário de safra" do FAQ).
 * Os períodos vêm de `disponibilidade` em dadosFrutas.ts: edite lá.
 * Frutas sem período aparecem com a faixa "Disponibilidade sob consulta".
 *
 * Layout:
 * - Celular (< 768px): cada fruta vira um bloco com os 12 meses em letras (J F M A...),
 *   ocupando 100% da largura, sem barra de rolagem.
 * - Tablet/desktop (>= 768px): tabela completa com os meses por extenso.
 */
export function SecaoSafra() {
  const [aberta, setAberta] = useState(false);
  const secao = useRef<HTMLElement>(null);

  useEffect(() => {
    const sincronizar = () => setAberta(window.location.hash === "#safra");
    sincronizar();
    window.addEventListener("hashchange", sincronizar);
    return () => window.removeEventListener("hashchange", sincronizar);
  }, []);

  useEffect(() => {
    if (!aberta) return;
    secao.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    secao.current?.focus({ preventScroll: true });
  }, [aberta]);

  function fechar() {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setAberta(false);
    document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
  }

  if (!aberta) return null;

  const linhas = frutas.map((f) => ({ fruta: f, meses: mesesDisponiveis(f.disponibilidade) }));

  return (
    <section
      id="safra"
      ref={secao}
      tabIndex={-1}
      aria-labelledby="titulo-safra"
      className="relative w-full min-w-0 max-w-full scroll-mt-28 overflow-x-hidden px-4 py-16 outline-none md:px-6 md:py-20"
      style={{ backgroundColor: "var(--fundo-pagina)" }}
    >
      <h2
        id="titulo-safra"
        className="mx-auto max-w-5xl text-center font-bold"
        style={{
          fontSize: "clamp(2.25rem, 6vw, 6rem)",
          lineHeight: 0.95,
          letterSpacing: "-0.07em",
          color: "var(--verde-botao)",
        }}
      >
        Calendário de safra
      </h2>

      <p
        className="mx-auto mt-6 max-w-3xl text-center"
        style={{ fontSize: "clamp(1.0625rem, 1.6vw, 1.75rem)", color: "var(--texto-escuro)" }}
      >
        Veja em quais meses cada fruta está disponível.
      </p>

      {linhas.length > 0 && (
        <div className="mx-auto mt-10 min-w-0 max-w-6xl md:mt-12">
          {/* ===================== CELULAR: blocos sem rolagem ===================== */}
          <ul className="m-0 w-full list-none space-y-5 p-0 md:hidden">
            {linhas.map(({ fruta, meses }) => (
              <li key={fruta.id} className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-bold" style={{ fontSize: "1.125rem", color: "var(--texto-escuro)" }}>
                    {fruta.nome}
                  </span>
                  {fruta.disponibilidade && (
                    <span className="text-xs opacity-70" style={{ color: "var(--texto-escuro)" }}>
                      {fruta.disponibilidade}
                    </span>
                  )}
                </div>

                {meses ? (
                  <div
                    role="img"
                    aria-label={`${fruta.nome}: disponível em ${MESES.filter((_, i) => meses[i]).join(", ")}`}
                    className="grid w-full grid-cols-12"
                  >
                    {meses.map((ativo, i) => (
                      <div
                        key={MESES[i]}
                        aria-hidden="true"
                        className={[
                          "flex h-7 items-center justify-center text-[11px] font-bold leading-none",
                          ativo && !meses[i - 1] ? "rounded-l-full" : "",
                          ativo && !meses[i + 1] ? "rounded-r-full" : "",
                        ].join(" ")}
                        style={{
                          backgroundColor: ativo ? "var(--verde-botao)" : "var(--verde-claro-card)",
                          color: ativo ? "#fff" : "var(--texto-escuro)",
                          opacity: ativo ? 1 : 0.75,
                        }}
                      >
                        {MESES[i].charAt(0).toUpperCase()}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className="flex h-7 w-full items-center justify-center rounded-full border border-dashed text-xs"
                    style={{ borderColor: "var(--verde-botao)", color: "var(--texto-escuro)" }}
                  >
                    Disponibilidade sob consulta
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* ===================== TABLET/DESKTOP: tabela completa ===================== */}
          <div className="relative hidden w-full max-w-full overflow-x-auto pb-3 md:block">
            <table className="w-full border-separate border-spacing-x-0 border-spacing-y-3">
              <caption className="sr-only">Meses de disponibilidade de cada fruta</caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-40 pb-1 text-left text-sm font-bold"
                    style={{ color: "var(--texto-escuro)" }}
                  >
                    Fruta
                  </th>
                  {MESES.map((m) => (
                    <th
                      key={m}
                      scope="col"
                      className="pb-1 text-center text-sm font-bold"
                      style={{ color: "var(--texto-escuro)" }}
                    >
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {linhas.map(({ fruta, meses }) => (
                  <tr key={fruta.id}>
                    <th scope="row" className="pr-3 text-left" style={{ color: "var(--texto-escuro)" }}>
                      <span className="block font-bold" style={{ fontSize: "clamp(1rem, 1.6vw, 1.5rem)" }}>
                        {fruta.nome}
                      </span>
                      {fruta.disponibilidade && (
                        <span className="block text-sm font-normal opacity-70">{fruta.disponibilidade}</span>
                      )}
                    </th>

                    {meses ? (
                      meses.map((ativo, i) => (
                        <td key={MESES[i]} className="p-0">
                          <div
                            className={[
                              "h-8",
                              ativo && !meses[i - 1] ? "rounded-l-full" : "",
                              ativo && !meses[i + 1] ? "rounded-r-full" : "",
                            ].join(" ")}
                            style={{ backgroundColor: ativo ? "var(--verde-botao)" : "var(--verde-claro-card)" }}
                          >
                            <span className="sr-only">{ativo ? "Disponível" : "Indisponível"}</span>
                          </div>
                        </td>
                      ))
                    ) : (
                      <td colSpan={12} className="p-0">
                        <div
                          className="flex h-8 items-center justify-center rounded-full border border-dashed text-sm"
                          style={{ borderColor: "var(--verde-botao)", color: "var(--texto-escuro)" }}
                        >
                          Disponibilidade sob consulta
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Botao text="Solicitar cotação" tamanho="cotacao" href="#cotacao" />
        <Botao text="Fechar calendário" tamanho="cotacao" variante="secundario" onClick={fechar} />
      </div>
    </section>
  );
}