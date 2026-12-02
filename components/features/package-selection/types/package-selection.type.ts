/** *
 * @file package-selection.type.ts
 * @description This file contains TypeScript types related to the package selection context.
 * @property {string} selectedPackage - The currently selected package ID.
 * @property {(id: string) => void} setSelectedPackage - A function to update the selected package ID.
 * @property {React.ReactNode} children - The child components that will have access to the package selection context.
 */
export interface PackageSelectionProps {
  selectedPackage: string
  setSelectedPackage: (id: string) => void
}
