import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { WORLDS, getWorld } from '@/lib/career'
import IslandPanel from '@/components/play/IslandPanel'
import Level from '@/components/play/Level'

export function generateStaticParams() {
  return WORLDS.map((w) => ({ world: w.id }))
}

export function generateMetadata({ params }: { params: { world: string } }): Metadata {
  const w = getWorld(params.world)
  if (!w) return {}
  return { title: w.short, description: `${w.tagline} ${w.wins.map((x) => x.label).join(' · ')}.`, alternates: { canonical: `/play/${w.id}` } }
}

// An island: the level, the island at a glance beside it, and the full CV lines folded away underneath.
export default function WorldPage({ params }: { params: { world: string } }) {
  const w = getWorld(params.world)
  if (!w) notFound()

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

      <details className="pmore">
        <summary>Full details from the CV ▾</summary>
        <div className="pentries">
          {w.entries.map((e) => (
            <div key={e.org + e.role} className="pentry">
              <div className="pentry__top"><strong>{e.role}</strong><span>{e.period}</span></div>
              <em>{e.org}</em>
              <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              {e.link && <a className="pexpand__link" href={e.link.href} target="_blank" rel="noopener noreferrer">{e.link.label} ↗</a>}
            </div>
          ))}
        </div>
      </details>
    </div>
  )
}
