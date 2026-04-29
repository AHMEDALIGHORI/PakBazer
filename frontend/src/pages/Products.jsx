import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import api from '../api/axios'

const CATS = [
  { id: 'ALL', label: 'All' },
  { id: 'ELECTRONICS', label: 'Electronics' },
  { id: 'CLOTHING', label: 'Fashion' },
  { id: 'BOOKS', label: 'Books' },
  { id: 'FOOD', label: 'Food' },
]

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const activeCategory = searchParams.get('category') ?? 'ALL'

  const fetchProducts = async (cat, q) => {
    setLoading(true)
    try {
      let res
      if (q) res = await api.get(`/products/search?q=${q}`)
      else if (cat && cat !== 'ALL') res = await api.get(`/products/category/${cat}`)
      else res = await api.get('/products')
      setProducts(res.data.data ?? [])
    } catch { setProducts([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProducts(activeCategory, '') }, [activeCategory])

  const handleSearch = e => { e.preventDefault(); fetchProducts(activeCategory, query) }

  return (
    <div style={{ paddingTop: 90, minHeight: '100vh' }}>
      {/* Filter Bar */}
      <div className="container" style={{ marginBottom: 24 }}>
        <div className="card-section" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {CATS.map(cat => (
              <button key={cat.id}
                onClick={() => { setSearchParams(cat.id === 'ALL' ? {} : { category: cat.id }); setQuery('') }}
                style={{
                  padding: '7px 16px', borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: activeCategory === cat.id ? 'linear-gradient(135deg,#7c3aed,#6d28d9)' : 'rgba(255,255,255,0.05)',
                  color: activeCategory === cat.id ? 'white' : 'var(--text-dim)',
                  boxShadow: activeCategory === cat.id ? '0 2px 12px rgba(124,58,237,0.3)' : 'none',
                }}>{cat.label}</button>
            ))}
          </div>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="input-field" style={{ width: 220, paddingLeft: 32, height: 34, fontSize: 13 }} placeholder="Search products..."
                value={query} onChange={e => setQuery(e.target.value)} />
            </div>
            <button type="submit" className="btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }}>Go</button>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="container" style={{ paddingBottom: 60 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <p style={{ color: 'var(--text-dim)', fontSize: 14 }}>
            Showing <span style={{ fontWeight: 700, color: 'var(--accent-light)' }}>{products.length}</span> products
            {activeCategory !== 'ALL' && <> in <span style={{ fontWeight: 700, color: 'var(--text)' }}>{CATS.find(c => c.id === activeCategory)?.label}</span></>}
          </p>
        </div>

        {loading ? (
          <div className="grid-products">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton" style={{ height: 380 }} />)}</div>
        ) : products.length === 0 ? (
          <div className="card-section" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>No products found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid-products">
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
