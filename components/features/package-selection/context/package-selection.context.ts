'use client'

import { createContext } from 'react'
import type { PackageSelectionProps } from '../types'

/** *
 * @file package-selection.context.ts
 * @description This file contains the context for the package selection feature. It provides a way to share the selected package state across different components in the application.
 */
export const PackageSelectionContext = createContext<PackageSelectionProps | null>(
  null,
)