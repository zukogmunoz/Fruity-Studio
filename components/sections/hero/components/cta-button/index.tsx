import type { CtaButtonProps } from './types'
import { Link } from '@/components/ui'
import { getCtaClasses } from '../../util'

/** * Renders a call-to-action button component for the hero section.
 *
 * @param {CtaButtonProps} props - The properties for the call-to-action button.
 * @param {string} props.href - The URL that the button links to when clicked.
 * @param {string} props.label - The text displayed on the button.
 * @param {'primary' | 'secondary'} props.variant - The style variant of the button, either 'primary' or 'secondary'.
 * @returns {JSX.Element} - An anchor element styled as a button with the specified properties.
 */
export function CtaButton({ href, label, variant }: CtaButtonProps) {
  return (
    <Link href={href} className={getCtaClasses(variant)}>
      {label}
    </Link>
  )
}