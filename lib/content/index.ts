// Static Spanish and English dictionaries used as local fallbacks for Firestore content.

import { defaultLocale, locales } from './constants'
import type {
  Dictionary,
  ImageItem,
  Locale,
  NavLink,
  Package,
  PortfolioCategory,
  PortfolioItem,
  Service,
  SocialLink,
  TeamMember,
} from './types'
import { isLocale } from './utils'

export { defaultLocale, locales, isLocale }
export type {
  Dictionary,
  ImageItem,
  Locale,
  NavLink,
  Package,
  PortfolioCategory,
  PortfolioItem,
  Service,
  SocialLink,
  TeamMember,
} from './types'

export const contactInfo = {
  email: 'hola@fruitystudio.com',
  whatsapp: 'https://wa.me/5493620000000',
}

export const instagramUrl = 'https://instagram.com/TU_USUARIO'

export const socialLinks: SocialLink[] = [
  { id: 'instagram', label: 'Instagram', handle: '@TU_USUARIO', href: 'https://instagram.com/TU_USUARIO' },
  { id: 'tiktok', label: 'TikTok', handle: '@TU_USUARIO', href: 'https://tiktok.com/@TU_USUARIO' },
  { id: 'youtube', label: 'YouTube', handle: 'Fruity Studio', href: 'https://youtube.com/@TU_USUARIO' },
  { id: 'whatsapp', label: 'WhatsApp', handle: '+54 9 362 000-0000', href: 'https://wa.me/5493620000000' },
]

const portfolioBase: Omit<PortfolioItem, 'title'>[] = [
  { id: 'p1', category: 'flyers', image: 'https://picsum.photos/seed/fruity-p1/600/800', width: 600, height: 800, year: 2025 },
  { id: 'p2', category: 'identidad', image: 'https://picsum.photos/seed/fruity-p2/600/600', width: 600, height: 600, year: 2025 },
  { id: 'p3', category: 'web', image: 'https://picsum.photos/seed/fruity-p3/600/420', width: 600, height: 420, year: 2026 },
  { id: 'p4', category: 'foto', image: 'https://picsum.photos/seed/fruity-p4/600/900', width: 600, height: 900, year: 2024 },
  { id: 'p5', category: 'video', image: 'https://picsum.photos/seed/fruity-p5/600/340', width: 600, height: 340, year: 2026 },
  { id: 'p6', category: 'identidad', image: 'https://picsum.photos/seed/fruity-p6/600/750', width: 600, height: 750, year: 2025 },
  { id: 'p7', category: 'foto', image: 'https://picsum.photos/seed/fruity-p7/600/500', width: 600, height: 500, year: 2024 },
  { id: 'p8', category: 'flyers', image: 'https://picsum.photos/seed/fruity-p8/600/860', width: 600, height: 860, year: 2026 },
]

const portfolioTitles: Record<Locale, Record<string, string>> = {
  es: {
    p1: 'Fiesta del Chamamé', p2: 'Panadería La Espiga', p3: 'Club de Remo Chaco', p4: 'Retratos Urbanos',
    p5: 'Feria de Diseño NEA', p6: 'Cervecería Quebracho', p7: 'Bienal de Esculturas', p8: 'Noche de Bandas',
  },
  en: {
    p1: 'Chamamé Festival', p2: 'La Espiga Bakery', p3: 'Chaco Rowing Club', p4: 'Urban Portraits',
    p5: 'NEA Design Fair', p6: 'Quebracho Brewery', p7: 'Sculpture Biennial', p8: 'Band Night',
  },
}

const heroImageSrcs = [1, 2, 3, 4].map((n) => `https://picsum.photos/seed/fruity-hero-${n}/600/700`)
const btsSrcs = [1, 2, 3, 4, 5].map((n) => `https://picsum.photos/seed/fruity-bts-${n}/640/440`)
const igSrcs = [1, 2, 3, 4, 5, 6].map((n) => `https://picsum.photos/seed/fruity-ig-${n}/500/500`)
const zip = (srcs: string[], alts: string[]): ImageItem[] => srcs.map((src, i) => ({ src, alt: alts[i] }))

const es = {
  meta: {
    title: 'Fruity Studio — Estudio creativo en Resistencia, Chaco',
    description:
      'Dos creativos de Resistencia armando flyers, webs, fotos y videos para marcas y comunidades que quieren destacarse.',
  },
  nav: {
    label: 'Principal',
    links: [
      { label: 'Servicios', href: '#servicios' },
      { label: 'Paquetes', href: '#paquetes' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Redes', href: '#redes' },
      { label: 'Contacto', href: '#contacto' },
    ] as NavLink[],
    menu: 'Menú',
    close: 'Cerrar',
    cta: 'Hablemos',
    language: 'Idioma',
  },
  hero: {
    titleBefore: 'Diseñamos cosas que se ven bien y',
    highlight: 'funcionan.',
    kicker: 'Estudio creativo · Resistencia, Chaco',
    subtitle:
      'Dos creativos de Resistencia armando flyers, webs, fotos y videos para marcas y comunidades que quieren destacarse.',
    primaryCta: 'Ver paquetes',
    secondaryCta: 'Ver trabajos',
    images: zip(heroImageSrcs, [
      'Flyer colorido sobre una mesa',
      'Sesión de fotos en estudio',
      'Sitio web en una notebook',
      'Detalle de identidad visual',
    ]),
  },
  marquee: ['Flyers', 'Web', 'Foto', 'Redes', 'Identidad', 'Video'],
  services: {
    kicker: 'Lo que hacemos',
    title: 'Servicios',
    count: (n: number) => `${n} servicios`,
    items: [
      { id: 'flyers', name: 'Diseño de flyers', description: 'Piezas que frenan el scroll. Contanos tu evento y lo hacemos imposible de ignorar.' },
      { id: 'web', name: 'Desarrollo web', description: 'Sitios rápidos, lindos y fáciles de usar. Mirá tu marca funcionando en cualquier pantalla.' },
      { id: 'foto', name: 'Fotografía', description: 'Producto, retrato y backstage. Te sacamos la foto que vas a querer usar en todos lados.' },
      { id: 'redaccion', name: 'Redacción', description: 'Textos con onda y sin vueltas. Decís lo que querés decir y te entienden a la primera.' },
      { id: 'redes', name: 'Manejo de redes sociales', description: 'Planificamos, diseñamos y publicamos. Vos te ocupás de tu negocio, nosotros del feed.' },
      { id: 'identidad', name: 'Identidad visual (sprints)', description: 'Logo, paleta y tipografías en sprints cortos. Salís con una marca lista para usar.' },
      { id: 'video', name: 'Edición de videos', description: 'Reels, tiktoks y videos institucionales con ritmo. Podés mandarnos el material crudo.' },
    ] as Service[],
  },
  packages: {
    kicker: 'Precios claros',
    title: 'Paquetes',
    note: 'Sin letra chica',
    featuredBadge: 'Más pedido',
    cta: 'Quiero este pack',
    items: [
      {
        id: 'semilla', name: 'Pack Semilla', price: '$ 150.000', period: '/mes', tagline: 'Para arrancar con el pie derecho.',
        items: ['8 piezas para redes', '1 flyer de evento', 'Calendario de contenidos', 'Soporte por WhatsApp'],
      },
      {
        id: 'jugo', name: 'Pack Jugo', price: '$ 320.000', period: '/mes', tagline: 'El que más nos piden. Por algo será.',
        items: ['16 piezas para redes', '4 reels editados', 'Sesión de fotos mensual', 'Manejo de 2 redes sociales', 'Reporte mensual de métricas'],
        featured: true,
      },
      {
        id: 'licuado', name: 'Pack Licuado', price: '$ 550.000', period: '/mes', tagline: 'Todo mezclado, todo resuelto.',
        items: ['Contenido ilimitado (razonable)', '8 reels editados', '2 sesiones de fotos', 'Landing page o mantenimiento web', 'Redacción de textos', 'Reunión quincenal de estrategia'],
      },
    ] as Package[],
  },
  portfolio: {
    kicker: 'Trabajos recientes',
    title: 'Portfolio',
    note: 'Mirá lo que hicimos',
    filterLabel: 'Filtrar trabajos',
    all: 'Todos',
    view: (title: string) => `Ver ${title}`,
    close: 'Cerrar',
    categories: { flyers: 'Flyers', web: 'Web', foto: 'Foto', video: 'Video', identidad: 'Identidad' } as Record<PortfolioCategory, string>,
  },
  team: {
    kicker: 'Quiénes somos',
    title: 'Detrás de escena',
    portraitAlt: (name: string) => `Retrato de ${name}`,
    galleryLabel: 'Fotos de sesiones',
    members: [
      { id: 'persona-1', name: 'Persona 1', role: 'Diseño & Foto', quote: 'Si no da ganas de sacarle captura, todavía no está terminado.', image: 'https://picsum.photos/seed/fruity-team-1/600/700' },
      { id: 'persona-2', name: 'Persona 2', role: 'Código & Video', quote: 'Hago que las cosas lindas también carguen rápido. Y que tengan buen ritmo.', image: 'https://picsum.photos/seed/fruity-team-2/600/700' },
    ] as TeamMember[],
    gallery: zip(btsSrcs, [
      'Armando luces en el estudio',
      'Revisando tomas en la cámara',
      'Escenografía con frutas',
      'Edición de video en la compu',
      'Equipo festejando una entrega',
    ]),
  },
  socials: {
    kicker: 'Redes',
    title: 'Seguinos',
    note: 'Lo que hacemos, día a día',
    newTab: '(se abre en una pestaña nueva)',
    feed: igSrcs.map((src, i) => ({ src, alt: `Publicación de Instagram ${i + 1}` })),
  },
  contact: {
    title: 'Contacto',
    intro: 'Contanos qué tenés en mente y te respondemos en menos de 48 hs. Si preferís, escribinos directo por WhatsApp.',
    whatsappDirect: 'WhatsApp directo',
    location: 'Resistencia, Chaco, Argentina',
    labels: { nombre: 'Nombre', email: 'Email', whatsapp: 'WhatsApp', servicio: 'Servicio', paquete: 'Paquete', mensaje: 'Mensaje' },
    placeholders: {
      nombre: 'Tu nombre',
      email: 'vos@mail.com',
      whatsapp: '362 4123456 (con cód. de área)',
      mensaje: 'Tengo un evento el mes que viene y necesito...',
    },
    chooseService: 'Elegí uno',
    noPackage: 'Ninguno por ahora',
    errors: {
      nombre: 'Decinos cómo te llamás.',
      email: 'Necesitamos tu email.',
      emailInvalid: 'Ese email no parece válido.',
      whatsapp: 'Dejanos tu WhatsApp.',
      whatsappInvalid: 'Revisá el número (con cód. de área).',
      servicio: 'Elegí un servicio.',
      mensaje: 'Contanos un poco qué necesitás.',
      paquete: 'Elegí un paquete o dejá "ninguno por ahora".',
    },
    submit: 'Enviar',
    sending: 'Enviando...',
    success: '¡Listo! Te escribimos en breve.',
  },
  footer: {
    where: 'Dónde estamos',
    sections: 'Secciones',
    socials: 'Redes',
  },
  chat: {
    open: 'Preguntanos',
    title: 'Asistente Fruity',
    close: 'Cerrar chat',
    greeting: '¡Hola! Soy el asistente de Fruity Studio. Preguntame por servicios, paquetes o cómo trabajamos.',
    placeholder: 'Escribí tu pregunta...',
    send: 'Enviar',
    inputLabel: 'Mensaje para el asistente',
    error: 'Algo falló. Probá de nuevo.',
    suggestions: ['¿Qué incluye el Pack Jugo?', '¿Hacen páginas web?', '¿Cómo los contacto?'],
    you: 'Vos',
    bot: 'Fruity',
  },
}

const en: Dictionary = {
  meta: {
    title: 'Fruity Studio — Creative studio in Resistencia, Chaco',
    description:
      'Two creatives from Resistencia making flyers, websites, photos and videos for brands and communities that want to stand out.',
  },
  nav: {
    label: 'Main',
    links: [
      { label: 'Services', href: '#servicios' },
      { label: 'Packages', href: '#paquetes' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Social', href: '#redes' },
      { label: 'Contact', href: '#contacto' },
    ],
    menu: 'Menu',
    close: 'Close',
    cta: "Let's talk",
    language: 'Language',
  },
  hero: {
    titleBefore: 'We design things that look good and',
    highlight: 'work.',
    kicker: 'Creative studio · Resistencia, Chaco',
    subtitle:
      'Two creatives from Resistencia making flyers, websites, photos and videos for brands and communities that want to stand out.',
    primaryCta: 'See packages',
    secondaryCta: 'See work',
    images: zip(heroImageSrcs, [
      'Colorful flyer on a table',
      'Studio photo session',
      'Website on a laptop',
      'Visual identity detail',
    ]),
  },
  marquee: ['Flyers', 'Web', 'Photo', 'Social', 'Identity', 'Video'],
  services: {
    kicker: 'What we do',
    title: 'Services',
    count: (n: number) => `${n} services`,
    items: [
      { id: 'flyers', name: 'Flyer design', description: 'Pieces that stop the scroll. Tell us about your event and we make it impossible to ignore.' },
      { id: 'web', name: 'Web development', description: 'Fast, beautiful, easy-to-use sites. See your brand working on any screen.' },
      { id: 'foto', name: 'Photography', description: "Product, portrait and backstage. We take the photo you'll want to use everywhere." },
      { id: 'redaccion', name: 'Copywriting', description: 'Copy with personality and no fluff. Say what you mean and get understood the first time.' },
      { id: 'redes', name: 'Social media management', description: 'We plan, design and publish. You run your business, we run the feed.' },
      { id: 'identidad', name: 'Visual identity (sprints)', description: 'Logo, palette and typefaces in short sprints. Walk away with a brand ready to use.' },
      { id: 'video', name: 'Video editing', description: 'Reels, TikToks and brand videos with rhythm. Send us your raw footage.' },
    ],
  },
  packages: {
    kicker: 'Clear pricing',
    title: 'Packages',
    note: 'No fine print',
    featuredBadge: 'Most popular',
    cta: 'I want this pack',
    items: [
      {
        id: 'semilla', name: 'Seed Pack', price: '$ 150.000', period: '/month', tagline: 'Start off on the right foot.',
        items: ['8 social media pieces', '1 event flyer', 'Content calendar', 'WhatsApp support'],
      },
      {
        id: 'jugo', name: 'Juice Pack', price: '$ 320.000', period: '/month', tagline: 'Our most requested. For a reason.',
        items: ['16 social media pieces', '4 edited reels', 'Monthly photo session', 'Management of 2 social networks', 'Monthly metrics report'],
        featured: true,
      },
      {
        id: 'licuado', name: 'Smoothie Pack', price: '$ 550.000', period: '/month', tagline: 'Everything blended, everything handled.',
        items: ['Unlimited content (within reason)', '8 edited reels', '2 photo sessions', 'Landing page or web maintenance', 'Copywriting', 'Bi-weekly strategy meeting'],
      },
    ],
  },
  portfolio: {
    kicker: 'Recent work',
    title: 'Portfolio',
    note: "See what we've made",
    filterLabel: 'Filter work',
    all: 'All',
    view: (title: string) => `View ${title}`,
    close: 'Close',
    categories: { flyers: 'Flyers', web: 'Web', foto: 'Photo', video: 'Video', identidad: 'Identity' },
  },
  team: {
    kicker: 'Who we are',
    title: 'Behind the scenes',
    portraitAlt: (name: string) => `Portrait of ${name}`,
    galleryLabel: 'Session photos',
    members: [
      { id: 'persona-1', name: 'Person 1', role: 'Design & Photo', quote: "If it doesn't make you want to screenshot it, it isn't finished yet.", image: 'https://picsum.photos/seed/fruity-team-1/600/700' },
      { id: 'persona-2', name: 'Person 2', role: 'Code & Video', quote: 'I make beautiful things load fast too. And keep a good rhythm.', image: 'https://picsum.photos/seed/fruity-team-2/600/700' },
    ],
    gallery: zip(btsSrcs, [
      'Setting up studio lights',
      'Reviewing shots on the camera',
      'Set design with fruit',
      'Editing video on the computer',
      'Team celebrating a delivery',
    ]),
  },
  socials: {
    kicker: 'Social',
    title: 'Follow us',
    note: 'What we do, day by day',
    newTab: '(opens in a new tab)',
    feed: igSrcs.map((src, i) => ({ src, alt: `Instagram post ${i + 1}` })),
  },
  contact: {
    title: 'Contact',
    intro: "Tell us what you have in mind and we'll get back to you within 48 hours. If you prefer, message us directly on WhatsApp.",
    whatsappDirect: 'WhatsApp us',
    location: 'Resistencia, Chaco, Argentina',
    labels: { nombre: 'Name', email: 'Email', whatsapp: 'WhatsApp', servicio: 'Service', paquete: 'Package', mensaje: 'Message' },
    placeholders: {
      nombre: 'Your name',
      email: 'you@mail.com',
      whatsapp: '362 4123456 (with area code)',
      mensaje: 'I have an event next month and I need...',
    },
    chooseService: 'Choose one',
    noPackage: 'None for now',
    errors: {
      nombre: 'Tell us your name.',
      email: 'We need your email.',
      emailInvalid: "That email doesn't look valid.",
      whatsapp: 'Leave us your WhatsApp.',
      whatsappInvalid: 'Check the number (with area code).',
      servicio: 'Choose a service.',
      mensaje: 'Tell us a bit about what you need.',
      paquete: 'Choose a package or leave "none for now".',
    },
    submit: 'Send',
    sending: 'Sending...',
    success: "Done! We'll get back to you soon.",
  },
  footer: {
    where: 'Where we are',
    sections: 'Sections',
    socials: 'Social',
  },
  chat: {
    open: 'Ask us',
    title: 'Fruity Assistant',
    close: 'Close chat',
    greeting: "Hi! I'm the Fruity Studio assistant. Ask me about services, packages or how we work.",
    placeholder: 'Type your question...',
    send: 'Send',
    inputLabel: 'Message for the assistant',
    error: 'Something went wrong. Try again.',
    suggestions: ["What's in the Juice Pack?", 'Do you build websites?', 'How do I contact you?'],
    you: 'You',
    bot: 'Fruity',
  },
}

export const dictionaries: Record<Locale, Dictionary> = { es, en }

export function getPortfolio(locale: Locale): PortfolioItem[] {
  return portfolioBase.map((item) => ({ ...item, title: portfolioTitles[locale][item.id] }))
}
