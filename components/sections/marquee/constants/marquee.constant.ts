/** Contenedor exterior (fondo oscuro + overflow) */
export const MARQUEE_WRAPPER_CLASSES =
  'mt-20 overflow-hidden bg-surface py-6 text-surface-foreground md:mt-20 md:py-8'

/** Track animado (ancho máximo + flex) */
export const MARQUEE_TRACK_CLASSES = 'flex w-max'

/** Grupo de palabras */
export const MARQUEE_GROUP_CLASSES = 'flex shrink-0 items-center'

/** Cada ítem (palabra + dot) */
export const MARQUEE_ITEM_CLASSES =
  'flex items-center font-display text-5xl font-medium uppercase tracking-tight md:text-7xl'

export const MARQUEE_WORD_CLASSES = 'px-6 md:px-10'

export const MARQUEE_DOT_CLASSES = 'size-3 rounded-full bg-marquee-dot md:size-4'

/** Animación del track */
export const MARQUEE_KEYFRAMES = { x: ['0%', '-50%'] } as const

export const MARQUEE_TRANSITION = {
  duration: 26,
  ease: 'linear',
  repeat: Infinity,
} as const