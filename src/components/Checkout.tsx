import React from 'react'
import { CATALOG } from '../domain/products'
import { useCart } from '../store/cart'

export const Checkout: React.FC = () => {
  const { lines, pricing, setQuantity, remove, clear } = useCart()

  return (
    <div className="card">
      <h2>Checkout</h2>
      {lines.length === 0 ? (
        <p>Your cart is empty. Scan items from the catalog.</p>
      ) : (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>SKU</th>
                <th style={{ textAlign: 'left' }}>Name</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Subtotal</th>
                <th>Discount</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {pricing.lines.map(pl => (
                <tr key={pl.sku}>
                  <td>{pl.sku}</td>
                  <td>{CATALOG[pl.sku].name}{pl.note ? ` — ${pl.note}` : ''}</td>
                  <td>
                    <input
                      type="number"
                      min={0}
                      value={lines.find(l => l.sku === pl.sku)?.quantity ?? 0}
                      onChange={(e) => setQuantity(pl.sku, Number(e.target.value))}
                      style={{ width: 64 }}
                    />
                  </td>
                  <td>${pl.unitPrice.toFixed(2)}</td>
                  <td>${pl.lineSubtotal.toFixed(2)}</td>
                  <td>${pl.lineDiscount.toFixed(2)}</td>
                  <td>${pl.lineTotal.toFixed(2)}</td>
                  <td><button className="danger" onClick={() => remove(pl.sku)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="footer" style={{ marginTop: 16 }}>
            <div>
              <div>Subtotal: ${pricing.subtotal.toFixed(2)}</div>
              <div>Discounts: -${pricing.discountTotal.toFixed(2)}</div>
            </div>
            <div style={{ fontSize: 18 }}><strong>Total: ${pricing.total.toFixed(2)}</strong></div>
          </div>

          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button onClick={clear}>Clear Cart</button>
          </div>
        </>
      )}
    </div>
  )
}


