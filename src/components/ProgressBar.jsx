import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ProgressBar() {
  const barRef = useRef(null)

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        gsap.set(barRef.current, { scaleX: self.progress, transformOrigin: 'left center' })
      },
    })
    return () => st.kill()
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[9997] pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left"
        style={{ background: 'linear-gradient(90deg, #c0392b, #ff6b6b)', scaleX: 0 }}
      />
    </div>
  )
}
