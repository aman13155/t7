import { useEffect, useRef } from 'react'

export type DriveKey = 'forward' | 'reverse' | 'left' | 'right' | 'brake'
export interface DriveKeys extends Record<DriveKey, boolean> {
  mouseMode: boolean
  mouseForward: boolean
  mouseBrake: boolean
  mouseSteer: number
}

export const initialDriveKeys = (): DriveKeys => ({
  forward: false,
  reverse: false,
  left: false,
  right: false,
  brake: false,
  mouseMode: false,
  mouseForward: false,
  mouseBrake: false,
  mouseSteer: 0,
})

const keyMap: Record<string, DriveKey> = {
  w: 'forward',
  ArrowUp: 'forward',
  s: 'reverse',
  ArrowDown: 'reverse',
  a: 'left',
  ArrowLeft: 'left',
  d: 'right',
  ArrowRight: 'right',
  ' ': 'brake',
}

export function useDriveKeys() {
  const keys = useRef<DriveKeys>(initialDriveKeys())

  useEffect(() => {
    const setKey = (event: KeyboardEvent, pressed: boolean) => {
      const action = keyMap[event.key]
      if (!action) return
      if (event.key.startsWith('Arrow') || event.key === ' ') event.preventDefault()
      keys.current[action] = pressed
    }
    const down = (event: KeyboardEvent) => setKey(event, true)
    const up = (event: KeyboardEvent) => setKey(event, false)
    const clear = () => {
      const { mouseMode } = keys.current
      keys.current = { ...initialDriveKeys(), mouseMode }
    }
    window.addEventListener('keydown', down, { passive: false })
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
    }
  }, [])

  return keys
}
