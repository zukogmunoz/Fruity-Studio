/**
 * @file get-price-period-class.util.ts
 * @description This utility function returns a price period class based on the featured status.
 * @param {boolean} featured - Indicates whether the item is featured or not.
 * @returns {string} - The appropriate price period class.
 */
export function getPricePeriodClass(featured: boolean) {
  return featured ? 'text-surface-foreground/60' : 'text-ink/60'
}