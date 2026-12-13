'use client'

import Link from 'next/link'
import { otherWorlds, type World } from '@/lib/career'
import { useJournal, winKey } from '@/lib/journal'

// Beside the level: the island at a glance (short titles, a few words each), coins found, and tunnels to the other islands.
export default function IslandPanel({ world }: { world: World }) {
  const j = useJournal()
  return (
    <aside className="ppanel" aria-label={`${world.short} at a glance`} style={{ ['--land' as string]: world.colors.land }}>
      <span className="pkicker">ISLAND {world.order} · {world.period.toUpperCase()}</span>
      <h1>{world.title}</h1>
      <dl className="ppanel__list">
        {world.summary.map((s) => (
          <div key={s.t}><dt>{s.t}</dt><dd>{s.d}</dd></div>
        ))}
      </dl>
      <div className="ppanel__coins" aria-label="Coins on this island">
        {world.wins.map((w) => (
          <i key={w.id} className={j.wins.includes(winKey(world.id, w.id)) ? 'on' : ''}>{w.label}</i>
        ))}
      </div>
      <nav className="ppanel__tunnels" aria-label="Tunnels to the other islands">
        <span className="pkicker">TUNNELS</span>
        {otherWorlds(world.id).map((w) => (
          <Link key={w.id} href={`/play/${w.id}`} style={{ ['--to' as string]: w.colors.land }}>
            <b aria-hidden="true" />{w.short} ▸
          </Link>
        ))}
        <Link href="/" className="ppanel__map">◀ World map</Link>
      </nav>
    </aside>
  )
}
