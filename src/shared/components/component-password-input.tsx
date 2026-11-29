import { useState } from 'react'
import type { ComponentPasswordInputProps } from '@shared/types'
import { ComponentIcon } from './component-icon'
import { ComponentIconButton } from './component-icon-button'
import { ComponentInput } from './component-input'

/** Campo de contraseña con botón para mostrarla u ocultarla. */
export function ComponentPasswordInput({ icon = 'key', ...props }: ComponentPasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <ComponentInput
      {...props}
      type={visible ? 'text' : 'password'}
      leftIcon={<ComponentIcon name={icon} />}
      rightSlot={
        <ComponentIconButton
          size="sm"
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
          icon={<ComponentIcon name={visible ? 'visibility_off' : 'visibility'} />}
          onClick={() => setVisible((current) => !current)}
        />
      }
    />
  )
}
