import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * Skeleton component renders a pulsing placeholder block used while content
 * is loading (route transitions, admin inbox fetch, media).
 *
 * @component
 * @param {ComponentProps<'div'>} props - The native div properties.
 * @param {string} [props.className] - Additional classes merged with the placeholder styling.
 * @returns {JSX.Element} An aria-hidden placeholder div.
 */
export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={cn('animate-pulse rounded-md bg-ink/10 motion-reduce:animate-none', className)}
      {...props}
    />
  )
}
