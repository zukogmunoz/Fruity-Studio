/**
 * AdminEditorFooterProps interface defines the props for the AdminEditorFooter component.
 * @property {string} activeLocale - The locale currently being edited.
 * @property {string} activeSection - The dictionary section currently being edited.
 * @property {boolean} saving - Whether a save operation is in progress.
 * @property {string} [statusMessage] - Optional status message overriding the default editing label.
 * @property {() => void} onSave - Callback that persists the current section.
 */
export interface AdminEditorFooterProps {
  activeLocale: string
  activeSection: string
  saving: boolean
  statusMessage?: string | null   // 👈 acepta null
  onSave: () => void
}