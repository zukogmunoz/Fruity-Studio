import type { LegalDocumentProps } from '@/lib/content'

export type { LegalDocumentProps }

/**
 * Props for the LegalDocument component.
 * @interface LegalDocumentPropsComponent
 * @property {LegalDocumentProps} document - The legal document to render (privacy policy or terms).
 * @property {string} backLabel - Label for the back-to-home link.
 * @property {{ title: string; href: string }} sibling - The other legal document, linked at the bottom.
 */
export interface LegalDocumentComponentProps {
  document: LegalDocumentProps
  backLabel: string
  sibling: { title: string; href: string }
}
