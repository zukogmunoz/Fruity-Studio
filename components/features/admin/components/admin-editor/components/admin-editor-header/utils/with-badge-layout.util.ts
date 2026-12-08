import { ADMIN_TAB_WITH_BADGE_CLASSES } from "../constants";

/**
 * Adds the badge layout classes (`flex items-center gap-2`) to a pill's class list.
 * Used by tabs that display an unread badge, such as the inbox tab.
 * @param {string} classes - The base pill class names.
 * @returns {string} The class names with the badge layout appended.
 */
export function withBadgeLayout(classes: string) {
  return `${classes} ${ADMIN_TAB_WITH_BADGE_CLASSES}`
}