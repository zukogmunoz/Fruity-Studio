'use client'

import { motion } from 'framer-motion'
import {
  HERO_TITLE_ANIMATION,
  HERO_TITLE_CLASSES,
} from '../../constants'
import { useRotatingHighlight } from './hooks'
import type { TitleProps } from './types'
import { Heading, SelectionHighlight } from '@/components/ui'

/**
 * Renders the title component for the hero section, cycling through one or more
 * highlighted phrases with an animated reveal.
 *
 * @param {TitleProps} props - The properties for the hero title component.
 * @returns {JSX.Element} A motion h1 element containing the title and cycling highlight.
 */
export function Title({ titleBefore, highlight }: TitleProps) {
  const currentWord = useRotatingHighlight(highlight)

  return (
    <Heading
      as={motion.h1}
      {...HERO_TITLE_ANIMATION}
      className={HERO_TITLE_CLASSES}
    >
      {titleBefore}{' '}
      {/* El texto destacado se anima e intercala con efecto Text Scramble */}
      <SelectionHighlight delay={0.1} duration={0.45}>
        {currentWord}
      </SelectionHighlight>
    </Heading>
  )
}
