import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useInView } from 'react-intersection-observer'

const stats = [
  { value: 450, suffix: 'ml', label: 'Lo que donas', sublabel: 'por sesión' },
  { value: 3, suffix: '', label: 'Vidas que salvas', sublabel: 'con cada donación' },
  { value: 56, suffix: ' días', label: 'Tiempo mínimo', sublabel: 'entre donaciones' },
]

function StatItem({ value, suffix, label, sublabel, delay }) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })
  const itemRef = useRef(null)
  const numRef = useRef(null)

  useEffect(() => {
    if (!inView || !itemRef.current) return
    // Entrada del bloque
    gsap.from(itemRef.current, {
      yPercent: 40, opacity: 0, duration: 0.9, delay, ease: 'power3.out',
    })
    // Contador numérico con GSAP (sin dependencia extra)
    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration: 2.2,
      delay,
      ease: 'power2.out',
      onUpdate: () => {
        if (numRef.current)
          numRef.current.textContent = Math.round(obj.val) + suffix
      },
    })
  }, [inView, delay, value, suffix])

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div ref={itemRef}>
        <div className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none text-[#c0392b] tracking-wider">
          <span ref={numRef}>0{suffix}</span>
        </div>
        <div className="text-white font-display text-[clamp(1rem,2vw,1.5rem)] tracking-widest uppercase mt-2">
          {label}
        </div>
        <div className="text-white/50 font-body text-sm mt-1">{sublabel}</div>
      </div>
    </div>
  )
}

export default function Stats() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax fondo — negativo: sube con el scroll, nunca descubre el techo
      gsap.to(bgRef.current, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Animación línea ECG
      if (lineRef.current) {
        const length = lineRef.current.getTotalLength?.() || 800
        gsap.set(lineRef.current, { strokeDasharray: length, strokeDashoffset: length })
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 70%',
          onEnter: () => {
            gsap.to(lineRef.current, {
              strokeDashoffset: 0,
              duration: 2.5,
              ease: 'power2.inOut',
            })
          },
          once: true,
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="stats" className="relative py-32 overflow-hidden bg-[#0a0a0a]">
      {/* Fondo */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-[10%] -bottom-[10%] bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('/images/heartbeat-bg.jpg')",
          backgroundColor: '#1a0505',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />

      {/* ECG SVG */}
      <div className="relative z-10 px-8 mb-16 max-w-6xl mx-auto">
        <svg viewBox="0 0 1200 80" className="w-full h-[60px]" preserveAspectRatio="none">
          <path
            ref={lineRef}
            d="M0,40 L200,40 L240,40 L260,5 L280,75 L300,40 L320,40 L360,40 L400,40 L440,40 L460,5 L480,75 L500,40 L520,40 L560,40 L600,40 L640,40 L660,5 L680,75 L700,40 L720,40 L800,40 L840,40 L860,5 L880,75 L900,40 L920,40 L1000,40 L1200,40"
            fill="none"
            stroke="#c0392b"
            strokeWidth="2"
            filter="url(#glow)"
          />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      {/* Stats grid */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
        {stats.map((s, i) => (
          <StatItem key={i} {...s} delay={i * 0.15} />
        ))}
      </div>

      {/* Separador */}
      <div className="relative z-10 mt-16 max-w-5xl mx-auto px-8">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c0392b]/50 to-transparent" />
      </div>
    </section>
  )
}
