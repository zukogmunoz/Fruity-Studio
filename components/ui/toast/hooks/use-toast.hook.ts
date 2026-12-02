'use client'

import { useEffect, useState } from 'react'

export function useToast(duration = 3000) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => setVisible(false), duration)
    return () => clearTimeout(timer)
  }, [duration, visible])

  return {
    visible,
    showToast: () => setVisible(true),
  }
}
