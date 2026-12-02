/**
 * @file link.type.ts
 * @description This file defines the LinkProps type used in the project.
 * @property {string} id - The unique identifier for the link.
 * @property {string} label - The display label for the link.
 * @property {string} href - The URL for the link.
 * @property {string} handle - The handle or username associated with the link.
 */
export interface LinkProps {
  id: string
  label: string
  href: string
  handle: string
}