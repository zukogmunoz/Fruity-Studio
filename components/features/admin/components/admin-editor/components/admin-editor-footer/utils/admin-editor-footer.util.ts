import {
  ADMIN_EDITOR_FOOTER_EDITING_PREFIX,
  ADMIN_EDITOR_FOOTER_SAVE_LABEL,
  ADMIN_EDITOR_FOOTER_SAVING_LABEL,
} from '../constants'

/**
 * Returns the footer status text: `statusMessage` if present, otherwise
 * "Editando: {LOCALE} / {section}".
 * @param {string | undefined} statusMessage - The explicit status message, if any.
 * @param {string} activeLocale - The locale being edited.
 * @param {string} activeSection - The section being edited.
 * @returns {string} The status label to display.
 */
export function getStatusLabel(
  statusMessage: string | null | undefined,
  activeLocale: string,
  activeSection: string,
): string {
  if (statusMessage) return statusMessage
  return `${ADMIN_EDITOR_FOOTER_EDITING_PREFIX} ${activeLocale.toUpperCase()} / ${activeSection}`
}

/**
 * Returns the save button label based on the saving state.
 * @param {boolean} saving - Whether a save is in progress.
 * @returns {string} The save or saving label.
 */
export function getSaveButtonLabel(saving: boolean): string {
  return saving ? ADMIN_EDITOR_FOOTER_SAVING_LABEL : ADMIN_EDITOR_FOOTER_SAVE_LABEL
}