'use client'

import { Input } from '@/components/ui'
import { ADMIN_LOGIN_INPUT_CLASSES } from '../../constants'
import { AdminLoginFieldProps } from './types'

/**
 * Reusable labeled input field for `AdminLogin`, built on the `Input` from `@/components/ui`.
 *
 * Renders a `<label>` wrapping the label text and a required, controlled input,
 * forwarding `type`, `autoComplete`, and `placeholder`.
 *
 * @component
 * @param {AdminLoginFieldProps} props - The component props.
 * @returns {JSX.Element} The rendered labeled input field.
 */
export function AdminLoginField({
  label,
  type,
  autoComplete,
  placeholder,
  value,
  onChange,
}: AdminLoginFieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      <span>{label}</span>
      <Input
        type={type}
        required
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={ADMIN_LOGIN_INPUT_CLASSES}
      />
    </label>
  )
}