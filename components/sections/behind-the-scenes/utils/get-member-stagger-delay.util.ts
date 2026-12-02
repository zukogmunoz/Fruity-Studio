import { BTS_STAGGER_STEP } from "../constants";

/**
 * Calculates the stagger delay for a given index in the behind-the-scenes component.
 * The delay is calculated by multiplying the index by a predefined step value.
 *
 * @param {number} index - The index of the item for which to calculate the delay.
 * @returns {number} - The calculated stagger delay.
 */
export function getMemberStaggerDelay(index: number) {
  return index * BTS_STAGGER_STEP
}