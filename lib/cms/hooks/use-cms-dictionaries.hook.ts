'use client'

import { useEffect, useState } from 'react'
import { dictionaries, locales, type Dictionary, type Locale } from '@/lib/content'
import { createContentRepository } from '../create-content-repository'

/**
 * React hook that subscribes to CMS dictionaries for all supported locales.
 *
 * Initializes state with the bundled static dictionaries and updates it whenever
 * the content repository emits new values for a locale. Subscriptions are cleaned
 * up on unmount.
 *
 * @returns {Record<Locale, Dictionary>} The current dictionary for each locale.
 */
export function useCmsDictionaries() {
  const [cmsDictionaries, setCmsDictionaries] = useState<Record<Locale, Dictionary>>(dictionaries)

  useEffect(() => {
    const repository = createContentRepository()

    const unsubscribers = locales.map((locale) =>
      repository.subscribeToDictionary(locale, (dictionary) => {
        setCmsDictionaries((current) => ({ ...current, [locale]: dictionary }))
      }),
    )

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe())
    }
  }, [])

  return cmsDictionaries
}
