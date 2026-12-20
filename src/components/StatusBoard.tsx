import { processSteps, paymentSteps, type DemoState } from '../statuses'

interface Props {
  state: DemoState
}

export default function StatusBoard({ state }: Props) {
  return (
    <section className="panel status-board reveal" style={{ animationDelay: '60ms' }}>
      <h2 className="panel-title">Ход обработки заявки</h2>

      <ol className="timeline" aria-label="Этапы обработки заявки">
        {processSteps.map((step, i) => {
          const kind = i < state.processIndex ? 'done' : i === state.processIndex ? 'current' : 'future'
          return (
            <li
              key={step.title}
              className={`timeline-step is-${kind}`}
              aria-current={kind === 'current' ? 'step' : undefined}
            >
              <span className="timeline-marker" aria-hidden="true">
                {kind === 'done' ? (
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M2 6.5 4.8 9 10 3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : kind === 'current' ? (
                  <span className="timeline-dot" />
                ) : null}
              </span>
              <div className="timeline-body">
                <span className="timeline-title">{step.title}</span>
                <span className="timeline-desc">{step.desc}</span>
                {kind === 'current' && (
                  <p className="next-inline">
                    <span className="next-label">Что дальше</span>
                    {state.next}
                  </p>
                )}
              </div>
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
    </section>
  )
}
