import { useEffect, useRef } from "react"
import { TriangleAlert } from "lucide-react"
import type { Event } from "../types"
import "../styles/cancel-modal.css"

interface CancelEventModalProps {
  event: Event | null
  onKeep: () => void
  onConfirm: () => void
}

export default function CancelEventModal({ event, onKeep, onConfirm }: CancelEventModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const keepRef = useRef<HTMLButtonElement>(null)
  const open = event !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      keepRef.current?.focus()
    }

    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="cancel-modal"
      aria-labelledby="cancel-modal-title"
      aria-describedby="cancel-modal-description"
      onCancel={(domEvent) => {
        domEvent.preventDefault()
        onKeep()
      }}
      onClick={(domEvent) => {
        if (domEvent.target === domEvent.currentTarget) onKeep()
      }}
    >
      <div className="cancel-modal-panel">
        <span className="cancel-modal-icon">
          <TriangleAlert size={26} aria-hidden="true" />
        </span>

        <h2 id="cancel-modal-title">Cancel this event?</h2>
        <p id="cancel-modal-description">
          Cancelling changes the status of <strong>{event?.title}</strong> to Cancelled.
        </p>

        <ul className="cancel-modal-list">
          <li>The event is removed from event listings.</li>
          <li>People can no longer buy tickets for it.</li>
          <li>It stays in My events so you can still view it.</li>
        </ul>

        <div className="cancel-modal-actions">
          <button type="button" className="btn btn-outline" ref={keepRef} onClick={onKeep}>
            Keep event
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Confirm cancellation
          </button>
        </div>
      </div>
    </dialog>
  )
}