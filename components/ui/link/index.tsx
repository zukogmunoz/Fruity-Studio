import type { LinkProps } from './types'
import { cn } from '@/lib/utils'

/**
 * Link component renders an anchor element with optional custom class names.
 *
 * It forwards all native anchor props and merges `className` via `cn`.
 *
 * @component
 * @param {LinkProps} props - The component props.
 * @returns {JSX.Element} The rendered anchor element.
 */
export function Link({ className, children, ...props }: LinkProps) {
  return (
    <a className={cn('active:opacity-70', className)} {...props}>
      {children}
    </a>
  )
}
