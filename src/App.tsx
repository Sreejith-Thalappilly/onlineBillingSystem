import React from 'react'
import { Catalog } from './components/Catalog'
import { Checkout } from './components/Checkout'

const App: React.FC = () => {
  return (
    <div className="app-shell">
      <h1>Emvigo Computer Store</h1>
      <p>Scan items in any order; pricing rules are applied automatically.</p>
      <div style={{ display: 'grid', gap: 16 }}>
        <Catalog />
        <Checkout />
      </div>
    </div>
  )
}

export default App


