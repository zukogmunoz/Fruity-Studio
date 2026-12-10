/**
 * SubmitButtonProps interface defines the structure of props for the SubmitButton component.
 * @property {boolean} submitting - Whether the form is currently submitting; disables the button and swaps the label.
 * @property {boolean} [disabled] - Extra disabled state (e.g. form not valid yet); merged with `submitting`.
 * @property {string} submitLabel - Label shown when the button is idle.
 * @property {string} sendingLabel - Label shown while submitting.
 * @property {string} [className] - Class name(s) applied to the button element.
 * @property {string} [wrapperClassName] - Class name(s) applied to the outer wrapper element.
 */
export interface SubmitButtonProps {
  submitting: boolean
  disabled?: boolean
  submitLabel: string
  sendingLabel: string
  className?: string
  wrapperClassName?: string
}