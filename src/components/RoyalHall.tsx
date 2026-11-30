import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import { figures } from '../data/figures'
import { StylizedFigure } from './StylizedFigure'

type Props = {
  selectedId: string | null
  onSelect: (id: string) => void
}

function HallArchitecture() {
  const pillarPositions = useMemo(
    () =>
      [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5].flatMap((x) => [
        [x, 1.6, -2.4] as [number, number, number],
        [x, 1.6, 4.2] as [number, number, number],
      ]),
    [],
  )

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.8]} receiveShadow>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color="#2a1a10" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Gold inlay strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.8]} receiveShadow>
        <planeGeometry args={[18, 0.35]} />
        <meshStandardMaterial color="#c9a227" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 2.4, -3]} receiveShadow>
        <boxGeometry args={[20, 5, 0.35]} />
        <meshStandardMaterial color="#4a1c1c" roughness={0.75} />
      </mesh>

      {/* Side walls */}
      <mesh position={[-9.8, 2.4, 0.8]} receiveShadow>
        <boxGeometry args={[0.35, 5, 12]} />
        <meshStandardMaterial color="#3b1717" roughness={0.8} />
      </mesh>
      <mesh position={[9.8, 2.4, 0.8]} receiveShadow>
        <boxGeometry args={[0.35, 5, 12]} />
        <meshStandardMaterial color="#3b1717" roughness={0.8} />
      </mesh>

      {/* Ceiling beam suggestion */}
      <mesh position={[0, 4.6, 0.8]}>
        <boxGeometry args={[19, 0.25, 10]} />
        <meshStandardMaterial color="#1a100c" roughness={0.9} />
      </mesh>

      {pillarPositions.map((pos, index) => (
        <group key={index} position={pos}>
          <mesh castShadow>
            <cylinderGeometry args={[0.18, 0.22, 3.2, 16]} />
            <meshStandardMaterial color="#5a3a1e" roughness={0.6} metalness={0.15} />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <cylinderGeometry args={[0.28, 0.2, 0.2, 16]} />
            <meshStandardMaterial color="#d4af37" metalness={0.75} roughness={0.3} />
          </mesh>
          <mesh position={[0, -1.55, 0]}>
            <cylinderGeometry args={[0.26, 0.3, 0.18, 16]} />
            <meshStandardMaterial color="#d4af37" metalness={0.7} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Central shrine motif */}
      <mesh position={[0, 2.8, -2.7]}>
        <boxGeometry args={[3.2, 1.4, 0.2]} />
        <meshStandardMaterial color="#6b1f1f" />
      </mesh>
      <mesh position={[0, 2.8, -2.55]}>
        <torusGeometry args={[0.55, 0.06, 12, 36]} />
        <meshStandardMaterial color="#f0d78c" metalness={0.8} roughness={0.25} emissive="#8a6a20" emissiveIntensity={0.25} />
      </mesh>
    </group>
  )
}

function FocusCamera({ selectedId }: { selectedId: string | null }) {
  const controls = useThree((state) => state.controls) as OrbitControlsImpl | null
  const { camera } = useThree()
  const selected = figures.find((figure) => figure.id === selectedId)
  const lastId = useRef<string | null>(null)

  useEffect(() => {
    if (!controls || !selected || selected.id === lastId.current) return
    lastId.current = selected.id

    const target = new THREE.Vector3(selected.position[0], 1.05, selected.position[2])
    const offset =
      selected.role === 'cartoon'
        ? new THREE.Vector3(0.2, 1.15, 2.8)
        : new THREE.Vector3(0.6, 1.8, 5.2)
    const nextCamera = target.clone().add(offset)

    camera.position.lerp(nextCamera, 1)
    controls.target.copy(target)
    controls.minDistance = selected.role === 'cartoon' ? 2.2 : 4
    controls.update()
  }, [camera, controls, selected])

  return null
}

function SceneContent({ selectedId, onSelect }: Props) {
  const selected = figures.find((figure) => figure.id === selectedId)

  return (
    <>
      <color attach="background" args={['#120a07']} />
      <fog attach="fog" args={['#120a07', 10, 28]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[4, 8, 5]}
        intensity={1.35}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 3.5, 1]} intensity={1.1} color="#ffd27a" distance={18} />
      <pointLight position={[-5, 2.5, 2]} intensity={0.45} color="#ff9a6b" distance={12} />
      <pointLight position={[5, 2.5, 2]} intensity={0.45} color="#ff9a6b" distance={12} />
      <pointLight position={[-1.9, 2.2, 4.2]} intensity={0.7} color="#ffffff" distance={8} />
      <pointLight position={[1.9, 2.2, 4.2]} intensity={0.7} color="#ffffff" distance={8} />

      <HallArchitecture />

      {figures.map((figure) => (
        <StylizedFigure
          key={figure.id}
          figure={figure}
          selected={figure.id === selectedId}
          onSelect={onSelect}
        />
      ))}

      <ContactShadows
        position={[0, 0.01, 0.8]}
        opacity={0.55}
        scale={20}
        blur={2.4}
        far={8}
      />
      <Sparkles count={40} scale={[16, 4, 8]} size={2} speed={0.35} color="#f6e2a8" />
      <Environment preset="warehouse" />
      <FocusCamera selectedId={selectedId} />

      <OrbitControls
        makeDefault
        enablePan={false}
        minPolarAngle={0.75}
        maxPolarAngle={1.45}
        minDistance={selected?.role === 'cartoon' ? 2.2 : 4}
        maxDistance={14}
        target={selected ? [selected.position[0], 1.05, selected.position[2]] : [0, 1.1, 0.8]}
      />
    </>
  )
}

export function RoyalHall({ selectedId, onSelect }: Props) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 3.2, 9.5], fov: 42 }}
      dpr={[1, 1.75]}
      onPointerMissed={() => onSelect('')}
    >
      <Suspense fallback={null}>
        <SceneContent selectedId={selectedId} onSelect={onSelect} />
      </Suspense>
    </Canvas>
  )
}
