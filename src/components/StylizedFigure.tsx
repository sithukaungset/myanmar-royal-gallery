import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { Group } from 'three'
import type { Figure } from '../data/figures'
import { BoBoFigure, TootPiFigure } from './CartoonFigures'

type Props = {
  figure: Figure
  selected: boolean
  onSelect: (id: string) => void
}

export function StylizedFigure({ figure, selected, onSelect }: Props) {
  const group = useRef<Group>(null)
  const accent = useMemo(() => figure.palette.trim, [figure.palette.trim])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    const bounce = figure.role === 'cartoon' ? 0.06 : 0.03
    group.current.position.y = figure.position[1] + Math.sin(t * 1.2 + figure.position[0]) * bounce
    if (selected) {
      group.current.rotation.y = Math.sin(t * 0.8) * 0.12
    }
  })

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(figure.id)
  }

  return (
    <Float
      speed={selected ? 1.4 : figure.role === 'cartoon' ? 1.15 : 0.8}
      rotationIntensity={figure.role === 'cartoon' ? 0.12 : 0.05}
      floatIntensity={figure.role === 'cartoon' ? 0.28 : 0.15}
    >
      <group
        ref={group}
        position={figure.position}
        onClick={handleClick}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto'
        }}
      >
        <Pedestal accent={accent} cartoon={figure.role === 'cartoon'} />
        {figure.role === 'cartoon' ? (
          <CartoonBody figure={figure} />
        ) : (
          <HistoricBody figure={figure} />
        )}

        {selected && (
          <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.7, 0.85, 48]} />
            <meshBasicMaterial color={accent} transparent opacity={0.85} />
          </mesh>
        )}

        <Text
          position={[0, figure.role === 'cartoon' ? 2.2 : 2.15, 0]}
          fontSize={0.16}
          color="#f6e6b8"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.2}
          outlineWidth={0.01}
          outlineColor="#1a0f08"
        >
          {figure.nameEn}
        </Text>
      </group>
    </Float>
  )
}

function Pedestal({ accent, cartoon }: { accent: string; cartoon: boolean }) {
  return (
    <>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.65, 0.16, 32]} />
        <meshStandardMaterial
          color={cartoon ? '#244033' : '#3a2a1a'}
          metalness={0.35}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.48, 0.08, 32]} />
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} />
      </mesh>
    </>
  )
}

function HistoricBody({ figure }: { figure: Figure }) {
  const isRoyal = figure.role === 'king' || figure.role === 'queen'
  const isQueen = figure.role === 'queen'

  return (
    <>
      <mesh position={[0, 0.85, 0]} castShadow>
        <capsuleGeometry args={[0.28, 0.7, 8, 16]} />
        <meshStandardMaterial color={figure.palette.robe} roughness={0.55} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.7, 0.18]} rotation={[0.15, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.12, 0.08]} />
        <meshStandardMaterial color={figure.palette.trim} metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh position={[-0.38, 0.85, 0]} rotation={[0, 0, 0.35]} castShadow>
        <capsuleGeometry args={[0.08, 0.45, 6, 12]} />
        <meshStandardMaterial color={figure.palette.robe} />
      </mesh>
      <mesh position={[0.38, 0.85, 0]} rotation={[0, 0, -0.35]} castShadow>
        <capsuleGeometry args={[0.08, 0.45, 6, 12]} />
        <meshStandardMaterial color={figure.palette.robe} />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color={figure.palette.skin} roughness={0.7} />
      </mesh>

      {isRoyal ? (
        <group position={[0, 1.68, 0]}>
          <mesh castShadow>
            <coneGeometry args={[0.2, 0.38, 6]} />
            <meshStandardMaterial color={figure.palette.crown} metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial
              color="#fff4c2"
              emissive={figure.palette.trim}
              emissiveIntensity={0.35}
            />
          </mesh>
          {isQueen && (
            <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.24, 0.035, 10, 24]} />
              <meshStandardMaterial color={figure.palette.trim} metalness={0.75} roughness={0.25} />
            </mesh>
          )}
        </group>
      ) : figure.role === 'hero' ? (
        <mesh position={[0, 1.62, 0]} castShadow>
          <cylinderGeometry args={[0.23, 0.23, 0.12, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ) : (
        <mesh position={[0, 1.62, 0]} castShadow>
          <sphereGeometry args={[0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#1f2833" />
        </mesh>
      )}
    </>
  )
}

function CartoonBody({ figure }: { figure: Figure }) {
  if (figure.id === 'bobo') return <BoBoFigure />
  if (figure.id === 'tootpi') return <TootPiFigure />
  return null
}
