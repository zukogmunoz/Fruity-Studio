import { LANGUAGE_BUTTON_ACTIVE_CLASSES, LANGUAGE_BUTTON_BASE_CLASSES, LANGUAGE_BUTTON_INACTIVE_CLASSES } from "../constants";

/** * Returns the appropriate CSS classes for a language button based on its active state.
 * @param {boolean} isActive - Indicates whether the button is currently active (selected).
 * @returns {string} A string containing the CSS classes for the language button.
 */
export function getLanguageButtonClasses(isActive: boolean) {
  return `${LANGUAGE_BUTTON_BASE_CLASSES} ${
    isActive ? LANGUAGE_BUTTON_ACTIVE_CLASSES : LANGUAGE_BUTTON_INACTIVE_CLASSES
  }`
}