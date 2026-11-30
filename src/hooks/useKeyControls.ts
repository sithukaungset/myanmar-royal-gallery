import { useEffect, useRef } from 'react'

export type KeyState = {
  forward: boolean
  backward: boolean
  left: boolean
  right: boolean
}

const EMPTY: KeyState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable
}

export function useKeyControls(enabled: boolean) {
  const keys = useRef<KeyState>({ ...EMPTY })

  useEffect(() => {
    if (!enabled) {
      keys.current = { ...EMPTY }
      return
    }

    const setKey = (code: string, pressed: boolean) => {
      switch (code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = pressed
          break
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = pressed
          break
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = pressed
          break
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = pressed
          break
        default:
          break
      }
    }

    const onDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return
      setKey(event.code, true)
    }
    const onUp = (event: KeyboardEvent) => {
      setKey(event.code, false)
    }
    const onBlur = () => {
      keys.current = { ...EMPTY }
    }

    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
      window.removeEventListener('blur', onBlur)
      keys.current = { ...EMPTY }
    }
  }, [enabled])

  return keys
}
