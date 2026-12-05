'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import type { ImageItem } from '@/lib/content'

interface GridMotionProps {
  images: ImageItem[]
}

const ROWS = [
  { id: 'row-1', direction: -1, duration: 22 },
  { id: 'row-2', direction: 1, duration: 26 },
  { id: 'row-3', direction: -1, duration: 24 },
] as const

/**
 * Diagonal animated image grid inspired by ReactBits GridMotion.
 * Renders tilted rows of images that drift smoothly in alternating directions.
 */
export function GridMotion({ images }: GridMotionProps) {
  const reduceMotion = useReducedMotion()
  const items = images.length > 0 ? images : []

  if (items.length === 0) return null

  return (
    <div
      className="relative flex size-full items-center justify-center overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
      }}
    >
      <div className="flex w-[150%] -rotate-12 flex-col gap-3">
        {ROWS.map((row, rowIndex) => {
          const rowImages = [
            ...items.slice(rowIndex % items.length),
            ...items.slice(0, rowIndex % items.length),
          ]
          const track = [...rowImages, ...rowImages]

          return (
            <motion.div
              key={row.id}
              className="flex shrink-0 gap-3"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: row.direction > 0 ? ['-50%', '0%'] : ['0%', '-50%'],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      repeat: Infinity,
                      repeatType: 'loop',
                      duration: row.duration,
                      ease: 'linear',
                    }
              }
            >
              {track.map((img, idx) => (
                <div
                  key={`${row.id}-${idx}`}
                  className="relative aspect-[4/3] w-44 shrink-0 overflow-hidden rounded-xl bg-surface md:w-56"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="200px"
                    className="object-cover grayscale transition duration-500 hover:grayscale-0"
                  />
                </div>
              ))}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
