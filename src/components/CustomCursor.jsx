import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.set(dot, { x: mouseX - 5, y: mouseY - 5 })
    }

    const onEnterInteractive = () => {
      gsap.to(ring, { scale: 1.8, borderColor: '#ff6b6b', duration: 0.3 })
      gsap.to(dot, { scale: 0.5, duration: 0.3 })
    }

    const onLeaveInteractive = () => {
      gsap.to(ring, { scale: 1, borderColor: '#c0392b', duration: 0.3 })
      gsap.to(dot, { scale: 1, duration: 0.3 })
    }

    const animate = () => {
      ringX += (mouseX - ringX - 18) * 0.12
      ringY += (mouseY - ringY - 18) * 0.12
      gsap.set(ring, { x: ringX, y: ringY })
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)

    const interactives = document.querySelectorAll('a, button, [role="button"]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive)
      el.addEventListener('mouseleave', onLeaveInteractive)
    })

    const rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
      })
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[10px] h-[10px] rounded-full bg-[#c0392b] z-[9999] pointer-events-none"
        style={{ mixBlendMode: 'difference' }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[36px] h-[36px] rounded-full border-2 border-[#c0392b] z-[9998] pointer-events-none"
        style={{ mixBlendMode: 'difference' }}
      />
    </>
  )
}
