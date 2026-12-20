import { apiRequest } from "./api"
import type { User, UserRole } from "../types"

interface AuthResponse {
  success: boolean
  message: string
  token?: string
  user: User
}

interface RegisterData {
  fullName: string
  email: string
  password: string
  role: UserRole
}

interface LoginData {
  email: string
  password: string
}

export function registerUser(data: RegisterData) {
  return apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data)
  })
}

export function loginUser(data: LoginData) {
  return apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data)
  })
}
