'use client'

import { useContext } from 'react'
import { PackageSelectionContext } from '../context'
import { PACKAGE_SELECTION_PROVIDER_ERROR } from '../constants'

/** *
 * @file use-package-selection.hook.ts
 * @description This file contains a custom hook for accessing the package selection context. It provides a convenient way to access the selected package state and the function to update it.
 */
export function usePackageSelection() {
  const ctx = useContext(PackageSelectionContext)
  if (!ctx) throw new Error(PACKAGE_SELECTION_PROVIDER_ERROR)
  return ctx
}