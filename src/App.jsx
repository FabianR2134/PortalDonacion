import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import ProgressBar from './components/ProgressBar'
import FilmGrain from './components/FilmGrain'
import Hero from './components/sections/Hero'
import Stats from './components/sections/Stats'
import WhyDonate from './components/sections/WhyDonate'
import BloodTypes from './components/sections/BloodTypes'
import Requirements from './components/sections/Requirements'
import WhereToGive from './components/sections/WhereToGive'
import Footer from './components/sections/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // Smooth scroll via Lenis, connected to GSAP ticker
    const lenis = new Lenis()
    lenis.on('scroll', ScrollTrigger.update)
    const ticker = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)
    // Recalcular todos los triggers después del primer render completo
    setTimeout(() => ScrollTrigger.refresh(), 100)
    return () => {
      lenis.destroy()
      gsap.ticker.remove(ticker)
    }
  }, [])

  return (
    <main className="bg-[#0a0a0a]" style={{ overflowX: 'clip' }}>
      {/* Global overlays */}
      <FilmGrain />
      <CustomCursor />
      <ProgressBar />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <Stats />
      <WhyDonate />
      <BloodTypes />
      <Requirements />
      <WhereToGive />
      <Footer />
    </main>
  )
}
