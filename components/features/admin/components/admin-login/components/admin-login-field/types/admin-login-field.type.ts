/**
 * AdminLoginFieldProps interface defines the props for the AdminLoginField component.
 * @property {string} label - The field label.
 * @property {'email' | 'password'} type - The HTML input type.
 * @property {string} autoComplete - The HTML autocomplete attribute value.
 * @property {string} placeholder - Placeholder text shown when the input is empty.
 * @property {string} value - Current value of the input (controlled component).
 * @property {(value: string) => void} onChange - Callback fired when the input value changes.
 */
export interface AdminLoginFieldProps {
  label: string
  type: 'email' | 'password'
  autoComplete: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}