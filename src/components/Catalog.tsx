import React from 'react'
import { CATALOG, type SKU } from '../domain/products'
import { useCart } from '../store/cart'

export const Catalog: React.FC = () => {
  const { scan } = useCart()

  const handleScan = (sku: SKU) => () => scan(sku)

  return (
    <div className="card">
      <h2>Catalog</h2>
      <ul className="todo-list">
        {Object.values(CATALOG).map(p => (
          <li key={p.sku}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <strong>{p.name}</strong>
              <span>({p.sku})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span>${p.price.toFixed(2)}</span>
              <button onClick={handleScan(p.sku)}>Scan</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}


