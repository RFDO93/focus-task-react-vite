import { APP_VERSION } from '@core/constants'
import {
  SettingsAboutSection,
  SettingsAccountSection,
  SettingsAccentPicker,
  SettingsChangePasswordDialog,
  SettingsDataSection,
  SettingsHeader,
  SettingsPwaSection,
  SettingsResetDialog,
  SettingsSection,
  SettingsShortcutsDialog,
  SettingsThemePicker,
} from '@modules/settings/components'
import {
  useAccountSection,
  useChangePasswordDialog,
  useDataManagement,
  usePwaStatus,
  useSettingsPage,
} from '@modules/settings/hooks'

export function PageSettings() {
  const page = useSettingsPage()
  const data = useDataManagement()
  const pwa = usePwaStatus()
  const account = useAccountSection()
  const passwordDialog = useChangePasswordDialog()
  const { settings } = page

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 pb-12">
      <title>Ajustes · Focus Task</title>
      <SettingsHeader online={page.online} engineLabel={page.engineLabel} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <SettingsSection
            icon="palette"
            title="Aspecto y Tema"
            description="Selecciona el ambiente visual para tus bloques de enfoque"
            aside={<span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-1 text-label-sm whitespace-nowrap text-primary">3 Estilos</span>}
          >
            <SettingsThemePicker value={settings.theme} onValueChange={page.onThemeChange} />
            <SettingsAccentPicker value={settings.accent} onValueChange={page.onAccentChange} />
          </SettingsSection>

          <SettingsDataSection
            autoClean={settings.autoClean}
            onAutoCleanChange={page.onAutoCleanChange}
            busyAction={data.busyAction}
            localSnapshot={data.localSnapshot}
            now={data.now}
            onExportJson={data.onExportJson}
            onExportCsv={data.onExportCsv}
            onImportFile={data.onImportFile}
            onSaveLocal={data.onSaveLocal}
            onRestoreLocal={data.onRestoreLocal}
            onResetClick={data.openReset}
          />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-4">
          {account.user && (
            <SettingsAccountSection
              user={account.user}
              memberSince={account.memberSince}
              profile={account.profile}
              isProfileDirty={account.isProfileDirty}
              isSigningOut={account.isSigningOut}
              onChangePasswordClick={passwordDialog.onOpen}
              onSignOut={account.onSignOut}
            />
          )}
          <SettingsPwaSection
            isInstalled={pwa.isInstalled}
            canInstall={pwa.canInstall}
            storage={pwa.storage}
            isChecking={pwa.isChecking}
            notifications={settings.notifications}
            sound={settings.sound}
            haptics={settings.haptics}
            onInstall={pwa.onInstall}
            onCheckUpdates={pwa.onCheckUpdates}
            onNotificationsChange={page.onNotificationsChange}
            onSoundChange={page.onSoundChange}
            onHapticsChange={page.onHapticsChange}
          />
          <SettingsAboutSection version={APP_VERSION} engineLabel={page.engineLabel} onOpenShortcuts={page.openShortcuts} />
        </div>
      </div>

      <SettingsResetDialog
        open={data.resetOpen}
        isResetting={data.busyAction === 'reset'}
        onCancel={data.closeReset}
        onConfirm={data.onConfirmReset}
      />
      <SettingsShortcutsDialog open={page.shortcutsOpen} onClose={page.closeShortcuts} />
      <SettingsChangePasswordDialog
        open={passwordDialog.open}
        form={passwordDialog.form}
        onClose={passwordDialog.onClose}
      />
    </div>
  )
}
