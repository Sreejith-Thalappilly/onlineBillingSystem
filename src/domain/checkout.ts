import { CATALOG, type SKU } from './products'

export type CartLine = { sku: SKU; quantity: number }

export type PricingRules = {
  threeForTwoSkus?: SKU[]
  bulkDiscounts?: Array<{ sku: SKU; minQty: number; price: number }>
}

function round(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100
}

export class Checkout {
  private readonly rules: PricingRules
  private readonly lines: Map<SKU, number> = new Map()

  constructor(pricingRules: PricingRules) {
    this.rules = pricingRules
  }

  scan(sku: SKU): void {
    this.lines.set(sku, (this.lines.get(sku) ?? 0) + 1)
  }

  setQuantity(sku: SKU, quantity: number): void {
    if (quantity <= 0) this.lines.delete(sku)
    else this.lines.set(sku, quantity)
  }

  clear(): void {
    this.lines.clear()
  }

  getItems(): CartLine[] {
    return Array.from(this.lines.entries()).map(([sku, quantity]) => ({ sku, quantity }))
  }

  total(): number {
    let total = 0
    for (const [sku, qty] of this.lines.entries()) {
      const product = CATALOG[sku]
      const baseUnit = product.price

      // defaults
      let chargeableQty = qty
      let effectiveUnit = baseUnit

      // 3-for-2 rule
      if (this.rules.threeForTwoSkus?.includes(sku)) {
        const group = Math.floor(qty / 3)
        const remainder = qty % 3
        chargeableQty = group * 2 + remainder
      }

      // bulk discount rule
      const bulk = this.rules.bulkDiscounts?.find(b => b.sku === sku)
      if (bulk && qty >= bulk.minQty) {
        effectiveUnit = bulk.price
      }

      total += effectiveUnit * chargeableQty
    }
    return round(total)
  }
}


