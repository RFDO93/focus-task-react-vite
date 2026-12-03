import { useId } from 'react'
import { UNCATEGORIZED } from '@modules/categories/constants'
import { useCategories } from '@modules/categories/hooks'
import { useHomeQuickAdd } from '@modules/home/hooks/use-home-quick-add'
import type { HomeQuickAddDialogProps } from '@modules/home/types'
import { PrioritySelector } from '@modules/tasks/components'
import { ComponentButton, ComponentDialog, ComponentInput, ComponentSelect } from '@shared/components'

export function HomeQuickAddDialog({ open, onClose }: HomeQuickAddDialogProps) {
  const formId = useId()
  const { values, onChange, error, isSubmitting, onSubmit, close } = useHomeQuickAdd(onClose)
  const { categories } = useCategories()
  const categoryOptions = [
    { value: '', label: UNCATEGORIZED.label },
    ...categories.map((category) => ({ value: category.id, label: category.name })),
  ]

  return (
    <ComponentDialog
      open={open}
      onClose={close}
      title="Planificar Tarea"
      description="Se añadirá a tu lista de hoy."
      icon="add_task"
      footer={
        <>
          <ComponentButton variant="ghost" onClick={close}>
            Cancelar
          </ComponentButton>
          <ComponentButton type="submit" form={formId} loading={isSubmitting}>
            Guardar en Hoy
          </ComponentButton>
        </>
      }
    >
      {open && (
        <form id={formId} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <ComponentInput
            label="¿Qué deseas realizar?"
            placeholder="Ej: Redactar reporte de sprint…"
            value={values.title}
            onChange={(event) => onChange('title', event.target.value)}
            error={error}
            required
            autoFocus
          />
          <ComponentSelect
            label="Categoría"
            value={values.category ?? ''}
            onChange={(event) => onChange('category', event.target.value || null)}
            options={categoryOptions}
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-label-md text-fg">Prioridad</span>
            <PrioritySelector value={values.priority} onValueChange={(priority) => onChange('priority', priority)} />
          </div>
          <ComponentInput
            label="Hora estimada (opcional)"
            type="time"
            value={values.dueTime}
            onChange={(event) => onChange('dueTime', event.target.value)}
          />
        </form>
      )}
    </ComponentDialog>
  )
}
