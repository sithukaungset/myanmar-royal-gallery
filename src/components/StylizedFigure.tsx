import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { Group } from 'three'
import * as THREE from 'three'
import type { Figure } from '../data/figures'
import { BoBoFigure, TootPiFigure } from './CartoonFigures'
import { useKeyControls, type KeyState } from '../hooks/useKeyControls'

const HALL_BOUNDS = {
  minX: -8.6,
  maxX: 8.6,
  minZ: -2.2,
  maxZ: 6.4,
}

const SPEED = 3.4

type Props = {
  figure: Figure
  selected: boolean
  playable: boolean
  onSelect: (id: string) => void
  playerRef?: MutableRefObject<Group | null>
  extraKeys?: MutableRefObject<KeyState>
}

export function StylizedFigure({
  figure,
  selected,
  playable,
  onSelect,
  playerRef,
  extraKeys,
}: Props) {
  const group = useRef<Group>(null)
  const body = useRef<Group>(null)
  const keys = useKeyControls(playable)
  const accent = useMemo(() => figure.palette.trim, [figure.palette.trim])
  const home = figure.position
  const moving = useRef(false)
  const facing = useRef(0)

  useEffect(() => {
    if (!group.current) return
    if (!playable) {
      group.current.position.set(home[0], home[1], home[2])
      group.current.rotation.set(0, 0, 0)
      if (body.current) body.current.position.y = 0
      moving.current = false
    }
  }, [playable, home])

  useEffect(() => {
    if (!playerRef) return
    if (playable) playerRef.current = group.current
    else if (playerRef.current === group.current) playerRef.current = null
    return () => {
      if (playerRef.current === group.current) playerRef.current = null
    }
  }, [playable, playerRef])

  useFrame((state, delta) => {
    if (!group.current) return
    if (playable && playerRef) playerRef.current = group.current
    const t = state.clock.getElapsedTime()

    if (!playable) {
      const bounce = figure.role === 'cartoon' ? 0.06 : 0.03
      group.current.position.y = home[1] + Math.sin(t * 1.2 + home[0]) * bounce
      if (selected) {
        group.current.rotation.y = Math.sin(t * 0.8) * 0.12
      } else {
        group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, 0, 0.08)
      }
      return
    }

    const keyboard = keys.current
    const touch = extraKeys?.current
    const forward = keyboard.forward || Boolean(touch?.forward)
    const backward = keyboard.backward || Boolean(touch?.backward)
    const left = keyboard.left || Boolean(touch?.left)
    const right = keyboard.right || Boolean(touch?.right)

    let moveX = 0
    let moveZ = 0
    if (forward) moveZ -= 1
    if (backward) moveZ += 1
    if (left) moveX -= 1
    if (right) moveX += 1

    const length = Math.hypot(moveX, moveZ)
    moving.current = length > 0

    if (length > 0) {
      moveX /= length
      moveZ /= length
      facing.current = Math.atan2(moveX, moveZ)

      group.current.position.x = THREE.MathUtils.clamp(
        group.current.position.x + moveX * SPEED * delta,
        HALL_BOUNDS.minX,
        HALL_BOUNDS.maxX,
      )
      group.current.position.z = THREE.MathUtils.clamp(
        group.current.position.z + moveZ * SPEED * delta,
        HALL_BOUNDS.minZ,
        HALL_BOUNDS.maxZ,
      )
    }

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      facing.current,
      1 - Math.pow(0.001, delta),
    )

    // Walk bob / idle sway on the body only so the name label stays steadier
    if (body.current) {
      if (moving.current) {
        body.current.position.y = Math.abs(Math.sin(t * 12)) * 0.08
        body.current.rotation.z = Math.sin(t * 12) * 0.06
        body.current.rotation.x = Math.sin(t * 12) * 0.04
      } else {
        body.current.position.y = THREE.MathUtils.lerp(body.current.position.y, 0, 0.15)
        body.current.rotation.z = THREE.MathUtils.lerp(body.current.rotation.z, 0, 0.15)
        body.current.rotation.x = THREE.MathUtils.lerp(body.current.rotation.x, 0, 0.15)
      }
    }

    group.current.position.y = home[1]
  })

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(figure.id)
  }

  const content = (
    <group
      ref={group}
      position={home}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      {!playable && <Pedestal accent={accent} cartoon={figure.role === 'cartoon'} />}

      <group ref={body}>
        {playable && <Pedestal accent={accent} cartoon={figure.role === 'cartoon'} />}
        {figure.role === 'cartoon' ? (
          <CartoonBody figure={figure} />
        ) : (
          <HistoricBody figure={figure} />
        )}
      </group>

      {(selected || playable) && (
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.85, 48]} />
          <meshBasicMaterial color={accent} transparent opacity={playable ? 1 : 0.85} />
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
        {playable ? `${figure.nameEn} · PLAY` : figure.nameEn}
      </Text>
    </group>
  )

  if (playable) return content

  return (
    <Float
      speed={selected ? 1.4 : figure.role === 'cartoon' ? 1.15 : 0.8}
      rotationIntensity={figure.role === 'cartoon' ? 0.12 : 0.05}
      floatIntensity={figure.role === 'cartoon' ? 0.28 : 0.15}
    >
      {content}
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
