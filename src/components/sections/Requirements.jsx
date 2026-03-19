import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const requirements = [
  { ok: true,  text: 'Tener entre 18 y 65 años' },
  { ok: true,  text: 'Pesar más de 50 kg' },
  { ok: true,  text: 'Sentirte bien de salud' },
  { ok: true,  text: 'No haber donado en los últimos 56 días' },
  { ok: true,  text: 'Ayuno ligero de 4 horas (no ayuno total)' },
  { ok: false, text: 'Estar embarazada o en lactancia' },
  { ok: false, text: 'Tener infecciones activas o fiebre' },
  { ok: false, text: 'Haber consumido alcohol en las últimas 24 horas' },
]

export default function Requirements() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const itemsRef = useRef([])
  const titleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax fondo
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(bgRef.current, { yPercent: self.progress * 25 })
        },
      })

      // Título split
      ScrollTrigger.create({
        trigger: titleRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.from(titleRef.current.querySelectorAll('.char'), {
            yPercent: 100,
            opacity: 0,
            stagger: 0.03,
            duration: 0.8,
            ease: 'power3.out',
          })
        },
        once: true,
      })

      // Items stagger
      itemsRef.current.forEach((el, i) => {
        if (!el) return
        const isOk = requirements[i].ok
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          onEnter: () => {
            gsap.from(el, {
              xPercent: isOk ? -30 : 30,
              opacity: 0,
              duration: 0.7,
              delay: (i % 5) * 0.08,
              ease: 'power3.out',
            })
          },
          once: true,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const titleText = '¿Puedes donar?'

  return (
    <section ref={sectionRef} id="requirements" className="relative py-32 overflow-hidden bg-[#0a0a0a]">
      {/* Fondo */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-[10%] -bottom-[10%] bg-cover bg-center opacity-15"
        style={{
          backgroundImage: "url('/images/donate-center.jpg')",
          backgroundColor: '#0d1a1a',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[rgba(10,10,10,0.85)] to-[#0a0a0a]" />

      <div className="relative z-10 max-w-4xl mx-auto px-8">
        {/* Título */}
        <div ref={titleRef} className="mb-16 overflow-hidden">
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] text-white tracking-wide leading-none">
            {titleText.split('').map((char, i) => (
              <span key={i} className="char inline-block">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>
          <p className="font-accent italic text-[#ff6b6b] text-lg mt-4">
            Requisitos para donar sangre en Costa Rica
          </p>
        </div>

        {/* Lista */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requirements.map((req, i) => (
            <div
              key={i}
              ref={(el) => (itemsRef.current[i] = el)}
              className="glass flex items-center gap-4 px-6 py-4"
              style={{
                borderColor: req.ok ? 'rgba(39,174,96,0.25)' : 'rgba(192,57,43,0.25)',
              }}
            >
              <div
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-display text-lg"
                style={{
                  backgroundColor: req.ok ? 'rgba(39,174,96,0.2)' : 'rgba(192,57,43,0.2)',
                  border: `1px solid ${req.ok ? 'rgba(39,174,96,0.5)' : 'rgba(192,57,43,0.5)'}`,
                }}
              >
                {req.ok ? '✓' : '✗'}
              </div>
              <span className="font-body text-white/85 text-sm leading-relaxed">{req.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 glass border-[#c0392b]/30">
          <p className="text-white/60 text-sm font-body leading-relaxed text-center">
            ¿Tienes dudas? Los técnicos del banco de sangre evaluarán tu caso específico el día de la donación.
            Ellos son quienes aprueban finalmente si puedes donar ese día.
          </p>
        </div>
      </div>
    </section>
  )
}
