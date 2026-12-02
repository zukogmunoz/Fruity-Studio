import { FeedPostProps } from "./feed-post.type"

/**
 * @file feed-grid.type.ts
 * @description This file defines the FeedGridProps type used in the project.
 * @property {FeedPostProps[]} posts - An array of feed post objects.
 * @property {string} instagramUrl - The URL for the Instagram profile.
 */
export interface FeedGridProps {
  posts: FeedPostProps[]
  instagramUrl: string
}