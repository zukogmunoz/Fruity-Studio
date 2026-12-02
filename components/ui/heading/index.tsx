import type { ElementType } from 'react'
import { cn } from '@/lib/utils'
import type { HeadingProps } from './types'

/**
 * Heading component renders a semantic heading element with a configurable tag.
 *
 * By default it renders an `h2`, but the rendered element can be overridden via `as`
 * (e.g., `'h1'`, `'h3'`, or any other `ElementType`) while forwarding all native props.
 *
 * @component
 * @template TElement - The element type to render. Defaults to `'h2'`.
 * @param {HeadingProps<TElement>} props - The component props.
 * @returns {JSX.Element} The rendered heading element.
 */
export function Heading<TElement extends ElementType = 'h2'>({
  as,
  className,
  children,
  ...props
}: HeadingProps<TElement>) {
  const Component = as ?? 'h2'
  return (
    <Component className={cn(className)} {...props}>
      {children}
    </Component>
  )
}
