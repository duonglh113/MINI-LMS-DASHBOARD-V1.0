import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ isLoggedIn: false, user: null })

  const login = useCallback((email) => {
    setAuth({ isLoggedIn: true, user: { email } })
  }, [])

  const logout = useCallback(() => {
    setAuth({ isLoggedIn: false, user: null })
  }, [])

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}