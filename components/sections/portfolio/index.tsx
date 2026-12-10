'use client'

import { SectionHeading } from '@/components/shared/section-heading'
import { Lightbox } from '@/components/overlays/lightbox'
import { PORTFOLIO_FILTERS, PORTFOLIO_SECTION_CLASSES, PORTFOLIO_SECTION_ID } from './constants'
import { usePortfolioState } from './hooks'
import { PortfolioFilterBar, Grid } from './components'

/** * Renders the portfolio section of the website.
 * It includes a heading, filter bar, grid of portfolio items, and a lightbox for viewing individual items.
 * @returns {JSX.Element} A section element containing the portfolio content.
 */
export function Portfolio() {
  const { copy, filter, setFilter, items, active, openLightbox, closeLightbox } =
    usePortfolioState()

  return (
    <section id={PORTFOLIO_SECTION_ID} className={PORTFOLIO_SECTION_CLASSES}>
      <SectionHeading kicker={copy.kicker} title={copy.title} note={copy.note} />

      <PortfolioFilterBar
        filters={PORTFOLIO_FILTERS}
        activeFilter={filter}
        onSelect={setFilter}
        filterLabel={copy.filterLabel}
        allLabel={copy.all}
        categories={copy.categories}
      />

      <Grid
        items={items}
        onItemClick={openLightbox}
        viewLabel={copy.view}
        categories={copy.categories}
        emptyLabel={copy.empty}
      />

      <Lightbox
        item={active}
        onClose={closeLightbox}
        closeLabel={copy.close}
        categoryLabel={active ? copy.categories[active.category] : ''}
        previousLabel={copy.previous}
        nextLabel={copy.next}
      />
    </section>
  )
}