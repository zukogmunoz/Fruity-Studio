import type { Filter } from '../types'

export const PORTFOLIO_SECTION_ID = 'portfolio'

export const PORTFOLIO_FILTERS: Filter[] = [
  'all',
  'flyers',
  'web',
  'foto',
  'video',
  'identidad',
]

export const PORTFOLIO_SECTION_CLASSES = 'px-4 py-14 md:px-6 md:py-20'

export const PORTFOLIO_FILTER_BAR_CLASSES =
  'mb-10 flex flex-wrap gap-2'

export const PORTFOLIO_FILTER_BUTTON_BASE_CLASSES =
  'rounded-full px-5 py-2 text-sm font-semibold uppercase transition'

export const PORTFOLIO_FILTER_BUTTON_ACTIVE_CLASSES = 'bg-primary text-primary-foreground'
export const PORTFOLIO_FILTER_BUTTON_INACTIVE_CLASSES = 'bg-mist text-ink hover:bg-primary hover:text-primary-foreground'

export const PORTFOLIO_EMPTY_CLASSES =
  'rounded-3xl border border-ink/15 p-8 text-center text-sm text-ink/60'

export const PORTFOLIO_GRID_CLASSES =
  'columns-1 gap-2 sm:columns-2 lg:columns-3'

export const PORTFOLIO_GRID_ITEM_CLASSES = 'mb-2 break-inside-avoid'

export const PORTFOLIO_CARD_BUTTON_CLASSES =
  'group relative block w-full overflow-hidden bg-mist text-left'

export const PORTFOLIO_CARD_IMAGE_CLASSES =
  'block h-auto w-full transition duration-700 group-hover:scale-105'

export const PORTFOLIO_CARD_OVERLAY_CLASSES =
  'absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-surface/80 to-transparent p-5 text-surface-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100'

export const PORTFOLIO_CARD_TITLE_CLASSES =
  'font-display text-2xl font-medium uppercase leading-none tracking-tight'

export const PORTFOLIO_CARD_BADGE_CLASSES =
  'shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-primary-foreground'

export const PORTFOLIO_ITEM_ANIMATION = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3 },
} as const