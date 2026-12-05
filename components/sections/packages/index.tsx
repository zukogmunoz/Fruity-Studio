'use client'

import { SectionHeading } from '@/components/shared/section-heading'
import { PACKAGE_CATEGORIES, PACKAGES_SECTION_ID } from './constants'
import { Card, CategoryTabs } from './components'
import { usePackagesState } from './hooks'
import { FadeUp } from '@/components/shared/fade-up'
import { usePackageSelection } from '@/components/features/package-selection/hooks'

/** * Renders the Packages section of the website, including category tabs and package cards.
 *
 * @returns {JSX.Element} The rendered Packages section.
 */
export function Packages() {
  const { setSelectedPackage } = usePackageSelection()
  const { category, setCategory, title, activeGroup, categoryLabels, groupLabel } =
    usePackagesState()

  return (
    <section id={PACKAGES_SECTION_ID} className="px-4 py-7 md:px-6 md:py-10">
      <SectionHeading
        kicker={activeGroup.kicker}
        title={title}
        note={activeGroup.note}
      />

      <CategoryTabs
        categories={PACKAGE_CATEGORIES}
        activeCategory={category}
        labels={categoryLabels}
        groupLabel={groupLabel}
        onSelect={setCategory}
      />

      <div className="grid gap-2 md:grid-cols-3">
        {activeGroup.items.map((pkg, i) => (
          <FadeUp key={pkg.id} delay={i * 0.08}>
            <Card
              pkg={pkg}
              featuredBadge={activeGroup.featuredBadge}
              cta={activeGroup.cta}
              onSelect={setSelectedPackage}
            />
          </FadeUp>
        ))}
      </div>
    </section>
  )
}