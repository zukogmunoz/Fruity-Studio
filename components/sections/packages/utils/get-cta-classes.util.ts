/**
 * @file get-cta-classes.util.ts
 * @description This utility function returns CTA classes based on the featured status.
 * @param {boolean} featured - Indicates whether the item is featured or not.
 * @returns {string} - The appropriate CTA classes.
 */
export function getCtaClasses(featured: boolean) {
  return featured
    ? 'bg-lime text-lime-foreground hover:bg-[#f7f7f2]'
    : 'bg-ink text-paper hover:bg-lime hover:text-lime-foreground'
}
