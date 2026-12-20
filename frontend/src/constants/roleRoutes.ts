import type { UserRole } from "../types"

export const roleRoutes: Record<UserRole, string> = {
  creator: "/",
  eventee: "/"
}

export function getPostAuthPath(role: UserRole, from?: string) {
  if (from && from.startsWith("/") && !from.startsWith("//")) return from
  return roleRoutes[role]
}
