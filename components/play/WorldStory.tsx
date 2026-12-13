'use client'

import { useEffect, useState } from 'react'
import { WORLDS, type World } from '@/lib/career'
import { useJournal } from '@/lib/journal'

// The interactive part of a world page: marks the island as visited,
// shows lines that depend on islands seen before, and the "Ask Arnau" signpost.
export default function WorldStory({ world }: { world: World }) {
  const j = useJournal()
  const [open, setOpen] = useState<number | null>(null)

  // Opening an island counts as visiting it, so later islands can refer back to it.
  // Coins are only collected by playing, or all at once with Skip level.
  useEffect(() => {
    j.visit(world.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world.id])

  const callbacks = WORLDS.filter((w) => w.id !== world.id && world.callbacks[w.id] && j.visited.includes(w.id))

  return (
    <div className="pstory">
      {callbacks.length > 0 && (
        <div className="pcallbacks">
          <span className="pkicker">BECAUSE YOU VISITED</span>
          {callbacks.map((w) => (
            <p key={w.id}><b style={{ background: w.colors.land }}>{w.short}</b>{world.callbacks[w.id]}</p>
          ))}
        </div>
      )}

      <div className="psign">
        <span className="pkicker">ASK ARNAU</span>
        <div className="psign__opts">
          {world.questions.map((q, i) => (
            <button key={q.q} type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              {q.q}
            </button>
          ))}
        </div>
        {open !== null && (
          <p className="psign__ans" aria-live="polite"><i>ARNAU</i>{world.questions[open].a}</p>
        )}
      </div>
    </div>
  )
}
