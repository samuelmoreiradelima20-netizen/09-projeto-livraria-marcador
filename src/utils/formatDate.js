export function formatDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new TypeError("A data informada é inválida.");
  }

  return new Intl.DateTimeFormat("pt-BR").format(date);
}