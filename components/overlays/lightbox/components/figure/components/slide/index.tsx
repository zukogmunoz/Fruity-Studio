import Image from 'next/image'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { Skeleton } from '@/components/ui'
import {
  LIGHTBOX_SLIDE_BOX_CLASSES,
  LIGHTBOX_SLIDE_LOADING_CLASSES,
  LIGHTBOX_SLIDE_OFFSET_PX,
  LIGHTBOX_SLIDE_TRANSITION,
} from '../../../../constants'
import { getLightboxImageClasses, getSlideFrameStyle } from '../../utils'
import type { SlideProps } from './types'

/**
 * Slide component renders one carousel slide: the fixed-aspect frame box,
 * the loading skeleton/spinner shown until the photo arrives, and the
 * photo itself fading in once loaded.
 *
 * @component
 * @param {SlideProps} props - Props for the Slide component.
 * @returns {JSX.Element} The rendered slide.
 */
export function Slide({ image, title, width, height, direction, isLoaded, onLoaded }: SlideProps) {
  return (
    <motion.div
      custom={direction}
      initial={{ opacity: 0, x: direction >= 0 ? LIGHTBOX_SLIDE_OFFSET_PX : -LIGHTBOX_SLIDE_OFFSET_PX }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: direction >= 0 ? -LIGHTBOX_SLIDE_OFFSET_PX : LIGHTBOX_SLIDE_OFFSET_PX }}
      transition={LIGHTBOX_SLIDE_TRANSITION}
      className="flex w-full justify-center"
    >
      <div
        className={LIGHTBOX_SLIDE_BOX_CLASSES}
        style={getSlideFrameStyle(width, height)}
      >
        {!isLoaded && (
          <>
            <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
            <span className={LIGHTBOX_SLIDE_LOADING_CLASSES} aria-hidden>
              <Loader2 className="size-8 animate-spin text-ink/60 motion-reduce:animate-none" />
            </span>
          </>
        )}
        <Image
          src={image.src}
          alt={image.alt || title}
          width={width}
          height={height}
          sizes="(max-width: 768px) 100vw, 896px"
          ref={(el) => {
            // Cached images can finish loading before React attaches
            // onLoad, so also check `complete` at mount — otherwise the
            // slide would stay stuck at opacity-0 behind the skeleton.
            if (el?.complete && el.naturalWidth > 0) onLoaded(image.src)
          }}
          onLoad={() => onLoaded(image.src)}
          onError={() => onLoaded(image.src)}
          className={getLightboxImageClasses(isLoaded)}
        />
      </div>
    </motion.div>
  )
}
