import { useState } from 'react'
import { order } from './data'
import { demoStates, type DemoStateKey } from './statuses'
import StatusBoard from './components/StatusBoard'
import ItemsTable from './components/ItemsTable'
import SummaryPanel from './components/SummaryPanel'

export default function App() {
  const [stateKey, setStateKey] = useState<DemoStateKey>('offer')
  const state = demoStates.find((s) => s.key === stateKey) ?? demoStates[0]

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand">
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
          <div>
            <h1>Заявка № {order.number}</h1>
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
          <SummaryPanel state={state} />
        </div>

        <ItemsTable state={state} />
      </main>

      <footer className="site-footer">
        Учебный прототип кабинета покупателя. Данные и реквизиты вымышленные, счёт не предназначен для оплаты.
      </footer>
    </>
  )
}
