
import { FOOTER_HEADING_CLASSES, FOOTER_HEADING_DOT_CLASSES } from '../../constants/footer.constant'
import type { HeadingProps } from './types'
import { Heading as UiHeading } from '@/components/ui'

/**
 * Renders a footer column heading with a decorative dot.
 * The dot is hidden from assistive technology via `aria-hidden`.
 * @param {FooterHeadingProps} props - The properties for the footer heading component.
 * @param {React.ReactNode} props.children - The content rendered inside the heading.
 * @returns {JSX.Element} An h3 element with a decorative dot and the provided content.
 */
export function Heading({ children }: HeadingProps) {
  return (
    <UiHeading as="h3" className={FOOTER_HEADING_CLASSES}>
      <span className={FOOTER_HEADING_DOT_CLASSES} aria-hidden />
      {children}
    </UiHeading>
  )
}