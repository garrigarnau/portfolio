'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { WORLDS, QUICK_PICKS, type WorldId } from '@/lib/career'
import { useJournal } from '@/lib/journal'
import Sprite from '@/components/play/Sprite'

// Island positions on a 960×480 sea. Prosper is the big island: the latest chapter.
const ISLES: Record<WorldId, { x: number; y: number; rx: number; ry: number }> = {
  data: { x: 190, y: 170, rx: 120, ry: 70 },
  builder: { x: 200, y: 360, rx: 120, ry: 66 },
  sales: { x: 760, y: 180, rx: 120, ry: 70 },
  prosper: { x: 600, y: 350, rx: 170, ry: 90 },
}

const WAVES = Array.from({ length: 22 }, (_, k) => ({ x: ((k * 97) % 940) + 10, y: ((k * 61) % 460) + 12 }))

export default function WorldMap() {
  const router = useRouter()
  const j = useJournal()
  const here = (j.visited[j.visited.length - 1] ?? 'data') as WorldId
  const pos = ISLES[here]
  const next = WORLDS.find((w) => !j.visited.includes(w.id))

  return (
    <div className="pmap">
      <div className="pmap__hud">
        <span>WORLD MAP</span>
        <span className="pmap__bar" aria-hidden="true"><u style={{ width: `${(j.visited.length / WORLDS.length) * 100}%` }} /></span>
        <span>ISLANDS {j.visited.length}/{WORLDS.length}</span>
      </div>

      <div className="pmap__sea">
        <svg viewBox="0 0 960 480" role="group" aria-label="Career map with four islands">
          <rect width="960" height="480" fill="#7fc8e8" />
          {WAVES.map((w, i) => (
            <path key={i} d={`M${w.x},${w.y} q8,-6 16,0 t16,0`} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={3} fill="none" />
          ))}
          <path
            d="M190,170 C300,120 420,120 480,210 S690,250 760,180 M200,360 C320,420 470,420 600,350"
            stroke="#1c2230" strokeWidth={4} strokeDasharray="3 12" strokeLinecap="round" fill="none" opacity={0.55}
          />
          {WORLDS.map((w) => {
            const s = ISLES[w.id]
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
                <text x={s.x} y={s.y - 6} textAnchor="middle" fontSize={final ? 22 : 18}>{w.short.toUpperCase()}</text>
                <text x={s.x} y={s.y + 18} textAnchor="middle" fontSize={11}>{final ? 'LATEST · 2026' : w.period.replace(/ /g, '')}</text>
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
        <div
          className="pmap__me"
          style={{ left: `${(pos.x / 960) * 100}%`, top: `${((pos.y - pos.ry + 18) / 480) * 100}%` }}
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
