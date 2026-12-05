'use client'

import { useEffect, useState } from 'react'

const DEFAULT_INTERVAL_MS = 2800

/**
 * Cycles through one or more highlight strings on a fixed interval.
 * @param {string | string[]} highlight - Single phrase or list of phrases to rotate.
 * @param {number} [intervalMs=2800] - Rotation interval in milliseconds.
 * @returns {string} The currently active highlight phrase.
 */
export function useRotatingHighlight(
  highlight: string | string[],
  intervalMs = DEFAULT_INTERVAL_MS,
) {
  const words = Array.isArray(highlight) ? highlight : [highlight]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length <= 1) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [words.length, intervalMs])

  return words[index % words.length] ?? ''
}
