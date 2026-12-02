import { useMemo } from 'react'
import type { ItemProps } from '../types'
import {
  getCtaClasses,
  getCheckClass,
  getMutedTextClass,
  getPricePeriodClass,
  getSurfaceClasses,
} from '../utils'

export function usePackageStyles(pkg: ItemProps) {
  const featured = Boolean(pkg.featured)

  return useMemo(
    () => ({
      featured,
      surface: getSurfaceClasses(featured),
      muted: getMutedTextClass(featured),
      period: getPricePeriodClass(featured),
      check: getCheckClass(featured),
      cta: getCtaClasses(featured),
    }),
    [featured],
  )
}