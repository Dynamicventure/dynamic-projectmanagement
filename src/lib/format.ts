const eur = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  useGrouping: "always",
});
const data = new Intl.DateTimeFormat("it-IT", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

/** 1500 -> "1.500,00 €" */
export function formatEuro(importo: number): string {
  return eur.format(importo);
}

/** Date o stringa ISO -> "16/12/2026" */
export function formatData(valore: Date | string): string {
  return data.format(typeof valore === "string" ? new Date(valore) : valore);
}
