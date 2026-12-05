'use client'

import { useState, type ReactNode } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '../store'

/**
 * Provider de Redux Toolkit compatible con Next.js App Router.
 * Mantiene una única instancia del store durante el ciclo de vida del cliente.
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore)

  return <Provider store={store}>{children}</Provider>
}
