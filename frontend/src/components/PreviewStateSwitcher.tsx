import "../styles/creator.css"

interface PreviewStateSwitcherProps<T extends string> {
  current: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}

export default function PreviewStateSwitcher<T extends string>({
  current,
  options,
  onChange
}: PreviewStateSwitcherProps<T>) {
  return (
    <div className="preview-switcher" role="group" aria-label="Design preview states">
      <span className="preview-switcher-label">Design preview</span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={current === option.value}
          className={current === option.value ? "is-active" : undefined}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}