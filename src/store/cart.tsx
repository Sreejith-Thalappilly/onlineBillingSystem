import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { SKU } from '../domain/products'
import { priceCart, type CartLine, type PricingResult } from '../domain/pricing'

const STORAGE_KEY = 'emvigo_cart_v1'

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartLine[]
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

function writeCart(lines: CartLine[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  } catch {
    // ignore
  }
}

export type CartStore = {
  lines: CartLine[]
  pricing: PricingResult
  scan: (sku: SKU) => void
  setQuantity: (sku: SKU, quantity: number) => void
  remove: (sku: SKU) => void
  clear: () => void
}

const CartContext = createContext<CartStore | null>(null)

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [lines, setLines] = useState<CartLine[]>(() => readCart())

  useEffect(() => {
    writeCart(lines)
  }, [lines])

  const scan = (sku: SKU) => {
    setLines(prev => {
      const existing = prev.find(l => l.sku === sku)
      if (existing) {
        return prev.map(l => (l.sku === sku ? { ...l, quantity: l.quantity + 1 } : l))
      }
      return [...prev, { sku, quantity: 1 }]
    })
  }

  const setQuantity = (sku: SKU, quantity: number) => {
    setLines(prev => {
      if (quantity <= 0) return prev.filter(l => l.sku !== sku)
      return prev.map(l => (l.sku === sku ? { ...l, quantity } : l))
    })
  }

  const remove = (sku: SKU) => {
    setLines(prev => prev.filter(l => l.sku !== sku))
  }

  const clear = () => setLines([])

  const pricing = useMemo(() => priceCart(lines), [lines])

  const value = useMemo<CartStore>(
    () => ({ lines, pricing, scan, setQuantity, remove, clear }),
    [lines, pricing]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartStore {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}


