import { useRef, useState } from "react"
import type { FormEvent } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { CircleAlert, CircleCheck } from "lucide-react"
import AuthLayout from "../components/AuthLayout"
import { PasswordField, TextField } from "../components/FormFields"
import { getPostAuthPath } from "../constants/roleRoutes"
import { useAuth } from "../context/AuthContext"
import { loginUser } from "../services/auth"
import { getErrorMessage } from "../utils/errors"

interface LoginState {
  registered?: boolean
  email?: string
  from?: string
}

interface LoginErrors {
  email?: string
  password?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEmail(value: string) {
  if (!value.trim()) return "Enter your email address"
  if (!EMAIL_PATTERN.test(value.trim())) return "Enter a valid email address"
}

function validatePassword(value: string) {
  if (!value) return "Enter your password"
}

export default function Login() {
  const { user, token, setSession } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as LoginState | null) ?? {}
  const formRef = useRef<HTMLFormElement>(null)

  const [email, setEmail] = useState(state.email ?? "")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<LoginErrors>({})
  const [formError, setFormError] = useState("")
  const [loading, setLoading] = useState(false)

  if (user && token) {
    return <Navigate to={getPostAuthPath(user.role, state.from)} replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError("")

    const nextErrors: LoginErrors = {
      email: validateEmail(email),
      password: validatePassword(password)
    }
    setErrors(nextErrors)

    if (nextErrors.email || nextErrors.password) {
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      )
      return
    }

    setLoading(true)

    try {
      const response = await loginUser({ email: email.trim(), password })

      if (!response.token) {
        throw new Error("Login did not return an authentication token")
      }

      setSession(response.user, response.token)
      navigate(getPostAuthPath(response.user.role, state.from), { replace: true })
    } catch (error) {
      setFormError(getErrorMessage(error, "Unable to log in"))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to your Eventful account to get tickets or manage your events."
      footer={
        <>
          New to Eventful?{" "}
          <Link to="/register" state={{ from: state.from }}>
            Create an account
          </Link>
        </>
      }
    >
      {state.registered && !formError && (
        <div className="alert alert-success" role="status">
          <CircleCheck size={20} aria-hidden="true" />
          <span>Your account is ready. Log in to continue.</span>
        </div>
      )}

      {formError && (
        <div className="alert alert-error" role="alert">
          <CircleAlert size={20} aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} ref={formRef} noValidate>
        <TextField
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          error={errors.email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (errors.email) {
              setErrors({ ...errors, email: validateEmail(event.target.value) })
            }
          }}
          onBlur={() => setErrors({ ...errors, email: email ? validateEmail(email) : undefined })}
        />

        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          value={password}
          error={errors.password}
          onChange={(event) => {
            setPassword(event.target.value)
            if (errors.password) {
              setErrors({ ...errors, password: validatePassword(event.target.value) })
            }
          }}
        />

        <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>
    </AuthLayout>
  )
}