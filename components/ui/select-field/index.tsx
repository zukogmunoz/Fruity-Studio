import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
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
      <div className="relative">
        <Select
          {...getFieldA11y(fieldKey, error)}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn('appearance-none pr-10', controlClassName)}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-ink/60"
          aria-hidden="true"
        />
      </div>
    </FormField>
  )
}