import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Eye, EyeOff, ShoppingBag } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AuthModal() {
  const { showAuth, authMode, setAuthMode, closeAuth, login, register } = useAuth()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async e => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      if (authMode === 'login') await login(form.email, form.password)
      else await register(form.firstName, form.lastName, form.email, form.password)
      closeAuth(); setForm({ firstName: '', lastName: '', email: '', password: '' })
    } catch (err) { setError(err.response?.data?.message || 'Something went wrong.') }
    finally { setLoading(false) }
  }

  return (
    <AnimatePresence>
      {showAuth && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={closeAuth}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: 380,
              background: 'rgba(15,15,25,0.9)',
              backdropFilter: 'blur(32px) saturate(180%)',
              borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
            }}>
            <div style={{ padding: '24px 24px 0', textAlign: 'center' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, margin: '0 auto 14px',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(124,58,237,0.4)',
              }}>
                <ShoppingBag size={20} color="white" />
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>
                {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>
                {authMode === 'login' ? 'Sign in to your PakBazer account' : 'Join PakBazer today'}
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {authMode === 'register' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <input className="input-field" placeholder="First name" value={form.firstName} onChange={e => update('firstName', e.target.value)} required />
                  <input className="input-field" placeholder="Last name" value={form.lastName} onChange={e => update('lastName', e.target.value)} required />
                </div>
              )}
              <input className="input-field" type="email" placeholder="Email" value={form.email} onChange={e => update('email', e.target.value)} required />
              <div style={{ position: 'relative' }}>
                <input className="input-field" style={{ paddingRight: 40 }} type={showPass ? 'text' : 'password'} placeholder="Password"
                  value={form.password} onChange={e => update('password', e.target.value)} required />
                <button type="button" onClick={() => setShowPass(p => !p)}
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {error && <div style={{ padding: '8px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#fca5a5', fontSize: 13 }}>{error}</div>}

              <button type="submit" className="btn-primary" disabled={loading}
                style={{ width: '100%', padding: '10px', borderRadius: 10, marginTop: 4, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Please wait...' : authMode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '14px 24px', textAlign: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{authMode === 'login' ? 'New here? ' : 'Have an account? '}</span>
              <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                style={{ color: 'var(--accent-light)', fontWeight: 600, background: 'none', border: 'none', fontSize: 13, cursor: 'pointer' }}>
                {authMode === 'login' ? 'Create account' : 'Sign in'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
