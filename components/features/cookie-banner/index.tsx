'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/lib/i18n'
import {
  setCookieConsent,
  useAppDispatch,
  useAppSelector,
  type CookieConsentStatus,
} from '@/lib/store'

const COOKIE_CONSENT_KEY = 'fruity-cookie-consent'

/**
 * Reusable cookie consent banner backed by Redux global state and `localStorage`.
 */
export function CookieBanner() {
  const dispatch = useAppDispatch()
  const status = useAppSelector((state) => state.ui.cookieConsent)
  const { cookies } = useLocale().t
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (saved === 'accepted' || saved === 'rejected') {
      dispatch(setCookieConsent(saved))
    }
    setHydrated(true)
  }, [dispatch])

  const handleChoice = (choice: Exclude<CookieConsentStatus, 'pending'>) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice)
    dispatch(setCookieConsent(choice))
  }

  if (!hydrated || status !== 'pending') return null

  return (
    <aside
      role="dialog"
      aria-label={cookies.label}
      className="fixed bottom-20 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 flex-col gap-3 rounded-2xl border border-ink/15 bg-surface p-4 text-surface-foreground shadow-lg md:bottom-24"
    >
      <p className="text-sm leading-relaxed">{cookies.message}</p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('rejected')}
          className="rounded-full px-4 py-2 text-xs font-semibold uppercase text-surface-foreground/70 transition hover:text-surface-foreground"
        >
          {cookies.reject}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase text-primary-foreground transition hover:brightness-110"
        >
          {cookies.accept}
        </button>
      </div>
    </aside>
  )
}
