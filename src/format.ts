const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
})

export function rubles(kopecks: number): string {
  return money.format(kopecks / 100)
}
