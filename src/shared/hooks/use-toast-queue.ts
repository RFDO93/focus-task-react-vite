import { useCallback, useEffect, useRef, useState } from 'react'
import type { ShowToast, ToastItem } from '@shared/types'

const DEFAULT_DURATION = 3200
const MAX_VISIBLE = 3

/** Cola de avisos con cierre automático y limpieza de temporizadores. */
export function useToastQueue() {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)
  const timers = useRef(new Map<number, number>())

  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const show = useCallback<ShowToast>(
    (input) => {
      const options = typeof input === 'string' ? { message: input } : input
      const id = nextId.current++
      setToasts((list) => [...list.slice(-(MAX_VISIBLE - 1)), { ...options, id }])
      const duration = options.duration ?? DEFAULT_DURATION
      if (duration > 0) {
        timers.current.set(
          id,
          window.setTimeout(() => dismiss(id), duration),
        )
      }
    },
    [dismiss],
  )

  useEffect(() => {
    const map = timers.current
    return () => map.forEach((t) => window.clearTimeout(t))
  }, [])

  return { toasts, show, dismiss }
}
