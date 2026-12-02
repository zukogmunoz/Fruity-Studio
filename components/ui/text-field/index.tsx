import { FormField } from '../form-field'
import { Input } from '../input'
import type { TextFieldProps } from './types'
import { getFieldA11y } from './utils'
/**
 * TextField component renders a labeled text input with optional validation error.
 *
 * It wraps an `Input` inside a `FormField`, forwarding accessibility attributes
 * (id, aria-invalid, aria-describedby) generated from `fieldKey` and `error`.
 *
 * @component
 * @param {TextFieldProps} props - The component props.
 * @returns {JSX.Element} The rendered text field.
 */
export function TextField({
  fieldKey,
  label,
  placeholder,
  value,
  error,
  onChange,
  type = 'text',
  autoComplete,
  rowClassName,
  labelClassName,
  controlClassName,
  errorClassName,
}: TextFieldProps) {
  return (
    <FormField
      fieldKey={fieldKey}
      label={label}
      error={error}
      rowClassName={rowClassName}
      labelClassName={labelClassName}
      errorClassName={errorClassName}
    >
      <Input
        {...getFieldA11y(fieldKey, error)}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={controlClassName}
        placeholder={placeholder}
      />
    </FormField>
  )
}