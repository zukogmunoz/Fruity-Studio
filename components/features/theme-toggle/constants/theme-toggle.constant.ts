export const THEME_VALUES = {
  LIGHT: 'light',
  DARK: 'dark',
} as const

export const THEME_STORAGE_KEY = 'fruity-theme'
export const THEME_ATTRIBUTE = 'data-theme'
export const THEME_STORAGE_EVENT = 'storage'

export const THEME_HIDDEN_CLASS = 'hidden'
export const THEME_ICON_CLASSES = 'size-5'

export const THEME_LABELS = {
  toLightAria: 'Cambiar a tema claro',
  toDarkAria: 'Cambiar a tema oscuro',
  toLightTitle: 'Tema claro',
  toDarkTitle: 'Tema oscuro',
} as const

export const THEME_TOGGLE_CLASSES =
  'fixed bottom-4 left-4 z-[60] flex size-12 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink shadow-sm transition hover:bg-primary hover:text-primary-foreground md:bottom-6 md:left-6'
