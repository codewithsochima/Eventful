
import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import type { UserRole } from "../types"

interface ProtectedRouteProps {
  allowedRole?: UserRole
}

export default function ProtectedRoute({ allowedRole }: ProtectedRouteProps) {
  const { user, token } = useAuth()

  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
