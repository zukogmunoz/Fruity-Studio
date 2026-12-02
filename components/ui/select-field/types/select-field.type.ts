/**
 * SelectFieldProps interface defines the structure of props for the SelectField component.
 * @property {string} fieldKey - Unique identifier for the field, used for id/name/htmlFor attributes.
 * @property {string} label - Text displayed as the field's label.
 * @property {string} value - Current value of the select (controlled component).
 * @property {string} [error] - Optional validation error message.
 * @property {string} placeholder - Placeholder option text shown when no value is selected.
 * @property {{ value: string; label: string }[]} options - List of selectable options.
 * @property {(value: string) => void} onChange - Callback fired when the selected value changes.
 * @property {string} [rowClassName] - Class name(s) applied to the outer row container.
 * @property {string} [labelClassName] - Class name(s) applied to the label element.
 * @property {string} [controlClassName] - Class name(s) applied to the select control.
 * @property {string} [errorClassName] - Class name(s) applied to the error message element.
 */
export interface SelectFieldProps {
  fieldKey: string
  label: string
  value: string
  error?: string
  placeholder: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  rowClassName?: string
  labelClassName?: string
  controlClassName?: string
  errorClassName?: string
}