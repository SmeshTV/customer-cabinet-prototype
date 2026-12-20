import raw from './data/order.json'
import type { Order } from './types'

export const bundledOrder = raw as Order

export function derivedTotalKopecks(order: Order): number {
  return order.items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
}

if (derivedTotalKopecks(bundledOrder) !== bundledOrder.totalKopecks) {
  throw new Error('Сумма по позициям не совпадает с итогом заявки')
}

export async function loadOrder(): Promise<Order | null> {
  try {
    const res = await fetch(`/api/orders/${bundledOrder.number}`, { cache: 'no-store' })
    if (!res.ok) return null
    const order = (await res.json()) as Order
    if (derivedTotalKopecks(order) !== order.totalKopecks) return null
    return order
  } catch {
    return null
  }
}
