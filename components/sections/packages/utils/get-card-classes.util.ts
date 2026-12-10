import { PACKAGE_CARD_CLASSES } from "../constants"
import { ItemProps } from "../types"
import { getSurfaceClasses } from "./get-surface-classes.util"

/**
 * @file get-card-classes.util.ts
 * @description This utility function returns card classes based on the featured status.
 * @param {ItemProps} pkg - The package item properties.
 * @returns {string} - The appropriate card classes.
 */
export function getCardClasses(pkg: ItemProps) {
  const featured = Boolean(pkg.featured)
  return `flex h-full flex-col gap-8 p-7 md:p-9 ${PACKAGE_CARD_CLASSES} ${getSurfaceClasses(featured)}`
}