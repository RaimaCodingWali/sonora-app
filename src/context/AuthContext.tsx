import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { AuthCredentials, User } from '../types/user'

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  login: (credentials: AuthCredentials) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function formatDisplayName(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ')
}

function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'listener'
  return formatDisplayName(localPart.replace(/[._-]+/g, ' '))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback((credentials: AuthCredentials) => {
    const { email, name } = credentials

    const displayName = name?.trim() ? formatDisplayName(name) : deriveNameFromEmail(email)
    setUser({
      name: displayName,
      email: email.trim().toLowerCase(),
    })
  }, [])

  const logout = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      login,
      logout,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
