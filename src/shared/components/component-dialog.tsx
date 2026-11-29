import { useId } from 'react'
import { cn } from '@core/utils'
import { useDialogSync } from '@shared/hooks/use-dialog-sync'
import type { ComponentDialogProps, ComponentDialogVariant } from '@shared/types'
import { ComponentIcon } from './component-icon'
import { ComponentIconButton } from './component-icon-button'

const VARIANT_CLASSES: Record<ComponentDialogVariant, string> = {
  modal: 'm-auto w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] rounded-3xl open:animate-dialog-in',
  sheet: cn(
    // móvil: hoja inferior
    'mx-0 mt-auto mb-0 w-full max-w-none max-h-[92dvh] rounded-t-3xl open:animate-sheet-up',
    // md+: panel lateral derecho
    'md:my-0 md:mr-0 md:ml-auto md:h-dvh md:max-h-dvh md:w-[30rem] md:rounded-none md:rounded-l-3xl md:open:animate-sheet-left',
  ),
}

/** Diálogo accesible sobre `<dialog>` nativo: foco atrapado, Esc para cerrar y fondo inerte. */
export function ComponentDialog({
  open,
  onClose,
  variant = 'modal',
  title,
  description,
  icon,
  footer,
  dismissible = true,
  className,
  children,
}: ComponentDialogProps) {
  const ref = useDialogSync(open)
  const titleId = useId()
  const descId = useId()

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      onCancel={(e) => {
        if (!dismissible) e.preventDefault()
      }}
      onClick={(e) => {
        // El click en el ::backdrop llega con target === <dialog>
        if (dismissible && e.target === e.currentTarget) onClose()
      }}
      className={cn(
        'border-0 bg-surface p-0 text-fg shadow-tier3 open:flex open:flex-col',
        'backdrop:bg-scrim backdrop:backdrop-blur-sm open:backdrop:animate-fade-in',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3 px-5 pt-5 pb-4 md:px-6 md:pt-6">
        <div className="flex min-w-0 items-center gap-3">
          {icon && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary">
              <ComponentIcon name={icon} size="lg" />
            </span>
          )}
          <div className="flex min-w-0 flex-col">
            <h2 id={titleId} className="text-headline-sm text-fg">
              {title}
            </h2>
            {description && (
              <p id={descId} className="text-body-sm text-muted">
                {description}
              </p>
            )}
          </div>
        </div>
        <ComponentIconButton
          aria-label="Cerrar"
          size="sm"
          round
          icon={<ComponentIcon name="close" />}
          onClick={onClose}
          className="-mt-1 -mr-1"
        />
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 md:px-6 md:pb-6">{children}</div>

      {footer && (
        <footer className="flex items-center justify-end gap-2 border-t border-border px-5 py-4 md:px-6">
          {footer}
        </footer>
      )}
    </dialog>
  )
}
