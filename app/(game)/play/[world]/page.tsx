import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { WORLDS, getWorld, otherWorlds } from '@/lib/career'
import WorldStory from '@/components/play/WorldStory'
import IslandPanel from '@/components/play/IslandPanel'
import Coins from '@/components/play/Coins'
import Level from '@/components/play/Level'
import Stats from '@/components/play/Stats'

export function generateStaticParams() {
  return WORLDS.map((w) => ({ world: w.id }))
}

export function generateMetadata({ params }: { params: { world: string } }): Metadata {
  const w = getWorld(params.world)
  if (!w) return {}
  return { title: w.title, description: `${w.tagline} ${w.wins.map((x) => x.label).join(' · ')}.`, alternates: { canonical: `/play/${w.id}` } }
}

// The playable level sits on top. Below it is the "skip" view: everything the level reveals, readable at once.
export default function WorldPage({ params }: { params: { world: string } }) {
  const w = getWorld(params.world)
  if (!w) notFound()
  const others = otherWorlds(w.id)

  return (
    <div className="pwrap">
      <nav className="pcrumbs" aria-label="Breadcrumb">
        <Link href="/">◀ World map</Link>
        <span>Island {w.order} of {WORLDS.length}</span>
      </nav>

      <div className="pplay">
        <Level world={w} />
        <IslandPanel world={w} />
      </div>

      <div className="pdetails">
        <article className="pworld" style={{ ['--land' as string]: w.colors.land, ['--ground' as string]: w.colors.ground }}>
          <header id="details" className="pworld__head" style={{ background: `linear-gradient(${w.colors.sky[0]}, ${w.colors.sky[1]})` }}>
            <span className="pkicker">THE DETAILS · {w.period.toUpperCase()}</span>
            <h2>{w.title}</h2>
            <p>{w.tagline}</p>
            <div className="pblock" role="note">
              <span aria-hidden="true">?</span>
              <div><strong>{w.headline.label}</strong>{w.headline.text}</div>
            </div>
          </header>

          {w.stats && <Stats stats={w.stats} />}

          <section aria-labelledby="wins-title">
            <h2 id="wins-title" className="pkicker">COINS ON THIS ISLAND · TAP ONE</h2>
            <Coins wins={w.wins} world={w.id} />
          </section>

          <WorldStory world={w} />

          <section aria-labelledby="where-title">
            <h2 id="where-title" className="pkicker">WHERE IT HAPPENED</h2>
            <div className="pentries">
              {w.entries.map((e) => (
                <div key={e.org + e.role} className="pentry">
                  <div className="pentry__top"><strong>{e.role}</strong><span>{e.period}</span></div>
                  <em>{e.org}</em>
                  <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>

          <section className="pcab" aria-labelledby="bonus-title">
            <span className="pkicker">BONUS ROOM · COMING SOON</span>
            <h2 id="bonus-title">{w.miniGame.name}</h2>
            <p>{w.miniGame.pitch}</p>
          </section>

          <footer className="pworld__foot">
            <Link href="/" className="pbtn pbtn--ghost">World map</Link>
            {others.map((o) => (
              <Link key={o.id} href={`/play/${o.id}`} className="pbtn">Tunnel to {o.short} ▶</Link>
            ))}
          </footer>
        </article>
      </div>
    </div>
  )
}
