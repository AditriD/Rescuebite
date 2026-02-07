// rescuebite/src/context/AuthContext.tsx

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  email: string
  role: 'restaurant' | 'ngo' | 'donor' | 'admin'
  name: string
  isVerified?: boolean
  fssaiNumber?: string
  ngoRegNumber?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: string) => void
  register: (data: any, role: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock localStorage check
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (email: string, password: string, role: string) => {
    // Mock login logic
    const mockUsers = {
      restaurant: { id: '1', email: 'restaurant@test.com', role: 'restaurant' as const, name: 'Test Restaurant' },
      ngo: { id: '2', email: 'ngo@test.com', role: 'ngo' as const, name: 'Test NGO' },
      donor: { id: '3', email: 'donor@test.com', role: 'donor' as const, name: 'John Donor' },
      admin: { id: '4', email: 'admin@test.com', role: 'admin' as const, name: 'Admin User' }
    }
    
    const mockUser = mockUsers[role as keyof typeof mockUsers]
    if (mockUser && email === mockUser.email) {
      localStorage.setItem('user', JSON.stringify(mockUser))
      setUser(mockUser)
    }
  }

  const register = (data: any, role: string) => {
    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      email: data.email,
      role: role as User['role'],
      name: data.name || data.restaurantName || data.ngoName,
      ...(role === 'restaurant' && { fssaiNumber: data.fssaiNumber }),
      ...(role === 'ngo' && { ngoRegNumber: data.govRegNumber }),
      isVerified: role === 'donor' // Donors are auto-verified
    }
    localStorage.setItem('user', JSON.stringify(newUser))
    setUser(newUser)
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}