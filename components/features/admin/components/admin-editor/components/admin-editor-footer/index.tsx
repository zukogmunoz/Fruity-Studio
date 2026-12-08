'use client'

import {
  ADMIN_EDITOR_FOOTER_BUTTON_CLASSES,
  ADMIN_EDITOR_FOOTER_CLASSES,
  ADMIN_EDITOR_FOOTER_STATUS_CLASSES,
} from './constants'
import { getSaveButtonLabel, getStatusLabel } from './utils'
import type { AdminEditorFooterProps } from './types'

/**
 * Sticky save bar for the dictionary editor.
 *
 * Displays the current editing context via `getStatusLabel` and a save button
 * whose label and disabled state are driven by `saving`.
 *
 * @component
 * @param {AdminEditorFooterProps} props - The component props.
 * @returns {JSX.Element} The rendered sticky footer.
 */
export function AdminEditorFooter({
  activeLocale,
  activeSection,
  saving,
  statusMessage,
  onSave,
}: AdminEditorFooterProps) {
  return (
    <div className={ADMIN_EDITOR_FOOTER_CLASSES}>
      <span className={ADMIN_EDITOR_FOOTER_STATUS_CLASSES}>
        {getStatusLabel(statusMessage, activeLocale, activeSection)}
      </span>
      <button
        type="button"
        disabled={saving}
        onClick={onSave}
        className={ADMIN_EDITOR_FOOTER_BUTTON_CLASSES}
      >
        {getSaveButtonLabel(saving)}
      </button>
    </div>
  )
}