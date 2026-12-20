import { useEffect, useState } from 'react'
import type { Order } from './types'
import { bundledOrder, loadOrder } from './data'
import { demoStates, type DemoStateKey } from './statuses'
import StatusBoard from './components/StatusBoard'
import ItemsTable from './components/ItemsTable'
import SummaryPanel from './components/SummaryPanel'

export default function App() {
  const [order, setOrder] = useState<Order>(bundledOrder)
  const [stateKey, setStateKey] = useState<DemoStateKey>('offer')
  const state = demoStates.find((s) => s.key === stateKey) ?? demoStates[0]

  useEffect(() => {
    loadOrder().then((fresh) => {
      if (fresh) setOrder(fresh)
    })
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand">
            <svg className="brand-mark" width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <circle cx="13" cy="13" r="8" stroke="#d9480f" strokeWidth="5" />
            </svg>
            <span className="brand-name">Учебный поставщик</span>
            <span className="brand-sub">Кабинет покупателя</span>
          </div>
          <div className="header-meta">
            Заявка № {order.number}
          </div>
        </div>
      </header>

      <main className="page">
        <div className="title-row reveal">
          <div className="title-block">
            <h1>
              <span className="title-kicker">Заявка №</span>
              <span className="title-number">{order.number}</span>
            </h1>
            <p className="title-sub">
              {order.payer.name} · {order.totalCount} позиций труб и фитингов · учебные данные
            </p>
          </div>
          <div className="demo-switch" role="group" aria-label="Демонстрация состояний кабинета">
            <span className="demo-switch-label">Демонстрация состояний</span>
            <div className="demo-switch-buttons">
              {demoStates.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className={s.key === stateKey ? 'is-active' : ''}
                  aria-pressed={s.key === stateKey}
                  onClick={() => setStateKey(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="top-grid">
          <StatusBoard state={state} />
          <SummaryPanel order={order} state={state} />
        </div>

        <ItemsTable order={order} state={state} />
      </main>

      <footer className="site-footer">
        Учебный прототип кабинета покупателя. Данные и реквизиты вымышленные, счёт не предназначен для оплаты.
      </footer>
    </>
  )
}
