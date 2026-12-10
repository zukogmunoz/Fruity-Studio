/**
 * NavLink type defines a navigation link.
 * @property {string} label - The link text.
 * @property {string} href - The link target.
 */
export type NavLink = {
  label: string
  href: string
}

/**
 * Service type defines a service offering.
 * @property {string} id - Unique identifier.
 * @property {string} name - Service name.
 * @property {string} description - Service description.
 */
export type Service = {
  id: string
  name: string
  description: string
}

/**
 * Package type defines a pricing package.
 * @property {string} id - Unique identifier.
 * @property {string} name - Package name.
 * @property {string} price - Package price.
 * @property {string} period - Billing period or cadence.
 * @property {string} tagline - Short tagline for the package.
 * @property {string[]} items - List of features included in the package.
 * @property {boolean} [featured] - Whether the package is highlighted as featured.
 */
export type Package = {
  id: string
  name: string
  price: string
  period: string
  tagline: string
  items: string[]
  featured?: boolean
}

/**
 * PortfolioCategory type defines the allowed portfolio categories.
 */
export type PortfolioCategory = 'flyers' | 'web' | 'foto' | 'video' | 'identidad'

/**
 * PortfolioItem type defines a portfolio project as a small gallery:
 * the grid shows the cover (`images[0]`) and opening the item shows a
 * carousel with every image, the title, and the description.
 * @property {string} id - Unique identifier.
 * @property {string} title - Project title.
 * @property {PortfolioCategory} category - Project category.
 * @property {string} description - Project description shown in the lightbox.
 * @property {ImageItem[]} images - Project images; the first one is the cover.
 * @property {string} [image] - Legacy single-cover URL kept for old remote data; superseded by `images[0]`.
 * @property {number} width - Cover image width in pixels.
 * @property {number} height - Cover image height in pixels.
 * @property {number} year - Project year.
 */
export type PortfolioItem = {
  id: string
  title: string
  category: PortfolioCategory
  description: string
  images: ImageItem[]
  image?: string
  width: number
  height: number
  year: number
}

/**
 * TeamMember type defines a team member.
 * @property {string} id - Unique identifier.
 * @property {string} name - Member's name.
 * @property {string} role - Member's role.
 * @property {string} quote - Short quote or bio line.
 * @property {string} image - Portrait image source URL.
 */
export type TeamMember = {
  id: string
  name: string
  role: string
  quote: string
  image: string
}

/**
 * SocialLink type defines a social media link.
 * @property {string} id - Unique identifier.
 * @property {string} label - Network label (e.g., Instagram).
 * @property {string} handle - The account handle.
 * @property {string} href - The link target.
 */
export type SocialLink = {
  id: string
  label: string
  handle: string
  href: string
}

/**
 * ImageItem type defines an image with its alternative text.
 * @property {string} src - Image source URL.
 * @property {string} alt - Alternative text for accessibility.
 */
export type ImageItem = {
  src: string
  alt: string
}