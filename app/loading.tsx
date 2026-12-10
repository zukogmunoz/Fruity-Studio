import { Skeleton } from '@/components/ui'

/**
 * Route loading skeleton shown while a page segment is being fetched or
 * hydrated (first paint, legal pages, admin route).
 *
 * @component
 * @returns {JSX.Element} The loading skeleton layout.
 */
export default function Loading() {
  return (
    <main aria-busy="true" className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6 md:py-20">
      <span className="sr-only">Cargando…</span>
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-4 h-12 w-2/3 max-w-xl" />
      <Skeleton className="mt-6 h-5 w-full max-w-2xl" />
      <Skeleton className="mt-3 h-5 w-5/6 max-w-xl" />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Skeleton key={index} className="aspect-4/3 w-full" />
        ))}
      </div>
    </main>
  )
}
