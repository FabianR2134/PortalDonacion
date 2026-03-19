import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const cards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: 'Es gratuito\ny voluntario',
    desc: 'No cuesta nada y el acto más simple puede cambiar todo para alguien que lo necesita urgentemente.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    title: 'Salvas hasta\n3 vidas',
    desc: 'Tu sangre se separa en componentes: glóbulos rojos, plaquetas y plasma, cada uno ayuda a una persona diferente.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Solo toma\n30 minutos',
    desc: 'El proceso completo desde registro hasta recuperación dura media hora. Una pausa de café que salva vidas.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.798-1.415 2.798H4.213c-1.445 0-2.414-1.798-1.414-2.798L4.2 15.3" />
      </svg>
    ),
    title: 'No se puede\nfabricar',
    desc: 'No existe sustituto artificial para la sangre humana. Solo otro ser humano puede salvar una vida con sangre.',
  },
]

export default function WhyDonate() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.to(trackRef.current, {
        x: () => -(trackRef.current.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          start: 'top top',
          end: () => `+=${trackRef.current.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        },
      })
      return () => tl.scrollTrigger?.kill()
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="why-donate" className="relative h-screen bg-[#0a0a0a]" style={{ overflow: 'clip' }}>
      {/* Título sticky */}
      <div className="absolute top-16 left-8 z-20">
        <p className="text-[#c0392b] font-display text-sm tracking-[0.4em] uppercase mb-2">Por qué donar</p>
        <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-white leading-none tracking-wide">
          RAZONES QUE<br />
          <span className="text-[#c0392b]">IMPORTAN</span>
        </h2>
      </div>

      {/* Track horizontal */}
      <div
        ref={trackRef}
        className="flex items-center h-full pt-32"
        style={{ width: 'max-content', paddingLeft: '8vw', paddingRight: '8vw', gap: '2rem' }}
      >
        {cards.map((card, i) => (
          <div
            key={i}
            className="glass flex-shrink-0 w-[380px] h-[460px] p-10 flex flex-col justify-between"
            style={{
              border: '1px solid rgba(192,57,43,0.25)',
              borderRadius: '2px',
            }}
          >
            <div className="text-[#c0392b]">{card.icon}</div>
            <div>
              <h3
                className="font-display text-[2.8rem] leading-tight text-white tracking-wide mb-4"
                style={{ whiteSpace: 'pre-line' }}
              >
                {card.title}
              </h3>
              <p className="font-body text-white/60 text-base leading-relaxed">{card.desc}</p>
            </div>
            <div className="text-[#c0392b] font-display text-4xl opacity-20">0{i + 1}</div>
          </div>
        ))}
      </div>

      {/* Indicador scroll horizontal */}
      <div className="absolute bottom-10 right-12 z-20 flex items-center gap-3 text-white/30 text-xs tracking-widest uppercase">
        <span>Desliza</span>
        <svg viewBox="0 0 24 12" className="w-10" fill="none" stroke="currentColor">
          <path d="M0 6h22M16 1l6 5-6 5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
