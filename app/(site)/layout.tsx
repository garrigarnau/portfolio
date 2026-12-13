import Navigation from '@/components/Navigation'
import SiteScripts from '@/components/SiteScripts'

// The classic one-page portfolio: its own nav and scroll scripts, which /play doesn't use.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main id="main">{children}</main>
      <SiteScripts />
    </>
  )
}
