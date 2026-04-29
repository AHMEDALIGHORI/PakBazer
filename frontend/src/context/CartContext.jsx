import { createContext, useContext, useState, useCallback } from 'react'
import api from '../api/axios'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user, openLogin } = useAuth()
  const [cart, setCart] = useState({ items: [] })
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const fetchCart = useCallback(async () => {
    if (!user) return
    try {
      const res = await api.get('/cart')
      setCart(res.data.data)
    } catch {}
  }, [user])

  const addToCart = useCallback(async (productId, quantity = 1) => {
    if (!user) { openLogin(); return false }
    setLoading(true)
    try {
      const res = await api.post('/cart/add', { productId, quantity })
      setCart(res.data.data)
      setCartOpen(true)
      return true
    } catch { return false }
    finally { setLoading(false) }
  }, [user, openLogin])

  const removeFromCart = useCallback(async (itemId) => {
    try {
      const res = await api.delete(`/cart/remove/${itemId}`)
      setCart(res.data.data)
    } catch {}
  }, [])

  const updateQuantity = useCallback(async (itemId, quantity) => {
    try {
      const res = await api.put(`/cart/update/${itemId}?quantity=${quantity}`)
      setCart(res.data.data)
    } catch {}
  }, [])

  const totalItems = cart.items?.reduce((s, i) => s + i.quantity, 0) ?? 0

  return (
    <CartContext.Provider value={{ cart, fetchCart, addToCart, removeFromCart, updateQuantity, cartOpen, setCartOpen, totalItems, loading }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
