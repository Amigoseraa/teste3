/**
 * Formatadores compartilhados (moeda, percentual, etc.)
 * Centraliza a formatação para evitar duplicação entre componentes e páginas.
 */

/**
 * Formata um valor numérico como moeda brasileira (BRL).
 *
 * @param {number} value - Valor a ser formatado.
 * @param {object} [options] - Opções extras repassadas ao Intl (ex.: minimumFractionDigits).
 * @returns {string} Valor formatado, ex.: "R$ 1.234,56".
 */
export function formatCurrency(value, { minimumFractionDigits = 2, ...rest } = {}) {
  return Number(value ?? 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits,
    ...rest,
  });
}

/**
 * Formata moeda brasileira sem casas decimais (usado em KPIs e gráficos).
 *
 * @param {number} value - Valor a ser formatado.
 * @returns {string} Valor formatado, ex.: "R$ 1.235".
 */
export function formatCurrencyCompact(value) {
  return formatCurrency(value, { minimumFractionDigits: 0 });
}
