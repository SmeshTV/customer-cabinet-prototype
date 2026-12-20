import express from 'express'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const order = JSON.parse(readFileSync(path.join(root, 'src/data/order.json'), 'utf8'))
const invoicePath = path.join(root, 'public/materials/invoice-demo.pdf')

const app = express()

function findOrder(req, res) {
  if (req.params.number !== order.number) {
    res.status(404).json({ error: 'order_not_found' })
    return null
  }
  return order
}

app.get('/api/orders/:number', (req, res) => {
  const found = findOrder(req, res)
  if (!found) return
  const derivedTotalKopecks = found.items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
  res.json({ ...found, derivedTotalKopecks })
})

app.get('/api/orders/:number/invoice', (req, res) => {
  const found = findOrder(req, res)
  if (!found) return
  res.setHeader('Content-Type', 'application/pdf')
  res.setHeader('Content-Disposition', `attachment; filename="${found.invoice.filename}"`)
  res.sendFile(invoicePath)
})

app.use(express.static(path.join(root, 'dist')))

const port = process.env.PORT || 8787
app.listen(port, () => {
  console.log(`Кабинет покупателя: http://localhost:${port}`)
})
