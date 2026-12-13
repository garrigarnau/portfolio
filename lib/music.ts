'use client'

// An original chiptune loop, synthesized with Web Audio: no audio files, nothing to license.
// Off by default; the visitor's choice is remembered. Browsers only allow sound after a tap or key press.

const KEY = 'play-sound'
const EVENT = 'play-sound-change'
const BPM = 132
const EIGHTH = 60 / BPM / 2

// Note names to frequencies.
const N: Record<string, number> = {}
;['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].forEach((n, i) => {
  for (let o = 2; o <= 6; o++) N[`${n}${o}`] = 440 * Math.pow(2, (i - 9) / 12 + (o - 4))
})

// 8 bars of eighth notes. '-' holds the previous note, '.' is a rest.
const LEAD = [
  'C5 E5 G5 E5 F5 A5 G5 .', 'E5 D5 C5 D5 E5 - G4 .', 'A4 C5 E5 C5 D5 F5 E5 .', 'D5 C5 B4 C5 D5 - - .',
  'C5 E5 G5 C6 B5 G5 A5 .', 'G5 E5 F5 D5 E5 C5 D5 .', 'E5 G5 F5 D5 C5 E5 D5 B4', 'C5 - G4 - C5 - - .',
].join(' ').split(' ')
const ROOTS = ['C3', 'C3', 'A2', 'G2', 'C3', 'A2', 'D3', 'C3']
const FIFTH: Record<string, string> = { C3: 'G3', A2: 'E3', G2: 'D3', D3: 'A3' }

let ctx: AudioContext | null = null
let master: GainNode | null = null
let timer: number | null = null
let step = 0
let nextTime = 0

function blip(freq: number, at: number, len: number, type: OscillatorType, vol: number) {
  if (!ctx || !master) return
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.value = freq
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(vol, at + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, at + len)
  o.connect(g).connect(master)
  o.start(at); o.stop(at + len + 0.02)
}

function schedule() {
  if (!ctx) return
  while (nextTime < ctx.currentTime + 0.12) {
    const i = step % LEAD.length
    const note = LEAD[i]
    if (note !== '-' && note !== '.') {
      let hold = 1
      while (LEAD[(i + hold) % LEAD.length] === '-') hold++
      blip(N[note], nextTime, EIGHTH * hold * 0.9, 'square', 0.05)
    }
    // bass on every quarter: root, fifth, root, fifth
    if (i % 2 === 0) {
      const root = ROOTS[Math.floor(i / 8)]
      blip(N[(i / 2) % 2 === 0 ? root : FIFTH[root]], nextTime, EIGHTH * 1.6, 'triangle', 0.12)
    }
    // a soft tick on the off-beats
    if (i % 2 === 1) blip(2400, nextTime, 0.03, 'square', 0.008)
    nextTime += EIGHTH
    step++
  }
}

export function isSoundOn(): boolean {
  try { return window.localStorage.getItem(KEY) === 'on' } catch { return false }
}

export function startMusic() {
  if (timer !== null) return
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx = ctx ?? new AC()
  if (!master) { master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination) }
  void ctx.resume()
  nextTime = ctx.currentTime + 0.05
  timer = window.setInterval(schedule, 25)
}

export function stopMusic() {
  if (timer !== null) { window.clearInterval(timer); timer = null }
  void ctx?.suspend()
}

export function setSound(on: boolean) {
  try { window.localStorage.setItem(KEY, on ? 'on' : 'off') } catch { /* not persisted */ }
  if (on) startMusic(); else stopMusic()
  window.dispatchEvent(new Event(EVENT))
}

export const SOUND_EVENT = EVENT
