import { PACKAGE_FEATURED_BADGE_CLASSES } from "../../constants"
import { HeaderProps } from "./types"
import { Heading } from '@/components/ui'

/** * @file index.tsx
 * @description This file contains the implementation of the PackageHeader component.
 * @param {HeaderProps} props - The props for the PackageHeader component.
 * @param {ItemProps} props.pkg - The package item properties.
 * @param {string} props.featuredBadge - The text for the featured badge.
 * @returns {JSX.Element} The rendered PackageHeader component.
 */
export function Header({ pkg, featuredBadge }: HeaderProps) {
  const featured = Boolean(pkg.featured)

  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <Heading
          as="h3"
          className="font-display text-3xl font-medium uppercase tracking-tight"
        >
          {pkg.name}
        </Heading>
        <p className={`mt-2 ${featured ? 'text-surface-foreground/70' : 'text-ink/60'}`}>
          {pkg.tagline}
        </p>
      </div>
      {featured && (
        <span className={PACKAGE_FEATURED_BADGE_CLASSES}>{featuredBadge}</span>
      )}
    </div>
  )
}