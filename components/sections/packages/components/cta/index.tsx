
import { PACKAGES_CONTACT_HREF } from '../../constants'
import { usePackageStyles } from '../../hooks'
import { CtaProps } from './types'
import { Link } from '@/components/ui'

/** * @file index.tsx
 * @description This file contains the implementation of the PackageCta component.
 * @param {CtaProps} props - The props for the PackageCta component.
 * @param {ItemProps} props.pkg - The package item properties.
 * @param {string} props.cta - The text for the call-to-action button.
 * @param {(id: string) => void} props.onSelect - The callback function to handle the selection of a package.
 * @returns {JSX.Element} The rendered PackageCta component.
 */
export function Cta({ pkg, cta, onSelect }: CtaProps) {
  const { cta: ctaClasses } = usePackageStyles(pkg)

  return (
    <Link
      href={PACKAGES_CONTACT_HREF}
      onClick={() => onSelect(pkg.id)}
      className={`rounded-full py-4 text-center font-semibold uppercase transition ${ctaClasses}`}
    >
      {cta}
    </Link>
  )
}