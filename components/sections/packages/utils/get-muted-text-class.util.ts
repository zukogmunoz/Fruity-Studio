/**
 * @file get-muted-text-class.util.ts
 * @description This utility function returns a muted text class based on the featured status.
 * @param {boolean} featured - Indicates whether the item is featured or not.
 * @returns {string} - The appropriate muted text class.
 */
export function getMutedTextClass(featured: boolean) {
  return featured ? 'text-surface-foreground/70' : 'text-ink/60'
}