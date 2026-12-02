import { FADE_UP_DURATION, FADE_UP_EASE } from "../constants";

/**
 * Generates the transition configuration for the fade-up animation.
 * This is a function because `delay` is dynamic per instance.
 *
 * @param {number} delay - The delay before the animation starts.
 * @returns {object} - The transition configuration object.
 */
export function getTransition(delay: number) {
  return {
    duration: FADE_UP_DURATION,
    delay,
    ease: FADE_UP_EASE,
  }
}