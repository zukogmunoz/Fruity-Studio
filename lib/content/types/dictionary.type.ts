import type {
  ImageItem,
  NavLink,
  Package,
  PortfolioCategory,
  PortfolioItem,
  Service,
  SocialLink,
  TeamMember,
} from './content.type'

/**
 * LegalDocumentProps interface defines a legal page (privacy policy or terms
 * of use) as a titled document with an intro and headed sections.
 * @property {string} title - Page title.
 * @property {string} updatedAt - Last-updated label shown under the title.
 * @property {string} intro - Opening paragraph.
 * @property {{ heading: string; body: string[] }[]} sections - Document sections, each with a heading and paragraphs.
 */
export interface LegalDocumentProps {
  title: string
  updatedAt: string
  intro: string
  sections: { heading: string; body: string[] }[]
}

/**
 * Dictionary interface defines the full localized content structure for the site.
 * @property {Object} meta - Page metadata (title and description).
 * @property {Object} nav - Navigation labels, links, menu controls, and language label.
 * @property {Object} hero - Hero section copy and CTAs (the 3D media is code, not content).
 * @property {string[]} marquee - Marquee text items.
 * @property {Object} services - Services section copy, localized count formatter, and items.
 * @property {Object} packages - Packages section copy, featured badge, CTA, and items.
 * @property {Object} portfolio - Portfolio section copy, filter labels, localized view formatter, and category names.
 * @property {Object} team - Team section copy, localized portrait alt formatter, gallery label, members, and gallery images.
 * @property {Object} socials - Socials section copy, new-tab label, and feed images.
 * @property {Object} contact - Contact form copy, labels, placeholders, errors, and submission states.
 * @property {Object} footer - Footer section labels.
 * @property {Object} chat - Chat widget copy, suggestions, and roles.
 */
export interface Dictionary {
  meta: {
    title: string
    description: string
  }
  nav: {
    label: string
    links: NavLink[]
    menu: string
    close: string
    cta: string
    language: string
  }
  hero: {
    titleBefore: string
    highlight: string | string[]
    kicker: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
  }
  marquee: string[]
  services: {
    kicker: string
    title: string
    count: (n: number) => string
    cta: string
    items: Service[]
  }
  packages: {
    kicker: string
    title: string
    subtitle: string
    note: string
    filterLabel: string
    categories: {
      redes: string
      software: string
    }
    featuredBadge: string
    cta: string
    items: Package[]
  }
  'web-development-packages': {
    kicker: string
    title: string
    subtitle: string
    note: string
    featuredBadge: string
    cta: string
    items: Package[]
  }
  portfolio: {
    kicker: string
    title: string
    note: string
    filterLabel: string
    all: string
    view: (title: string) => string
    close: string
    previous: string
    next: string
    categories: Record<PortfolioCategory, string>
    items: PortfolioItem[]
    empty: string
  }
  team: {
    kicker: string
    title: string
    portraitAlt: (name: string) => string
    galleryLabel: string
    members: TeamMember[]
    gallery: ImageItem[]
  }
  socials: {
    kicker: string
    title: string
    note: string
    newTab: string
    links: SocialLink[]
    feed: ImageItem[]
  }
  contactInfo: {
    email: string
    whatsapp: string
  }
  contact: {
    title: string
    intro: string
    whatsappDirect: string
    location: string
    labels: {
      nombre: string
      email: string
      whatsapp: string
      servicio: string
      paquete: string
      mensaje: string
    }
    placeholders: {
      nombre: string
      email: string
      whatsapp: string
      mensaje: string
    }
    chooseService: string
    customService: string
    noPackage: string
    errors: {
      nombre: string
      email: string
      emailInvalid: string
      whatsapp: string
      whatsappInvalid: string
      servicio: string
      mensaje: string
      paquete: string
    }
    submit: string
    sending: string
    success: string
    consentBefore: string
    privacyLink: string
    consentAfter: string
  }
  footer: {
    where: string
    sections: string
    socials: string
    privacy: string
    terms: string
  }
  chat: {
    open: string
    title: string
    close: string
    greeting: string
    placeholder: string
    send: string
    inputLabel: string
    error: string
    suggestions: string[]
    you: string
    bot: string
  }
  legal: {
    back: string
    privacy: LegalDocumentProps
    terms: LegalDocumentProps
  }
}
