/**
 * Returns the appropriate CSS classes for a filter button based on its active state.
 * @param {boolean} isActive - Indicates whether the filter button is currently active.
 * @param {string} base - The base CSS class for the button.
 * @param {string} active - The CSS class to apply when the button is active.
 * @param {string} inactive - The CSS class to apply when the button is inactive.
 * @returns {string} A string containing the combined CSS classes for the filter button.
 */
export function getFilterButtonClasses(
  isActive: boolean,
  base: string,
  active: string,
  inactive: string,
) {
  return `${base} ${isActive ? active : inactive}`
}