import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Work from '@/components/Work'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Arnau Garriga Torné · Classic portfolio',
  alternates: { canonical: '/classic' },
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}
