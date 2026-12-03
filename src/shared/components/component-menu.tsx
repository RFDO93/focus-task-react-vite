import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, ToggleEvent } from 'react'
import { cn } from '@core/utils'
import { FOCUS_RING } from '@shared/constants'
import type { ComponentMenuProps } from '@shared/types'
import { ComponentIcon } from './component-icon'
import { ComponentIconButton } from './component-icon-button'

/** Separación entre el botón y el menú, y margen mínimo con el borde de la pantalla (px). */
const GAP = 4
const VIEWPORT_MARGIN = 8

/**
 * Menú de acciones sobre la Popover API nativa: capa superior (no lo recorta ningún `overflow`),
 * se cierra al pulsar fuera o con Escape, y se navega con las flechas.
 */
export function ComponentMenu({ 'aria-label': ariaLabel, items, icon = 'more_vert', className }: ComponentMenuProps) {
  const menuId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  const getItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? [])

  /** Alinea el menú a la derecha del botón; si no cabe debajo, lo abre hacia arriba. */
  const position = () => {
    const trigger = triggerRef.current
    const menu = menuRef.current
    if (!trigger || !menu) return
    const rect = trigger.getBoundingClientRect()
    const height = menu.offsetHeight
    const fitsBelow = rect.bottom + GAP + height <= window.innerHeight - VIEWPORT_MARGIN
    menu.style.top = `${fitsBelow ? rect.bottom + GAP : Math.max(VIEWPORT_MARGIN, rect.top - GAP - height)}px`
    menu.style.right = `${Math.max(VIEWPORT_MARGIN, window.innerWidth - rect.right)}px`
  }

  const handleToggle = (event: ToggleEvent<HTMLDivElement>) => {
    const isOpen = event.newState === 'open'
    setOpen(isOpen)
    if (isOpen) {
      position()
      getItems()[0]?.focus()
    }
  }

  // Posición fija: al desplazar o redimensionar se cierra en vez de quedar descolgado.
  useEffect(() => {
    if (!open) return
    const close = () => menuRef.current?.hidePopover()
    window.addEventListener('scroll', close, { capture: true, passive: true })
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', close, { capture: true })
      window.removeEventListener('resize', close)
    }
  }, [open])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const list = getItems()
    if (list.length === 0) return
    const index = list.indexOf(document.activeElement as HTMLButtonElement)
    const next =
      event.key === 'ArrowDown'
        ? (index + 1) % list.length
        : event.key === 'ArrowUp'
          ? (index - 1 + list.length) % list.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? list.length - 1
              : null
    if (next === null) return
    event.preventDefault()
    list[next]?.focus()
  }

  const select = (onSelect: () => void) => {
    menuRef.current?.hidePopover()
    triggerRef.current?.focus()
    onSelect()
  }

  return (
    <>
      <ComponentIconButton
        ref={triggerRef}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        popoverTarget={menuId}
        size="sm"
        icon={<ComponentIcon name={icon} />}
        className={cn(open && 'bg-surface-muted text-fg', className)}
      />
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        role="menu"
        aria-label={ariaLabel}
        onToggle={handleToggle}
        onKeyDown={handleKeyDown}
        className="fixed inset-auto m-0 min-w-48 flex-col gap-0.5 rounded-xl border border-border bg-surface p-1 text-fg shadow-tier2 open:flex"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            onClick={() => select(item.onSelect)}
            className={cn(
              'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-body-sm transition-colors',
              'disabled:pointer-events-none disabled:opacity-50 [&_.icon]:text-xl',
              item.tone === 'danger' ? 'text-danger hover:bg-priority-high-bg' : 'hover:bg-surface-muted',
              FOCUS_RING,
            )}
          >
            {item.icon && <ComponentIcon name={item.icon} />}
            <span className="min-w-0 flex-1">{item.label}</span>
          </button>
        ))}
      </div>
    </>
  )
}
