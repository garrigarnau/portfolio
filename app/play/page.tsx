import Link from 'next/link'
import { PROFILE, WORLDS } from '@/lib/career'
import WorldMap from '@/components/play/WorldMap'
import Journal from '@/components/play/Journal'
import Stats from '@/components/play/Stats'

export default function PlayHome() {
  return (
    <div className="pwrap">
      <section className="pintro">
        <span className="pkicker">PLAYER 1 · {PROFILE.name.toUpperCase()}</span>
        <h1>Four islands, one career.</h1>
        <p>{PROFILE.oneLiner} Pick the island you care about, or skip the game and read everything below.</p>
      </section>

      <div className="pgrid">
        <WorldMap />
        <Journal />
      </div>

      <section id="everything" className="pall" aria-labelledby="everything-title">
        <div className="pall__head">
          <span className="pkicker">NO TIME TO PLAY?</span>
          <h2 id="everything-title">Everything, on one page</h2>
          <p>The same facts the game reveals, in reading order.</p>
        </div>
        {WORLDS.map((w) => (
          <article key={w.id} className="pall__world" style={{ ['--land' as string]: w.colors.land }}>
            <header>
              <b style={{ background: w.colors.land }}>{w.order}</b>
              <div>
                <h3><Link href={`/play/${w.id}`}>{w.title}</Link></h3>
                <p>{w.tagline}</p>
              </div>
              <span className="pall__period">{w.period}</span>
            </header>
            {w.stats && <Stats stats={w.stats} />}
            <ul className="pfacts">
              {w.wins.map((win) => (
                <li key={win.id}><strong>{win.label}</strong> <em>{win.tag} · {win.period}</em> {win.detail}{win.stat ? ` (${win.stat.value} ${win.stat.context})` : ''}</li>
              ))}
            </ul>
          </article>
        ))}
        <p className="pall__contact">
          {PROFILE.email} · <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={PROFILE.cv} download>Download the CV</a>
        </p>
      </section>
    </div>
  )
}
