'use client'

import { useLocale } from '@/lib/i18n'
import {
  HERO_LAYOUT_CLASSES,
  HERO_LEFT_COLUMN_CLASSES,
  HERO_MEDIA_WRAPPER_CLASSES,
  HERO_SECTION_CLASSES,
} from './constants'
import { Content, GridMotion, Kicker, Title } from './components'

/**
 * Renders the hero section with a two-column layout:
 * kicker, title, subtitle, and CTAs aligned left; animated GridMotion on the right.
 *
 * @returns {JSX.Element} A section element containing the hero content.
 */
export function Hero() {
  const { hero } = useLocale().t

  return (
    <section className={HERO_SECTION_CLASSES}>
      <div className={HERO_LAYOUT_CLASSES}>
        <div className={HERO_LEFT_COLUMN_CLASSES}>
          <Kicker kicker={hero.kicker} />
          <Title
            titleBefore={hero.titleBefore}
            highlight={hero.highlight}
          />
          <Content
            subtitle={hero.subtitle}
            primaryCta={hero.primaryCta}
            secondaryCta={hero.secondaryCta}
          />
        </div>

        <div className={HERO_MEDIA_WRAPPER_CLASSES}>
          <GridMotion images={hero.images} />
        </div>
      </div>
    </section>
  )
}
