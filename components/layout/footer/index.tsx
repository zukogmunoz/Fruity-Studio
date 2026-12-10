'use client'

import { useLocale } from '@/lib/i18n'
import {
  FOOTER_BRAND_NAME,
  FOOTER_CLASSES,
  FOOTER_COLUMNS_CLASSES,
  FOOTER_COPYRIGHT,
  FOOTER_INNER_CLASSES,
  FOOTER_LINK_CLASSES,
  FOOTER_TEXT_CLASSES,
} from './constants'
import {
  Brand,
  Column,
  Nav,
  Socials,
} from './components'
import { Link } from '@/components/ui'

/**
 * Renders the site footer.
 * Pulls localized copy from the current locale and lays out three columns:
 * a "where" column with the location and a mailto email link, a navigation
 * column with the site links, and a social links column. The brand name and
 * copyright are rendered below the columns.
 * @returns {JSX.Element} The footer element.
 */
export function Footer() {
  const { t } = useLocale()

  return (
    <footer className={FOOTER_CLASSES}>
      <div className={FOOTER_INNER_CLASSES}>
        <div className={FOOTER_COLUMNS_CLASSES}>
          <Column title={t.footer.where}>
            <p className={FOOTER_TEXT_CLASSES}>{t.contact.location}</p>
            <Link
              href={`mailto:${t.contactInfo.email}`}
              className={`mt-1 block ${FOOTER_LINK_CLASSES}`}
            >
              {t.contactInfo.email}
            </Link>
          </Column>

          <Nav label={t.footer.sections} links={t.nav.links} />

          <Socials label={t.footer.socials} socials={t.socials.links} />
        </div>

        <nav aria-label="Legal" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href="/privacy" className={FOOTER_LINK_CLASSES}>
            {t.footer.privacy}
          </Link>
          <Link href="/terms" className={FOOTER_LINK_CLASSES}>
            {t.footer.terms}
          </Link>
        </nav>

        <Brand name={FOOTER_BRAND_NAME} copyright={FOOTER_COPYRIGHT} />
      </div>
    </footer>
  )
}