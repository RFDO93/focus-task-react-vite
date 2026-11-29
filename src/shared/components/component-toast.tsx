import type { ComponentToastProps, ToastTone } from '@shared/types'
import { ComponentIcon } from './component-icon'

const DEFAULT_ICON: Record<ToastTone, string> = {
  default: 'info',
  success: 'cloud_done',
  error: 'error',
}

const ICON_COLOR: Record<ToastTone, string> = {
  default: 'text-on-inverse',
  success: 'text-inverse-accent',
  error: 'text-priority-high',
}

export function ComponentToast({ toast, onDismiss }: ComponentToastProps) {
  const tone = toast.tone ?? 'success'

  return (
    <div className="pointer-events-auto flex w-full max-w-sm animate-toast-in items-center gap-3 rounded-xl bg-inverse px-4 py-3 text-on-inverse shadow-tier3">
      <ComponentIcon name={toast.icon ?? DEFAULT_ICON[tone]} className={ICON_COLOR[tone]} />
      <span className="flex-1 text-label-md">{toast.message}</span>
      {toast.action && (
        <button
          type="button"
          className="rounded-md px-2 py-1 text-label-md text-inverse-accent hover:bg-white/10"
          onClick={() => {
            toast.action?.onClick()
            onDismiss(toast.id)
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        aria-label="Cerrar aviso"
        className="-mr-1 flex size-7 items-center justify-center rounded-full opacity-70 hover:bg-white/10 hover:opacity-100"
        onClick={() => onDismiss(toast.id)}
      >
        <ComponentIcon name="close" size="sm" />
      </button>
    </div>
  )
}
