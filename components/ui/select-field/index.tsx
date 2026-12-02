import { FormField } from '../form-field'
import { Select } from '../select'
import { getFieldA11y } from '../text-field/utils'
import type { SelectFieldProps } from './types'

/**
 * Renders a labeled select control with an optional validation error.
 *
 * Wraps a `Select` inside a `FormField`, forwarding accessibility attributes
 * (id, aria-invalid, aria-describedby) generated from `fieldKey` and `error`,
 * and renders the placeholder as an empty-value option followed by the provided options.
 *
 * @component
 * @param {SelectFieldProps} props - The component props.
 * @returns {JSX.Element} The rendered select field.
 */
export function SelectField({
  fieldKey,
  label,
  value,
  error,
  placeholder,
  options,
  onChange,
  rowClassName,
  labelClassName,
  controlClassName,
  errorClassName,
}: SelectFieldProps) {
  return (
    <FormField
      fieldKey={fieldKey}
      label={label}
      error={error}
      rowClassName={rowClassName}
      labelClassName={labelClassName}
      errorClassName={errorClassName}
    >
      <Select
        {...getFieldA11y(fieldKey, error)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={controlClassName}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </FormField>
  )
}