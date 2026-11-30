import { useMemo } from 'react'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

function makeCanvasTexture(
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  size = 256,
) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  draw(ctx, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

function useBoBoCapTexture() {
  return useMemo(
    () =>
      makeCanvasTexture((ctx, size) => {
        ctx.fillStyle = '#ff8fb8'
        ctx.fillRect(0, 0, size, size)
        ctx.fillStyle = '#e53935'
        ctx.fillRect(0, 0, size * 0.18, size)
        ctx.fillRect(size * 0.82, 0, size * 0.18, size)
        ctx.fillStyle = '#111111'
        ctx.font = `bold ${Math.floor(size * 0.28)}px Arial Black, Arial, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('BOBO', size / 2, size / 2)
      }),
    [],
  )
}

function useCheckeredTexture() {
  return useMemo(
    () =>
      makeCanvasTexture((ctx, size) => {
        const cell = size / 8
        for (let y = 0; y < 8; y += 1) {
          for (let x = 0; x < 8; x += 1) {
            const dark = (x + y) % 2 === 0
            ctx.fillStyle = dark ? '#4a1414' : '#c45a4a'
            ctx.fillRect(x * cell, y * cell, cell + 1, cell + 1)
          }
        }
      }, 128),
    [],
  )
}

function useLeatherTexture() {
  return useMemo(
    () =>
      makeCanvasTexture((ctx, size) => {
        ctx.fillStyle = '#3a2618'
        ctx.fillRect(0, 0, size, size)
        for (let i = 0; i < 40; i += 1) {
          ctx.fillStyle = i % 2 === 0 ? '#2a1a10' : '#4a3320'
          ctx.fillRect((i * 17) % size, (i * 29) % size, 18, 8)
        }
      }, 128),
    [],
  )
}

export function BoBoFigure() {
  const capTexture = useBoBoCapTexture()
  const skin = '#f3c9a4'
  const shirt = '#34b84a'
  const shorts = '#2f6bff'

  return (
    <group position={[0, 0.22, 0]} rotation={[0.08, 0.15, 0]} scale={1.15}>
      {/* Torso — green shirt */}
      <mesh position={[0, 0.58, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.28, 10, 20]} />
        <meshStandardMaterial color={shirt} roughness={0.55} />
      </mesh>
      {/* Shirt sleeves */}
      <mesh position={[-0.28, 0.68, 0]} rotation={[0, 0, 0.9]} castShadow>
        <capsuleGeometry args={[0.08, 0.08, 6, 12]} />
        <meshStandardMaterial color={shirt} roughness={0.55} />
      </mesh>
      <mesh position={[0.28, 0.68, 0]} rotation={[0, 0, -0.9]} castShadow>
        <capsuleGeometry args={[0.08, 0.08, 6, 12]} />
        <meshStandardMaterial color={shirt} roughness={0.55} />
      </mesh>

      {/* Blue shorts */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.22, 0.28, 16]} />
        <meshStandardMaterial color={shorts} roughness={0.5} />
      </mesh>
      <mesh position={[-0.1, 0.18, 0.02]} castShadow>
        <capsuleGeometry args={[0.09, 0.08, 6, 12]} />
        <meshStandardMaterial color={shorts} />
      </mesh>
      <mesh position={[0.1, 0.18, 0.02]} castShadow>
        <capsuleGeometry args={[0.09, 0.08, 6, 12]} />
        <meshStandardMaterial color={shorts} />
      </mesh>

      {/* Arms outstretched playfully */}
      <mesh position={[-0.42, 0.62, 0.12]} rotation={[0.4, 0, 1.15]} castShadow>
        <capsuleGeometry args={[0.055, 0.28, 6, 12]} />
        <meshStandardMaterial color={skin} roughness={0.65} />
      </mesh>
      <mesh position={[0.42, 0.62, 0.12]} rotation={[0.4, 0, -1.15]} castShadow>
        <capsuleGeometry args={[0.055, 0.28, 6, 12]} />
        <meshStandardMaterial color={skin} roughness={0.65} />
      </mesh>
      {/* Hands */}
      <mesh position={[-0.58, 0.5, 0.22]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.58, 0.5, 0.22]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Bare legs + cartoon feet */}
      <mesh position={[-0.1, 0.05, 0.04]} castShadow>
        <capsuleGeometry args={[0.055, 0.14, 6, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.1, 0.05, 0.04]} castShadow>
        <capsuleGeometry args={[0.055, 0.14, 6, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[-0.1, -0.06, 0.08]} rotation={[0.4, 0, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.06, 6, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.1, -0.06, 0.08]} rotation={[0.4, 0, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.06, 6, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Oversized head */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <sphereGeometry args={[0.36, 32, 32]} />
        <meshPhysicalMaterial
          color={skin}
          roughness={0.55}
          clearcoat={0.15}
          clearcoatRoughness={0.7}
        />
      </mesh>

      {/* Black hair under cap */}
      <mesh position={[-0.18, 1.2, 0.05]} castShadow>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.18, 1.2, 0.05]} castShadow>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 1.28, -0.05]} castShadow>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Cap crown */}
      <mesh position={[0, 1.32, 0]} castShadow>
        <sphereGeometry args={[0.28, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          map={capTexture ?? undefined}
          color={capTexture ? '#ffffff' : '#ff8fb8'}
          roughness={0.45}
        />
      </mesh>
      {/* Cap sides red hint */}
      <mesh position={[-0.22, 1.28, 0]} rotation={[0, 0, 0.4]} castShadow>
        <boxGeometry args={[0.08, 0.16, 0.28]} />
        <meshStandardMaterial color="#e53935" />
      </mesh>
      <mesh position={[0.22, 1.28, 0]} rotation={[0, 0, -0.4]} castShadow>
        <boxGeometry args={[0.08, 0.16, 0.28]} />
        <meshStandardMaterial color="#e53935" />
      </mesh>
      {/* Yellow brim */}
      <mesh position={[0, 1.2, 0.22]} rotation={[0.15, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.32, 0.035, 24]} />
        <meshStandardMaterial color="#ffe14a" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.2, 0.34]} rotation={[1.2, 0, 0]} castShadow>
        <boxGeometry args={[0.34, 0.18, 0.03]} />
        <meshStandardMaterial color="#ffe14a" roughness={0.4} />
      </mesh>

      {/* Large oval cartoon eyes — pushed forward so they stay readable */}
      <group position={[0, 1.1, 0.34]}>
        <mesh position={[-0.11, 0.01, 0]} scale={[0.95, 1.45, 0.45]} castShadow>
          <sphereGeometry args={[0.1, 20, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </mesh>
        <mesh position={[0.11, 0.01, 0]} scale={[0.95, 1.45, 0.45]} castShadow>
          <sphereGeometry args={[0.1, 20, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </mesh>
        <mesh position={[-0.11, 0.01, 0.045]} scale={[0.45, 1.1, 0.35]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshStandardMaterial color="#141414" />
        </mesh>
        <mesh position={[0.11, 0.01, 0.045]} scale={[0.45, 1.1, 0.35]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshStandardMaterial color="#141414" />
        </mesh>
      </group>

      {/* Tiny nose + cheerful smile */}
      <mesh position={[0, 0.99, 0.36]}>
        <sphereGeometry args={[0.022, 10, 10]} />
        <meshStandardMaterial color="#e0a888" />
      </mesh>
      <mesh position={[0, 0.9, 0.35]} rotation={[Math.PI, 0, 0]}>
        <torusGeometry args={[0.065, 0.011, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#c45a5a" />
      </mesh>

      <Text
        position={[0, 1.34, 0.18]}
        fontSize={0.07}
        color="#111111"
        anchorX="center"
        anchorY="middle"
      >
        BOBO
      </Text>
    </group>
  )
}

export function TootPiFigure() {
  const checkered = useCheckeredTexture()
  const leather = useLeatherTexture()
  const skin = '#e6b48a'
  const shirt = '#f7f4ef'

  return (
    <group position={[0, 0.22, 0]} rotation={[0.12, -0.1, 0]} scale={1.12}>
      {/* Soft belly torso + white shirt */}
      <mesh position={[0, 0.72, 0.04]} castShadow>
        <sphereGeometry args={[0.28, 28, 28]} />
        <meshStandardMaterial color={shirt} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <capsuleGeometry args={[0.2, 0.18, 8, 16]} />
        <meshStandardMaterial color={shirt} roughness={0.7} />
      </mesh>

      {/* Checkered longyi / shorts */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.24, 0.34, 20]} />
        <meshStandardMaterial
          map={checkered ?? undefined}
          color={checkered ? '#ffffff' : '#8b3a3a'}
          roughness={0.65}
        />
      </mesh>

      {/* Thin arms */}
      <mesh position={[-0.34, 0.88, 0.05]} rotation={[0.25, 0, 0.55]} castShadow>
        <capsuleGeometry args={[0.045, 0.34, 6, 12]} />
        <meshStandardMaterial color={skin} roughness={0.6} />
      </mesh>
      <mesh position={[0.34, 0.88, 0.08]} rotation={[-0.15, 0, -0.45]} castShadow>
        <capsuleGeometry args={[0.045, 0.34, 6, 12]} />
        <meshStandardMaterial color={skin} roughness={0.6} />
      </mesh>
      <mesh position={[-0.48, 0.68, 0.16]} castShadow>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.48, 0.72, 0.14]} castShadow>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Thin legs in walking pose */}
      <mesh position={[-0.1, 0.18, 0.08]} rotation={[0.35, 0, 0.08]} castShadow>
        <capsuleGeometry args={[0.045, 0.22, 6, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.12, 0.2, -0.02]} rotation={[-0.25, 0, -0.08]} castShadow>
        <capsuleGeometry args={[0.045, 0.22, 6, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Chunky black boots */}
      <mesh position={[-0.1, 0.02, 0.16]} castShadow>
        <boxGeometry args={[0.14, 0.14, 0.24]} />
        <meshStandardMaterial color="#151515" roughness={0.55} metalness={0.1} />
      </mesh>
      <mesh position={[0.12, 0.04, 0.04]} castShadow>
        <boxGeometry args={[0.14, 0.14, 0.24]} />
        <meshStandardMaterial color="#151515" roughness={0.55} metalness={0.1} />
      </mesh>
      <mesh position={[-0.1, -0.02, 0.26]} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.1]} />
        <meshStandardMaterial color="#0d0d0d" />
      </mesh>
      <mesh position={[0.12, 0, 0.14]} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.1]} />
        <meshStandardMaterial color="#0d0d0d" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.28, 0]} castShadow>
        <sphereGeometry args={[0.27, 32, 32]} />
        <meshPhysicalMaterial
          color={skin}
          roughness={0.5}
          clearcoat={0.12}
          clearcoatRoughness={0.75}
        />
      </mesh>

      {/* Hair tuft at back */}
      <mesh position={[0, 1.3, -0.22]} castShadow>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshStandardMaterial color="#1b1b1b" />
      </mesh>
      <mesh position={[-0.05, 1.34, -0.2]} castShadow>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#1b1b1b" />
      </mesh>

      {/* Bright green tiny hunter cap */}
      <mesh position={[0.02, 1.5, -0.05]} rotation={[-0.25, 0.2, 0.15]} castShadow>
        <sphereGeometry args={[0.12, 18, 14, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial color="#2ecc40" roughness={0.45} />
      </mesh>
      <mesh position={[0.02, 1.46, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.13, 20]} />
        <meshStandardMaterial color="#27ae38" side={THREE.DoubleSide} />
      </mesh>

      {/* Wide cartoon eyes */}
      <mesh position={[-0.09, 1.32, 0.22]} scale={[1.1, 1.2, 0.55]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.25} />
      </mesh>
      <mesh position={[0.09, 1.32, 0.22]} scale={[1.1, 1.2, 0.55]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.25} />
      </mesh>
      <mesh position={[-0.09, 1.32, 0.26]}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.09, 1.32, 0.26]}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* Signature bulbous nose */}
      <mesh position={[0, 1.22, 0.26]} castShadow>
        <sphereGeometry args={[0.085, 18, 18]} />
        <meshPhysicalMaterial color="#d9a078" roughness={0.45} clearcoat={0.2} />
      </mesh>

      {/* Soft smile */}
      <mesh position={[0, 1.12, 0.24]} rotation={[0.4, 0, 0]}>
        <torusGeometry args={[0.05, 0.01, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#b45a5a" />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.24, 1.28, 0]} castShadow>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.24, 1.28, 0]} castShadow>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Bandolier across chest */}
      <mesh position={[0.02, 0.82, 0.08]} rotation={[0.2, 0, -0.85]} castShadow>
        <boxGeometry args={[0.08, 0.72, 0.04]} />
        <meshStandardMaterial
          map={leather ?? undefined}
          color={leather ? '#ffffff' : '#3a2618'}
          roughness={0.7}
        />
      </mesh>
      {[-0.22, -0.08, 0.06, 0.2].map((y, index) => (
        <mesh
          key={index}
          position={[0.12 - index * 0.08, 0.95 + y * 0.55, 0.18]}
          rotation={[0.2, 0, -0.85]}
          castShadow
        >
          <cylinderGeometry args={[0.025, 0.025, 0.08, 10]} />
          <meshStandardMaterial color="#c9a227" metalness={0.55} roughness={0.35} />
        </mesh>
      ))}

      {/* Cartoon prop rifle on back (character likeness only) */}
      <group position={[0.18, 0.95, -0.22]} rotation={[0.15, 0.35, 0.9]}>
        <mesh castShadow>
          <boxGeometry args={[0.05, 0.05, 0.55]} />
          <meshStandardMaterial color="#4a3424" roughness={0.6} />
        </mesh>
        <mesh position={[0.03, 0, 0.05]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.62, 10]} />
          <meshStandardMaterial color="#2f2f2f" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[-0.03, 0, 0.05]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.62, 10]} />
          <meshStandardMaterial color="#2f2f2f" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, -0.28]} castShadow>
          <boxGeometry args={[0.07, 0.09, 0.16]} />
          <meshStandardMaterial color="#5a3b24" />
        </mesh>
      </group>

      {/* Green strap */}
      <mesh position={[-0.05, 0.9, 0.05]} rotation={[0.1, 0, 0.7]} castShadow>
        <boxGeometry args={[0.03, 0.55, 0.02]} />
        <meshStandardMaterial color="#2ecc40" />
      </mesh>
    </group>
  )
}
