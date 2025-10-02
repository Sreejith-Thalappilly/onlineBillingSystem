import React, { useMemo, useState } from 'react'
import { Checkout, type PricingRules } from '../domain/checkout'
import { type SKU, CATALOG } from '../domain/products'

const defaultRules: PricingRules = {
  threeForTwoSkus: ['atv'],
  bulkDiscounts: [{ sku: 'ipd', minQty: 5, price: 499.99 }],
}

export const PricingToolDemo: React.FC = () => {
  const [log, setLog] = useState<string[]>([])
  const co = useMemo(() => new Checkout(defaultRules), [])

  const scan = (sku: SKU) => {
    co.scan(sku)
    setLog(prev => [...prev, `scan(${sku}) → total: $${co.total().toFixed(2)}`])
  }

  const clear = () => {
    co.clear()
    setLog([])
  }

  return (
    <div className="card">
      <h2>Pricing Tool Demo</h2>
      <p>Example usage of the Checkout class with configurable pricing rules.</p>

      <div className="filters">
        {Object.values(CATALOG).map(p => (
          <button key={p.sku} onClick={() => scan(p.sku)}>
            scan({p.sku}) ${p.price.toFixed(2)}
          </button>
        ))}
        <button className="danger" onClick={clear}>Clear</button>
      </div>

      <pre style={{ whiteSpace: 'pre-wrap', background: 'transparent', border: '1px solid #1b2738', borderRadius: 8, padding: 12 }}>
{`const pricingRules = ${JSON.stringify(defaultRules, null, 2)}
const co = new Checkout(pricingRules)
co.scan('atv')
co.scan('atv')
co.scan('atv')
console.log(co.total()) // ${new Checkout(defaultRules).scan('atv'), new Checkout(defaultRules).scan('atv'), new Checkout(defaultRules).scan('atv'), new Checkout(defaultRules).total()}
`}
      </pre>

      <div style={{ marginTop: 8 }}>
        <strong>Live log</strong>
        <ul className="todo-list">
          {log.map((l, i) => (
            <li key={i}><span>{l}</span></li>
          ))}
        </ul>
      </div>
    </div>
  )
}


