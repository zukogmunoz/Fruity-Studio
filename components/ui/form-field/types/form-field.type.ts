import type { ReactNode } from 'react'

/**
 * Represents the properties for a generic form field wrapper component.
 * @property {string} fieldKey - The unique key identifying the field.
 * @property {string} label - The label text displayed for the field.
 * @property {string} [error] - An optional error message displayed for the field.
 * @property {boolean} [required] - Whether the field is required and should show a required indicator.
 * @property {string} [rowClassName] - Optional class name applied to the field's row wrapper.
 * @property {string} [labelClassName] - Optional class name applied to the field's label.
 * @property {string} [contentClassName] - Optional class name applied to the field's content wrapper.
 * @property {string} [errorClassName] - Optional class name applied to the field's error message.
 * @property {ReactNode} children - The field control(s) rendered inside the wrapper.
 */
export interface FormFieldProps {
  fieldKey: string
  label: string
  error?: string
  required?: boolean
  rowClassName?: string
  labelClassName?: string
  contentClassName?: string
  errorClassName?: string
  children: ReactNode
}