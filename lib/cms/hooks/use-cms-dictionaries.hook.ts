'use client'

import { useEffect } from 'react'
import { locales } from '@/lib/content'
import { setDictionary, useAppDispatch, useAppSelector } from '@/lib/store'
import { createContentRepository } from '../create-content-repository'

/**
 * React hook that subscribes to CMS dictionaries for all supported locales
 * and syncs them into the Redux `cms` slice.
 */
export function useCmsDictionaries() {
  const dispatch = useAppDispatch()
  const cmsDictionaries = useAppSelector((state) => state.cms.dictionaries)

  useEffect(() => {
    const repository = createContentRepository()

    const unsubscribers = locales.map((locale) =>
      repository.subscribeToDictionary(locale, (dictionary) => {
        dispatch(setDictionary({ locale, dictionary }))
      }),
    )

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe())
    }
  }, [dispatch])

  return cmsDictionaries
}
