export type SKU = 'ipd' | 'mbp' | 'atv'

export type Product = {
  sku: SKU
  name: string
  price: number
}

export const CATALOG: Record<SKU, Product> = {
  ipd: { sku: 'ipd', name: 'Super iPad', price: 549.99 },
  mbp: { sku: 'mbp', name: 'MacBook Pro', price: 1399.99 },
  atv: { sku: 'atv', name: 'Apple TV', price: 109.5 },
}


