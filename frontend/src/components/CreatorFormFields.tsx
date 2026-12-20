import { useId } from "react"
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes
} from "react"
import "../styles/forms.css"
import "../styles/event-form.css"

interface FieldChrome {
  label: string
  optional?: boolean
  hint?: string
  error?: string
}

interface FieldFrameProps extends FieldChrome {
  id: string
  children: ReactNode
}

function describedBy(id: string, error?: string, hint?: string) {
  const ids = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean)
  return ids.length ? ids.join(" ") : undefined
}

function FieldFrame({ id, label, optional, hint, error, children }: FieldFrameProps) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="field-optional"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  )
}

interface InputFieldProps extends FieldChrome, Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  adornment?: string
}

export function InputField({
  label,
  optional,
  hint,
  error,
  adornment,
  ...inputProps
}: InputFieldProps) {
  const id = useId()

  const input = (
    <input
      id={id}
      className="field-input"
      aria-invalid={Boolean(error)}
      aria-describedby={describedBy(id, error, hint)}
      {...inputProps}
    />
  )

  return (
    <FieldFrame id={id} label={label} optional={optional} hint={hint} error={error}>
      {adornment ? (
        <div className="field-adorned">
          <span className="field-adornment" aria-hidden="true">
            {adornment}
          </span>
          {input}
        </div>
      ) : (
        input
      )}
    </FieldFrame>
  )
}

type TextAreaFieldProps = FieldChrome & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">

export function TextAreaField({ label, optional, hint, error, ...textareaProps }: TextAreaFieldProps) {
  const id = useId()

  return (
    <FieldFrame id={id} label={label} optional={optional} hint={hint} error={error}>
      <textarea
        id={id}
        className="field-input field-textarea"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        {...textareaProps}
      />
    </FieldFrame>
  )
}

interface SelectFieldProps extends FieldChrome, Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  options: { value: string; label: string }[]
  placeholder: string
}

export function SelectField({
  label,
  optional,
  hint,
  error,
  options,
  placeholder,
  ...selectProps
}: SelectFieldProps) {
  const id = useId()

  return (
    <FieldFrame id={id} label={label} optional={optional} hint={hint} error={error}>
      <select
        id={id}
        className="field-input field-select"
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        {...selectProps}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldFrame>
  )
}