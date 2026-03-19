import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    gsap.to(navRef.current, {
      backgroundColor: scrolled ? 'rgba(10,10,10,0.95)' : 'rgba(10,10,10,0)',
      backdropFilter: scrolled ? 'blur(10px)' : 'blur(0px)',
      duration: 0.4,
      ease: 'power2.out',
    })
  }, [scrolled])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[999] px-8 py-5 flex items-center justify-between"
      style={{ backgroundColor: 'rgba(10,10,10,0)', transition: 'background-color 0.4s, backdrop-filter 0.4s' }}
    >
      <div className="font-display text-2xl tracking-wider">
        <span className="text-[#c0392b]">DONA</span>
        <span className="text-white ml-1">SANGRE</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {[
          { label: 'Qué es', id: 'stats' },
          { label: 'Por qué', id: 'why-donate' },
          { label: 'Dónde donar', id: 'where-to-give' },
        ].map(({ label, id }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className="text-[#f5f0eb]/70 hover:text-white font-body text-sm tracking-widest uppercase transition-colors duration-200"
          >
            {label}
          </button>
        ))}
        <button
          onClick={() => scrollTo('where-to-give')}
          className="bg-[#c0392b] hover:bg-[#e74c3c] text-white font-display text-lg px-6 py-2 tracking-wider transition-colors duration-200"
        >
          DONAR AHORA
        </button>
      </div>
    </nav>
  )
}
