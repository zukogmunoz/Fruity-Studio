'use client'

import { useLocale } from '@/lib/i18n'
import { SectionHeading } from '@/components/shared/section-heading'
import { SERVICES_SECTION_ID, SERVICES_LIST_CLASSES } from './constants'
import { ListItem } from './components'

/** * Services component renders a section displaying a list of services.
 * It includes a heading and a list of service items, each represented by a ListItem component.
 *
 * @returns {JSX.Element} The rendered Services component.
 */
export function Services() {
  const { services } = useLocale().t

  return (
    <section id={SERVICES_SECTION_ID} className="px-4 py-20 md:px-6 md:py-20">
      <SectionHeading
        kicker={services.kicker}
        title={services.title}
        note={services.count(services.items.length)}
      />
      <ul className={SERVICES_LIST_CLASSES}>
        {services.items.map((service, i) => (
          <ListItem key={service.id} service={service} index={i} />
        ))}
      </ul>
    </section>
  )
}