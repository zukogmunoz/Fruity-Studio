import { cn } from '@/lib/utils'
import {
  FORM_FIELD_DEFAULT_REQUIRED,
  FORM_FIELD_REQUIRED_SUFFIX,
} from './constants'
import type { FormFieldProps } from './types'
import { getFormFieldErrorId } from './utils'

/**
 * Renders a generic form field wrapper with a label, optional required indicator,
 * the field control(s), and an optional error message.
 * The error message id is derived from the field key via getFormFieldErrorId so
 * it can be referenced by the control's aria-describedby.
 * @param {FormFieldProps} props - The properties for the form field component.
 * @param {string} props.fieldKey - The unique key identifying the field, used as the label's htmlFor.
 * @param {string} props.label - The label text displayed for the field.
 * @param {string} [props.error] - An optional error message displayed below the control.
 * @param {boolean} [props.required] - Whether to show the required indicator; defaults to FORM_FIELD_DEFAULT_REQUIRED.
 * @param {string} [props.rowClassName] - Optional class name applied to the row wrapper.
 * @param {string} [props.labelClassName] - Optional class name applied to the label.
 * @param {string} [props.contentClassName] - Optional class name applied to the content wrapper.
 * @param {string} [props.errorClassName] - Optional class name applied to the error message.
 * @param {ReactNode} props.children - The field control(s) rendered inside the content wrapper.
 * @returns {JSX.Element} A labeled form field wrapper with optional error message.
 */
export function FormField({
  fieldKey,
  label,
  error,
  required = FORM_FIELD_DEFAULT_REQUIRED,
  rowClassName,
  labelClassName,
  contentClassName,
  errorClassName,
  children,
}: FormFieldProps) {
  return (
    <div className={rowClassName}>
      <label htmlFor={fieldKey} className={cn(labelClassName)}>
        {label}
        {required ? FORM_FIELD_REQUIRED_SUFFIX : ''}
      </label>
      <div className={contentClassName}>
        {children}
        {error && (
          <p id={getFormFieldErrorId(fieldKey)} className={errorClassName}>
            {error}
          </p>
        )}
      </div>
    </div>
  )
}