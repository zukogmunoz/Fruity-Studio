import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Renders a styled select element.
 * Accepts all native select props, merges any provided className via cn,
 * and forwards the remaining props to the underlying select.
 * @param {ComponentProps<'select'>} props - The native select properties.
 * @param {string} [props.className] - Additional classes merged with the select's styling.
 * @returns {JSX.Element} A select element.
 */
export function Select({ className, ...props }: ComponentProps<'select'>) {
  return <select className={cn(className)} {...props} />
}