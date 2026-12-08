import Link from 'next/link'

/**
 * Custom 404 Not Found page.
 *
 * Renders a full-screen message with an error label, heading, explanatory text,
 * and a link back to the homepage.
 *
 * @component
 * @returns {JSX.Element} The rendered 404 page.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 text-center text-ink">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-[clamp(3rem,10vw,7rem)] font-medium uppercase leading-none tracking-tight">
        Página no encontrada
      </h1>
      <p className="mt-4 max-w-md text-base text-ink/70">
        El enlace que buscaste no existe o fue movido.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase text-primary-foreground transition hover:brightness-110"
      >
        Volver al inicio
      </Link>
    </main>
  )
}