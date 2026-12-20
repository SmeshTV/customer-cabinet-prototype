import { processSteps, paymentSteps, type DemoState } from '../statuses'

interface Props {
  state: DemoState
}

export default function StatusBoard({ state }: Props) {
  return (
    <section className="panel status-board reveal" style={{ animationDelay: '60ms' }}>
      <h2 className="panel-title">Ход обработки заявки</h2>

      <ol className="track" aria-label="Этапы обработки заявки">
        {processSteps.map((step, i) => {
          const kind = i < state.processIndex ? 'done' : i === state.processIndex ? 'current' : 'future'
          return (
            <li key={step.title} className={`track-step is-${kind}`} aria-current={kind === 'current' ? 'step' : undefined}>
              <span className="track-marker" aria-hidden="true">
                {kind === 'done' ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6.5 4.8 9 10 3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : null}
              </span>
              <span className="track-label">{step.title}</span>
              <span className="track-desc">{step.desc}</span>
            </li>
          )
        })}
      </ol>

      <div className="payment-track">
        <h3 className="panel-subtitle">Оплата</h3>
        <ol className="payment-steps" aria-label="Этапы оплаты">
          {paymentSteps.map((label, i) => {
            const kind = i < state.paymentIndex ? 'done' : i === state.paymentIndex ? 'current' : 'future'
            return (
              <li key={label} className={`payment-step is-${kind}`} aria-current={kind === 'current' ? 'step' : undefined}>
                {label}
              </li>
            )
          })}
        </ol>
      </div>

      <p className="next-step">
        <span className="next-label">Что дальше</span>
        {state.next}
      </p>
    </section>
  )
}
