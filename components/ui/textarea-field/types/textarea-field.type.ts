/**
 * TextareaFieldProps interface defines the structure of props for the TextareaField component.
 * @property {string} fieldKey - Unique identifier for the field, used for id/name/htmlFor attributes.
 * @property {string} label - Text displayed as the field's label.
 * @property {string} placeholder - Placeholder text shown when the textarea is empty.
 * @property {string} value - Current value of the textarea (controlled component).
 * @property {string} [error] - Optional validation error message.
 * @property {(value: string) => void} onChange - Callback fired when the textarea value changes.
 * @property {number} [rows] - Number of visible text lines for the textarea.
 * @property {string} [rowClassName] - Class name(s) applied to the outer row container.
 * @property {string} [labelClassName] - Class name(s) applied to the label element.
 * @property {string} [controlClassName] - Class name(s) applied to the textarea control.
 * @property {string} [errorClassName] - Class name(s) applied to the error message element.
 */
export interface TextareaFieldProps {
  fieldKey: string
  label: string
  placeholder: string
  value: string
  error?: string
  onChange: (value: string) => void
  rows?: number
  rowClassName?: string
  labelClassName?: string
  controlClassName?: string
  errorClassName?: string
}