'use client'

import { LegalDocument } from '@/components/features/legal'
import { useLocale } from '@/lib/i18n'

/**
 * PrivacyPage component renders the privacy policy page.
 * It uses the LegalDocument component to display the privacy policy content.
 * @returns {JSX.Element} The rendered PrivacyPage component.
 */
export default function TermsPage() {
  const { t } = useLocale()

  return (
    <LegalDocument
      document={t.legal.terms}
      backLabel={t.legal.back}
      sibling={{ title: t.legal.privacy.title, href: '/privacy' }}
    />
  )
}
