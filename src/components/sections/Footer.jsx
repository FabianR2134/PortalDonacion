import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Footer() {
  const ctaRef = useRef(null)
  const bigTextRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ctaRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.from(bigTextRef.current, {
            yPercent: 40,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out',
          })
          gsap.from(ctaRef.current.querySelectorAll('.fade-up'), {
            yPercent: 30,
            opacity: 0,
            stagger: 0.12,
            duration: 0.9,
            delay: 0.3,
            ease: 'power3.out',
          })
        },
        once: true,
      })
    })
    return () => ctx.revert()
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer id="footer" className="relative overflow-hidden bg-[#050505]">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c0392b]/60 to-transparent" />

      {/* CTA Hero block */}
      <div ref={ctaRef} className="relative py-32 px-8 text-center">
        {/* Mega background text */}
        <div
          ref={bigTextRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display text-[clamp(6rem,20vw,18rem)] text-[#c0392b]/5 leading-none tracking-widest whitespace-nowrap"
          >
            DONAR
          </span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="fade-up text-[#c0392b] font-display text-sm tracking-[0.4em] uppercase mb-4">
            El momento es ahora
          </p>
          <h2 className="fade-up font-display text-[clamp(3rem,8vw,7rem)] text-white tracking-wide leading-none mb-6">
            TU SANGRE<br />
            <span className="text-[#c0392b]">PUEDE SALVAR</span><br />
            UNA VIDA HOY
          </h2>
          <p className="fade-up font-accent italic text-white/60 text-xl mb-10">
            No esperes a que alguien cercano lo necesite.
          </p>
          <a
            href="#where-to-give"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('where-to-give')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="fade-up inline-block bg-[#c0392b] hover:bg-[#e74c3c] text-white font-display text-xl tracking-widest px-12 py-5 transition-colors duration-300"
          >
            ENCONTRAR UN CENTRO
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <button onClick={scrollToTop} className="font-display text-xl tracking-wider">
          <span className="text-[#c0392b]">DONA</span>
          <span className="text-white ml-1">SANGRE</span>
        </button>

        <p className="text-white/25 text-xs font-body text-center">
          Información basada en lineamientos del Banco Nacional de Sangre de la CCSS — Costa Rica.<br />
          Esta página es informativa y no reemplaza orientación médica profesional.
        </p>

        <button
          onClick={scrollToTop}
          className="w-10 h-10 border border-white/10 hover:border-[#c0392b]/50 flex items-center justify-center text-white/40 hover:text-[#c0392b] transition-colors duration-200"
          aria-label="Volver arriba"
        >
          <svg viewBox="0 0 12 12" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10V2M2 6l4-4 4 4" />
          </svg>
        </button>
      </div>
    </footer>
  )
}
