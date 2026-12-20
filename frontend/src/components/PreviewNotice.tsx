import type { ReactNode } from "react"
import { Info } from "lucide-react"
import "../styles/creator.css"

export default function PreviewNotice({ children }: { children: ReactNode }) {
  return (
    <div className="preview-notice" role="note">
      <Info size={18} aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}