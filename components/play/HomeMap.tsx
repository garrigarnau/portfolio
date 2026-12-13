'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { PROFILE, QUICK_PICKS, WORLDS, type WorldId } from '@/lib/career'
import { useJournal, winKey } from '@/lib/journal'
import Sprite from '@/components/play/Sprite'
import SoundButton from '@/components/play/SoundButton'

// The homepage: a full-screen sea with three islands joined by bridges. Everything else floats on top.

type Isle = { x: number; y: number; rx: number; ry: number }
type Layout = { w: number; h: number; isles: Record<WorldId, Isle>; bridges: number[][]; name: number; big: number; sub: number }

const WIDE: Layout = {
  w: 1000, h: 625, name: 22, big: 30, sub: 12,
  isles: { who: { x: 240, y: 235, rx: 150, ry: 80 }, career: { x: 310, y: 470, rx: 210, ry: 84 }, prosper: { x: 740, y: 340, rx: 220, ry: 120 } },
  bridges: [[240, 315, 270, 386], [520, 460, 565, 390], [390, 240, 560, 280]],
}
// Phones: the islands stack top to bottom, so the map reads as the story.
const TALL: Layout = {
  w: 450, h: 800, name: 26, big: 30, sub: 14,
  isles: { who: { x: 190, y: 270, rx: 120, ry: 62 }, career: { x: 225, y: 450, rx: 175, ry: 70 }, prosper: { x: 225, y: 630, rx: 180, ry: 86 } },
  bridges: [[200, 332, 210, 386], [228, 520, 228, 548]],
}
const STEPS = ['UAB', 'FREELANCE', 'LAWWWING', 'AIZON', 'PROSPER']
const waves = (l: Layout) => Array.from({ length: 22 }, (_, k) => ({ x: ((k * 97) % (l.w - 30)) + 10, y: ((k * 61) % (l.h - 30)) + 12 }))

export default function HomeMap() {
  const router = useRouter()
  const j = useJournal()
  const sea = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState<Layout>(WIDE)
  const [box, setBox] = useState({ w: 1000, h: 625 })
  const [hover, setHover] = useState<WorldId | null>(null)
  const [going, setGoing] = useState<WorldId | null>(null)
  const here = going ?? ((j.visited[j.visited.length - 1] as WorldId | undefined) ?? 'who')

  useEffect(() => {
    const el = sea.current; if (!el) return
    const fit = () => { setBox({ w: el.clientWidth, h: el.clientHeight }); setLayout(el.clientWidth < 640 ? TALL : WIDE) }
    fit()
    const ro = new ResizeObserver(fit); ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // The SVG covers the screen ('slice'), so work out where an island lands in screen pixels.
  const sc = Math.max(box.w / layout.w, box.h / layout.h)
  const ox = (box.w - layout.w * sc) / 2, oy = (box.h - layout.h * sc) / 2
  const at = (id: WorldId, dy = 0) => ({ left: ox + layout.isles[id].x * sc, top: oy + (layout.isles[id].y - layout.isles[id].ry + dy) * sc })

  const go = (id: WorldId) => {
    setGoing(id)
    window.setTimeout(() => router.push(`/play/${id}`), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 520)
  }

  const total = WORLDS.reduce((n, w) => n + w.wins.length, 0)
  const got = WORLDS.reduce((n, w) => n + w.wins.filter((x) => j.wins.includes(winKey(w.id, x.id))).length, 0)
  const nextUp = WORLDS.find((w) => !j.visited.includes(w.id))
  const me = at(here, 20)
  const hw = hover ? WORLDS.find((w) => w.id === hover)! : null

  return (
    <section className="phome" aria-label="World map">
      <div className="phome__sea" ref={sea}>
        <svg viewBox={`0 0 ${layout.w} ${layout.h}`} preserveAspectRatio="xMidYMid slice" role="group" aria-label="Three islands: Who I am, Career, Prosper AI">
          <rect width={layout.w} height={layout.h} fill="#7fc8e8" />
          {waves(layout).map((w, i) => <path key={i} d={`M${w.x},${w.y} q8,-6 16,0 t16,0`} stroke="#fff" strokeOpacity={0.5} strokeWidth={3} fill="none" />)}
          {layout.bridges.map(([x1, y1, x2, y2], i) => (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5e3b24" strokeWidth={16} />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9935f" strokeWidth={10} strokeDasharray="6 4" />
            </g>
          ))}
          {WORLDS.map((w) => {
            const s = layout.isles[w.id], big = w.id === 'prosper', small = layout === TALL
            const ty = w.id === 'career' ? s.y - s.ry * 0.28 : s.y - 4
            return (
              <a
                key={w.id}
                href={`/play/${w.id}`}
                className="pmap__isle"
                aria-label={`${w.short}: ${w.tagline}`}
                onClick={(e) => { e.preventDefault(); go(w.id) }}
                onMouseEnter={() => setHover(w.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(w.id)}
                onBlur={() => setHover(null)}
              >
                <ellipse cx={s.x} cy={s.y + 10} rx={s.rx + 8} ry={s.ry + 8} fill="#f3e3b5" />
                <ellipse className="pmap__land" cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={w.colors.land} />
                <text x={s.x} y={ty} textAnchor="middle" fontSize={big ? layout.big : layout.name}>{w.short.toUpperCase()}</text>
                <text x={s.x} y={ty + layout.sub + 8} textAnchor="middle" fontSize={layout.sub}>{w.period.toUpperCase()}</text>
                {w.id === 'career' && (
                  <g aria-hidden="true">
                    <path d={`M${s.x - s.rx * 0.72},${s.y + s.ry * 0.38} H${s.x + s.rx * 0.72}`} stroke="#1c2230" strokeWidth={2} strokeDasharray="2 5" />
                    {STEPS.map((t, i) => {
                      const x = s.x - s.rx * 0.72 + i * (s.rx * 1.44 / 4), y = s.y + s.ry * 0.38
                      return (
                        <g key={t}>
                          <rect x={x - 2} y={y - 22} width={3} height={22} fill="#1c2230" />
                          <rect x={x + 1} y={y - 22} width={13} height={9} fill={i === 4 ? '#ffcf4a' : '#fff'} />
                          {!small && <text x={x} y={y + 14} textAnchor="middle" fontSize={9}>{t}</text>}
                        </g>
                      )
                    })}
                  </g>
                )}
                {j.visited.includes(w.id) && (
                  <g aria-hidden="true">
                    <rect x={s.x + s.rx - 46} y={s.y - s.ry - 30} width={4} height={44} fill="#1c2230" />
                    <rect x={s.x + s.rx - 42} y={s.y - s.ry - 30} width={26} height={16} fill="#1d8a5a" />
                  </g>
                )}
              </a>
            )
          })}
        </svg>

        <div className="phome__me" style={{ left: me.left, top: me.top, width: Math.min(46, Math.max(26, 36 * sc * 1.2)) }} aria-hidden="true">
          <Sprite title="" />
        </div>

        {hw && (
          <div className="phome__sign" style={{ left: Math.min(box.w - 140, Math.max(140, at(hw.id).left)), top: at(hw.id).top }} aria-hidden="true">
            <span className="pkicker">{hw.period.toUpperCase()}</span>
            <strong>{hw.short}</strong>
            <ul>{hw.summary.slice(0, 3).map((x) => <li key={x.t}><b>{x.t}</b> {x.d}</li>)}</ul>
          </div>
        )}

        <div className="phome__top">
          <div className="phome__name">
            <h1>{PROFILE.name.toUpperCase()}</h1>
            <p>{PROFILE.roles}</p>
          </div>
          <nav className="phome__menu" aria-label="Site">
            <a className="phome__chip phome__chip--wide" href="#everything">Read everything</a>
            <a className="phome__chip" href={PROFILE.cv} download>CV</a>
            <SoundButton className="phome__chip" />
          </nav>
        </div>

        <details className="phome__save">
          <summary>SAVE 01 · {j.visited.length}/{WORLDS.length} ISLANDS · {got}/{total} COINS ▾</summary>
          {j.visited.length === 0 ? (
            <p>Empty for now. Each island you visit adds what you learned.</p>
          ) : (
            <ul>
              {WORLDS.filter((w) => j.visited.includes(w.id)).map((w) => (
                <li key={w.id}><Link href={`/play/${w.id}`}>{w.short}</Link> {w.takeaway}</li>
              ))}
            </ul>
          )}
          {j.visited.length > 0 && <button type="button" onClick={j.reset}>× Start over</button>}
        </details>

        <div className="phome__dock">
          <span>START WITH</span>
          <div>
            {QUICK_PICKS.map((q) => (
              <a
                key={q.world}
                href={`/play/${q.world}`}
                className={`phome__chip${q.world === (nextUp?.id ?? 'prosper') ? ' phome__chip--gold' : ''}`}
                onClick={(e) => { e.preventDefault(); go(q.world) }}
              >
                {q.label}{q.world === (nextUp?.id ?? 'prosper') ? ' ▸' : ''}
              </a>
            ))}
          </div>
        </div>

        <a className="phome__down" href="#everything" aria-label="Scroll to read everything">▼</a>
      </div>
    </section>
  )
}
