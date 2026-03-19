import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'

export default function BloodCells({ count = 60 }) {
  const meshRef = useRef()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
      ],
      speed: 0.3 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
      radius: 0.04 + Math.random() * 0.12,
    }))
  }, [count])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    meshRef.current.children.forEach((mesh, i) => {
      const p = particles[i]
      mesh.position.y = p.position[1] + Math.sin(t * p.speed + p.offset) * 0.4
      mesh.position.x = p.position[0] + Math.cos(t * p.speed * 0.5 + p.offset) * 0.2
      // subtle mouse influence
      mesh.position.x += mouse.current.x * 0.05
      mesh.position.y += mouse.current.y * 0.05
    })
  })

  return (
    <group ref={meshRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.radius, 8, 8]} />
          <meshStandardMaterial
            color={i % 5 === 0 ? '#ff6b6b' : '#c0392b'}
            emissive={i % 5 === 0 ? '#7b0d1e' : '#3d0a0a'}
            emissiveIntensity={0.6}
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
