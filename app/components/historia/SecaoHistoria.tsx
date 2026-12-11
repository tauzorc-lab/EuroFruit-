import { fotosHistoria, textoHistoria, tituloHistoria } from "./dadosHistoria";

// Desce a foto do meio no desktop, para o conjunto não ficar uma linha reta.
const deslocamento = ["", "md:mt-14", ""];

export function SecaoHistoria() {
  return (
    <section
      id="historia"
      aria-labelledby="titulo-historia"
      className="px-6 py-20"
      style={{ backgroundColor: "var(--fundo-pagina)" }}
    >
      <h2
        id="titulo-historia"
        className="mx-auto max-w-5xl text-center font-bold"
        style={{
          fontSize: "clamp(2.5rem, 8vw, 9rem)",
          lineHeight: 0.9,
          letterSpacing: "-0.07em",
          color: "var(--verde-botao)",
        }}
      >
        {tituloHistoria}
      </h2>

      {/* detalhe decorativo entre o título e o texto */}
      <div
        aria-hidden="true"
        className="mx-auto mt-8 h-1.5 w-20 rounded-full"
        style={{ backgroundColor: "var(--laranja-botao)" }}
      />

      <p
        className="mx-auto mt-8 max-w-3xl text-center"
        style={{ fontSize: "clamp(1.0625rem, 1.9vw, 2.125rem)", color: "var(--texto-escuro)" }}
      >
        {textoHistoria}
      </p>

      <ol className="mx-auto mt-16 grid max-w-6xl list-none grid-cols-1 gap-x-8 gap-y-16 p-0 md:grid-cols-3">
        {fotosHistoria.map((f, i) => (
          <li key={f.src} className={`mx-auto w-full max-w-sm md:max-w-none ${deslocamento[i]}`}>
            <figure className="group">
              <div className="relative">
                {/* moldura: a forma de pílula recorta a foto, o zoom fica dentro dela */}
                <div
                  className="overflow-hidden rounded-[999px] shadow-[0_24px_40px_-24px_rgba(17,30,21,0.45)] ring-4 ring-white"
                >
                  <img
                    src={f.src}
                    alt={f.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={{ objectPosition: f.posicao }}
                  />
                </div>

                {/* selo numerado na base da foto */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full font-bold text-white ring-4 ring-[var(--fundo-pagina)]"
                  style={{ backgroundColor: "var(--laranja-botao)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <figcaption
                className="mx-auto mt-10 max-w-xs text-center font-bold"
                style={{
                  fontSize: "clamp(1.25rem, 2vw, 2rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.04em",
                  color: "var(--texto-escuro)",
                }}
              >
                {f.legenda}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}