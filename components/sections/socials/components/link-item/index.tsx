'use client'

import { ArrowUpRight } from 'lucide-react'
import { getExternalLinkProps } from '../../utils'
import { SOCIAL_ARROW_CLASSES, SOCIAL_ROW_CLASSES } from '../../constants'
import { LinkItemProps } from '../../types'
import { Link } from '@/components/ui'

/**
 * Renders a single social link item.
 *
 * @param {LinkItemProps} props - The props for the social link item.
 * @param {object} props.link - The social link object containing href, label, and handle.
 * @param {string} props.newTabLabel - The label for screen readers indicating the link opens in a new tab.
 * @returns {JSX.Element} The rendered social link item.
 */
export function LinkItem({ link, newTabLabel }: LinkItemProps) {
  return (
    <li>
      <Link href={link.href} {...getExternalLinkProps()} className={SOCIAL_ROW_CLASSES}>
        <span className="font-display text-2xl font-medium uppercase tracking-tight md:text-4xl">
          {link.label}
        </span>
        <span className="flex items-center gap-4">
          <span className="hidden text-ink/60 group-hover:text-primary-foreground sm:inline">
            {link.handle}
          </span>
          <ArrowUpRight className={SOCIAL_ARROW_CLASSES} strokeWidth={1.5} aria-hidden />
        </span>
        <span className="sr-only">{newTabLabel}</span>
      </Link>
    </li>
  )
}