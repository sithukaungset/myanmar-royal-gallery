import type { MutableRefObject, PointerEvent } from 'react'
import type { KeyState } from '../hooks/useKeyControls'

type Props = {
  keys: MutableRefObject<KeyState>
}

function setDir(
  keys: MutableRefObject<KeyState>,
  dir: keyof KeyState,
  value: boolean,
) {
  keys.current[dir] = value
}

export function TouchPad({ keys }: Props) {
  const bind = (dir: keyof KeyState) => ({
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      setDir(keys, dir, true)
    },
    onPointerUp: () => setDir(keys, dir, false),
    onPointerCancel: () => setDir(keys, dir, false),
    onLostPointerCapture: () => setDir(keys, dir, false),
  })

  return (
    <div className="touch-pad" aria-label="Movement controls">
      <button type="button" className="touch-btn touch-up" {...bind('forward')}>
        ↑
      </button>
      <button type="button" className="touch-btn touch-left" {...bind('left')}>
        ←
      </button>
      <button type="button" className="touch-btn touch-down" {...bind('backward')}>
        ↓
      </button>
      <button type="button" className="touch-btn touch-right" {...bind('right')}>
        →
      </button>
    </div>
  )
}
