import { useEffect, useRef, useState } from "react";
import { Botao } from "../componentsReutilizaveis/Botao";
import { frutas } from "../frutas/dadosFrutas";
import { MESES, mesesDisponiveis } from "./calendarioSafra";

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
      className="scroll-mt-28 px-6 py-20 outline-none"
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
        <div className="mx-auto mt-12 max-w-6xl overflow-x-auto">
          <table className="w-full min-w-[40rem] border-separate border-spacing-x-0 border-spacing-y-3">
            <caption className="sr-only">Meses de disponibilidade de cada fruta</caption>
            <thead>
              <tr>
                <th scope="col" className="w-40 pb-1 text-left text-sm font-bold" style={{ color: "var(--texto-escuro)" }}>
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
                  <th scope="row" className="pr-4 text-left" style={{ color: "var(--texto-escuro)" }}>
                    <span className="block font-bold" style={{ fontSize: "clamp(1.125rem, 1.6vw, 1.5rem)" }}>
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
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Botao text="Solicitar cotação" tamanho="cotacao" href="#cotacao" />
        <Botao text="Fechar calendário" tamanho="cotacao" variante="secundario" onClick={fechar} />
      </div>
    </section>
  );
}