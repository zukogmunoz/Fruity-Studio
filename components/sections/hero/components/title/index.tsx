'use client'

import { motion } from 'framer-motion'
import {
  HERO_HIGHLIGHT_CLASSES,
  HERO_TITLE_ANIMATION,
  HERO_TITLE_CLASSES,
} from '../../constants'
import type { TitleProps } from './types'
import { Heading } from '@/components/ui'

/** * Renders the title component for the hero section, with a highlighted portion of text.
 *
 * @param {TitleProps} props - The properties for the hero title component.
 * @param {string} props.titleBefore - The text to be displayed before the highlighted portion of the title.
 * @param {string} props.highlight - The text to be highlighted in the title.
 * @returns {JSX.Element} - A motion h1 element containing the title with a highlighted portion.
 */
export function Title({ titleBefore, highlight }: TitleProps) {
  return (
    <Heading
      as={motion.h1}
      {...HERO_TITLE_ANIMATION}
      className={HERO_TITLE_CLASSES}
    >
      {titleBefore}{' '}
      <span className={HERO_HIGHLIGHT_CLASSES}>{highlight}</span>
    </Heading>
  )
}