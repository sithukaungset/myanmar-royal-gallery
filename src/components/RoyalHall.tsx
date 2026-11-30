import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { Group } from 'three'
import * as THREE from 'three'
import { figures } from '../data/figures'
import { StylizedFigure } from './StylizedFigure'
import type { KeyState } from '../hooks/useKeyControls'

type Props = {
  selectedId: string | null
  playMode: boolean
  onSelect: (id: string) => void
  touchKeys: MutableRefObject<KeyState>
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.8]} receiveShadow>
        <planeGeometry args={[20, 14]} />
        <meshStandardMaterial color="#2a1a10" roughness={0.85} metalness={0.05} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.8]} receiveShadow>
        <planeGeometry args={[18, 0.35]} />
        <meshStandardMaterial color="#c9a227" metalness={0.7} roughness={0.35} />
      </mesh>

      <mesh position={[0, 2.4, -3]} receiveShadow>
        <boxGeometry args={[20, 5, 0.35]} />
        <meshStandardMaterial color="#4a1c1c" roughness={0.75} />
      </mesh>

      <mesh position={[-9.8, 2.4, 0.8]} receiveShadow>
        <boxGeometry args={[0.35, 5, 14]} />
        <meshStandardMaterial color="#3b1717" roughness={0.8} />
      </mesh>
      <mesh position={[9.8, 2.4, 0.8]} receiveShadow>
        <boxGeometry args={[0.35, 5, 14]} />
        <meshStandardMaterial color="#3b1717" roughness={0.8} />
      </mesh>

      <mesh position={[0, 4.6, 0.8]}>
        <boxGeometry args={[19, 0.25, 12]} />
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

      <mesh position={[0, 2.8, -2.7]}>
        <boxGeometry args={[3.2, 1.4, 0.2]} />
        <meshStandardMaterial color="#6b1f1f" />
      </mesh>
      <mesh position={[0, 2.8, -2.55]}>
        <torusGeometry args={[0.55, 0.06, 12, 36]} />
        <meshStandardMaterial
          color="#f0d78c"
          metalness={0.8}
          roughness={0.25}
          emissive="#8a6a20"
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  )
}

function FollowCamera({
  playMode,
  selectedId,
  playerRef,
}: {
  playMode: boolean
  selectedId: string | null
  playerRef: MutableRefObject<Group | null>
}) {
  const controls = useThree((state) => state.controls) as OrbitControlsImpl | null
  const { camera } = useThree()
  const selected = figures.find((figure) => figure.id === selectedId)
  const lastFocus = useRef<string | null>(null)
  const desiredCam = useMemo(() => new THREE.Vector3(), [])
  const desiredTarget = useMemo(() => new THREE.Vector3(), [])
  const offset = useMemo(() => new THREE.Vector3(), [])
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), [])

  useEffect(() => {
    if (!controls || !selected || playMode) return
    const key = selected.id
    if (key === lastFocus.current) return
    lastFocus.current = key

    const target = new THREE.Vector3(selected.position[0], 1.05, selected.position[2])
    const camOffset =
      selected.role === 'cartoon'
        ? new THREE.Vector3(0.2, 1.15, 2.8)
        : new THREE.Vector3(0.6, 1.8, 5.2)
    camera.position.copy(target).add(camOffset)
    controls.target.copy(target)
    controls.minDistance = selected.role === 'cartoon' ? 2.2 : 4
    controls.update()
  }, [camera, controls, playMode, selected])

  useEffect(() => {
    if (!playMode) lastFocus.current = null
  }, [playMode])

  useFrame((_, delta) => {
    if (!playMode || !controls || !playerRef.current) return

    const player = playerRef.current
    offset.set(0, 2.15, 4.2)
    offset.applyAxisAngle(up, player.rotation.y)

    desiredCam.copy(player.position).add(offset)
    desiredTarget.set(player.position.x, player.position.y + 1.1, player.position.z)

    const lerp = 1 - Math.pow(0.001, delta)
    camera.position.lerp(desiredCam, lerp)
    controls.target.lerp(desiredTarget, lerp)
    controls.minDistance = 2
    controls.maxDistance = 10
    controls.update()
  })

  return null
}

function SceneContent({ selectedId, playMode, onSelect, touchKeys }: Props) {
  const selected = figures.find((figure) => figure.id === selectedId)
  const playerRef = useRef<Group | null>(null)

  return (
    <>
      <color attach="background" args={['#120a07']} />
      <fog attach="fog" args={['#120a07', 12, 30]} />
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
      <pointLight position={[-2.1, 2.2, 5.8]} intensity={0.7} color="#ffffff" distance={8} />
      <pointLight position={[2.1, 2.2, 5.8]} intensity={0.7} color="#ffffff" distance={8} />

      <HallArchitecture />

      {figures.map((figure) => (
        <StylizedFigure
          key={figure.id}
          figure={figure}
          selected={figure.id === selectedId}
          playable={playMode && figure.id === selectedId}
          onSelect={onSelect}
          playerRef={playerRef}
          extraKeys={touchKeys}
        />
      ))}

      <ContactShadows position={[0, 0.01, 0.8]} opacity={0.55} scale={22} blur={2.4} far={10} />
      <Sparkles count={40} scale={[16, 4, 10]} size={2} speed={0.35} color="#f6e2a8" />
      <Environment preset="warehouse" />
      <FollowCamera playMode={playMode} selectedId={selectedId} playerRef={playerRef} />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableRotate={!playMode}
        enableZoom={!playMode}
        minPolarAngle={0.75}
        maxPolarAngle={1.45}
        minDistance={playMode ? 2 : selected?.role === 'cartoon' ? 2.2 : 4}
        maxDistance={playMode ? 10 : 14}
        {...(playMode
          ? {}
          : {
              target: selected
                ? ([selected.position[0], 1.05, selected.position[2]] as [
                    number,
                    number,
                    number,
                  ])
                : ([0, 1.1, 0.8] as [number, number, number]),
            })}
      />
    </>
  )
}

export function RoyalHall({ selectedId, playMode, onSelect, touchKeys }: Props) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 3.2, 9.5], fov: 42 }}
      dpr={[1, 1.75]}
      onPointerMissed={() => {
        if (!playMode) onSelect('')
      }}
    >
      <Suspense fallback={null}>
        <SceneContent
          selectedId={selectedId}
          playMode={playMode}
          onSelect={onSelect}
          touchKeys={touchKeys}
        />
      </Suspense>
    </Canvas>
  )
}
