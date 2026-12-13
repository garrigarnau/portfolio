import Link from 'next/link'
import { PROFILE, WORLDS } from '@/lib/career'
import HomeMap from '@/components/play/HomeMap'
import Stats from '@/components/play/Stats'

// Homepage: the world map fills the first screen. Scrolling down (or "Read everything") gives every fact as text.
export default function Home() {
  return (
    <>
      <HomeMap />
      <div className="pwrap">
        <section id="everything" className="pall" aria-labelledby="everything-title">
          <div className="pall__head">
            <span className="pkicker">NO TIME TO PLAY?</span>
            <h2 id="everything-title">Everything, on one page</h2>
            <p>{PROFILE.oneLiner} The same facts the islands reveal, in reading order.</p>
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
                  <li key={win.id}><strong>{win.label}</strong> <em>{win.tag} · {win.period}</em> {win.detail}</li>
                ))}
              </ul>
            </article>
          ))}
          <p className="pall__contact">
            {PROFILE.email} · <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={PROFILE.cv} download>Download the CV</a> · <Link href="/classic">Classic site</Link>
          </p>
        </section>
      </div>
    </>
  )
}
