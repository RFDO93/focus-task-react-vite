import { useSettings } from '@core/hooks'
import { useToast } from '@shared/hooks'
import { getErrorMessage } from '@core/utils'

export function useShowcasePage() {
  const { resolvedTheme, update } = useSettings()
  const toast = useToast()

  const toggleDark = (value: boolean) => {
    update({ theme: value ? 'dark' : 'light' }).catch((reason: unknown) => {
      toast({ message: getErrorMessage(reason), tone: 'error' })
    })
  }

  return { isDark: resolvedTheme === 'dark', toggleDark }
}
