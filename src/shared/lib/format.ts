export const formatPrice = (value: number, currency = "₽"): string => {
  return `${value.toLocaleString("ru-RU", { maximumFractionDigits: 0 })} ${currency}`
}

export const formatDate = (iso: string): string => {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export const pluralize = (n: number, forms: [string, string, string]): string => {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1]
  return forms[2]
}
