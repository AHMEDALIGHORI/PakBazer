import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQuantity, totalItems } = useCart()
  const { user, openLogin } = useAuth()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1200 }} />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: 400, zIndex: 1300,
              display: 'flex', flexDirection: 'column',
              background: 'rgba(15,15,25,0.9)',
              backdropFilter: 'blur(32px) saturate(180%)',
              borderLeft: '1px solid rgba(255,255,255,0.08)',
            }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>Cart ({totalItems})</h3>
              <button onClick={() => setCartOpen(false)} style={{
                width: 30, height: 30, borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-dim)',
              }}><X size={14} /></button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
              {!user ? (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <ShoppingBag size={40} style={{ margin: '0 auto 14px', color: 'var(--text-muted)' }} />
                  <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: 14 }}>Sign in to see your cart</p>
                  <button onClick={() => { openLogin(); setCartOpen(false) }} className="btn-primary" style={{ width: '100%' }}>Sign In</button>
                </div>
              ) : !cart.items?.length ? (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <ShoppingBag size={40} style={{ margin: '0 auto 14px', color: 'var(--text-muted)' }} />
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Cart is Empty</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: 13 }}>Find something you love</p>
                  <Link to="/products" onClick={() => setCartOpen(false)} className="btn-primary" style={{ display: 'inline-flex' }}>Shop Now</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {cart.items.map(item => (
                    <div key={item.id} style={{ display: 'flex', gap: 12, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <img src={item.product?.imageUrl} alt={item.product?.name}
                        style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'contain', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: 4, flexShrink: 0 }}
                        onError={e => { e.target.src = 'https://placehold.co/200/1a1a2e/7c3aed?text=Item' }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item.product?.name}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, overflow: 'hidden' }}>
                            <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              style={{ width: 28, height: 26, border: 'none', background: 'rgba(255,255,255,0.05)', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={12} /></button>
                            <span style={{ padding: '0 10px', fontSize: 13, fontWeight: 600 }}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              style={{ width: 28, height: 26, border: 'none', background: 'rgba(255,255,255,0.05)', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={12} /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: 'var(--red)', fontSize: 12, cursor: 'pointer' }}>Remove</button>
                        </div>
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 700, flexShrink: 0, color: 'var(--accent-light)' }}>
                        ${((item.product?.discountedPrice ?? 0) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {user && cart.items?.length > 0 && (
              <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span style={{ color: 'var(--text-dim)' }}>Subtotal</span>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>${(cart.totalPrice ?? 0).toFixed(2)}</span>
                </div>
                <Link to="/checkout" onClick={() => setCartOpen(false)} className="btn-primary"
                  style={{ width: '100%', padding: '12px', borderRadius: 10, fontSize: 15 }}>
                  Checkout <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
