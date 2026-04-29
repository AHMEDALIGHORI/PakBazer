import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const discount = product.price > product.discountedPrice
    ? Math.round(((product.price - product.discountedPrice) / product.price) * 100) : 0
  const stars = Math.round(product.rating ?? 0)

  const handleAdd = async e => {
    e.preventDefault(); e.stopPropagation()
    const ok = await addToCart(product.id, 1)
    if (ok) { setAdded(true); setTimeout(() => setAdded(false), 1500) }
  }

  const catLabel = { ELECTRONICS: 'Electronics', CLOTHING: 'Fashion', BOOKS: 'Books', FOOD: 'Food & Grocery' }

  return (
    <Link to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
      <div className="product-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Image */}
        <div style={{
          position: 'relative', background: 'rgba(255,255,255,0.03)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 20, height: 220,
        }}>
          <img src={product.imageUrl} alt={product.name}
            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: 6 }}
            onError={e => { e.target.src = `https://placehold.co/300x300/1a1a2e/7c3aed?text=${encodeURIComponent(product.name?.split(' ')[0] || 'Product')}` }} />
          {discount > 0 && (
            <span className="badge-deal" style={{ position: 'absolute', top: 10, left: 10 }}>
              -{discount}%
            </span>
          )}
          {product.featured && (
            <span style={{
              position: 'absolute', top: 10, right: 10,
              background: 'rgba(124,58,237,0.2)', color: '#a78bfa',
              fontSize: 10, fontWeight: 700, padding: '3px 8px',
              borderRadius: 6, border: '1px solid rgba(124,58,237,0.3)',
            }}>BEST SELLER</span>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 11, color: 'var(--accent-light)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {catLabel[product.category] || 'Product'}
          </div>
          <h3 style={{
            fontSize: 14, fontWeight: 600, color: 'var(--text)', lineHeight: 1.4,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>{product.name}</h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div className="stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={13} fill={i < stars ? '#f59e0b' : 'none'} stroke={i < stars ? '#f59e0b' : 'rgba(255,255,255,0.15)'} />
              ))}
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{product.reviewCount?.toLocaleString()}</span>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontSize: 14, color: 'var(--text-dim)' }}>$</span>
              <span className="price-whole">{Math.floor(product.discountedPrice)}</span>
              <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>.{((product.discountedPrice % 1) * 100).toFixed(0).padStart(2, '0')}</span>
            </div>
            {discount > 0 && <span className="price-old" style={{ fontSize: 12 }}>${product.price?.toFixed(2)}</span>}
            <div style={{ fontSize: 12, color: product.stock > 0 ? 'var(--green)' : 'var(--red)', marginTop: 4, fontWeight: 500 }}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </div>
          </div>

          <button onClick={handleAdd} className="btn-cart" style={{
            marginTop: 8,
            ...(added ? { background: 'var(--green)', boxShadow: '0 2px 10px rgba(16,185,129,0.3)' } : {}),
          }}>
            {added ? <><Check size={14} /> Added</> : <><ShoppingCart size={14} /> Add to Cart</>}
          </button>
        </div>
      </div>
    </Link>
  )
}
