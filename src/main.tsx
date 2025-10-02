import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import { CartProvider } from './store/cart'

const container = document.getElementById('root')
if (!container) {
  throw new Error('Root element not found')
}

createRoot(container).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
)


