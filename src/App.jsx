import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'

const App = () => {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id)
      if (exists) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <Routes>
      <Route path='/' element={<Home cartCount={cartCount} />} />
      <Route path='/products' element={<Products cartCount={cartCount} />} />
      <Route path='/product/:id' element={<ProductDetail addToCart={addToCart} cartCount={cartCount} />} />
      <Route path='/cart' element={<Cart cart={cart} setCart={setCart} cartCount={cartCount} />} />
    </Routes>
  )
}

export default App