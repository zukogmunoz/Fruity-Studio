'use client'

import { useState } from 'react'
import { PackageSelectionContext } from './context'
import { INITIAL_SELECTED_PACKAGE } from './constants'
import type { PackageSelectionProviderProps } from './types'

/** *
 * @file index.tsx
 * @description This file contains the implementation of the PackageSelectionProvider component. It provides a context for managing the selected package state and allows child components to access and update this state.
 */
export function PackageSelectionProvider({
  children,
}: PackageSelectionProviderProps) {
  const [selectedPackage, setSelectedPackage] = useState(
    INITIAL_SELECTED_PACKAGE,
  )

  return (
    <PackageSelectionContext.Provider
      value={{ selectedPackage, setSelectedPackage }}
    >
      {children}
    </PackageSelectionContext.Provider>
  )
}