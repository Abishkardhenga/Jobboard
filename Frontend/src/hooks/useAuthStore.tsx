import { createContext, useContext, useMemo, useState, useEffect, type ReactNode } from 'react'

interface User {
  name: string
  email: string
  role?: "freelancer" | "client" | "jobseeker" | "jobprovider"
  platform?: "freelancing" | "jobportal"
  interests?: string[]
}

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Try to restore user from localStorage
    const savedUser = localStorage.getItem('jobboard_user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('jobboard_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('jobboard_user')
    }
  }, [user])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login: (userData: User) => setUser(userData),
      logout: () => setUser(null),
      updateUser: (updates: Partial<User>) => {
        if (user) {
          setUser({ ...user, ...updates })
        }
      },
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthStore() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuthStore must be used within AuthProvider')
  }

  return context
}
