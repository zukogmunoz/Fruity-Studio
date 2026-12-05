import { DataProps } from "../types"

export const CONTACT_SECTION_ID = 'contacto'

export const CONTACT_SECTION_CLASSES = 'px-4 py-7 md:px-6 md:py-10'

export const CONTACT_TITLE_CLASSES =
  'font-display text-[clamp(2.75rem,6vw,6.25rem)] font-medium uppercase leading-[0.85] tracking-[-0.045em]'

export const CONTACT_LAYOUT_CLASSES =
  'mt-10 grid gap-12 border-t border-ink/15 pt-8 lg:grid-cols-[1fr_2fr]'

export const CONTACT_INFO_CLASSES = 'flex flex-col gap-6'

export const CONTACT_INFO_DOT_CLASSES = 'size-8 rounded-full bg-ink'

export const CONTACT_INFO_INTRO_CLASSES = 'max-w-sm text-lg leading-relaxed'

export const CONTACT_INFO_LINKS_CLASSES = 'flex flex-col gap-2'

export const CONTACT_INFO_LINK_CLASSES =
  'w-fit underline underline-offset-4 transition-colors hover:bg-primary hover:text-primary-foreground'

export const CONTACT_INFO_LOCATION_CLASSES = 'text-ink/60'

export const CONTACT_FORM_CLASSES = 'flex flex-col gap-4'

export const CONTACT_FIELD_ROW_CLASSES =
  'grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-6'

export const CONTACT_LABEL_CLASSES =
  'pt-3 text-sm font-semibold uppercase tracking-[0.1em]'

export const CONTACT_FIELD_CLASSES =
  'w-full rounded-md border appearance-none border-ink/20 bg-paper px-4 py-3 pr-10 text-base text-ink placeholder:text-ink/35 outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10 aria-[invalid=true]:border-red-600'

export const CONTACT_TEXTAREA_CLASSES = `${CONTACT_FIELD_CLASSES} resize-y`

export const CONTACT_ERROR_CLASSES = 'mt-2 text-sm font-semibold text-red-600'

export const CONTACT_SUBMIT_WRAPPER_CLASSES = 'sm:pl-[11.5rem]'

export const CONTACT_SUBMIT_BUTTON_CLASSES =
  'flex w-full items-center justify-center gap-3 rounded-full bg-primary px-10 py-4 font-semibold uppercase text-primary-foreground transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-64'

export const CONTACT_TOAST_WRAPPER_CLASSES =
  'pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4'

export const CONTACT_TOAST_CLASSES =
  'rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground'

export const CONTACT_TOAST_DURATION_MS = 3000

export const CONTACT_EMPTY_FORM: DataProps = {
  nombre: '',
  email: '',
  whatsapp: '',
  servicio: '',
  paquete: '',
  mensaje: '',
}