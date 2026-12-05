import { SCRAMBLE_CHARS } from "../constants"

/**
 * Returns a partially scrambled version of `targetText`, revealing characters
 * up to `iteration` from left to right while preserving spaces.
 *
 * Characters before `iteration` are returned as in `targetText`; the rest are
 * replaced with random characters from `SCRAMBLE_CHARS`. Spaces are always preserved.
 *
 * @param {string} targetText - The final text to reveal.
 * @param {number} iteration - The reveal progress; number of leading characters shown as-is.
 * @returns {string} The partially scrambled text.
 */
export function scrambleText(targetText: string, iteration: number): string {
  return targetText
    .split('')
    .map((char, index) => {
      if (char === ' ') return ' '
      if (index < iteration) return targetText[index]
      return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
    })
    .join('')
}
