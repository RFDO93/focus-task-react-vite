import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@core/assets/css/global.css'
import { AuthProvider, SettingsProvider } from '@core/context'
import { listenInstallPrompt, registerServiceWorker } from '@core/lib'
import { ToastProvider } from '@shared/context'
import App from './app.tsx'

listenInstallPrompt()
registerServiceWorker()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <SettingsProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </SettingsProvider>
    </AuthProvider>
  </StrictMode>,
)
