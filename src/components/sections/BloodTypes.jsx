import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'
import * as THREE from 'three'

// Fuente por defecto de drei (no requiere archivo externo)
const FONT_URL = 'https://fonts.gstatic.com/s/bebasneue/v14/JTUSjIg69CK48gW7PXooxW5rygbi49c.woff'

const bloodData = {
  'O-':  { dona: ['todos'],                    recibe: ['O-'],                       color: '#e74c3c', intensity: 3 },
  'O+':  { dona: ['O+','A+','B+','AB+'],        recibe: ['O+','O-'],                  color: '#c0392b', intensity: 2 },
  'A-':  { dona: ['A+','A-','AB+','AB-'],       recibe: ['A-','O-'],                  color: '#922b21', intensity: 1.5 },
  'A+':  { dona: ['A+','AB+'],                  recibe: ['A+','A-','O+','O-'],        color: '#a93226', intensity: 1.5 },
  'B-':  { dona: ['B+','B-','AB+','AB-'],       recibe: ['B-','O-'],                  color: '#7b241c', intensity: 1.5 },
  'B+':  { dona: ['B+','AB+'],                  recibe: ['B+','B-','O+','O-'],        color: '#8b1a1a', intensity: 1.5 },
  'AB-': { dona: ['AB+','AB-'],                 recibe: ['A-','B-','AB-','O-'],       color: '#6e2c2c', intensity: 1.5 },
  'AB+': { dona: ['AB+'],                       recibe: ['todos'],                    color: '#ff6b6b', intensity: 3 },
}

const positions = [
  [-4, 1.5, 0], [-1.5, 2.5, 0], [1.5, 2.5, 0], [4, 1.5, 0],
  [-4, -1.5, 0], [-1.5, -2.5, 0], [1.5, -2.5, 0], [4, -1.5, 0],
]

function Sphere({ type, position, onHover, onLeave, isHovered }) {
  const meshRef = useRef()
  const data = bloodData[type]

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const target = isHovered ? 1.35 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(target, target, target), 0.1)
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerEnter={(e) => { e.stopPropagation(); onHover(type) }}
        onPointerLeave={(e) => { e.stopPropagation(); onLeave() }}
      >
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color={data.color}
          emissive={data.color}
          emissiveIntensity={isHovered ? 0.6 : 0.2}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
      {/* Label — usa fuente por defecto de drei, sin archivo local */}
      <Text
        position={[0, 0, 0.72]}
        fontSize={0.28}
        color="white"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.05}
      >
        {type}
      </Text>
      {/* Glow ring para O- y AB+ */}
      {data.intensity >= 3 && (
        <mesh>
          <ringGeometry args={[0.78, 0.85, 32]} />
          <meshBasicMaterial color={data.color} transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}

function Scene({ hovered, setHovered }) {
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 5]} color="#ff4444" intensity={2} />
      <pointLight position={[5, 5, 0]} color="#c0392b" intensity={1.5} />
      <pointLight position={[-5, -5, 0]} color="#7b0d1e" intensity={1} />

      {Object.keys(bloodData).map((type, i) => (
        <Sphere
          key={type}
          type={type}
          position={positions[i]}
          isHovered={hovered === type}
          onHover={setHovered}
          onLeave={() => setHovered(null)}
        />
      ))}
    </group>
  )
}

export default function BloodTypes() {
  const [hovered, setHovered] = useState(null)
  const data = hovered ? bloodData[hovered] : null

  return (
    <section id="blood-types" className="relative py-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12">
          <p className="text-[#c0392b] font-display text-sm tracking-[0.4em] uppercase mb-3">Compatibilidad</p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-white tracking-wide">
            TIPOS DE <span className="text-[#c0392b]">SANGRE</span>
          </h2>
          <p className="text-white/50 font-body mt-3 text-sm">Hover sobre una esfera para ver compatibilidad</p>
        </div>

        <div className="relative" style={{ height: '520px' }}>
          <Canvas camera={{ position: [0, 0, 10], fov: 55 }} gl={{ alpha: true, antialias: true }}>
            <Scene hovered={hovered} setHovered={setHovered} />
            <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI * 0.65} minPolarAngle={Math.PI * 0.35} />
          </Canvas>

          {/* Tooltip */}
          {hovered && data && (
            <div
              className="absolute top-4 right-4 glass p-6 min-w-[220px]"
              style={{ pointerEvents: 'none' }}
            >
              <div className="font-display text-[3rem] text-[#c0392b] leading-none mb-3">{hovered}</div>
              <div className="mb-2">
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Puede donar a</p>
                <p className="text-white font-body text-sm">
                  {data.dona[0] === 'todos' ? 'Todos los tipos' : data.dona.join(', ')}
                </p>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Puede recibir de</p>
                <p className="text-white font-body text-sm">
                  {data.recibe[0] === 'todos' ? 'Todos los tipos' : data.recibe.join(', ')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Leyenda */}
        <div className="flex justify-center gap-6 mt-8">
          <div className="flex items-center gap-2 text-white/50 text-xs">
            <div className="w-3 h-3 rounded-full bg-[#e74c3c] ring-1 ring-[#e74c3c]" />
            <span>Donante universal</span>
          </div>
          <div className="flex items-center gap-2 text-white/50 text-xs">
            <div className="w-3 h-3 rounded-full bg-[#ff6b6b] ring-1 ring-[#ff6b6b]" />
            <span>Receptor universal</span>
          </div>
        </div>
      </div>
    </section>
  )
}
