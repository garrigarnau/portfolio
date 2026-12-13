'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { WORLDS, QUICK_PICKS, type WorldId } from '@/lib/career'
import { useJournal } from '@/lib/journal'
import Sprite from '@/components/play/Sprite'

type Isle = { x: number; y: number; rx: number; ry: number }
type Layout = { w: number; h: number; isles: Record<WorldId, Isle>; route: string; name: number; big: number; sub: number }

// Wide sea for tablets and desktop. Prosper is the big island: the latest chapter.
const WIDE: Layout = {
  w: 960, h: 480, name: 18, big: 22, sub: 11,
  isles: {
    data: { x: 190, y: 170, rx: 120, ry: 70 },
    builder: { x: 200, y: 360, rx: 120, ry: 66 },
    sales: { x: 760, y: 180, rx: 120, ry: 70 },
    prosper: { x: 600, y: 350, rx: 170, ry: 90 },
  },
  route: 'M190,170 C300,120 420,120 480,210 S690,250 760,180 M200,360 C320,420 470,420 600,350',
}

// Tall sea for phones: islands zigzag down the screen so their names stay big enough to read and tap.
const TALL: Layout = {
  w: 480, h: 660, name: 28, big: 30, sub: 17,
  isles: {
    data: { x: 150, y: 140, rx: 125, ry: 62 },
    sales: { x: 335, y: 285, rx: 125, ry: 62 },
    builder: { x: 145, y: 435, rx: 120, ry: 60 },
    prosper: { x: 300, y: 570, rx: 160, ry: 66 },
  },
  route: 'M150,140 C250,200 340,200 335,285 C330,370 200,350 145,435 C110,510 230,520 300,570',
}

const waves = (w: number, h: number, n: number) =>
  Array.from({ length: n }, (_, k) => ({ x: ((k * 97) % (w - 20)) + 10, y: ((k * 61) % (h - 20)) + 12 }))
const WAVES_WIDE = waves(960, 480, 22)
const WAVES_TALL = waves(480, 660, 16)

export default function WorldMap() {
  const router = useRouter()
  const j = useJournal()
  const here = (j.visited[j.visited.length - 1] ?? 'data') as WorldId
  const next = WORLDS.find((w) => !j.visited.includes(w.id))

  // The avatar stands on the top edge of the current island, in % of the sea so it tracks either layout.
  const spot = (l: Layout) => {
    const s = l.isles[here]
    return [`${(s.x / l.w) * 100}%`, `${((s.y - s.ry + 18) / l.h) * 100}%`]
  }
  const [wx, wy] = spot(WIDE)
  const [tx, ty] = spot(TALL)

  // Both seas are rendered; CSS shows one. The hidden one is display:none, so it is out of the tab order.
  const sea = (l: Layout, waves: { x: number; y: number }[], cls: string) => (
    <svg className={cls} viewBox={`0 0 ${l.w} ${l.h}`} role="group" aria-label="Career map with four islands">
      <rect width={l.w} height={l.h} fill="#7fc8e8" />
      {waves.map((w, i) => (
        <path key={i} d={`M${w.x},${w.y} q8,-6 16,0 t16,0`} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={3} fill="none" />
      ))}
      <path d={l.route} stroke="#1c2230" strokeWidth={4} strokeDasharray="3 12" strokeLinecap="round" fill="none" opacity={0.55} />
      {WORLDS.map((w) => {
        const s = l.isles[w.id]
        const done = j.visited.includes(w.id)
        const final = w.id === 'prosper'
        return (
          <a
            key={w.id}
            href={`/play/${w.id}`}
            className="pmap__isle"
            aria-label={`${w.title}, ${w.period}${done ? ', visited' : ''}`}
            onClick={(e) => { e.preventDefault(); router.push(`/play/${w.id}`) }}
          >
            <ellipse cx={s.x} cy={s.y + 10} rx={s.rx + 8} ry={s.ry + 8} fill="#f3e3b5" />
            <ellipse className="pmap__land" cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={w.colors.land} />
            <text x={s.x} y={s.y - Math.round(l.sub / 2)} textAnchor="middle" fontSize={final ? l.big : l.name}>{w.short.toUpperCase()}</text>
            <text className="pmap__period" x={s.x} y={s.y + l.sub + 7} textAnchor="middle" fontSize={l.sub}>{final ? 'LATEST · 2026' : w.period.replace(/ /g, '')}</text>
            {done && (
              <g>
                <rect x={s.x + s.rx - 40} y={s.y - s.ry - 30} width={4} height={44} fill="#1c2230" />
                <rect x={s.x + s.rx - 36} y={s.y - s.ry - 30} width={26} height={16} fill="#1d8a5a" />
              </g>
            )}
          </a>
        )
      })}
    </svg>
  )

  return (
    <div className="pmap">
      <div className="pmap__hud">
        <span>WORLD MAP</span>
        <span className="pmap__bar" aria-hidden="true"><u style={{ width: `${(j.visited.length / WORLDS.length) * 100}%` }} /></span>
        <span>ISLANDS {j.visited.length}/{WORLDS.length}</span>
      </div>

      <div className="pmap__sea">
        {sea(WIDE, WAVES_WIDE, 'pmap__wide')}
        {sea(TALL, WAVES_TALL, 'pmap__tall')}
        <div
          className="pmap__me"
          style={{ ['--wx' as string]: wx, ['--wy' as string]: wy, ['--tx' as string]: tx, ['--ty' as string]: ty }}
          aria-hidden="true"
        >
          <Sprite title="" />
        </div>
      </div>

      <div className="pmap__quick">
        <span>I&apos;M HIRING FOR</span>
        {QUICK_PICKS.map((q) => (
          <Link key={q.world} href={`/play/${q.world}`}>{q.label}</Link>
        ))}
        {next && j.ready && (
          <Link className="pmap__next" href={`/play/${next.id}`}>
            {j.visited.length ? 'Next island' : 'Start'}: {next.short} ▶
          </Link>
        )}
      </div>
    </div>
  )
}
