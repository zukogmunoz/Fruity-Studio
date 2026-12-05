/**
 * @file get-check-class.util.ts
 * @description This utility function returns a check class based on the featured status.
 * @param {boolean} featured - Indicates whether the item is featured or not.
 * @returns {string} - The appropriate check class.
 */
export function getCheckClass(featured: boolean) {
  return featured ? 'text-surface-foreground' : 'text-ink'
}
