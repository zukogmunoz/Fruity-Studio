import { usePackageSelection } from '@/components/features/package-selection/hooks'
import { useCallback } from 'react'

/**
 * Custom hook that exposes the package selection state for the contact form.
 * Wraps usePackageSelection and provides a memoized helper to reset the selected package.
 * @returns {{ selectedPackage: string, setSelectedPackage: (pkg: string) => void, resetPackage: () => void }}
 * An object with the currently selected package, a setter, and a callback to clear the selection.
 */
export function useContactPackage() {
  const { selectedPackage, setSelectedPackage } = usePackageSelection()
  const resetPackage = useCallback(() => setSelectedPackage(''), [setSelectedPackage])
  return { selectedPackage, setSelectedPackage, resetPackage }
}