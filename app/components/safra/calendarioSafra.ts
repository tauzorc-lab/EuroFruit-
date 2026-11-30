export const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

const ABREVIACOES = MESES.map((m) => m.toLowerCase());

/**
 * Converte o texto de `disponibilidade` das frutas ("Jun — Mar", "Ano Todo")
 * em 12 booleanos (jan..dez). Retorna null se o texto estiver vazio ou
 * não for reconhecido. Períodos que viram o ano (Jun — Mar) são suportados.
 */
export function mesesDisponiveis(texto?: string): boolean[] | null {
  if (!texto) return null;

  const t = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (t.includes("ano todo")) return MESES.map(() => true);

  const achados = [...t.matchAll(/\b[a-z]{3}/g)]
    .map((m) => ABREVIACOES.indexOf(m[0]))
    .filter((i) => i >= 0);

  if (achados.length !== 2) return null;

  const [inicio, fim] = achados;
  return MESES.map((_, i) => (inicio <= fim ? i >= inicio && i <= fim : i >= inicio || i <= fim));
}
