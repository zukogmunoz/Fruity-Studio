import { useMemo } from 'react'
import { getStaggerDelay } from '../utils'

/** * Custom React hook to calculate the stagger delay for a given index.
 * This hook uses the useMemo hook to memoize the calculated delay, ensuring that it only recalculates when the index changes.
 *
 * @param {number} index - The index of the row for which to calculate the stagger delay.
 * @returns {number} - The calculated stagger delay.
 */
export function useStagger(index: number) {
  return useMemo(() => getStaggerDelay(index), [index])
}