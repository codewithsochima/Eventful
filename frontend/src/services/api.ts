const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "/api"
).replace(/\/$/, "")

interface ApiError {
  success?: boolean
  message?: string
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

  let response: Response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    })
  } catch {
    throw new Error("Unable to connect to the server. Check your internet connection and try again.")
  }

  const responseText = await response.text()
  let result: unknown = null

  if (responseText) {
    try {
      result = JSON.parse(responseText)
    } catch {
      if (!response.ok) {
        throw new Error("The server returned an unexpected response. Please try again.")
      }
    }
  }

  if (!response.ok) {
    const error = result as ApiError | null
    throw new Error(error?.message || `Request failed with status ${response.status}.`)
  }

  if (result === null) {
    throw new Error("The server returned an empty response.")
  }

  return result as T
}