import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Star, Check, Shield, Truck, ChevronRight } from 'lucide-react'
import api from '../api/axios'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    api.get(`/products/${id}`).then(r => setProduct(r.data.data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false))
  }, [id, navigate])

  const handleAdd = async () => {
    const ok = await addToCart(product.id, qty)
    if (ok) { setAdded(true); setTimeout(() => setAdded(false), 2000) }
  }

  if (loading) return (
    <div className="container" style={{ paddingTop: 100 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 280px', gap: 24 }}>
        <div className="skeleton" style={{ height: 420 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{[60, 30, 100, 40].map((h, i) => <div key={i} className="skeleton" style={{ height: h }} />)}</div>
        <div className="skeleton" style={{ height: 300 }} />
      </div>
    </div>
  )
  if (!product) return null

  const discount = Math.round(((product.price - product.discountedPrice) / product.price) * 100)
  const stars = Math.round(product.rating)

  return (
    <div style={{ paddingTop: 90, minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: 60 }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>
          <Link to="/" style={{ color: 'var(--accent-light)' }}>Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" style={{ color: 'var(--accent-light)' }}>Products</Link>
          <ChevronRight size={12} />
          <span>{product.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr 280px', gap: 28, alignItems: 'start' }}>
          {/* Image */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="card-section" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 24, height: 420,
            }}>
              <img src={product.imageUrl} alt={product.name}
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: 8 }}
                onError={e => { e.target.src = `https://placehold.co/400x400/1a1a2e/7c3aed?text=${encodeURIComponent(product.name?.split(' ')[0])}` }} />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.35, marginBottom: 10 }}>{product.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 14, borderBottom: '1px solid var(--border)', marginBottom: 14 }}>
              <span style={{ fontSize: 14, color: 'var(--accent-light)', fontWeight: 600 }}>{product.rating?.toFixed(1)}</span>
              <div className="stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill={i < stars ? '#f59e0b' : 'none'} stroke={i < stars ? '#f59e0b' : 'rgba(255,255,255,0.15)'} />)}</div>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{product.reviewCount?.toLocaleString()} ratings</span>
            </div>

            {discount > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <span className="badge-deal" style={{ fontSize: 13, padding: '4px 10px' }}>-{discount}%</span>
                <span style={{ fontSize: 28, fontWeight: 700 }}>${product.discountedPrice?.toFixed(2)}</span>
              </div>
            )}
            {discount > 0 ? (
              <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>
                List Price: <span className="price-old">${product.price?.toFixed(2)}</span>
              </div>
            ) : (
              <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>${product.discountedPrice?.toFixed(2)}</div>
            )}

            <p style={{ color: 'var(--text-dim)', lineHeight: 1.7, fontSize: 14, marginBottom: 20, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
              {product.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '8px 16px' }}>
              {[
                product.brand && ['Brand', product.brand],
                product.warrantyMonths && ['Warranty', `${product.warrantyMonths} months`],
                product.author && ['Author', product.author],
                product.isbn && ['ISBN', product.isbn],
                product.genre && ['Genre', product.genre],
                product.size && ['Size', product.size],
                product.color && ['Color', product.color],
                product.material && ['Material', product.material],
                product.organic !== undefined && ['Organic', product.organic ? 'Yes' : 'No'],
              ].filter(Boolean).map(([k, v]) => (
                <><div key={k+'l'} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-dim)' }}>{k}</div>
                <div key={k+'v'} style={{ fontSize: 13, color: 'var(--text)' }}>{v}</div></>
              ))}
            </div>
          </motion.div>

          {/* Buy Box */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
            <div className="card-section" style={{ position: 'sticky', top: 90 }}>
              <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 10 }}>${product.discountedPrice?.toFixed(2)}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <Truck size={15} color="var(--green)" />
                <span style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600 }}>FREE delivery</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>Arrives 3-5 business days</p>
              <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: product.stock > 0 ? 'var(--green)' : 'var(--red)' }}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 13 }}>Qty:</span>
                <select value={qty} onChange={e => setQty(+e.target.value)} style={{
                  padding: '6px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border)', color: 'var(--text)', fontSize: 13,
                }}>
                  {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
                </select>
              </div>
              <button onClick={handleAdd} className="btn-primary" style={{
                width: '100%', padding: '10px', borderRadius: 10, marginBottom: 8,
                ...(added ? { background: 'var(--green)', boxShadow: '0 4px 14px rgba(16,185,129,0.3)' } : {}),
              }}>
                {added ? <><Check size={16} /> Added to Cart</> : 'Add to Cart'}
              </button>
              <button onClick={() => navigate('/checkout')} className="btn-primary" style={{
                width: '100%', padding: '10px', borderRadius: 10,
                background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                boxShadow: '0 4px 14px rgba(6,182,212,0.25)',
              }}>Buy Now</button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14 }}>
                <Shield size={13} color="var(--text-muted)" />
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Secure transaction</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
