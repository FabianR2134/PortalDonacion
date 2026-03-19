import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BloodCells from '../three/BloodCells'

export default function Hero() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const personRef = useRef(null)
  const textRef = useRef(null)
  const charsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrada de caracteres del título
      gsap.from(charsRef.current, {
        yPercent: 120,
        opacity: 0,
        stagger: 0.04,
        duration: 1,
        ease: 'power4.out',
        delay: 0.3,
      })

      const common = {
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      }

      // Fondo: se mueve hacia ARRIBA (yPercent negativo) → nunca descubre el techo
      // El div empieza en inset-0 (techo siempre cubierto) y tiene buffer abajo
      gsap.to(bgRef.current, { yPercent: -12, ...common })

      // Persona: drift hacia arriba más lento = sensación de profundidad
      gsap.to(personRef.current, { yPercent: -8, ...common })

      // Texto: sube y se desvanece antes de que termine el hero
      gsap.to(textRef.current, {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '55% top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const line1 = 'UNA GOTA'
  const line2 = 'SALVA TODO'

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen flex items-center justify-center" style={{ overflow: 'clip' }}
    >
      {/* Capa 1: Fondo */}
      <div
        ref={bgRef}
        className="absolute inset-0 -bottom-[15%] bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundColor: '#1a0505',
        }}
      >
        {/* Fallback gradient si no hay imagen */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0505] via-[#3d0a0a] to-[#0a0a0a] opacity-70" />
      </div>

      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[rgba(10,10,10,0.4)]" />

      {/* Three.js canvas de células sanguíneas */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true, antialias: false }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} color="#c0392b" intensity={2} />
          <pointLight position={[-5, -3, 3]} color="#ff6b6b" intensity={1} />
          <BloodCells count={50} />
        </Canvas>
      </div>

      {/* Capa 2: Silueta persona */}
      <div
        ref={personRef}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 h-[85vh] pointer-events-none"
      >
        <img
          src="/images/hero-person.png"
          alt=""
          className="h-full w-auto object-contain opacity-80"
          style={{ filter: 'drop-shadow(0 0 40px rgba(192,57,43,0.5))' }}
        />
      </div>

      {/* Capa 3: Texto central */}
      <div ref={textRef} className="relative z-30 text-center px-8">
        {/* Línea 1 */}
        <div className="overflow-hidden">
          <h1
            className="font-display text-[clamp(5rem,15vw,14rem)] leading-none text-white tracking-wider"
            style={{ textShadow: '0 0 80px rgba(192,57,43,0.4)' }}
          >
            {line1.split('').map((char, i) => (
              <span
                key={i}
                ref={(el) => (charsRef.current[i] = el)}
                className="inline-block"
                style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
        </div>

        {/* Línea 2 */}
        <div className="overflow-hidden">
          <h1
            className="font-display text-[clamp(5rem,15vw,14rem)] leading-none tracking-wider"
            style={{
              color: '#c0392b',
              textShadow: '0 0 80px rgba(192,57,43,0.6)',
            }}
          >
            {line2.split('').map((char, i) => (
              <span
                key={i}
                ref={(el) => (charsRef.current[line1.length + i] = el)}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
        </div>

        <p
          className="font-accent italic text-[clamp(1.1rem,2.5vw,1.8rem)] mt-6"
          style={{ color: '#ff6b6b' }}
        >
          Una sola donación puede salvar hasta 3 vidas en Costa Rica
        </p>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/50 text-xs tracking-[0.3em] uppercase font-body">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#c0392b] to-transparent" />
      </div>
    </section>
  )
}
