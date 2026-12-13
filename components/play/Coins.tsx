'use client'

import { useEffect, useRef, useState } from 'react'
import type { Win } from '@/lib/career'

// Coins show a general label. Tapping one opens a popup with the specific fact behind it.
export default function Coins({ wins, world }: { wins: Win[]; world: string }) {
  const [open, setOpen] = useState<Win | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <>
      <ul className="pwins">
        {wins.map((w) => (
          <li key={w.id}>
            <button type="button" className="pcoin" onClick={() => setOpen(w)} aria-haspopup="dialog">
              <span className="pcoin__tag">{w.tag}</span>
              <strong>{w.label}</strong>
              <span className="pcoin__period">{w.period}</span>
              <span className="pcoin__open" aria-hidden="true">OPEN ▸</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="ppop"
        aria-labelledby={`pop-${world}`}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null) }}
      >
        {open && (
          <div className="ppop__body">
            <span className="pkicker">{open.tag.toUpperCase()} · {open.period}</span>
            <h3 id={`pop-${world}`}>{open.label}</h3>
            <p>{open.detail}</p>
            {open.stat && (
              <p className="ppop__stat"><b>{open.stat.value}</b><span>{open.stat.context}</span></p>
            )}
            <button type="button" className="pbtn" onClick={() => setOpen(null)} autoFocus>Got it ▸</button>
          </div>
        )}
      </dialog>
    </>
  )
}
