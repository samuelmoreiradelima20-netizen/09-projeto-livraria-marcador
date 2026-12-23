export function formatCurrency(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("O valor precisa ser um número válido.");
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}