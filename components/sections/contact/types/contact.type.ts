import type { Dictionary } from '@/lib/content'

/**
 * ContactCopy type aliases the contact section copy from the localized dictionary.
 * @typedef {Dictionary['contact']} ContactCopy
 */
export type ContactCopy = Dictionary['contact']

/**
 * ContactSubmitErrorProps interface defines the props for the contact submit error component.
 * @property {Error} error - The error to display.
 */
export interface ContactSubmitErrorProps {
  error: Error
}

/**
 * BuildPackageOptionsArgs interface defines the arguments for building package options
 * from both the standard and web-development package groups.
 * @property {{ id: string; name: string; price: string; period: string }[]} packages - Standard packages.
 * @property {{ id: string; name: string; price: string; period: string }[]} webPackages - Web-development packages.
 */
export interface BuildPackageOptionsArgs {
  packages: { id: string; name: string; price: string; period: string }[]
  webPackages: { id: string; name: string; price: string; period: string }[]
}

/**
 * PackageOption type defines a selectable package option.
 * @property {string} id - Unique package id.
 * @property {string} name - Package name.
 * @property {string} price - Package price.
 * @property {string} period - Billing period or cadence.
 */
export type PackageOption = {
  id: string
  name: string
  price: string
  period: string
}