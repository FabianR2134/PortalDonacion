import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const centers = [
  {
    name: 'Hospital México',
    address: 'La Uruca, San José',
    hours: 'Lun–Vie  7:00 am – 3:00 pm',
    phone: '2242-6700',
    maps: 'https://maps.google.com/?q=Hospital+Mexico+San+Jose+Costa+Rica',
  },
  {
    name: 'Hospital San Juan de Dios',
    address: 'Paseo Colón, San José',
    hours: 'Lun–Vie  7:00 am – 3:00 pm',
    phone: '2547-8000',
    maps: 'https://maps.google.com/?q=Hospital+San+Juan+de+Dios+Costa+Rica',
  },
  {
    name: 'Hospital Calderón Guardia',
    address: 'Barrio Aranjuez, San José',
    hours: 'Lun–Vie  7:00 am – 3:00 pm',
    phone: '2212-1000',
    maps: 'https://maps.google.com/?q=Hospital+Calderon+Guardia+Costa+Rica',
  },
  {
    name: 'Hospital Nacional de Niños',
    address: 'Barrio Los Ángeles, San José',
    hours: 'Lun–Vie  7:00 am – 2:00 pm',
    phone: '2523-0000',
    maps: 'https://maps.google.com/?q=Hospital+Nacional+Ninos+Costa+Rica',
  },
  {
    name: 'Hospital de Cartago',
    address: 'Cartago Centro',
    hours: 'Lun–Vie  7:00 am – 3:00 pm',
    phone: '2550-1999',
    maps: 'https://maps.google.com/?q=Hospital+Max+Peralta+Cartago',
  },
  {
    name: 'Hospital de Heredia',
    address: 'Heredia Centro',
    hours: 'Lun–Vie  7:00 am – 3:00 pm',
    phone: '2562-8100',
    maps: 'https://maps.google.com/?q=Hospital+San+Vicente+Heredia+Costa+Rica',
  },
]

function CenterCard({ center, index }) {
  const cardRef = useRef(null)
  const isOdd = index % 2 === 0

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        gsap.from(el, {
          xPercent: isOdd ? -25 : 25,
          opacity: 0,
          duration: 0.8,
          delay: (index % 2) * 0.1,
          ease: 'power3.out',
        })
      },
      once: true,
    })
    return () => st.kill()
  }, [isOdd, index])

  return (
    <div
      ref={cardRef}
      className="glass flex flex-col justify-between p-8 group hover:border-[#c0392b]/50 transition-colors duration-300"
      style={{ minHeight: '240px' }}
    >
      {/* Header */}
      <div>
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-display text-[1.6rem] text-white tracking-wide leading-tight group-hover:text-[#ff6b6b] transition-colors duration-300">
            {center.name}
          </h3>
          <div className="w-2 h-2 rounded-full bg-[#27ae60] mt-2 flex-shrink-0" title="Activo" />
        </div>
        <p className="text-white/50 font-body text-sm">{center.address}</p>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-3 text-white/60 text-xs font-body">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 flex-shrink-0 text-[#c0392b]" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="8" cy="8" r="6.5" /><path d="M8 4.5v4l2.5 1.5" strokeLinecap="round" />
          </svg>
          {center.hours}
        </div>
        <div className="flex items-center gap-3 text-white/60 text-xs font-body">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 flex-shrink-0 text-[#c0392b]" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3.5C3 2.12 4.12 1 5.5 1h1.8l1.2 3-1.6 1a8 8 0 003 3l1-1.6 3 1.2v1.8C14 11.88 12.88 13 11.5 13A9.5 9.5 0 013 3.5z" strokeLinecap="round" />
          </svg>
          {center.phone}
        </div>
      </div>

      {/* CTA */}
      <a
        href={center.maps}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-[#c0392b] hover:text-[#ff6b6b] font-display text-sm tracking-widest uppercase transition-colors duration-200 group/link"
      >
        Ver en Maps
        <svg viewBox="0 0 16 10" className="w-5 h-3 group-hover/link:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 5h14M9 1l5 4-5 4" />
        </svg>
      </a>
    </div>
  )
}

export default function WhereToGive() {
  const titleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: titleRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.from(titleRef.current, {
            yPercent: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
          })
        },
        once: true,
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="where-to-give" className="relative py-32 bg-[#0a0a0a]">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c0392b]/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-8">
        {/* Heading */}
        <div ref={titleRef} className="mb-16">
          <p className="text-[#c0392b] font-display text-sm tracking-[0.4em] uppercase mb-3">CCSS — Costa Rica</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white tracking-wide leading-none">
            DÓNDE <span className="text-[#c0392b]">DONAR</span>
          </h2>
          <p className="text-white/50 font-body mt-4 max-w-xl leading-relaxed">
            Todos los centros listados son hospitales de la CCSS con banco de sangre activo.
            No necesitas cita previa — solo presentarte en el horario indicado.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {centers.map((c, i) => (
            <CenterCard key={i} center={c} index={i} />
          ))}
        </div>

        {/* Note */}
        <p className="text-white/30 text-xs font-body text-center mt-10">
          Horarios sujetos a cambio según disponibilidad del hospital. Confirma antes de ir llamando al número de contacto.
        </p>
      </div>
    </section>
  )
}
