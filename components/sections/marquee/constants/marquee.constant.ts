/**
 * Outer container classes (dark background + overflow).
 * @type {string}
 */
export const MARQUEE_WRAPPER_CLASSES =
  'mt-13 overflow-hidden bg-surface py-6 text-surface-foreground md:mt-13 md:py-8'

/**
 * Animated track classes (max width + flex).
 * @type {string}
 */
export const MARQUEE_TRACK_CLASSES = 'flex w-max'

/**
 * Word group classes.
 * @type {string}
 */
export const MARQUEE_GROUP_CLASSES = 'flex shrink-0 items-center'

/**
 * Item classes (word + dot).
 * @type {string}
 */
export const MARQUEE_ITEM_CLASSES =
  'flex items-center font-display text-5xl font-medium uppercase tracking-tight md:text-7xl'

/**
 * Word text classes.
 * @type {string}
 */
export const MARQUEE_WORD_CLASSES = 'px-6 md:px-10'

/**
 * Separator dot classes.
 * @type {string}
 */
export const MARQUEE_DOT_CLASSES = 'size-3 rounded-full bg-marquee-dot md:size-4'

/**
 * Keyframes for the track animation (translates from 0% to -50% for a seamless loop).
 * @type {{ readonly x: readonly ['0%', '-50%'] }}
 */
export const MARQUEE_KEYFRAMES = { x: ['0%', '-50%'] } as const

/**
 * Transition configuration for the track animation.
 * @type {{ readonly duration: number; readonly ease: 'linear'; readonly repeat: number }}
 */
export const MARQUEE_TRANSITION = {
  duration: 26,
  ease: 'linear',
  repeat: Infinity,
} as const