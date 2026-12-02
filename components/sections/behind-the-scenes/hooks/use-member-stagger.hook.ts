import { useMemo } from 'react'
import { getMemberStaggerDelay } from '../utils'

/** * Custom hook to calculate the staggered delay for team member animations based on their index.
 * This hook uses the `getMemberStaggerDelay` utility function to determine the delay for each team member,
 * allowing for a staggered animation effect when rendering a list of team members.
 *
 * @param {number} index - The index of the team member in the list.
 * @returns {number} - The calculated stagger delay for the given index.
 */
export function useMemberStagger(index: number) {
  return useMemo(() => getMemberStaggerDelay(index), [index])
}