import type { PackageCategory } from '../types'

export const PACKAGES_SECTION_ID = 'paquetes'
export const PACKAGES_CONTACT_HREF = '#contacto'

export const PACKAGE_CATEGORIES: readonly PackageCategory[] = ['redes', 'software']

export const PACKAGES_TAB_BAR_CLASSES = 'mb-10 flex flex-wrap gap-2'

export const PACKAGES_TAB_BUTTON_BASE_CLASSES =
  'rounded-full px-5 py-2 text-sm font-semibold uppercase transition'

export const PACKAGES_TAB_BUTTON_ACTIVE_CLASSES = 'bg-primary text-primary-foreground'
export const PACKAGES_TAB_BUTTON_INACTIVE_CLASSES =
  'bg-mist text-ink hover:bg-primary hover:text-primary-foreground'

export const PACKAGE_FEATURED_BADGE_CLASSES =
  'shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-primary-foreground'

export const PACKAGE_CHECK_ICON_SIZE = 4
export const PACKAGE_CHECK_ICON_STROKE = 3