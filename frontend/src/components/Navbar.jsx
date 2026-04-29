import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingCart, User, LogOut, Search, ShoppingBag, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout, openLogin, openRegister } = useAuth()
  const { totalItems, setCartOpen, fetchCart } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => { fetchCart?.() }, [user, fetchCart])
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleSearch = e => { e.preventDefault(); navigate(query.trim() ? `/products?q=${query}` : '/products') }

  const links = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
    { to: '/products?category=ELECTRONICS', label: 'Electronics' },
    { to: '/products?category=CLOTHING', label: 'Fashion' },
    { to: '/products?category=BOOKS', label: 'Books' },
    { to: '/products?category=FOOD', label: 'Food' },
  ]

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '8px 20px' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px',
        background: scrolled ? 'rgba(10,10,18,0.8)' : 'rgba(10,10,18,0.5)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: `1px solid ${scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'}`,
        borderRadius: 16, transition: 'all 0.3s',
        boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.5)' : '0 4px 16px rgba(0,0,0,0.2)',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(124,58,237,0.4)',
          }}>
            <ShoppingBag size={16} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.5px' }}>PakBazer</span>
        </Link>

        {/* Nav Links */}
        <nav style={{ display: 'flex', gap: 2, flex: '0 0 auto' }}>
          {links.map(l => {
            const active = location.pathname + location.search === l.to
            return <Link key={l.to + l.label} to={l.to} className="nav-link" style={{
              ...(active ? { color: 'white', background: 'rgba(124,58,237,0.15)', borderColor: 'rgba(124,58,237,0.3)' } : {}),
            }}>{l.label}</Link>
          })}
        </nav>

        {/* Search */}
        <form onSubmit={handleSearch} style={{ flex: 1, position: 'relative', minWidth: 160 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..."
            className="input-field" style={{ paddingLeft: 36, height: 36, fontSize: 13, borderRadius: 10 }} />
        </form>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div onClick={() => setCartOpen(true)} style={{
            position: 'relative', cursor: 'pointer', padding: '6px 10px', borderRadius: 10,
            border: '1px solid transparent', transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent' }}>
            <ShoppingCart size={18} color="var(--text-dim)" />
            {totalItems > 0 && <span style={{
              position: 'absolute', top: 0, right: 2,
              background: 'var(--accent)', color: 'white', fontSize: 10, fontWeight: 800,
              borderRadius: '50%', width: 16, height: 16,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{totalItems}</span>}
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-dim)' }}>Cart</span>
          </div>

          {user ? (
            <>
              <Link to="/profile" style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 10,
                border: '1px solid transparent', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent' }}>
                <div style={{ width: 24, height: 24, borderRadius: 8, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: 'white' }}>
                  {user.firstName?.[0]}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{user.firstName}</span>
              </Link>
              <button onClick={logout} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: 6 }}>
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <button onClick={openLogin} className="btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }}>Login</button>
              <button onClick={openRegister} className="btn-primary" style={{ padding: '6px 14px', fontSize: 13 }}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
