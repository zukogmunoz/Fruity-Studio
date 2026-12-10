'use client'

import { useLocale } from '@/lib/i18n'
import ModelViewer from '@/components/animated/ModelViewer'
import {
  HERO_LAYOUT_CLASSES,
  HERO_LEFT_COLUMN_CLASSES,
  HERO_MEDIA_WRAPPER_CLASSES,
  HERO_MODEL_URL,
  HERO_SECTION_CLASSES,
} from './constants'
import { Content, Kicker, Title } from './components'

/**
 * Renders the hero section with a two-column layout:
 * kicker, title, subtitle, and CTAs aligned left; interactive 3D logo on the right.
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
          <ModelViewer
            url={HERO_MODEL_URL}
            width="100%"
            height="100%"
            environment="studio"
            autoRotate={false}
            environmentIntensity={1}
            exposure={1}
            intro="rise"
            autoRotateSpeed={0.4}
            autoRotateDelay={2}
            dragRotate={false}
            turntable={false}
            zoom
            hoverTilt={0.15}
            float={0.3}
            shadow
            shadowOpacity={0.45}
            fit={1.05}
            offsetX={-0.15}
            offsetY={0}
            startAngle={-35}
            tilt={12}
            resetOnDoubleClick
          />
        </div>
      </div>
    </section>
  )
}
