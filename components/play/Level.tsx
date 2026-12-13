'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { WORLDS, otherWorlds, type Win, type World } from '@/lib/career'
import { useJournal, winKey } from '@/lib/journal'

// The playable level for one island: a short side-scroller.
// Signpost = Ask Arnau, coins = the world's wins, ? block = headline fact, cabinet = level complete,
// then one tunnel to each of the other islands.
// Everything it shows comes from the World object, so the page below it (the skip view) always matches.

type Card =
  | { kind: 'start' }
  | { kind: 'coin'; win: Win }
  | { kind: 'sign' }
  | { kind: 'block' }
  | { kind: 'done' }

const H = 480, GY = 416, PW = 28, PH = 56

// Arnau, as in the figurine: curly hair, grey quarter-zip, blue collar, chinos, loafers.
const PAL: Record<string, string> = { H: '#6b4a32', h: '#8d6748', S: '#ecbf9f', s: '#d6a283', E: '#2a2320', M: '#b35a4a', C: '#a9c8ec', G: '#6c7078', g: '#54575e', Z: '#cfd3d8', P: '#dcc9a3', p: '#c3ae86', B: '#7a4a2c' }
const TOP = ['..hHhHhHh...', '.HhHHhHHhH..', '.HHhHHHHhHH.', '.HHSSSSSSHH.', '..SESSSSES..', '..SSSsSSSS..', '...SSMMSS...', '....SsSS....', '..CCGZZGCC..', '.GGGGZZGGGG.', 'GGGGGZGGGGGG', 'GGGGGGGGGGGG', 'SGGGGGGGGGGS', 'SgGGGGGGGGgS', '..gggggggg..']
const LEGS = {
  idle: ['..PPPPPPPP..', '..PPP..PPP..', '..PPP..PPP..', '..PPp..pPP..', '..PPP..PPP..', '..BBB..BBB..', '.BBBB..BBBB.'],
  run: ['..PPPPPPPP..', '.PPP....PPP.', '.PP......PP.', 'PPp......pP.', 'PP........PP', 'BBB.......BB', 'BBB.......BBB'],
  jump: ['..PPPPPPPP..', '..PPPPPPPPP.', '..PP....PPP.', '..BB.....BB.', '..BBB....BBB', '............', '............'],
}
function sprite(legs: keyof typeof LEGS) {
  const rows = TOP.concat(LEGS[legs]), c = document.createElement('canvas'), s = 3
  c.width = 12 * s; c.height = rows.length * s
  const x = c.getContext('2d')!
  rows.forEach((r, y) => [...r].forEach((ch, i) => { if (PAL[ch]) { x.fillStyle = PAL[ch]; x.fillRect(i * s, y * s, s, s) } }))
  return c
}

type Rect = { x: number; y: number; w: number; h: number }
type Solid = Rect & { plat?: boolean }
type Block = Rect & { used: boolean; bump: number }
type Coin = { x: number; y: number; win: Win; got: boolean }
type Bug = Rect & { min: number; max: number; vx: number; alive: boolean }

function buildLevel(world: World) {
  const n = world.wins.length
  const LEN = 1260 + n * 260
  const solids: Solid[] = []
  // ground with two gaps, then a long run to the cabinet
  const g1 = 520, g2 = Math.round(LEN * 0.62)
  solids.push({ x: 0, y: GY, w: g1, h: 64 }, { x: g1 + 110, y: GY, w: g2 - g1 - 110, h: 64 }, { x: g2 + 100, y: GY, w: LEN - g2 - 100, h: 64 })
  solids.push({ x: -40, y: 0, w: 40, h: H }, { x: LEN, y: 0, w: 40, h: H })
  const coins: Coin[] = []
  // coins alternate between floating platforms and the ground, spread between the signpost and the cabinet
  world.wins.forEach((win, i) => {
    const x = 300 + i * ((LEN - 920) / Math.max(1, n - 1))
    const high = i % 2 === 0
    if (high) solids.push({ x: x - 64, y: 300, w: 128, h: 18, plat: true })
    coins.push({ x, y: high ? 254 : 360, win, got: false })
  })
  const blocks: Block[] = [{ x: 420, y: 288, w: 34, h: 34, used: false, bump: 0 }]
  const bugs: Bug[] = [{ x: g1 + 300, y: GY - 22, w: 30, h: 22, min: g1 + 130, max: g2 - 40, vx: -1.3, alive: true }]
  const tunnels = otherWorlds(world.id).map((to, i) => ({ x: LEN - 330 + i * 170, to }))
  return { LEN, solids, coins, blocks, bugs, tunnels, sign: 110, cab: LEN - 520 }
}

export default function Level({ world }: { world: World }) {
  const j = useJournal()
  const router = useRouter()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const keys = useRef({ left: false, right: false, jump: false, use: false })
  const [card, setCard] = useState<Card | null>({ kind: 'start' })
  const [hud, setHud] = useState({ got: 0, progress: 0 })
  const [answer, setAnswer] = useState<number | null>(null)
  const cardRef = useRef(card)
  cardRef.current = card
  const visited = j.visited
  const others = otherWorlds(world.id)

  useEffect(() => {
    const canvas = canvasRef.current!, ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const font = getComputedStyle(canvas).getPropertyValue('--font-pixel').trim() || 'monospace'
    const SPR = { idle: sprite('idle'), run: sprite('run'), jump: sprite('jump') }
    const L = buildLevel(world)
    const P = { x: 40, y: GY - PH, vx: 0, vy: 0, on: true, face: 1, t: 0, check: 40 }
    let W = 960, cam = 0, jumpLatch = false, useLatch = false, near: string | null = null, finished = false
    let toast = '', toastT = 0, raf = 0, last = 0, acc = 0, got = 0

    // Phones get a narrower camera, so Arnau and the coins stay big.
    const fit = () => {
      const cw = wrapRef.current?.clientWidth ?? 960
      W = cw < 500 ? 480 : cw < 700 ? 600 : 960
      canvas.width = W; canvas.height = H
      canvas.style.aspectRatio = `${W} / ${H}`
    }
    fit()
    const ro = new ResizeObserver(fit); if (wrapRef.current) ro.observe(wrapRef.current)

    const overlap = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
    const say = (t: string) => { toast = t; toastT = 140 }
    const respawn = (msg: string) => { P.x = P.check; P.y = GY - PH - 40; P.vx = P.vy = 0; say(msg) }

    function step() {
      const k = keys.current
      const t = (k.right ? 1 : 0) - (k.left ? 1 : 0); if (t) P.face = t
      P.vx += (t * 4.6 - P.vx) * (P.on ? 0.25 : 0.12)
      if (k.jump && !jumpLatch && P.on) { P.vy = -13.6; P.on = false }
      jumpLatch = k.jump
      P.vy += !k.jump && P.vy < 0 ? 1.1 : 0.6; if (P.vy > 15) P.vy = 15
      const box = { x: P.x, y: P.y, w: PW, h: PH }
      const S: Rect[] = [...L.solids, ...L.blocks]
      P.x += P.vx; box.x = P.x
      for (const s of S) if (overlap(box, s)) { P.x = P.vx > 0 ? s.x - PW : s.x + s.w; P.vx = 0; box.x = P.x }
      P.y += P.vy; box.y = P.y; P.on = false
      for (const s of S) if (overlap(box, s)) {
        if (P.vy > 0) { P.y = s.y - PH; P.vy = 0; P.on = true }
        else if (P.vy < 0) {
          P.y = s.y + s.h; P.vy = 0
          const b = s as Block
          if ('used' in b && !b.used) { b.used = true; b.bump = 8; setCard({ kind: 'block' }) }
        }
        box.y = P.y
      }
      for (const c of L.coins) if (!c.got && Math.abs(P.x + PW / 2 - c.x) < 26 && Math.abs(P.y + PH / 2 - c.y) < 40) {
        c.got = true; got++
        j.collect([winKey(world.id, c.win.id)])
        setCard({ kind: 'coin', win: c.win })
      }
      for (const b of L.bugs) {
        if (!b.alive) continue
        b.x += b.vx; if (b.x < b.min || b.x > b.max) b.vx *= -1
        if (overlap(box, b)) {
          if (P.vy > 0 && P.y + PH - b.y < 20) { b.alive = false; P.vy = -9; say('BUG FIXED') }
          else respawn('A BUG GOT YOU')
        }
      }
      if (P.y > H + 80) respawn('MIND THE GAP')
      if (P.x > L.sign) P.check = Math.max(P.check, L.sign)
      near = null
      if (P.on && Math.abs(P.x + PW / 2 - L.sign - 14) < 50) near = 'sign'
      if (P.on && Math.abs(P.x + PW / 2 - L.cab - 22) < 56) near = 'cab'
      L.tunnels.forEach((tn, i) => { if (P.on && Math.abs(P.x + PW / 2 - tn.x - 40) < 44) near = `t${i}` })
      if (k.use && !useLatch && near) {
        k.use = false
        if (near.startsWith('t')) { j.visit(world.id); router.push(`/play/${L.tunnels[Number(near.slice(1))].to.id}`) }
        else { setAnswer(null); setCard(near === 'sign' ? { kind: 'sign' } : { kind: 'done' }) }
      }
      useLatch = k.use
      if (!finished && P.x > L.cab + 50) { finished = true; j.visit(world.id); setCard({ kind: 'done' }) }
      P.t++
      L.blocks.forEach((b) => (b.bump = Math.max(0, b.bump - 1)))
      if (toastT > 0) toastT--
    }

    function text(x: number, y: number, t: string, size: number, color: string, align: CanvasTextAlign = 'left') {
      ctx.fillStyle = color; ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.fillText(t, x, y)
    }
    function draw() {
      const c = world.colors
      cam += (Math.max(0, Math.min(L.LEN - W, P.x - W * 0.35)) - cam) * (reduce ? 1 : 0.15)
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c.sky[0]); g.addColorStop(1, c.sky[1])
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = c.sky[0]
      for (let k = -1; k < 8; k++) { const hx = k * 220 - ((cam * 0.3) % 220); ctx.beginPath(); ctx.ellipse(hx + 110, GY + 10, 140, 110 + (Math.abs(k) % 3) * 25, 0, Math.PI, 0); ctx.fill() }
      ctx.save(); ctx.translate(-Math.round(cam), 0)
      text(200, 140, world.short.toUpperCase(), 56, 'rgba(28,34,48,.14)')
      text(204, 176, world.period.toUpperCase(), 18, 'rgba(28,34,48,.3)')
      for (const s of L.solids) {
        if (s.x + s.w < cam || s.x > cam + W || s.h === H) continue
        ctx.fillStyle = c.ground; ctx.fillRect(s.x, s.y, s.w, s.h)
        ctx.fillStyle = c.grass; ctx.fillRect(s.x, s.y, s.w, s.plat ? 6 : 10)
        if (!s.plat) { ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let x = s.x + 12; x < s.x + s.w; x += 32) ctx.fillRect(x, s.y + 26, 10, 6) }
      }
      for (const b of L.blocks) {
        const y = b.y - (b.bump ? Math.sin((b.bump / 8) * Math.PI) * 8 : 0)
        ctx.fillStyle = b.used ? '#9aa0ad' : '#ffcf4a'; ctx.fillRect(b.x, y, b.w, b.h)
        ctx.strokeStyle = '#1c2230'; ctx.lineWidth = 3; ctx.strokeRect(b.x + 1.5, y + 1.5, b.w - 3, b.h - 3)
        text(b.x + b.w / 2, y + 25, b.used ? '·' : '?', 20, '#1c2230', 'center')
      }
      for (const co of L.coins) {
        if (co.got) continue
        const y = co.y + (reduce ? 0 : Math.sin((P.t + co.x) / 14) * 4)
        ctx.fillStyle = '#ffcf4a'; ctx.beginPath(); ctx.arc(co.x, y, 14, 0, 7); ctx.fill()
        ctx.strokeStyle = '#c48a12'; ctx.lineWidth = 3; ctx.stroke()
        text(co.x, y + 5, '★', 14, '#7a520a', 'center')
        ctx.font = `12px ${font}`
        const tw = ctx.measureText(co.win.label).width + 12
        ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(co.x - tw / 2, y - 40, tw, 19)
        text(co.x, y - 26, co.win.label, 12, '#1c2230', 'center')
      }
      for (const b of L.bugs) {
        if (!b.alive) continue
        const leg = (P.t >> 3) % 2
        ctx.fillStyle = '#b8362c'; ctx.beginPath(); ctx.ellipse(b.x + 15, b.y + 12, 15, 10, 0, 0, 7); ctx.fill()
        ctx.fillStyle = '#1c2230'; ctx.fillRect(b.x + 14, b.y + 3, 2, 18); ctx.fillRect(b.x + (b.vx < 0 ? 2 : 24), b.y + 6, 4, 4)
        ctx.fillRect(b.x + 4 + leg * 2, b.y + 20, 3, 3); ctx.fillRect(b.x + 22 - leg * 2, b.y + 20, 3, 3)
      }
      // signpost
      ctx.fillStyle = '#5e3b24'; ctx.fillRect(L.sign + 12, GY - 60, 6, 60)
      ctx.fillStyle = '#c9935f'; ctx.fillRect(L.sign - 20, GY - 88, 70, 34)
      ctx.strokeStyle = '#5e3b24'; ctx.lineWidth = 4; ctx.strokeRect(L.sign - 20, GY - 88, 70, 34)
      text(L.sign + 15, GY - 75, 'ASK', 11, '#2a1a0e', 'center'); text(L.sign + 15, GY - 61, 'ARNAU', 11, '#2a1a0e', 'center')
      // arcade cabinet
      const glow = reduce ? 0.8 : 0.6 + Math.sin(P.t / 10) * 0.25
      ctx.fillStyle = '#1c2230'; ctx.fillRect(L.cab, GY - 100, 46, 100); ctx.fillRect(L.cab - 4, GY - 108, 54, 14)
      ctx.globalAlpha = glow; ctx.fillStyle = '#7cf0c0'; ctx.fillRect(L.cab + 6, GY - 88, 34, 28); ctx.globalAlpha = 1
      ctx.fillStyle = '#ffcf4a'; ctx.beginPath(); ctx.arc(L.cab + 14, GY - 46, 4, 0, 7); ctx.fill()
      ctx.fillStyle = '#ef6b62'; ctx.beginPath(); ctx.arc(L.cab + 32, GY - 46, 4, 0, 7); ctx.fill()
      text(L.cab + 23, GY - 114, 'FINISH', 11, '#1c2230', 'center')
      // tunnels: stone arches, each painted in the colour of the island it leads to
      for (const tn of L.tunnels) {
        ctx.fillStyle = '#6b7080'; ctx.fillRect(tn.x, GY - 104, 80, 104)
        ctx.fillStyle = '#545866'; for (let y = GY - 100; y < GY; y += 16) for (let x = tn.x + ((y / 16) % 2 ? 0 : 10); x < tn.x + 78; x += 20) ctx.fillRect(x, y, 2, 14)
        ctx.fillStyle = '#0f1420'; ctx.beginPath(); ctx.moveTo(tn.x + 14, GY); ctx.lineTo(tn.x + 14, GY - 56); ctx.arc(tn.x + 40, GY - 56, 26, Math.PI, 0); ctx.lineTo(tn.x + 66, GY); ctx.fill()
        ctx.fillStyle = tn.to.colors.land; ctx.fillRect(tn.x - 6, GY - 128, 92, 24)
        ctx.strokeStyle = '#1c2230'; ctx.lineWidth = 3; ctx.strokeRect(tn.x - 6, GY - 128, 92, 24)
        text(tn.x + 40, GY - 111, tn.to.short.toUpperCase(), 11, '#1c2230', 'center')
      }
      // Arnau
      const fr = !P.on ? SPR.jump : Math.abs(P.vx) > 0.6 && (P.t >> 3) % 2 ? SPR.run : SPR.idle
      ctx.save(); ctx.translate(Math.round(P.x + PW / 2), Math.round(P.y + PH - fr.height)); if (P.face < 0) ctx.scale(-1, 1)
      ctx.drawImage(fr, -fr.width / 2, 0); ctx.restore()
      if (near && !cardRef.current) {
        ctx.fillStyle = '#1c2230'; ctx.fillRect(P.x - 26, P.y - 36, 82, 24)
        text(P.x + 15, P.y - 19, near === 'sign' ? '↓ ASK' : near === 'cab' ? '↓ ENTER' : '↓ GO', 11, '#fff', 'center')
      }
      ctx.restore()
      if (toastT > 0) {
        ctx.font = `14px ${font}`
        const tw = ctx.measureText(toast).width + 24
        ctx.fillStyle = '#fffdf7'; ctx.fillRect(W / 2 - tw / 2, 16, tw, 30)
        ctx.strokeStyle = '#1c2230'; ctx.lineWidth = 3; ctx.strokeRect(W / 2 - tw / 2, 16, tw, 30)
        text(W / 2, 36, toast, 14, '#1c2230', 'center')
      }
    }

    let hudTick = 0
    function loop(t: number) {
      const dt = Math.min(100, t - last); last = t
      if (!cardRef.current && !document.hidden) { acc += dt; while (acc >= 16.67) { step(); acc -= 16.67 } } else acc = 0
      draw()
      if (++hudTick % 10 === 0) setHud({ got, progress: Math.min(1, P.x / (L.cab + 50)) })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const KEY: Record<string, 'left' | 'right' | 'jump' | 'use'> = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', Space: 'jump', KeyW: 'jump', ArrowDown: 'use', KeyS: 'use' }
    // Keys only drive the game while it is on screen and running, so the page still scrolls normally otherwise.
    const inView = () => { const r = canvas.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight }
    const down = (e: KeyboardEvent) => {
      const k = KEY[e.code]
      if (!k || cardRef.current || !inView() || (e.target as HTMLElement).closest('input,textarea,dialog')) return
      e.preventDefault(); keys.current[k] = true
    }
    const up = (e: KeyboardEvent) => { const k = KEY[e.code]; if (k) keys.current[k] = false }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world.id])

  const close = () => { keys.current = { left: false, right: false, jump: false, use: false }; setCard(null); canvasRef.current?.focus({ preventScroll: true }) }
  const skip = () => {
    j.skip(world.id, world.wins.map((w) => winKey(world.id, w.id)))
    setCard(null)
    document.getElementById('details')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const press = (k: 'left' | 'right' | 'jump' | 'use', v: boolean) => (e: React.PointerEvent) => { e.preventDefault(); keys.current[k] = v }
  const callbacks = WORLDS.filter((w) => w.id !== world.id && world.callbacks[w.id] && visited.includes(w.id))

  return (
    <section className="plevel" aria-label={`Playable level: ${world.title}`}>
      <div className="plevel__hud">
        <span>ISLAND {world.order} · {world.short.toUpperCase()}</span>
        <span className="pmap__bar" aria-hidden="true"><u style={{ width: `${hud.progress * 100}%` }} /></span>
        <span>COINS {hud.got}/{world.wins.length}</span>
        <button type="button" className="plevel__skip" onClick={skip}>SKIP LEVEL ▸</button>
      </div>

      <div className="plevel__stage" ref={wrapRef}>
        <canvas ref={canvasRef} width={960} height={H} tabIndex={0} aria-label="Game. Arrow keys or the buttons below to move, jump with space or up, down to use." />

        {card && (
          <div className="plevel__over">
            <div className="plevel__card" role="dialog" aria-modal="false" aria-label="Game message">
              {card.kind === 'start' && (<>
                <span className="pkicker">ISLAND {world.order} · {world.period.toUpperCase()}</span>
                <h3>{world.title}</h3>
                <p>Run right, grab the {world.wins.length} coins, hit the <b>?</b> block and ask me something at the signpost. At the end, tunnels lead to the other islands.</p>
                <div className="plevel__row">
                  <button type="button" className="pbtn" onClick={close} autoFocus>PRESS START ▸</button>
                  <button type="button" className="pbtn pbtn--ghost" onClick={skip}>Skip, just read it</button>
                </div>
              </>)}
              {card.kind === 'coin' && (<>
                <span className="pkicker">+1 COIN · {card.win.tag.toUpperCase()} · {card.win.period}</span>
                <h3>{card.win.label}</h3>
                <p>{card.win.detail}</p>
                {card.win.stat && <p className="ppop__stat"><b>{card.win.stat.value}</b><span>{card.win.stat.context}</span></p>}
                <button type="button" className="pbtn" onClick={close} autoFocus>KEEP RUNNING ▸</button>
              </>)}
              {card.kind === 'block' && (<>
                <span className="pkicker">? BLOCK</span>
                <h3>{world.headline.label}</h3>
                <p>{world.headline.text}</p>
                <button type="button" className="pbtn" onClick={close} autoFocus>KEEP RUNNING ▸</button>
              </>)}
              {card.kind === 'sign' && (<>
                <span className="pkicker">ASK ARNAU</span>
                {callbacks.map((w) => (
                  <p key={w.id} className="plevel__callback"><b style={{ background: w.colors.land }}>{w.short}</b>{world.callbacks[w.id]}</p>
                ))}
                <div className="plevel__opts">
                  {world.questions.map((q, i) => (
                    <button key={q.q} type="button" aria-expanded={answer === i} onClick={() => setAnswer(i)}>{q.q}</button>
                  ))}
                </div>
                {answer !== null && <p className="psign__ans"><i>ARNAU</i>{world.questions[answer].a}</p>}
                <button type="button" className="pbtn" onClick={close}>KEEP RUNNING ▸</button>
              </>)}
              {card.kind === 'done' && (<>
                <span className="pkicker">LEVEL COMPLETE · {hud.got}/{world.wins.length} COINS</span>
                <h3>{world.takeaway}</h3>
                <p className="plevel__bonus"><b>Bonus room: {world.miniGame.name}.</b> {world.miniGame.pitch} Coming soon.</p>
                <div className="plevel__row">
                  {others.map((o) => <Link key={o.id} className="pbtn" href={`/play/${o.id}`}>Tunnel to {o.short} ▸</Link>)}
                  <Link className="pbtn pbtn--ghost" href="/">World map</Link>
                  <button type="button" className="pbtn pbtn--ghost" onClick={() => { setCard(null); document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' }) }}>Read the details</button>
                </div>
              </>)}
            </div>
          </div>
        )}
      </div>

      <div className="plevel__pad">
        <div>
          <button type="button" aria-label="Left" onPointerDown={press('left', true)} onPointerUp={press('left', false)} onPointerLeave={press('left', false)} onPointerCancel={press('left', false)}>◀</button>
          <button type="button" aria-label="Right" onPointerDown={press('right', true)} onPointerUp={press('right', false)} onPointerLeave={press('right', false)} onPointerCancel={press('right', false)}>▶</button>
        </div>
        <div>
          <button type="button" onPointerDown={press('use', true)} onPointerUp={press('use', false)} onPointerLeave={press('use', false)} onPointerCancel={press('use', false)}>↓ USE</button>
          <button type="button" onPointerDown={press('jump', true)} onPointerUp={press('jump', false)} onPointerLeave={press('jump', false)} onPointerCancel={press('jump', false)}>JUMP</button>
        </div>
      </div>
    </section>
  )
}
