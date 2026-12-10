export const LIGHTBOX_OVERLAY_CLASSES =
  'fixed inset-0 z-[60] flex items-center justify-center bg-surface/95 p-4'

export const LIGHTBOX_CLOSE_BUTTON_CLASSES =
  'absolute top-4 right-4 flex size-12 items-center justify-center rounded-full bg-paper text-ink transition hover:bg-primary hover:text-primary-foreground'

export const LIGHTBOX_FIGURE_CLASSES = 'w-full max-w-4xl'

export const LIGHTBOX_CAROUSEL_CLASSES =
  'relative flex items-center justify-center'

/** Fixed-frame slide box: keeps the carousel size stable while a photo loads. */
export const LIGHTBOX_SLIDE_BOX_CLASSES = 'relative w-full overflow-hidden'

export const LIGHTBOX_IMAGE_CLASSES =
  'absolute inset-0 h-full w-full object-contain transition-opacity duration-300'

export const LIGHTBOX_IMAGE_LOADING_CLASSES = 'opacity-0'

export const LIGHTBOX_IMAGE_LOADED_CLASSES = 'opacity-100'

export const LIGHTBOX_SLIDE_LOADING_CLASSES =
  'absolute inset-0 flex items-center justify-center'

export const LIGHTBOX_NAV_BUTTON_CLASSES =
  'absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink shadow-md transition hover:bg-primary hover:text-primary-foreground'

export const LIGHTBOX_PREV_BUTTON_CLASSES = `${LIGHTBOX_NAV_BUTTON_CLASSES} left-3`

export const LIGHTBOX_NEXT_BUTTON_CLASSES = `${LIGHTBOX_NAV_BUTTON_CLASSES} right-3`

export const LIGHTBOX_COUNTER_CLASSES =
  'absolute top-3 left-3 z-10 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-paper'

export const LIGHTBOX_DOTS_CLASSES =
  'absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5'

export const LIGHTBOX_DOT_CLASSES = 'size-2 rounded-full transition'

export const LIGHTBOX_DOT_ACTIVE_CLASSES = 'scale-125 bg-paper'

export const LIGHTBOX_DOT_INACTIVE_CLASSES = 'bg-paper/50 hover:bg-paper/80'

export const LIGHTBOX_DESCRIPTION_CLASSES =
  'max-w-2xl pt-3 text-sm leading-relaxed text-surface-foreground/70 md:text-base'

export const LIGHTBOX_CAPTION_CLASSES =
  'flex flex-wrap items-center justify-between gap-2 pt-4 text-surface-foreground'

export const LIGHTBOX_CAPTION_TITLE_CLASSES =
  'font-display text-2xl font-medium uppercase tracking-tight'

export const LIGHTBOX_CAPTION_BADGE_CLASSES =
  'rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-primary-foreground'

export const LIGHTBOX_FIGURE_TRANSITION = { duration: 0.35 }

export const LIGHTBOX_SLIDE_TRANSITION = { duration: 0.25 }

/** Horizontal travel (px) the incoming/outgoing slides animate through. */
export const LIGHTBOX_SLIDE_OFFSET_PX = 40

/** Touch delta (px) beyond which a swipe navigates the carousel. */
export const LIGHTBOX_SWIPE_THRESHOLD_PX = 40

/** Slide frame fallback when the cover dimensions are unknown. */
export const LIGHTBOX_SLIDE_FALLBACK_ASPECT_RATIO = '4 / 3'

/** Tallest the slide frame (and therefore the photo) may grow. */
export const LIGHTBOX_SLIDE_MAX_HEIGHT = '68vh'