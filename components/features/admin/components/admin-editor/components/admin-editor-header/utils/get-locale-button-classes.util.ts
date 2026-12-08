import { ADMIN_LOCALE_ACTIVE_CLASSES, ADMIN_PILL_BASE_CLASSES, ADMIN_PILL_INACTIVE_CLASSES } from "../constants";

/**
 * Returns the composed pill class names for a locale button based on its active state.
 * @param {boolean} isActive - Whether the locale is active.
 * @returns {string} The base pill classes combined with the active or inactive variant.
 */
export function getLocaleButtonClasses(isActive: boolean) {
  return `${ADMIN_PILL_BASE_CLASSES} ${
    isActive ? ADMIN_LOCALE_ACTIVE_CLASSES : ADMIN_PILL_INACTIVE_CLASSES
  }`
}