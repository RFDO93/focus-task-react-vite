import { useEffect } from 'react'
import { cn } from '@core/utils'
import type { ComponentAsideProps } from '@core/types'
import { ComponentIcon, ComponentIconButton } from '@shared/components'
import { useDialogSync } from '@shared/hooks/use-dialog-sync'
import { ComponentSidebar } from './component-sidebar'
import { ComponentSidebarContent } from './component-sidebar-content'

const DESKTOP_QUERY = '(min-width: 64rem)'

/** Navegación lateral responsive: aside fijo en escritorio (≥ lg) y drawer modal en móvil. */
export function ComponentAside({ counts, hidden = false, open, onClose }: ComponentAsideProps) {
  const ref = useDialogSync(open)

  // Al pasar a escritorio con el drawer abierto, se cierra para no dejar un modal huérfano.
  useEffect(() => {
    if (!open) return
    const media = window.matchMedia(DESKTOP_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose()
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [open, onClose])

  return (
    <>
      <ComponentSidebar counts={counts} hidden={hidden} />

      <dialog
        ref={ref}
        aria-label="Menú principal"
        onClose={onClose}
        onClick={(event) => {
          // El click en el ::backdrop llega con target === <dialog>
          if (event.target === event.currentTarget) onClose()
        }}
        className={cn(
          'my-0 mr-auto ml-0 h-dvh max-h-dvh w-72 max-w-[85vw] overflow-y-auto border-0 text-fg shadow-tier3 lg:hidden',
          'rounded-r-3xl bg-surface-muted dark:bg-surface',
          'pt-[max(1rem,env(safe-area-inset-top))] pr-4 pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))]',
          'open:flex open:flex-col open:justify-between open:gap-6 open:animate-sheet-right',
          'backdrop:bg-scrim backdrop:backdrop-blur-sm open:backdrop:animate-fade-in',
        )}
      >
        <ComponentIconButton
          aria-label="Cerrar menú"
          size="sm"
          round
          icon={<ComponentIcon name="close" />}
          onClick={onClose}
          className="absolute top-[max(1rem,env(safe-area-inset-top))] right-3"
        />
        <ComponentSidebarContent counts={counts} onNavigate={onClose} />
      </dialog>
    </>
  )
}
