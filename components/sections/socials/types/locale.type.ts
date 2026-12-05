import type { SocialLink } from '@/lib/content'
import { FeedPostProps } from "./feed-post.type"

/**
 * @file locale.type.ts
 * @description This file defines the Locale type used in the project.  
 * @property {string} kicker - The kicker text for the locale.
 * @property {string} title - The title text for the locale.
 * @property {string} note - The note text for the locale.
 * @property {string} newTab - The label for opening links in a new tab.
 * @property {FeedPostProps[]} feed - An array of feed post objects for the locale.
 */
export interface LocaleProps {
  kicker: string
  title: string
  note: string
  newTab: string
  links: SocialLink[]
  feed: FeedPostProps[]
}