import type { Order } from '../types'
import { rubles } from '../format'
import type { DemoState } from '../statuses'

interface Props {
  order: Order
  state: DemoState
}

export default function ItemsTable({ order, state }: Props) {
  const matched = order.items.filter((item) => item.status === 'matched').length

  return (
    <section className="items-section reveal" style={{ animationDelay: '180ms' }}>
      <div className="items-head">
        <h2>Позиции заявки</h2>
        <p className="items-caption">
          Показано {matched} из {order.totalCount}: имя из вашей заявки и предложенный товар поставщика.
        </p>
      </div>

      <table className="items">
        <caption className="visually-hidden">Позиции заявки № {order.number}: наименование, количество, цена, сумма, срок отгрузки и статус подбора</caption>
        <thead>
          <tr>
            <th scope="col">Позиция</th>
            <th scope="col">Кол-во</th>
            <th scope="col">Цена за ед.</th>
            <th scope="col">Сумма</th>
            <th scope="col">Отгрузка</th>
            <th scope="col">Статус</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => {
            const matchedNow = state.showOffers && item.status === 'matched'
            return (
              <tr key={item.id} className={matchedNow ? '' : 'is-pending'}>
                <th scope="row" className="cell-position">
                  <span className="client-name">{item.clientName}</span>
                  {matchedNow ? (
                    <span className="offer">
                      <span className="offer-label">Предложение поставщика</span>
                      <span className="offer-name">{item.supplierName}</span>
                      <span className="offer-sku">арт. {item.supplierSku}</span>
                    </span>
                  ) : (
                    <span className="offer">
                      <span className="offer-waiting">Предложение готовится</span>
                    </span>
                  )}
                </th>
                <td data-label="Кол-во" className="cell-qty">{item.quantity} {item.unit}</td>
                <td data-label="Цена за ед." className="cell-num">
                  {matchedNow && item.unitPriceKopecks !== null ? rubles(item.unitPriceKopecks) : <span className="na" title="Появится после подбора">—</span>}
                </td>
                <td data-label="Сумма" className="cell-num">
                  {matchedNow && item.lineTotalKopecks !== null ? rubles(item.lineTotalKopecks) : <span className="na" title="Появится после подбора">—</span>}
                </td>
                <td data-label="Отгрузка" className="cell-eta">
                  {matchedNow && item.shippingEta ? item.shippingEta : <span className="na">после подбора</span>}
                </td>
                <td data-label="Статус">
                  <span className={`chip ${matchedNow ? 'chip-success' : 'chip-pending'}`}>
                    {matchedNow ? 'Подобрано' : 'Ожидает подбора'}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <p className="items-footnote">
        Позиция 10 ожидает подбора: цены и срока пока нет, в итог и счёт она не включена.
      </p>
    </section>
  )
}
