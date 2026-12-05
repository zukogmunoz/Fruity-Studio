'use client'

import { useLocale } from '@/lib/i18n'
import { FadeUp } from '@/components/shared/fade-up'
import {
  CONTACT_LAYOUT_CLASSES,
  CONTACT_SECTION_CLASSES,
  CONTACT_SECTION_ID,
  CONTACT_TITLE_CLASSES,
} from './constants'
import { useForm } from './hooks'
import {
  Form,
  InfoPanel,
} from './components'
import { Heading, Toast } from '@/components/ui'
import { useToast } from '@/components/ui/toast/hooks'

/**
 * Renders the contact section, including the title, info panel, and contact form.
 * Pulls localized copy from the current locale, wires the form hook for state,
 * validation, and submission, and shows a toast notification when the form is
 * submitted successfully.
 * @returns {JSX.Element} The contact section element.
 */
export function Contact() {
  const { t } = useLocale()
  const c = t.contact

  const { form, errors, submitting, selectedPackage, update, handleSubmit } =
    useForm(c.errors)
  const { visible: toast, showToast } = useToast()

  /**
   * Handles the form submit event.
   * Delegates to the form hook's handleSubmit and, if it succeeds,
   * triggers the success toast.
   * @param {React.FormEvent<HTMLFormElement>} e - The form submission event.
   * @returns {Promise<void>} Resolves once submission handling completes.
   */
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const ok = await handleSubmit(e)
    if (ok) showToast()
  }

  return (
    <section id={CONTACT_SECTION_ID} className={CONTACT_SECTION_CLASSES}>
      <FadeUp>
        <Heading as="h2" className={CONTACT_TITLE_CLASSES}>{c.title}</Heading>
      </FadeUp>

      <div className={CONTACT_LAYOUT_CLASSES}>
        <FadeUp>
          <InfoPanel copy={c} />
        </FadeUp>

        <FadeUp delay={0.1}>
          <Form
            copy={c}
            services={t.services.items}
            packages={[
              ...t.packages.items,
              ...t['web-development-packages'].items,
            ]}
            form={form}
            errors={errors}
            selectedPackage={selectedPackage}
            submitting={submitting}
            onUpdate={update}
            onSubmit={onSubmit}
          />
        </FadeUp>
      </div>

      <Toast visible={toast} message={c.success} />
    </section>
  )
}