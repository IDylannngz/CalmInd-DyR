"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

// Types for user and auth context
export interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users database for demonstration
const MOCK_USERS: (User & { password: string })[] = [
  {
    id: "admin-1",
    name: "Dra. María González",
    email: "admin@consultorio.com",
    password: "admin123",
    role: "admin",
    createdAt: new Date("2023-01-01"),
  },
  {
    id: "user-1",
    name: "Juan Pérez",
    email: "juan@email.com",
    password: "user123",
    role: "user",
    createdAt: new Date("2024-01-15"),
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("auth_user")
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser({
          ...parsed,
          createdAt: new Date(parsed.createdAt),
        })
      } catch {
        localStorage.removeItem("auth_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const foundUser = MOCK_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem("auth_user", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return { success: true }
    }
    
    setIsLoading(false)
    return { success: false, error: "Email o contraseña incorrectos" }
  }

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Check if user already exists
    if (MOCK_USERS.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      setIsLoading(false)
      return { success: false, error: "Ya existe una cuenta con este email" }
    }
    
    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: "user",
      createdAt: new Date(),
    }
    
    // Add to mock database
    MOCK_USERS.push({ ...newUser, password })
    
    // Log in the new user
    setUser(newUser)
    localStorage.setItem("auth_user", JSON.stringify(newUser))
    setIsLoading(false)
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("auth_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
