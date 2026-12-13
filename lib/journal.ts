'use client'

import { useCallback, useEffect, useState } from 'react'
import type { WorldId } from '@/lib/career'

// The journal is the context the visitor carries between worlds:
// which worlds they've seen and which wins they've picked up.
// It lives in localStorage, so it is per browser and can be missing; everything must render without it.

export type JournalState = { visited: WorldId[]; wins: string[]; skipped: WorldId[] }

const KEY = 'play-journal-v2'
const EVENT = 'play-journal-change'
const EMPTY: JournalState = { visited: [], wins: [], skipped: [] }

function read(): JournalState {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<JournalState>
    return {
      visited: Array.isArray(parsed.visited) ? parsed.visited : [],
      wins: Array.isArray(parsed.wins) ? parsed.wins : [],
      skipped: Array.isArray(parsed.skipped) ? parsed.skipped : [],
    }
  } catch {
    return EMPTY
  }
}

function write(next: JournalState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage blocked (private mode, etc.): the journal just won't persist.
  }
  window.dispatchEvent(new Event(EVENT))
}

const add = <T,>(list: T[], items: T[]) => Array.from(new Set([...list, ...items]))

export function useJournal() {
  const [state, setState] = useState<JournalState>(EMPTY)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => setState(read())
    sync()
    setReady(true)
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const visit = useCallback((id: WorldId) => {
    const cur = read()
    if (!cur.visited.includes(id)) write({ ...cur, visited: add(cur.visited, [id]) })
  }, [])

  /** Skipping a level still counts it as seen and hands over its wins, so context carries on. */
  const skip = useCallback((id: WorldId, winKeys: string[]) => {
    const cur = read()
    write({ visited: add(cur.visited, [id]), wins: add(cur.wins, winKeys), skipped: add(cur.skipped, [id]) })
  }, [])

  const collect = useCallback((winKeys: string[]) => {
    const cur = read()
    write({ ...cur, wins: add(cur.wins, winKeys) })
  }, [])

  const reset = useCallback(() => write(EMPTY), [])

  return { ...state, ready, visit, skip, collect, reset }
}

export const winKey = (world: WorldId, win: string) => `${world}:${win}`
