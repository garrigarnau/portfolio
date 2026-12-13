import type { Viewport } from 'next'
import { Silkscreen } from 'next/font/google'
import './play.css'

const pixel = Silkscreen({ subsets: ['latin'], weight: ['400'], display: 'swap', variable: '--font-pixel' })

// Let the game paint under the notch and home bar; play.css pads with the safe-area insets.
export const viewport: Viewport = { viewportFit: 'cover' }

// The game: the world map homepage and the island pages.
export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`play ${pixel.variable}`}>
      <main id="main">{children}</main>
    </div>
  )
}
