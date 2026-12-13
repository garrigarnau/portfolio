'use client'

import Link from 'next/link'
import { WORLDS } from '@/lib/career'
import { useJournal, winKey } from '@/lib/journal'

// "What you know so far": the context that carries from world to world.
export default function Journal() {
  const j = useJournal()
  const total = WORLDS.reduce((n, w) => n + w.wins.length, 0)
  const seen = WORLDS.filter((w) => j.visited.includes(w.id))
  const got = WORLDS.reduce((n, w) => n + w.wins.filter((win) => j.wins.includes(winKey(w.id, win.id))).length, 0)

  return (
    <aside className="pjournal" aria-label="Your journal">
      <div className="pjournal__head">
        <span className="pkicker">JOURNAL</span>
        <span className="pjournal__count">{got}/{total} coins</span>
      </div>
      {seen.length === 0 ? (
        <p className="pjournal__empty">Empty for now. Each island you visit adds what you learned here, and later islands build on it.</p>
      ) : (
        <ol className="pjournal__list">
          {seen.map((w) => (
            <li key={w.id}>
              <Link href={`/play/${w.id}`}><b style={{ background: w.colors.land }}>{w.order}</b>{w.short}</Link>
              <span>{w.takeaway}</span>
              <span className="pjournal__wins">
                {w.wins.map((win) => (
                  <i key={win.id} className={j.wins.includes(winKey(w.id, win.id)) ? 'on' : ''}>{win.label}</i>
                ))}
              </span>
            </li>
          ))}
        </ol>
      )}
      {seen.length > 0 && (
        <button type="button" className="pjournal__reset" onClick={j.reset}>Start over</button>
      )}
    </aside>
  )
}
