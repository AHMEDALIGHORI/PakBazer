import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Truck, Shield, RotateCcw, Tag, Sparkles } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import api from '../api/axios'

const catCards = [
  { id:'ELECTRONICS', title:'Electronics', img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80', desc:'Phones, Laptops & More' },
  { id:'CLOTHING', title:'Fashion', img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', desc:'Style Your Way' },
  { id:'BOOKS', title:'Books', img:'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80', desc:'Knowledge & Stories' },
  { id:'FOOD', title:'Food & Grocery', img:'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80', desc:'Fresh & Organic' },
]

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/products').then(r => {
      const all = r.data?.data ?? []
      setFeatured(all.filter(p => p.featured).length >= 4 ? all.filter(p => p.featured).slice(0, 8) : all.slice(0, 8))
    }).catch(() => setFeatured([])).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <div style={{ paddingTop: 100, paddingBottom: 80, position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)', pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', borderRadius: 20, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', marginBottom: 20, fontSize: 13, fontWeight: 600, color: '#a78bfa' }}>
              <Sparkles size={14} /> Pakistan's Premium Marketplace
            </div>
            <h1 style={{ fontSize: 48, fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 16 }}>
              Discover <span style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Premium Products</span><br/>at Best Prices
            </h1>
            <p style={{ fontSize: 17, color: 'var(--text-dim)', maxWidth: 500, margin: '0 auto 28px', lineHeight: 1.6 }}>
              Shop 20+ categories with trusted sellers and free delivery across Pakistan.
            </p>
            <Link to="/products" className="btn-primary" style={{ padding: '14px 32px', fontSize: 16, borderRadius: 12 }}>
              Explore Products <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      <div className="container" style={{ marginBottom: 48 }}>
        <h2 className="section-title" style={{ marginBottom: 16 }}>Shop by Category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {catCards.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link to={`/products?category=${cat.id}`}>
                <div className="category-card" style={{ position: 'relative', height: 220, padding: 0 }}>
                  <img src={cat.img} alt={cat.title} style={{
                    width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)',
                  }} onError={e => { e.target.src = `https://placehold.co/400x220/1a1a2e/7c3aed?text=${cat.title}` }} />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 18px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                  }}>
                    <h3 style={{ fontSize: 18, fontWeight: 800, color: 'white', marginBottom: 2 }}>{cat.title}</h3>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{cat.desc}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trust */}
      <div className="container" style={{ marginBottom: 48 }}>
        <div className="card-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { icon: Truck, title: 'Free Delivery', text: 'Orders over Rs. 2000', color: '#06b6d4' },
            { icon: Shield, title: 'Secure Payment', text: '100% secure checkout', color: '#7c3aed' },
            { icon: RotateCcw, title: 'Easy Returns', text: '30-day return policy', color: '#10b981' },
            { icon: Tag, title: 'Best Prices', text: 'Guaranteed lowest', color: '#f59e0b' },
          ].map(({ icon: Icon, title, text, color }) => (
            <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12,
                background: `${color}15`, border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="container" style={{ paddingBottom: 80 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 className="section-title">🔥 Best Sellers</h2>
          <Link to="/products" style={{ fontSize: 13, color: 'var(--accent-light)', fontWeight: 600 }}>View all →</Link>
        </div>
        {loading ? (
          <div className="grid-products">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton" style={{ height: 380 }} />)}</div>
        ) : featured.length === 0 ? (
          <div className="card-section" style={{ textAlign: 'center', padding: '50px' }}>
            <p style={{ color: 'var(--text-muted)' }}>No products found. Start the backend server.</p>
          </div>
        ) : (
          <div className="grid-products">
            {featured.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
