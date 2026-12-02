import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Renders a styled input element.
 * Accepts all native input props, merges any provided className via cn,
 * and forwards the remaining props to the underlying input.
 * @param {ComponentProps<'input'>} props - The native input properties.
 * @param {string} [props.className] - Additional classes merged with the input's styling.
 * @returns {JSX.Element} An input element.
 */
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(className)} {...props} />
}