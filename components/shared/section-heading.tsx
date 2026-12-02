import { FadeUp } from '@/components/shared/fade-up'
import { Heading } from '@/components/ui'

/**
 * SectionHeading component renders a large display title with a kicker and an optional note,
 * wrapped in a `FadeUp` animation container.
 *
 * The `light` prop switches the divider, dot, and note colors for use on dark backgrounds.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {string} props.title - The main display title.
 * @param {string} props.kicker - The kicker text shown next to a colored dot.
 * @param {string} [props.note] - Optional supporting note shown on the right (desktop).
 * @param {boolean} [props.light=false] - Whether to use the light color scheme for dark backgrounds.
 * @returns {JSX.Element} The rendered section heading.
 */
export function SectionHeading({
  title,
  kicker,
  note,
  light = false,
}: {
  title: string
  kicker: string
  note?: string
  light?: boolean
}) {
  return (
    <FadeUp className="mb-12 md:mb-16">
      <Heading className="font-display text-[clamp(3.5rem,13vw,11rem)] font-medium uppercase leading-[0.85] tracking-[-0.04em]">
        {title}
      </Heading>
      <div
        className={`mt-8 flex flex-col gap-3 border-t pt-6 md:flex-row md:items-center md:justify-between ${
          light ? 'border-paper/25' : 'border-ink/15'
        }`}
      >
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em]">
          <span className={`size-3 rounded-full ${light ? 'bg-lime' : 'bg-ink'}`} aria-hidden />
          {kicker}
        </p>
        {note && <p className={`text-sm ${light ? 'text-paper/60' : 'text-ink/60'}`}>{note}</p>}
      </div>
    </FadeUp>
  )
}
