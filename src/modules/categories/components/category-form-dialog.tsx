import { useId } from 'react'
import { CATEGORY_NAME_MAX_LENGTH } from '@modules/categories/constants'
import { useCategoryForm } from '@modules/categories/hooks'
import type { CategoryFormDialogProps } from '@modules/categories/types'
import { ComponentButton, ComponentDialog, ComponentIcon, ComponentInput } from '@shared/components'
import { CategoryColorPicker } from './category-color-picker'
import { CategoryIconPicker } from './category-icon-picker'
import { CategoryPill } from './category-pill'

/** Crear o editar una categoría. Hoja inferior en móvil, panel lateral en escritorio. */
export function CategoryFormDialog({ open, category, onClose, onSaved }: CategoryFormDialogProps) {
  const formId = useId()
  const { values, errors, formError, isSubmitting, setField, onSubmit } = useCategoryForm(category, (saved) => {
    onSaved?.(saved)
    onClose()
  })

  return (
    <ComponentDialog
      open={open}
      onClose={onClose}
      variant="sheet"
      title={category ? 'Editar categoría' : 'Nueva categoría'}
      icon="category"
      dismissible={!isSubmitting}
      footer={
        <>
          <ComponentButton variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </ComponentButton>
          <ComponentButton type="submit" form={formId} loading={isSubmitting}>
            Guardar
          </ComponentButton>
        </>
      }
    >
      {open && (
        <form id={formId} onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
          <ComponentInput
            label={
              <span className="flex w-full items-center justify-between">
                <span>Nombre</span>
                <span className="text-label-sm font-normal text-muted tabular-nums">
                  {values.name.length}/{CATEGORY_NAME_MAX_LENGTH}
                </span>
              </span>
            }
            placeholder="Ej: Hogar"
            value={values.name}
            maxLength={CATEGORY_NAME_MAX_LENGTH}
            onChange={(event) => setField('name', event.target.value)}
            error={errors.name}
            required
            autoFocus
          />

          <CategoryColorPicker value={values.color} onValueChange={(color) => setField('color', color)} />
          <CategoryIconPicker value={values.icon} color={values.color} onValueChange={(icon) => setField('icon', icon)} />

          <div className="flex items-center gap-2 text-label-md text-muted">
            Vista previa:
            <CategoryPill category={{ name: values.name.trim() || 'Sin nombre', color: values.color, icon: values.icon }} />
          </div>

          {formError && (
            <p role="alert" className="flex items-center gap-2 rounded-xl bg-priority-high-bg px-3 py-2 text-body-sm text-danger">
              <ComponentIcon name="error" size="sm" /> {formError}
            </p>
          )}
        </form>
      )}
    </ComponentDialog>
  )
}
