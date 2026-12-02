/** Easing compartido (mismo cubic-bezier que en el resto del sitio) */
export const HERO_EASE = [0.22, 1, 0.36, 1] as const

/** Título */
export const HERO_TITLE_CLASSES =
  'font-display text-[clamp(3.25rem,10.5vw,10rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em] text-balance'

export const HERO_HIGHLIGHT_CLASSES = 'bg-lime px-[0.08em] text-lime-foreground'

export const HERO_TITLE_ANIMATION = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: HERO_EASE },
} as const

/** Layout */
export const HERO_SECTION_CLASSES = 'pt-28 md:pt-32'
export const HERO_TITLE_WRAPPER_CLASSES = 'px-4 md:px-6'

export const HERO_CONTENT_GRID_CLASSES =
  'mt-14 grid gap-8 border-t border-ink/15 px-4 pt-8 md:mt-20 md:grid-cols-[1fr_2fr] md:px-6'

export const HERO_CONTENT_COLUMN_CLASSES = 'flex flex-col gap-8'

export const HERO_CONTENT_ANIMATION = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.3, duration: 0.6 },
} as const

/** Kicker */
export const HERO_KICKER_CLASSES =
  'flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em]'

export const HERO_KICKER_DOT_CLASSES = 'size-3 rounded-full bg-ink'

/** Subtitle */
export const HERO_SUBTITLE_CLASSES =
  'max-w-xl text-xl leading-relaxed md:text-2xl'

/** CTAs */
export const HERO_CTA_GROUP_CLASSES = 'flex flex-wrap gap-3'

export const HERO_CTA_BUTTON_BASE_CLASSES =
  'rounded-full px-8 py-4 font-semibold uppercase transition'

export const HERO_CTA_VARIANTS = {
  primary: 'bg-ink text-paper hover:bg-lime hover:text-lime-foreground',
  secondary: 'bg-mist hover:bg-ink hover:text-paper',
} as const

export const HERO_CTA_HREFS = {
  primary: '#paquetes',
  secondary: '#portfolio',
} as const

export const HERO_IMAGE_WRAPPER_CLASSES =
  'relative aspect-[6/7] overflow-hidden bg-mist'

export const HERO_IMAGE_CLASSES =
  'size-full object-cover grayscale transition duration-700 hover:scale-105 hover:grayscale-0'

export const HERO_IMAGE_STAGGER_BASE_DELAY = 0.3
export const HERO_IMAGE_STAGGER_STEP = 0.08
export const HERO_IMAGE_ANIMATION_DURATION = 0.7