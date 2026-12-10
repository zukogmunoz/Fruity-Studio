import {
  LIGHTBOX_IMAGE_CLASSES,
  LIGHTBOX_IMAGE_LOADED_CLASSES,
  LIGHTBOX_IMAGE_LOADING_CLASSES,
} from '../../../constants'

/**
 * Returns the slide image classes, fading the photo in once it has loaded.
 *
 * @param {boolean} isLoaded - Whether the current photo finished loading.
 * @returns {string} The composed image class names.
 */
export function getLightboxImageClasses(isLoaded: boolean) {
  return `${LIGHTBOX_IMAGE_CLASSES} ${
    isLoaded ? LIGHTBOX_IMAGE_LOADED_CLASSES : LIGHTBOX_IMAGE_LOADING_CLASSES
  }`
}
