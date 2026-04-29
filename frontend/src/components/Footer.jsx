import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      {/* Links */}
      <div style={{ padding: '48px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40 }}>
            {[
              { title: 'About', links: [['About PakBazer', '/'], ['Careers', '/'], ['Press', '/']] },
              { title: 'Shop', links: [['Electronics', '/products?category=ELECTRONICS'], ['Fashion', '/products?category=CLOTHING'], ['Books', '/products?category=BOOKS'], ['Food', '/products?category=FOOD']] },
              { title: 'Account', links: [['Profile', '/profile'], ['Orders', '/profile'], ['Cart', '/']] },
              { title: 'Help', links: [['Support', '/'], ['Returns', '/'], ['Shipping', '/']] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: 'var(--text)' }}>{col.title}</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.links.map(([label, to]) => (
                    <li key={label}><Link to={to} style={{ color: 'var(--text-muted)', fontSize: 13, transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = '#a78bfa'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 24, height: 24, borderRadius: 7,
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ShoppingBag size={12} color="white" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 800 }}>PakBazer</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>© 2026 — OOP Lab Project</span>
        </div>
      </div>
    </footer>
  )
}
