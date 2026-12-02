import { SERVICE_STAGGER_MODULE, SERVICE_STAGGER_STEP } from "../constants";

/**
 * Calculates the stagger delay for a given index.
 * The delay is calculated using modulo to repeat the stagger in cycles of 3 rows,
 * preventing very large delays in long lists.
 *
 * @param {number} index - The index of the row for which to calculate the delay.
 * @returns {number} - The calculated stagger delay.
 */
export function getStaggerDelay(index: number) {
  return (index % SERVICE_STAGGER_MODULE) * SERVICE_STAGGER_STEP
}