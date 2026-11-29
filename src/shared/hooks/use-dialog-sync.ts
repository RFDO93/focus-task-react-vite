import { useEffect, useRef } from 'react'

/** Sincroniza la prop `open` con `showModal()` / `close()` del `<dialog>` nativo. */
export function useDialogSync(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return ref
}
