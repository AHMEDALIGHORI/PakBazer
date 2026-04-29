import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, Wallet, Truck, CheckCircle, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

const METHODS = [
  { id: 'CREDIT_CARD', label: 'Credit/Debit Card', icon: CreditCard },
  { id: 'PAYPAL', label: 'PayPal', icon: Wallet },
  { id: 'COD', label: 'Cash on Delivery', icon: Truck },
]

export default function Checkout() {
  const { cart, fetchCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [method, setMethod] = useState('CREDIT_CARD')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  if (!user) { navigate('/'); return null }

  const handleOrder = async e => {
    e.preventDefault()
    if (!address.trim()) { setError('Enter shipping address'); return }
    setLoading(true); setError('')
    try {
      await api.post('/orders/place', { shippingAddress: address, paymentMethod: method })
      setSuccess(true); await fetchCart()
    } catch (err) { setError(err.response?.data?.message ?? 'Failed') }
    finally { setLoading(false) }
  }

  if (success) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 15 }}
        className="card-section" style={{ textAlign: 'center', padding: '48px 40px', maxWidth: 420 }}>
        <CheckCircle size={64} color="var(--green)" style={{ margin: '0 auto 16px' }} />
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Order Placed!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>You'll get a confirmation email soon.</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => navigate('/profile')}>View Orders</button>
          <button className="btn-secondary" onClick={() => navigate('/products')}>Keep Shopping</button>
        </div>
      </motion.div>
    </div>
  )

  return (
    <div style={{ paddingTop: 90, minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: 60 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Checkout</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }}>
          <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card-section">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Shipping Address</h3>
              <textarea className="input-field" rows={3} placeholder="Full address..." value={address} onChange={e => setAddress(e.target.value)} style={{ resize: 'vertical' }} />
            </div>

            <div className="card-section">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Payment Method</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {METHODS.map(({ id, label, icon: Icon }) => (
                  <label key={id} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                    border: `1px solid ${method === id ? 'rgba(124,58,237,0.4)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: 10, cursor: 'pointer',
                    background: method === id ? 'rgba(124,58,237,0.08)' : 'transparent',
                    transition: 'all 0.2s',
                  }}>
                    <input type="radio" name="method" value={id} checked={method === id} onChange={() => setMethod(id)} style={{ accentColor: '#7c3aed' }} />
                    <Icon size={18} color={method === id ? '#a78bfa' : 'var(--text-muted)'} />
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="card-section">
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Order Items</h3>
              {cart.items?.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                  <img src={item.product.imageUrl} alt={item.product.name}
                    style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'contain', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: 3 }}
                    onError={e => { e.target.src = 'https://placehold.co/100/1a1a2e/7c3aed?text=Item' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{item.product.name}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>${(item.product.discountedPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              {error && <div style={{ padding: '8px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#fca5a5', fontSize: 13, marginBottom: 12 }}>{error}</div>}
              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', borderRadius: 10, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, justifyContent: 'center' }}>
                <Lock size={12} color="var(--text-muted)" /><span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Secure Payment</span>
              </div>
            </div>
          </form>

          <div className="card-section" style={{ position: 'sticky', top: 90 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: 'var(--text-dim)' }}>Items</span><span>{cart.items?.length || 0}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: 'var(--text-dim)' }}>Shipping</span><span style={{ color: 'var(--green)' }}>FREE</span>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--accent-light)' }}>Total</span>
              <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--accent-light)' }}>${(cart.totalPrice ?? 0).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
