import { HERO_IMAGE_STAGGER_BASE_DELAY, HERO_IMAGE_STAGGER_STEP } from "../constants";

/**
 * Calculates the stagger delay for a given index of hero images.
 * The delay is calculated based on a base delay and a step increment for each subsequent image.
 *
 * @param {number} index - The index of the image for which to calculate the delay.
 * @returns {number} - The calculated stagger delay.
 */
export function getImageDelay(index: number) {
  return HERO_IMAGE_STAGGER_BASE_DELAY + index * HERO_IMAGE_STAGGER_STEP
}