import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Renders a styled textarea element.
 * Accepts all native textarea props, merges any provided className via cn,
 * and forwards the remaining props to the underlying textarea.
 * @param {ComponentProps<'textarea'>} props - The native textarea properties.
 * @param {string} [props.className] - Additional classes merged with the textarea's styling.
 * @returns {JSX.Element} A textarea element.
 */
export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea className={cn(className)} {...props} />
}