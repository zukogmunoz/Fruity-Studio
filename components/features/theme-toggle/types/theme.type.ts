import type { THEME_VALUES } from '../constants'

/**
 * Represents the possible theme values, derived from the `THEME_VALUES` constant.
 */
export type Theme = (typeof THEME_VALUES)[keyof typeof THEME_VALUES]
