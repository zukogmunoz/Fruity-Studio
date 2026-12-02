'use client'

import { useLocale } from '@/lib/i18n'
import { SectionHeading } from '@/components/shared/section-heading'
import { PACKAGES_SECTION_ID } from './constants'
import { Card } from './components'
import { FadeUp } from '@/components/shared/fade-up'
import { usePackageSelection } from '@/components/features/package-selection/hooks'

/** * Renders the Packages section of the website, including package cards.
 *
 * @returns {JSX.Element} The rendered Packages section.
 */
export function Packages() {
  const { setSelectedPackage } = usePackageSelection()
  const { packages } = useLocale().t

  return (
    <section id={PACKAGES_SECTION_ID} className="px-4 py-7 md:px-6 md:py-10">
      <SectionHeading
        kicker={packages.kicker}
        title={packages.title}
        note={packages.note}
      />
      <div className="grid gap-2 md:grid-cols-3">
        {packages.items.map((pkg, i) => (
          <FadeUp key={pkg.id} delay={i * 0.08}>
            <Card
              pkg={pkg}
              featuredBadge={packages.featuredBadge}
              cta={packages.cta}
              onSelect={setSelectedPackage}
            />
          </FadeUp>
        ))}
      </div>
    </section>
  )
}