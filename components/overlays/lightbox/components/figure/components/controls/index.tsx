import {
  LIGHTBOX_COUNTER_CLASSES,
  LIGHTBOX_DOTS_CLASSES,
} from '../../../../constants'
import { NavButton } from './components'
import { getLightboxDotClasses } from '../../utils'
import type { ControlsProps } from './types'

/**
 * Controls component renders the carousel chrome overlaid on the slide:
 * the `n / total` counter, the previous/next arrows, and the dot
 * indicators (one per slide).
 *
 * @component
 * @param {ControlsProps} props - Props for the Controls component.
 * @returns {JSX.Element} The rendered carousel controls.
 */
export function Controls({
  index,
  images,
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
  onSelect,
}: ControlsProps) {
  return (
    <>
      <span className={LIGHTBOX_COUNTER_CLASSES} aria-hidden>
        {index + 1} / {images.length}
      </span>
      <NavButton kind="previous" label={previousLabel} onClick={onPrevious} />
      <NavButton kind="next" label={nextLabel} onClick={onNext} />
      <div className={LIGHTBOX_DOTS_CLASSES}>
        {images.map((image, i) => (
          <button
            key={`${image.src}-${i}`}
            type="button"
            onClick={() => onSelect(i)}
            className={getLightboxDotClasses(i === index)}
            aria-label={`${i + 1} / ${images.length}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </>
  )
}
