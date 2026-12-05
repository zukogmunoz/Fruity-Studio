/**
 * @file get-surface-classes.util.ts
 * @description This utility function returns surface classes based on the featured status.
 * @param {boolean} featured - Indicates whether the item is featured or not.
 * @returns {string} - The appropriate surface classes.
 */
export function getSurfaceClasses(featured: boolean) {
  return featured ? 'bg-surface text-surface-foreground' : 'bg-mist'
}
