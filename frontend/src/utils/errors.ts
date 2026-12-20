export function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof TypeError) {
    return "We couldn’t reach the server. Check your connection and try again."
  }

  if (error instanceof SyntaxError) {
    return "The server sent an unexpected response. Please try again."
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}
