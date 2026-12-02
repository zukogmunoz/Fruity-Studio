import { ItemProps } from "@/components/sections/packages/types"

/**
 * @file cta.type.ts
 * @description This file contains the type definitions for the PackageCta component.
 * @property {ItemProps} pkg - The package item properties.
 * @property {string} cta - The text for the call-to-action button.
 * @property {(id: string) => void} onSelect - The callback function to handle the selection of a package.
 */
export interface CtaProps {
  pkg: ItemProps
  cta: string
  onSelect: (id: string) => void
}