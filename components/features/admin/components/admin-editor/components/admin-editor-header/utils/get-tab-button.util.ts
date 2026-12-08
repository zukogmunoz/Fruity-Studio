import {
  ADMIN_PILL_ACTIVE_CLASSES,
  ADMIN_PILL_BASE_CLASSES,
  ADMIN_PILL_INACTIVE_CLASSES,
} from '../constants'

/**
 * Returns the composed pill class names for a tab button based on its active state.
 * @param {boolean} isActive - Whether the tab is active.
 * @returns {string} The base pill classes combined with the active or inactive variant.
 */
export function getTabButtonClasses(isActive: boolean) {
  return `${ADMIN_PILL_BASE_CLASSES} ${
    isActive ? ADMIN_PILL_ACTIVE_CLASSES : ADMIN_PILL_INACTIVE_CLASSES
  }`
}