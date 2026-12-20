import raw from './data/order.json'
import type { Order } from './types'

export const order = raw as Order

export const derivedTotalKopecks = order.items.reduce(
  (sum, item) => sum + (item.lineTotalKopecks ?? 0),
  0,
)

if (derivedTotalKopecks !== order.totalKopecks) {
  throw new Error('Сумма по позициям не совпадает с итогом заявки')
}
