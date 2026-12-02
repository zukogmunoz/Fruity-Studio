'use client'

import { useLocale } from '@/lib/i18n'
import type { LocaleProps } from '../types'

/**
 * @file use-socials.hook.ts
 * @description This file defines the useSocials hook used in the project.
 * @returns {LocaleProps} The socials object from the locale.
 */
export function useSocials() {
  const { socials } = useLocale().t as { socials: LocaleProps }
  return socials
}