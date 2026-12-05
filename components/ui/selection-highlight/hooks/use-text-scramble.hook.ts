'use client'

import { useEffect, useState } from 'react'
import { scrambleText } from '../utils'
import { SCRAMBLE_INTERVAL_MS } from '../constants'

/**
 * Animates a string with a left-to-right text-scramble effect whenever `targetText` changes.
 *
 * Progressively reveals `targetText` by delegating to `scrambleText`, which fills the
 * not-yet-revealed positions with random characters. The animation only runs when
 * `targetText` is not `null` and `reduceMotion` is not `true`; otherwise the target
 * text is returned as-is.
 *
 * @param {string | null} targetText - The final text to reveal. Pass `null` to skip the effect.
 * @param {boolean | null} reduceMotion - Whether the user prefers reduced motion; skips the animation when `true`.
 * @returns {string | null} The current display text, or `targetText` when motion is reduced.
 */
export function useTextScramble(
  targetText: string | null,
  reduceMotion: boolean | null,
) {
  const [displayText, setDisplayText] = useState(targetText ?? '')

  useEffect(() => {
    if (targetText === null || reduceMotion) return

    let iteration = 0
    const step = Math.max(0.35, targetText.length / 16)

    const timer = setInterval(() => {
      setDisplayText(scrambleText(targetText, iteration))

      iteration += step
      if (iteration >= targetText.length) {
        setDisplayText(targetText)
        clearInterval(timer)
      }
    }, SCRAMBLE_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [targetText, reduceMotion])

  return reduceMotion ? targetText : displayText
}
