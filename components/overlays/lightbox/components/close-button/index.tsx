import { X } from 'lucide-react'
import { LIGHTBOX_CLOSE_BUTTON_CLASSES } from '../../constants'
import { CloseButtonProps } from './types'

/**
 * CloseButton component renders a button to close the lightbox.
 * @param {CloseButtonProps} props - Props for the CloseButton component.
 * @returns {JSX.Element} The rendered CloseButton component.
 * @property {() => void} props.onClose - Callback function to handle the close action.
 * @property {string} props.closeLabel - Label for the close button, used for accessibility purposes.
 */
export function CloseButton({
  onClose,
  closeLabel,
}: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClose}
      className={LIGHTBOX_CLOSE_BUTTON_CLASSES}
      aria-label={closeLabel}
      autoFocus
    >
      <X className="size-5" aria-hidden />
    </button>
  )
}