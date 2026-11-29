import { ComponentToast } from '@shared/components/component-toast'
import { useToastQueue } from '@shared/hooks/use-toast-queue'
import type { ToastProviderProps } from '@shared/types'
import { ToastContext } from './context-toast'

export function ToastProvider({ children }: ToastProviderProps) {
  const { toasts, show, dismiss } = useToastQueue()

  return (
    <ToastContext value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 z-[60] flex flex-col items-end gap-2 sm:left-auto lg:top-20 lg:right-6 lg:bottom-auto"
      >
        {toasts.map((toast) => (
          <ComponentToast key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext>
  )
}
