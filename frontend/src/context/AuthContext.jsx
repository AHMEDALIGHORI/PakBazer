import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  const login = useCallback(async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    const { token, ...userData } = res.data.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }, [])

  const register = useCallback(async (firstName, lastName, email, password) => {
    const res = await api.post('/auth/register', { firstName, lastName, email, password })
    const { token, ...userData } = res.data.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }, [])

  const openLogin = useCallback(() => { setAuthMode('login'); setShowAuth(true) }, [])
  const openRegister = useCallback(() => { setAuthMode('register'); setShowAuth(true) }, [])
  const closeAuth = useCallback(() => setShowAuth(false), [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, showAuth, authMode, setAuthMode, openLogin, openRegister, closeAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
