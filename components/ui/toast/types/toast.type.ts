/**
 * ToastProps interface defines the structure of props for the Toast component.
 * @property {boolean} visible - Controls whether the toast is currently shown.
 * @property {string} message - The text content to display inside the toast.
 * @property {string} [wrapperClassName] - Class name(s) applied to the outer wrapper element.
 * @property {string} [className] - Class name(s) applied to the inner toast element.
 */
export interface ToastProps {
  visible: boolean
  message: string
  wrapperClassName?: string
  className?: string
}