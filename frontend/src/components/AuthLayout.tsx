import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { CalendarPlus, Search, Ticket } from "lucide-react"
import "../styles/auth.css"

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

const highlights = [
  { icon: Search, text: "Discover events in your city" },
  { icon: Ticket, text: "Buy tickets securely with Paystack" },
  { icon: CalendarPlus, text: "Create and manage your own events" }
]

export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="auth">
      <div className="auth-main">
        <header className="auth-top">
          <Link to="/" className="auth-brand">
            eventful
          </Link>
        </header>

        <main className="auth-body">
          <div className="auth-form-wrap">
            <h1>{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>
            {children}
            <p className="auth-switch">{footer}</p>
          </div>
        </main>
      </div>

      <aside className="auth-panel">
        <div className="auth-panel-inner">
          <p className="auth-panel-title">Find events. Buy tickets. Host your own.</p>
          <ul>
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className="auth-panel-icon">
                  <Icon size={22} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}