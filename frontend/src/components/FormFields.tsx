import { useId, useState } from "react"
import type { InputHTMLAttributes, ReactNode } from "react"
import { Eye, EyeOff } from "lucide-react"
import "../styles/forms.css"

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string
  error?: string
  hint?: string
  errorAction?: ReactNode
}

function describedBy(id: string, error?: string, hint?: string) {
  const ids = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean)
  return ids.length ? ids.join(" ") : undefined
}

function FieldMessages({
  id,
  error,
  hint,
  errorAction
}: {
  id: string
  error?: string
  hint?: string
  errorAction?: ReactNode
}) {
  return (
    <>
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error} {errorAction}
        </p>
      )}
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </>
  )
}

export function TextField({ label, error, hint, errorAction, ...inputProps }: FieldProps) {
  const id = useId()

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className="field-input"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        {...inputProps}
      />
      <FieldMessages id={id} error={error} hint={hint} errorAction={errorAction} />
    </div>
  )
}

export function PasswordField({ label, error, hint, errorAction, ...inputProps }: FieldProps) {
  const id = useId()
  const [visible, setVisible] = useState(false)

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field-password">
        <input
          id={id}
          className="field-input"
          type={visible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, error, hint)}
          {...inputProps}
        />
        <button
          type="button"
          className="field-toggle"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          {visible ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      <FieldMessages id={id} error={error} hint={hint} errorAction={errorAction} />
    </div>
  )
}