import { useRef, useState } from "react"
import type { FormEvent } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { CircleAlert } from "lucide-react"
import AuthLayout from "../components/AuthLayout"
import { PasswordField, TextField } from "../components/FormFields"
import { getPostAuthPath } from "../constants/roleRoutes"
import { useAuth } from "../context/AuthContext"
import { registerUser } from "../services/auth"
import type { UserRole } from "../types"
import { getErrorMessage } from "../utils/errors"

interface RegisterState {
  from?: string
}

type Field = "fullName" | "email" | "password" | "confirmPassword" | "role"

type RegisterErrors = Partial<Record<Field, string>>

interface RegisterValues {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  role: UserRole | ""
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8

const roleOptions: { value: UserRole; title: string; description: string }[] = [
  { value: "eventee", title: "Eventee", description: "Find events and buy tickets." },
  {
    value: "creator",
    title: "Event Creator",
    description: "Publish events and manage ticket sales."
  }
]

function validateField(field: Field, values: RegisterValues) {
  switch (field) {
    case "fullName":
      if (values.fullName.trim().length < 2) return "Enter your full name"
      break
    case "email":
      if (!values.email.trim()) return "Enter your email address"
      if (!EMAIL_PATTERN.test(values.email.trim())) return "Enter a valid email address"
      break
    case "password":
      if (!values.password) return "Create a password"
      if (values.password.length < MIN_PASSWORD_LENGTH) {
        return `Use at least ${MIN_PASSWORD_LENGTH} characters`
      }
      break
    case "confirmPassword":
      if (!values.confirmPassword) return "Confirm your password"
      if (values.confirmPassword !== values.password) return "Passwords don’t match"
      break
    case "role":
      if (!values.role) return "Choose an account type"
      break
  }
}

const fields: Field[] = ["fullName", "email", "password", "confirmPassword", "role"]

export default function Register() {
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as RegisterState | null) ?? {}
  const formRef = useRef<HTMLFormElement>(null)

  const [values, setValues] = useState<RegisterValues>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ""
  })
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [formError, setFormError] = useState("")
  const [loading, setLoading] = useState(false)

  if (user && token) {
    return <Navigate to={getPostAuthPath(user.role, state.from)} replace />
  }

  function update(field: Field, value: string) {
    const next = { ...values, [field]: value } as RegisterValues
    setValues(next)

    const nextErrors = { ...errors }
    if (errors[field]) nextErrors[field] = validateField(field, next)
    if (field === "password" && errors.confirmPassword) {
      nextErrors.confirmPassword = validateField("confirmPassword", next)
    }
    setErrors(nextErrors)
  }

  function blur(field: Field) {
    if (values[field]) setErrors({ ...errors, [field]: validateField(field, values) })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError("")

    const nextErrors: RegisterErrors = {}
    for (const field of fields) nextErrors[field] = validateField(field, values)
    setErrors(nextErrors)

    if (fields.some((field) => nextErrors[field])) {
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')
          ?.focus()
      )
      return
    }

    if (!values.role) return

    setLoading(true)

    try {
      const email = values.email.trim()

      await registerUser({
        fullName: values.fullName.trim(),
        email,
        password: values.password,
        role: values.role
      })

      navigate("/login", {
        replace: true,
        state: { registered: true, email, from: state.from }
      })
    } catch (error) {
      const message = getErrorMessage(error, "Unable to create your account")

      if (message.toLowerCase().includes("already exists")) {
        setErrors({ email: message })
      } else {
        setFormError(message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join Eventful to find events and get tickets, or to host your own."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" state={{ from: state.from }}>
            Log in
          </Link>
        </>
      }
    >
      {formError && (
        <div className="alert alert-error" role="alert">
          <CircleAlert size={20} aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} ref={formRef} noValidate>
        <TextField
          label="Full name"
          name="fullName"
          autoComplete="name"
          value={values.fullName}
          error={errors.fullName}
          onChange={(event) => update("fullName", event.target.value)}
          onBlur={() => blur("fullName")}
        />

        <TextField
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          errorAction={
            errors.email?.toLowerCase().includes("already exists") && (
              <Link to="/login" state={{ email: values.email.trim(), from: state.from }}>
                Log in instead
              </Link>
            )
          }
          onChange={(event) => update("email", event.target.value)}
          onBlur={() => blur("email")}
        />

        <PasswordField
          label="Password"
          name="password"
          autoComplete="new-password"
          value={values.password}
          error={errors.password}
          hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
          onChange={(event) => update("password", event.target.value)}
          onBlur={() => blur("password")}
        />

        <PasswordField
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onChange={(event) => update("confirmPassword", event.target.value)}
          onBlur={() => blur("confirmPassword")}
        />

        <fieldset
          className="role-fieldset"
          data-invalid={Boolean(errors.role)}
          aria-describedby={errors.role ? "role-error" : undefined}
        >
          <legend>Account type</legend>
          <div className="role-options">
            {roleOptions.map((option) => (
              <label
                key={option.value}
                className={
                  values.role === option.value ? "role-option is-selected" : "role-option"
                }
              >
                <input
                  type="radio"
                  name="role"
                  value={option.value}
                  checked={values.role === option.value}
                  onChange={() => update("role", option.value)}
                />
                <span className="role-option-body">
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>
              </label>
            ))}
          </div>
          {errors.role && (
            <p className="field-error" id="role-error">
              {errors.role}
            </p>
          )}
        </fieldset>

        <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  )
}