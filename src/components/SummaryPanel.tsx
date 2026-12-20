import { derivedTotalKopecks } from '../data'
import type { Order } from '../types'
import { rubles } from '../format'
import type { DemoState } from '../statuses'

interface Props {
  order: Order
  state: DemoState
}

export default function SummaryPanel({ order, state }: Props) {
  const total = derivedTotalKopecks(order)
  const matchedCount = state.showOffers ? order.processedCount : 0
  const paymentLabel = state.invoiceReady
    ? state.paymentIndex === 2
      ? 'Оплачен'
      : 'Ожидает оплаты'
    : 'Счёт не выставлен'

  return (
    <section className="panel summary reveal" style={{ animationDelay: '120ms' }} aria-label="Итог и оплата">
      <h2 className="panel-title">Итог по заявке</h2>

      {state.totalMode === 'none' ? (
        <p className="summary-total is-empty">
          <span className="summary-value">Определяется</span>
          <span className="summary-note">после подбора позиций</span>
        </p>
      ) : (
        <p className="summary-total">
          <span className="summary-value">{rubles(total)}</span>
          <span className="summary-note">
            {state.totalMode === 'preliminary'
              ? `предварительно · подобрано ${matchedCount} из ${order.totalCount} позиций`
              : `счёт ${order.invoice.number} · ${matchedCount} из ${order.totalCount} позиций`}
          </span>
        </p>
      )}

      <div className="summary-row">
        <span className="summary-row-label">Оплата</span>
        <span className={`chip ${state.paymentIndex === 2 ? 'chip-success' : state.paymentIndex === 1 ? 'chip-pending' : 'chip-neutral'}`}>
          {paymentLabel}
        </span>
      </div>

      {state.invoiceReady ? (
        <a className="btn btn-primary" href={`materials/${order.invoice.filename}`} download={order.invoice.filename}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2v8m0 0L5 7.2M8 10l3-2.8M3 12.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Скачать счёт (PDF)
        </a>
      ) : (
        <button className="btn btn-primary" type="button" disabled>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2v8m0 0L5 7.2M8 10l3-2.8M3 12.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Счёт появится после подбора
        </button>
      )}

      {state.totalMode !== 'none' && (
        <p className="warning">
          <span className="warning-icon" aria-hidden="true">!</span>
          <span>
            Итог предварительный: позиция 10 ожидает подбора и в счёт не включена. После подбора сумма может измениться.
          </span>
        </p>
      )}

      <dl className="requisites">
        <div className="requisites-item">
          <dt>Плательщик</dt>
          <dd>{order.payer.name}</dd>
        </div>
        <div className="requisites-item">
          <dt>ИНН / КПП</dt>
          <dd>{order.payer.inn} / {order.payer.kpp}</dd>
        </div>
        <div className="requisites-item">
          <dt>Адрес</dt>
          <dd>{order.payer.address}</dd>
        </div>
        <div className="requisites-item">
          <dt>Почта</dt>
          <dd>{order.payer.email}</dd>
        </div>
      </dl>

      <p className="summary-fineprint">{order.invoice.note} Реквизиты вымышленные.</p>
    </section>
  )
}
