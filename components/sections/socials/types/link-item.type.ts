import { LinkProps } from "./link.type"

/**
 * @file link-item.type.ts
 * @description This file defines the LinkItemProps type used in the project.
 * @property {LinkProps} link - The link object containing link details.
 * @property {string} newTabLabel - The label for opening the link in a new tab.
 */
export interface LinkItemProps  {
  link: LinkProps
  newTabLabel: string
}