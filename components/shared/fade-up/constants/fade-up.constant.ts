export const FADE_UP_OFFSET = 32

export const FADE_UP_DURATION = 0.6

export const FADE_UP_EASE = [0.22, 1, 0.36, 1] as const

export const FADE_UP_VIEWPORT = { once: true, margin: '-60px' } as const

export const FADE_UP_INITIAL = { opacity: 0, y: FADE_UP_OFFSET } as const
export const FADE_UP_ANIMATE = { opacity: 1, y: 0 } as const
