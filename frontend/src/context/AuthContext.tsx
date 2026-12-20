
import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"
import type { User } from "../types"

interface AuthContextType {
  user: User | null
  token: string | null
  setSession: (user: User, token: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const USER_STORAGE_KEY = "eventful_user"
const TOKEN_STORAGE_KEY = "eventful_token"

function getStoredUser(): User | null {
  const storedUser = localStorage.getItem(USER_STORAGE_KEY)

  if (!storedUser) return null

  try {
    return JSON.parse(storedUser) as User
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser)
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY)
  )

  function setSession(newUser: User, newToken: string) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser))
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken)
    setUser(newUser)
    setToken(newToken)
  }

  function logout() {
    localStorage.removeItem(USER_STORAGE_KEY)
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, setSession, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}
