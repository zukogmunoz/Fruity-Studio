'use client'

import Image from 'next/image'
import { FadeUp } from "@/components/shared/fade-up"
import { SOCIAL_FEED_COLUMNS, SOCIAL_FEED_IMAGE_CLASSES } from "../../constants"
import { FeedGridProps } from "../../types"
import { getExternalLinkProps } from "../../utils"
import { Link } from '@/components/ui'

/** * Renders a grid of social media feed posts.
 *
 * @param {FeedGridProps} props - The props for the feed grid.
 * @param {Array} props.posts - An array of post objects containing src and alt attributes.
 * @param {string} props.instagramUrl - The URL to the Instagram profile.
 * @returns {JSX.Element} The rendered feed grid.
 */
export function FeedGrid({ posts, instagramUrl }: FeedGridProps) {
  return (
    <ul className={`mt-12 grid gap-2 ${SOCIAL_FEED_COLUMNS}`}>
      {posts.map((post, i) => (
        <li key={post.src}>
          <FadeUp delay={i * 0.04}>
            <Link href={instagramUrl} {...getExternalLinkProps()} className="relative block aspect-square overflow-hidden bg-mist">
              <Image
                src={post.src}
                alt={post.alt}
                className={SOCIAL_FEED_IMAGE_CLASSES}
                fill
                sizes="(min-width: 1024px) 16.66vw, (min-width: 640px) 33.33vw, 50vw"
              />
            </Link>
          </FadeUp>
        </li>
      ))}
    </ul>
  )
}