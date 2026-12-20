export type DemoStateKey = 'accepted' | 'selecting' | 'offer' | 'paid'

export interface ProcessStep {
  title: string
  desc: string
}

export const processSteps: ProcessStep[] = [
  { title: 'Заявка принята', desc: 'Зарегистрировали заявку, менеджер приступает к подбору' },
  { title: 'Подбираем позиции', desc: 'Сверяем предложения поставщиков по каждой строке' },
  { title: 'Предложение готово', desc: 'Подобрали позиции, счёт доступен к скачиванию' },
  { title: 'Готовим к отгрузке', desc: 'Оплата получена, передаём заказ на склад' },
  { title: 'Отгружено', desc: 'Заказ отгружен, документы в кабинете' },
]

export const paymentSteps = ['Счёт не выставлен', 'Ожидает оплаты', 'Оплачен']

export interface DemoState {
  key: DemoStateKey
  label: string
  processIndex: number
  paymentIndex: number
  next: string
  invoiceReady: boolean
  showOffers: boolean
  totalMode: 'none' | 'preliminary' | 'invoiced'
}

export const demoStates: DemoState[] = [
  {
    key: 'accepted',
    label: 'Принята',
    processIndex: 0,
    paymentIndex: 0,
    next: 'Менеджер подберёт позиции по каждой строке и пришлёт предложение со счётом.',
    invoiceReady: false,
    showOffers: false,
    totalMode: 'none',
  },
  {
    key: 'selecting',
    label: 'Подбор',
    processIndex: 1,
    paymentIndex: 0,
    next: 'Доподбираем последнюю позицию. Итог уточнится, затем появится счёт.',
    invoiceReady: false,
    showOffers: true,
    totalMode: 'preliminary',
  },
  {
    key: 'offer',
    label: 'Предложение',
    processIndex: 2,
    paymentIndex: 1,
    next: 'Скачайте счёт и оплатите его удобным способом. После оплаты заказ передадут на склад.',
    invoiceReady: true,
    showOffers: true,
    totalMode: 'invoiced',
  },
  {
    key: 'paid',
    label: 'Оплачен',
    processIndex: 3,
    paymentIndex: 2,
    next: 'Заказ передаётся на склад. Сроки отгрузки по позициям указаны в таблице.',
    invoiceReady: true,
    showOffers: true,
    totalMode: 'invoiced',
  },
]
