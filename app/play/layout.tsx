import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { Silkscreen } from 'next/font/google'
import { PROFILE } from '@/lib/career'
import './play.css'

const pixel = Silkscreen({ subsets: ['latin'], weight: ['400'], display: 'swap', variable: '--font-pixel' })

export const metadata: Metadata = {
  title: { default: 'Play · Arnau Garriga Torné', template: '%s · Play · Arnau Garriga Torné' },
  description: 'Explore Arnau Garriga Torné’s career as a game: four islands for data and AI engineering, building, technical sales and Prosper AI.',
  alternates: { canonical: '/play' },
}

// Let /play paint under the notch and home bar; play.css pads with the safe-area insets.
export const viewport: Viewport = { viewportFit: 'cover' }

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`play ${pixel.variable}`}>
      <header className="pbar">
        <Link href="/play" className="pbar__brand">ARNAU · PLAY</Link>
        <nav className="pbar__links" aria-label="Play">
          <Link href="/play#everything">Read everything</Link>
          <Link href="/">Classic site</Link>
          <a href={PROFILE.cv} download>CV</a>
        </nav>
      </header>
      <main id="main">{children}</main>
    </div>
  )
}
