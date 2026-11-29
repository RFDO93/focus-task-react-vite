/** Descarga un archivo generado en el navegador. */
export function downloadFile(filename: string, content: string, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  // Se libera después de que el navegador empiece la descarga.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
