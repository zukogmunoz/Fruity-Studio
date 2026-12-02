import { ItemProps } from "@/components/sections/packages/types"

/**
 * @file header.type.ts
 * @description This file contains the type definitions for the Header component.
 * @property {ItemProps} pkg - The package item properties.
 * @property {string} featuredBadge - The text for the featured badge.
 */
export interface HeaderProps {
  pkg: ItemProps
  featuredBadge: string
}