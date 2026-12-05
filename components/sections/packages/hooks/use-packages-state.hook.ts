'use client'

import { useState } from 'react'
import { useLocale } from '@/lib/i18n'
import type { PackageCategory } from '../types'

/**
 * Maneja la categoría activa de paquetes y devuelve los textos e ítems correspondientes
 * desde el diccionario activo.
 * @returns Estado de categoría, selector, título general, grupo activo y etiquetas de tabs.
 */
export function usePackagesState() {
  const { t } = useLocale()
  const [category, setCategory] = useState<PackageCategory>('redes')

  const activeGroup =
    category === 'software' ? t['web-development-packages'] : t.packages

  return {
    category,
    setCategory,
    title: t.packages.title,
    activeGroup,
    categoryLabels: t.packages.categories,
    groupLabel: t.packages.filterLabel,
  }
}
