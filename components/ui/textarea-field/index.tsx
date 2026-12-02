import { FormField } from '../form-field'
import { Textarea } from '../textarea'
import { getFieldA11y } from '../text-field/utils'
import type { TextareaFieldProps } from './types'

/**
 * TextareaField component renders a labeled multi-line text input with optional validation error.
 *
 * It wraps a `Textarea` inside a `FormField`, forwarding accessibility attributes
 * (id, aria-invalid, aria-describedby) generated from `fieldKey` and `error`.
 *
 * @component
 * @param {TextareaFieldProps} props - The component props.
 * @returns {JSX.Element} The rendered textarea field.
 */
export function TextareaField({
  fieldKey,
  label,
  placeholder,
  value,
  error,
  onChange,
  rows = 4,
  rowClassName,
  labelClassName,
  controlClassName,
  errorClassName,
}: TextareaFieldProps) {
  return (
    <FormField
      fieldKey={fieldKey}
      label={label}
      error={error}
      rowClassName={rowClassName}
      labelClassName={labelClassName}
      errorClassName={errorClassName}
    >
      <Textarea
        {...getFieldA11y(fieldKey, error)}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={controlClassName}
        placeholder={placeholder}
      />
    </FormField>
  )
}
