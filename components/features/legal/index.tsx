'use client'

import { Link } from '@/components/ui'
import {
  LEGAL_BACK_LINK_CLASSES,
  LEGAL_HEADING_CLASSES,
  LEGAL_INTRO_CLASSES,
  LEGAL_PAGE_CLASSES,
  LEGAL_PARAGRAPH_CLASSES,
  LEGAL_SECTION_CLASSES,
  LEGAL_SIBLING_CLASSES,
  LEGAL_TITLE_CLASSES,
  LEGAL_UPDATED_CLASSES,
} from './constants/legal.constant'
import type { LegalDocumentComponentProps } from './types/legal-document.type'

/**
 * LegalDocument renders a standalone legal page (privacy policy or terms of
 * use) from its dictionary document: title, update date, intro, and headed
 * sections, with a back-to-home link and a cross-link to the sibling legal
 * document.
 *
 * @component
 * @param {LegalDocumentComponentProps} props - Props for the LegalDocument component.
 * @property {LegalDocumentProps} props.document - The legal document to render.
 * @property {string} props.backLabel - Label for the back-to-home link.
 * @property {{ title: string; href: string }} props.sibling - The other legal document, linked at the bottom.
 * @returns {JSX.Element} The rendered legal document page.
 */
export function LegalDocument({ document, backLabel, sibling }: LegalDocumentComponentProps) {
  return (
    <main className={LEGAL_PAGE_CLASSES}>
      <h1 className={LEGAL_TITLE_CLASSES}>{document.title}</h1>
      <p className={LEGAL_UPDATED_CLASSES}>{document.updatedAt}</p>
      <p className={LEGAL_INTRO_CLASSES}>{document.intro}</p>

      {document.sections.map((section) => (
        <section key={section.heading} className={LEGAL_SECTION_CLASSES}>
          <h2 className={LEGAL_HEADING_CLASSES}>{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className={LEGAL_PARAGRAPH_CLASSES}>
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <Link href={sibling.href} className={LEGAL_SIBLING_CLASSES}>
        {sibling.title}
      </Link>
      <Link href="/" className={LEGAL_BACK_LINK_CLASSES}>
        ← {backLabel}
      </Link>
    </main>
  )
}
