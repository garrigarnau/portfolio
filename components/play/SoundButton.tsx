'use client'

import { useEffect, useState } from 'react'
import { isSoundOn, setSound, startMusic, SOUND_EVENT } from '@/lib/music'

// Toggles the chiptune. If the visitor turned it on before, it resumes on their first tap or key press.
export default function SoundButton({ className = 'psound' }: { className?: string }) {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const sync = () => setOn(isSoundOn())
    sync()
    window.addEventListener(SOUND_EVENT, sync)
    const resume = () => { if (isSoundOn()) startMusic() }
    window.addEventListener('pointerdown', resume, { once: true })
    window.addEventListener('keydown', resume, { once: true })
    return () => {
      window.removeEventListener(SOUND_EVENT, sync)
      window.removeEventListener('pointerdown', resume)
      window.removeEventListener('keydown', resume)
    }
  }, [])

  return (
    <button type="button" className={className} aria-pressed={on} aria-label={on ? 'Turn music off' : 'Turn music on'} onClick={() => setSound(!on)}>
      {on ? '♪ ON' : '♪ OFF'}
    </button>
  )
}
