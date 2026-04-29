import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, LogOut, Mail, User, ChevronRight, ShoppingCart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

const statusColors = {
  PENDING: { bg: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: 'rgba(245,158,11,0.25)' },
  CONFIRMED: { bg: 'rgba(6,182,212,0.1)', color: '#22d3ee', border: 'rgba(6,182,212,0.25)' },
  SHIPPED: { bg: 'rgba(124,58,237,0.1)', color: '#a78bfa', border: 'rgba(124,58,237,0.25)' },
  DELIVERED: { bg: 'rgba(16,185,129,0.1)', color: '#34d399', border: 'rgba(16,185,129,0.25)' },
  CANCELLED: { bg: 'rgba(239,68,68,0.1)', color: '#fca5a5', border: 'rgba(239,68,68,0.25)' },
}

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { navigate('/'); return }
    api.get('/orders/my').then(r => setOrders(r.data.data ?? [])).finally(() => setLoading(false))
  }, [user, navigate])

  if (!user) return null

  return (
    <div style={{ paddingTop: 90, minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: 60 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>
          <Link to="/" style={{ color: 'var(--accent-light)' }}>Home</Link>
          <ChevronRight size={12} />
          <span>Account</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 24, alignItems: 'start' }}>
          <div className="card-section" style={{ textAlign: 'center' }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14, margin: '0 auto 12px',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800, color: 'white',
              boxShadow: '0 4px 16px rgba(124,58,237,0.3)',
            }}>{user.firstName?.[0]}{user.lastName?.[0]}</div>
            <h2 style={{ fontSize: 17, fontWeight: 700 }}>{user.firstName} {user.lastName}</h2>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>{user.role === 'ROLE_ADMIN' ? 'Admin' : 'Customer'}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16, textAlign: 'left' }}>
              {[
                { icon: Mail, label: 'Email', val: user.email },
                { icon: Package, label: 'Orders', val: orders.length },
                { icon: User, label: 'Member', val: '2026' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.03)' }}>
                  <Icon size={14} color="var(--text-muted)" />
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => { logout(); navigate('/') }} className="btn-secondary" style={{ width: '100%', color: 'var(--red)', borderColor: 'rgba(239,68,68,0.2)' }}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>

          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Your Orders</h2>
            {loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton" style={{ height: 90 }} />)}</div>
            ) : orders.length === 0 ? (
              <div className="card-section" style={{ textAlign: 'center', padding: '48px 20px' }}>
                <Package size={40} style={{ margin: '0 auto 12px', color: 'var(--text-muted)' }} />
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>No orders yet</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: 13 }}>Start shopping!</p>
                <Link to="/products" className="btn-primary"><ShoppingCart size={16} /> Shop Now</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {orders.map((order, i) => {
                  const sc = statusColors[order.status] || statusColors.PENDING
                  return (
                    <motion.div key={order.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                      className="card-section" style={{ padding: 0, overflow: 'hidden' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 13, color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', gap: 20 }}>
                          <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                          <span style={{ fontWeight: 700, color: 'var(--text)' }}>${order.totalAmount?.toFixed(2)}</span>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 6, background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>{order.status}</span>
                      </div>
                      <div style={{ padding: '12px 16px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {order.items?.map(item => (
                          <div key={item.id} style={{ display: 'flex', gap: 8, flex: '1 1 200px', minWidth: 180 }}>
                            <img src={item.product.imageUrl} alt={item.product.name}
                              style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'contain', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: 3 }}
                              onError={e => { e.target.src = 'https://placehold.co/100/1a1a2e/7c3aed?text=Item' }} />
                            <div>
                              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-light)' }}>{item.product.name}</p>
                              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
