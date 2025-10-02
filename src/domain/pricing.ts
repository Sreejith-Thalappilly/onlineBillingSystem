import { CATALOG, SKU } from './products'

export type CartLine = {
  sku: SKU
  quantity: number
}

export type PricedLine = {
  sku: SKU
  quantity: number
  unitPrice: number
  lineSubtotal: number
  lineDiscount: number
  lineTotal: number
  note?: string
}

export type PricingResult = {
  lines: PricedLine[]
  subtotal: number
  discountTotal: number
  total: number
}

function round(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100
}

export function priceCart(lines: CartLine[]): PricingResult {
  const priced: PricedLine[] = []

  for (const line of lines) {
    const product = CATALOG[line.sku]
    const unit = product.price
    let chargeableQty = line.quantity
    let effectiveUnit = unit
    let note: string | undefined

    if (line.sku === 'atv') {
      const group = Math.floor(line.quantity / 3)
      const remainder = line.quantity % 3
      chargeableQty = group * 2 + remainder
      note = '3-for-2 special applied'
    }

    if (line.sku === 'ipd') {
      if (line.quantity > 4) {
        effectiveUnit = 499.99
        note = 'Bulk discount applied (>4)'
      }
    }

    const lineSubtotal = round(unit * line.quantity)
    const discountedAmount = round(unit * line.quantity - effectiveUnit * chargeableQty)
    const lineTotal = round(effectiveUnit * chargeableQty)

    priced.push({
      sku: line.sku,
      quantity: line.quantity,
      unitPrice: unit,
      lineSubtotal,
      lineDiscount: discountedAmount,
      lineTotal,
      note,
    })
  }

  const subtotal = round(priced.reduce((s, p) => s + p.lineSubtotal, 0))
  const discountTotal = round(priced.reduce((s, p) => s + p.lineDiscount, 0))
  const total = round(priced.reduce((s, p) => s + p.lineTotal, 0))

  return { lines: priced, subtotal, discountTotal, total }
}


