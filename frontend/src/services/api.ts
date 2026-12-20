const API_BASE_URL = "/api"

interface ApiError {
  success: boolean
  message: string
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers)

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  })

  const result = await response.json()

  if (!response.ok) {
    const error = result as ApiError
    throw new Error(error.message || "Something went wrong")
  }

  return result as T
}
