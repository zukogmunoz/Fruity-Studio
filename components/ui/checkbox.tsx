import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Renders a styled checkbox input (accented with the electric primary).
 * Accepts all native input props, merges any provided className via cn,
 * and always forces `type="checkbox"`.
 * @param {ComponentProps<'input'>} props - The native input properties.
 * @param {string} [props.className] - Additional classes merged with the checkbox's styling.
 * @returns {JSX.Element} A checkbox input element.
 */
export function Checkbox({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      {...props}
      type="checkbox"
      className={cn(
        'size-4 shrink-0 cursor-pointer accent-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
    />
  )
}
