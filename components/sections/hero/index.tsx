'use client'

import { useLocale } from '@/lib/i18n'
import {
  HERO_CONTENT_GRID_CLASSES,
  HERO_SECTION_CLASSES,
  HERO_TITLE_WRAPPER_CLASSES,
} from './constants'
import { Content, Kicker, Title } from './components'

/** * Renders the hero section of the webpage, including the title, kicker, content, and image grid.
 *
 * @returns {JSX.Element} - A section element containing the hero content.
 */
export function Hero() {
  const { hero } = useLocale().t

  return (
    <section className={HERO_SECTION_CLASSES}>
      <div className={HERO_TITLE_WRAPPER_CLASSES}>
        <Title
          titleBefore={hero.titleBefore}
          highlight={hero.highlight}
        />
      </div>

      <div className={HERO_CONTENT_GRID_CLASSES}>
        <Kicker kicker={hero.kicker} />
        <Content
          subtitle={hero.subtitle}
          primaryCta={hero.primaryCta}
          secondaryCta={hero.secondaryCta}
        />
      </div>
    </section>
  )
}