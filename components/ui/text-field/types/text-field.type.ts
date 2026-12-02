/**
 * TextFieldProps interface defines the structure of props for the TextField component.
 * @property {string} fieldKey - Unique identifier for the field, used for id/name/htmlFor attributes.
 * @property {string} label - Text displayed as the field's label.
 * @property {string} placeholder - Placeholder text shown when the input is empty.
 * @property {string} value - Current value of the input (controlled component).
 * @property {string} [error] - Optional validation error message.
 * @property {(value: string) => void} onChange - Callback fired when the input value changes.
 * @property {'text' | 'email' | 'tel'} [type] - HTML input type. Defaults to 'text'.
 * @property {string} [autoComplete] - HTML autocomplete attribute value.
 * @property {string} [rowClassName] - Class name(s) applied to the outer row container.
 * @property {string} [labelClassName] - Class name(s) applied to the label element.
 * @property {string} [controlClassName] - Class name(s) applied to the input control.
 * @property {string} [errorClassName] - Class name(s) applied to the error message element.
 */
export interface TextFieldProps {
  fieldKey: string
  label: string
  placeholder: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'tel'
  autoComplete?: string
  rowClassName?: string
  labelClassName?: string
  controlClassName?: string
  errorClassName?: string
}