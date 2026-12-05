/**
 * @file get-cta-classes.util.ts
 * @description This utility function returns CTA classes based on the featured status.
 * @param {boolean} featured - Indicates whether the item is featured or not.
 * @returns {string} - The appropriate CTA classes.
 */
export function getCtaClasses(featured: boolean) {
  return featured
    ? 'bg-primary text-primary-foreground hover:brightness-110'
    : 'bg-surface text-surface-foreground hover:bg-primary hover:text-primary-foreground'
}
