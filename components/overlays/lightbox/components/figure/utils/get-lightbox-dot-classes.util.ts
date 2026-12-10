import {
  LIGHTBOX_DOT_ACTIVE_CLASSES,
  LIGHTBOX_DOT_CLASSES,
  LIGHTBOX_DOT_INACTIVE_CLASSES,
} from '../../../constants'

/**
 * Returns the carousel dot classes for the active or inactive state.
 *
 * @param {boolean} isActive - Whether the dot belongs to the current slide.
 * @returns {string} The composed dot class names.
 */
export function getLightboxDotClasses(isActive: boolean) {
  return `${LIGHTBOX_DOT_CLASSES} ${
    isActive ? LIGHTBOX_DOT_ACTIVE_CLASSES : LIGHTBOX_DOT_INACTIVE_CLASSES
  }`
}
