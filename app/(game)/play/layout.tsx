import type { Metadata } from 'next'
import Link from 'next/link'
import { PROFILE } from '@/lib/career'
import SoundButton from '@/components/play/SoundButton'

export const metadata: Metadata = {
  title: { default: 'Arnau Garriga Torné', template: '%s · Arnau Garriga Torné' },
}

// Island pages get a slim game bar; the homepage map has its own overlays instead.
export default function IslandLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="pbar">
        <Link href="/" className="pbar__brand">ARNAU · MAP</Link>
        <nav className="pbar__links" aria-label="Game">
          <Link href="/#everything">Read everything</Link>
          <Link href="/classic">Clean version</Link>
          <a href={PROFILE.cv} download>CV</a>
          <SoundButton />
        </nav>
      </header>
      {children}
    </>
  )
}
