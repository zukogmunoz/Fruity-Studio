import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

/**
 * HeadingProps type defines the props for the Heading component, generic over the rendered element.
 * @template TElement - The element type to render. Defaults to 'h2'.
 * @property {TElement} [as] - The element type to render as (e.g., 'h1', 'h3').
 * @property {ReactNode} children - The heading content.
 */
export type HeadingProps<TElement extends ElementType = 'h2'> =
  ComponentPropsWithoutRef<TElement> & {
    as?: TElement
    children: ReactNode
  }
