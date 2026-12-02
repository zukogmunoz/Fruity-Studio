/**
 * Props for the CloseButton component.
 * @interface CloseButtonProps
 * @property {() => void} onClose - Callback function to handle the close action.
 * @property {string} closeLabel - Label for the close button.
 */
export interface CloseButtonProps {
  onClose: () => void
  closeLabel: string
}