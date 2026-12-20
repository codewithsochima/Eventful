
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { CalendarDays, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react"
import { loginUser } from "../services/auth"
import { useAuth } from "../context/AuthContext"

export default function Login() {
  const navigate = useNavigate()
  const { setSession } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await loginUser({ email, password })

      if (!response.token) {
        throw new Error("Login did not return an authentication token")
      }

      setSession(response.user, response.token)

      navigate(
        response.user.role === "creator"
          ? "/creator/dashboard"
          : "/eventee/dashboard"
      )
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to log in"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-brand">
          <span className="brand-icon">
            <CalendarDays size={22} />
          </span>
          <span>event<span className="brand-highlight">ful</span></span>
        </Link>

        <div className="auth-heading">
          <span className="section-eyebrow">Welcome back</span>
          <h1>Log in to Eventful</h1>
          <p>Sign in to discover events and manage your experiences.</p>
        </div>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <div className="auth-input">
            <Mail size={19} />
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <label htmlFor="password">Password</label>
          <div className="auth-input">
            <LockKeyhole size={19} />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </main>
  )
}
