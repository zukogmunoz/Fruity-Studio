'use client'

import { locales } from '@/lib/content'
import { useLocale } from '@/lib/i18n'
import { LANGUAGE_TOGGLE_GROUP_CLASSES } from './constants'
import { getLanguageScreenReaderLabel } from './utils'
import { LanguageButton } from './components'

/** * LanguageToggle component renders a group of buttons for selecting the website's language.
 * It uses the useLocale hook to manage the current language state and provides accessible labels for screen readers.
 *
 * @returns {JSX.Element} The rendered LanguageToggle component.
 */
export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={LANGUAGE_TOGGLE_GROUP_CLASSES}
    >
      {locales.map((code) => (
        <LanguageButton
          key={code}
          code={code}
          isActive={code === locale}
          onSelect={(selectedCode) => {
            if (selectedCode === 'es' || selectedCode === 'en') {
              setLocale(selectedCode)
            }
          }}
          screenReaderLabel={getLanguageScreenReaderLabel(code)}
        />
      ))}
    </div>
  )
}