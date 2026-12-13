import Link from 'next/link'
import { PROFILE, WORLDS } from '@/lib/career'
import HomeMap from '@/components/play/HomeMap'

// Homepage: the world map fills the first screen. Scrolling down (or "Read everything") gives every fact as text.
export default function Home() {
  return (
    <>
      <HomeMap />
      <div className="pwrap">
        <section id="everything" className="pall" aria-labelledby="everything-title">
          <div className="pall__head">
            <h2 id="everything-title">Everything, on one page</h2>
          </div>
          <div className="pall__grid">
          {WORLDS.map((w) => (
            <article key={w.id} className="pall__world" style={{ ['--land' as string]: w.colors.land }}>
              <header>
                <b style={{ background: w.colors.land }}>{w.order}</b>
                <div>
                  <h3><Link href={`/play/${w.id}`}>{w.short}</Link></h3>
                </div>
              </header>
              <ul className="pexpand">
                {w.summary.map((x) => (
                  <li key={x.t}>
                    <details>
                      <summary><b>{x.t}</b><span>{x.d}</span></summary>
                      <p>{x.more}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          </div>
          <p className="pall__contact">
            {PROFILE.email} · <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={PROFILE.cv} download>Download the CV</a> · <Link href="/classic">Classic site</Link>
          </p>
        </section>
      </div>
    </>
  )
}
