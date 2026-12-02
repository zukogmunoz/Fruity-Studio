'use client'

import { motion } from 'framer-motion'
import {
  HERO_CONTENT_ANIMATION,
  HERO_CONTENT_COLUMN_CLASSES,
  HERO_SUBTITLE_CLASSES,
} from '../../constants'
import { ContentProps } from './types'
import { CtaGroup } from '../cta-group'

/** * Renders the content section of the hero component, including a subtitle and a group of call-to-action buttons.
 *
 * @param {ContentProps} props - The properties for the hero content component.
 * @param {string} props.subtitle - The subtitle text to be displayed in the hero section.
 * @param {string} props.primaryCta - The label for the primary call-to-action button.
 * @param {string} props.secondaryCta - The label for the secondary call-to-action button.
 * @returns {JSX.Element} - A motion div element containing the subtitle and call-to-action buttons.
 */
export function Content({
  subtitle,
  primaryCta,
  secondaryCta,
}: ContentProps) {
  return (
    <motion.div
      {...HERO_CONTENT_ANIMATION}
      className={HERO_CONTENT_COLUMN_CLASSES}
    >
      <p className={HERO_SUBTITLE_CLASSES}>{subtitle}</p>
      <CtaGroup
        primaryLabel={primaryCta}
        secondaryLabel={secondaryCta}
      />
    </motion.div>
  )
}