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
  email: 'fruitystudio.team@gmail.com',
  whatsapp: 'https://wa.me/5491178179995',
}

export const instagramUrl = 'https://instagram.com/TU_USUARIO'

export const socialLinks: SocialLink[] = [
  { id: 'instagram', label: 'Instagram', handle: '@TU_USUARIO', href: 'https://instagram.com/TU_USUARIO' },
  { id: 'tiktok', label: 'TikTok', handle: '@TU_USUARIO', href: 'https://tiktok.com/@TU_USUARIO' },
  { id: 'youtube', label: 'YouTube', handle: 'Fruity Studio', href: 'https://youtube.com/@TU_USUARIO' },
  { id: 'whatsapp', label: 'WhatsApp', handle: '+54 9 11 7817-9995', href: 'https://wa.me/5491178179995' },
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
    ] as NavLink[],
    menu: 'Menú',
    close: 'Cerrar',
    cta: 'Hablemos',
    language: 'Idioma',
  },
  hero: {
    titleBefore: 'Diseñamos cosas que',
    highlight: ['funcionan', 'se ven bien', 'se recuerdan'],
    kicker: 'Estudio creativo · Resistencia, Chaco',
    subtitle:
      'Somos un estudio creativo remoto con base en Argentina, trabajando para todo el mundo.',
    primaryCta: 'Ver paquetes',
    secondaryCta: 'Ver trabajos',
    images: zip(heroImageSrcs, [
      'Flyer colorido sobre una mesa',
      'Sesión de fotos en estudio',
      'Sitio web en una notebook',
      'Detalle de identidad visual',
    ]),
  },
  marquee: ['Flyers', 'Web', 'Redes', 'Identidad', 'Video'],
  services: {
    kicker: 'Lo que hacemos',
    title: 'Servicios',
    count: (n: number) => `${n} servicios`,
    items: [
      { id: 'flyers', name: 'Diseño de flyers', description: 'Piezas que frenan el scroll. Contanos tu evento y lo hacemos imposible de ignorar.' },
      { id: 'web', name: 'Desarrollo web', description: 'Sitios rápidos, lindos y fáciles de usar. Mirá tu marca funcionando en cualquier pantalla.' },
      { id: 'redaccion', name: 'Redacción', description: 'Textos con onda y sin vueltas. Decís lo que querés decir y te entienden a la primera.' },
      { id: 'redes', name: 'Manejo de redes sociales', description: 'Planificamos, diseñamos y publicamos tu contenido de forma estratégica.' },
      { id: 'identidad', name: 'Identidad visual', description: 'Logo, paleta de colores y tipografías, desarrollados en etapas cortas. Al final tenés una imagen definida lista para usar.' },
      { id: 'video', name: 'Edición de videos', description: 'Reels, TikToks, Shorts y videos institucionales. Nos mandás el material crudo y nosotros nos encargamos de la edición, el ritmo y el formato.' },
    ] as Service[],
  },
  packages: {
    kicker: 'Precios claros',
    title: 'Paquetes',
    subtitle: 'Manejo de redes sociales',
    note: 'Equivalente estimado en ARS, sujeto a la cotización del día',
    filterLabel: 'Filtrar paquetes por categoría',
    categories: {
      redes: 'Gestión de redes',
      software: 'Software',
    },
    featuredBadge: 'Más pedido',
    cta: 'Quiero este pack',
    items: [
      {
        id: 'citrico', name: 'Pack Cítrico', price: 'USD 100', period: '/mes', tagline: 'Dejá de preocuparte por qué vas a publicar',
        items: ['3 carruseles + 3 reels con captions', 'Sesión de revisión de perfil (videollamada)', 'Guion toma por toma por reel', '6 historias en destacadas + portadas (hasta 3)'],
      },
      {
        id: 'tropical', name: 'Pack Tropical', price: 'USD 199', period: '/mes', tagline: 'El más elegido. Hagamos que tu proyecto frene el scroll.',
        items: ['5 carruseles + 4 reels + captions', 'Sesión de revisión de perfil (videollamada)', 'Guion toma por toma por reel', 'Hasta 10 historias destacadas + 3 portadas', 'Respuestas guardadas en chat', 'Identidad visual (logo, paleta de colores y tipografías)'],
        featured: true,
      },
      {
        id: 'frutilla', name: 'Pack Frutilla', price: 'USD 350', period: '/mes', tagline: 'Vos te ocupás de tu proyecto, nosotros de tu presencia digital.',
        items: ['6 carruseles + 6 reels + copy', 'Sesión de revisión de perfil (videollamada)', 'Guion toma por toma por reel', 'Hasta 15 historias por semana', 'Respuestas a comentarios + respuestas guardadas', 'Identidad visual (logo, paleta de colores y tipografías)', 'Landing page'],
      },
    ] as Package[],
  },
  'web-development-packages': {
    kicker: 'A medida',
    title: 'Paquetes de desarrollo de software',
    subtitle: 'Tu catálogo, carrito y pago online en un solo lugar',
    note: 'Equivalente estimado en ARS, sujeto a la cotización del día',
    featuredBadge: 'Más pedido',
    cta: 'Quiero este pack',
    items: [
      {
        id: 'landing-page', name: 'Landing Page', price: 'USD 150', period: 'Pago único', tagline: 'Tu carta de presentación en la web.',
        items: ['Tu marca al frente — sin sensación de plantilla', 'Servicios + galería o catálogo, listo para recorrer', 'WhatsApp integrado — los mensajes llegan directo a tu chat', 'Contacto directo, sin formularios. Sin vueltas.'],
        featured: true,
      },
      {
        id: 'online-store', name: 'Tienda Online', price: 'USD 280', period: 'Pago único', tagline: 'Vendé 24/7 sin intermediarios',
        items: ['Catálogo listo para recorrer y comprar', 'Checkout + pago online integrado', 'Hasta 30 productos, configurados y listos para vender', 'Cero idas y vueltas: tus clientes compran solos'],
      },
      {
        id: 'custom-software', name: 'Software a Medida', price: 'Desde USD 300', period: 'pago único', tagline: 'Tu idea, hecha realidad',
        items: ['Aplicaciones Web y Móviles', 'Funciones 100% personalizadas', 'Sistemas de gestión / Dashboards', 'Integraciones y automatizaciones', 'Soporte y actualizaciones'],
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
      { id: 'person1', name: 'Julián Camilo', role: 'CM, Fotos y Videos', quote: 'Construyo y modero comunidades; me aseguro de que tu marca comunique de forma efectiva.', image: 'https://i.postimg.cc/bvVD579S/2edited.jpg' },
      { id: 'person2', name: 'Zukog', role: 'Código y Diseño', quote: 'Hago que las cosas se vean bien, funcionen bien y carguen rápido.', image: 'https://i.yourimageshare.com/nVPCm6JvZk.jpg' },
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
    links: socialLinks,
    feed: igSrcs.map((src, i) => ({ src, alt: `Publicación de Instagram ${i + 1}` })),
  },
  contactInfo,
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
  cookies: {
    label: 'Aviso de cookies',
    message: 'Usamos cookies para mejorar tu experiencia en el sitio.',
    accept: 'Aceptar',
    reject: 'Rechazar',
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
    ],
    menu: 'Menu',
    close: 'Close',
    cta: "Let's talk",
    language: 'Language',
  },
  hero: {
    titleBefore: 'We design things that',
    highlight: ['work', 'look good', 'are remembered'],
    kicker: 'Creative studio · Resistencia, Chaco',
    subtitle:
      'We are a creative studio remote based in Argentina, working worldwide.',
    primaryCta: 'See packages',
    secondaryCta: 'See work',
    images: zip(heroImageSrcs, [
      'Colorful flyer on a table',
      'Studio photo session',
      'Website on a laptop',
      'Visual identity detail',
    ]),
  },
  marquee: ['Flyers', 'Web', 'Social', 'Identity', 'Video'],
  services: {
    kicker: 'What we do',
    title: 'Services',
    count: (n: number) => `${n} services`,
    items: [
      { id: 'flyers', name: 'Flyer design', description: 'Pieces that stop the scroll. Tell us about your event and we make it impossible to ignore.' },
      { id: 'web', name: 'Web development', description: 'Fast, beautiful, easy-to-use sites. See your brand working on any screen.' },
      { id: 'redaccion', name: 'Copywriting', description: 'Copy with personality and no fluff. Say what you mean and get understood the first time.' },
      { id: 'redes', name: 'Social media management', description: 'We plan, design, and publish your content strategically.' },
      { id: 'identidad', name: 'Visual identity', description: 'Logo, color palette, and typography, developed in short stages. In the end, you have a defined image ready to use.' },
      { id: 'video', name: 'Video editing', description: 'Reels, TikToks, Shorts, and corporate videos. You send us the raw footage, and we take care of the editing, pacing, and formatting.' },
    ],
  },
  packages: {
    kicker: 'Clear pricing',
    title: 'Packages',
    subtitle: 'Social media management',
    note: 'Estimated equivalent in ARS, subject to the daily exchange rate',
    filterLabel: 'Filter packages by category',
    categories: {
      redes: 'Social media',
      software: 'Software',
    },
    featuredBadge: 'Best seller',
    cta: 'I want this pack',
    items: [
      {
        id: 'citrico', name: 'Citrus Pack', price: 'USD 100', period: '/month', tagline: 'Stop worrying about what you’re going to post',
        items: ['3 carousels + 3 reels with captions', 'Profile review session (video call)', 'Shot-by-shot script per reel', '6 stories in highlights + covers (up to 3)'],
      },
      {
        id: 'tropical', name: 'Tropical Pack', price: 'USD 199', period: '/month', tagline: "The most chosen. Let's make your project stop the scroll.",
        items: ['5 carousels + 4 reels + captions', 'Profile review session (video call)', 'Shot-by-shot script per reel', 'Up to 10 highlighted stories + 3 covers', 'Saved replies in chat', 'Visual identity (logo, color palette, and typography)'],
        featured: true,
      },
      {
        id: 'frutilla', name: 'Strawberry Pack', price: 'USD 350', period: '/month', tagline: "You take care of your project, we'll take care of your digital presence.",
        items: ['6 carousels + 6 reels + copy', 'Profile review session (video call)', 'Shot-by-shot script per reel', 'Up to 15 stories per week', 'Replies to comments + saved replies', 'Visual identity (logo, color palette, and typography)', 'Landing page'],
      },
    ],
  },
  'web-development-packages': {
    kicker: 'Custom made',
    title: 'Software development packages',
    subtitle: 'Your catalog, cart and online payment in one place',
    note: 'Estimated equivalent in ARS, subject to the daily exchange rate',
    featuredBadge: 'Best seller',
    cta: 'I want this pack',
    items: [
      {
        id: 'landing-page', name: 'Landing Page', price: 'USD 150', period: 'One-time', tagline: 'Your calling card on the www.',
        items: ['Your brand front and center — no template feel', 'Services + gallery or catalog, ready to browse', 'WhatsApp built in — messages land straight in your chat', 'Direct contact, no forms. — Cut out the middle.'],
        featured: true,
      },
      {
        id: 'online-store', name: 'Online Store', price: 'USD 280', period: 'One-time', tagline: 'Sell 24/7 with no middlemen',
        items: ['Catalog ready to browse and buy', 'Checkout + online payment built in', 'Up to 30 products, set up and ready to go', 'Zero back-and-forth: customers buy on their own'],
      },
      {
        id: 'custom-software', name: 'Custom Software', price: 'From USD 300', period: 'one-time', tagline: 'Your idea, brought to life',
        items: ['Web & Mobile Applications', '100% customized functions', 'Management systems / Dashboards', 'Integrations and automations', 'Support and updates'],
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
      { id: 'person1', name: 'Julián Camilo', role: 'CM, Photos & Videos', quote: 'I build and moderate communities; I ensure your brand communicates effectively.', image: 'https://i.postimg.cc/bvVD579S/2edited.jpg' },
      { id: 'person2', name: 'Zukog', role: 'Code & Design', quote: 'I make things look good, function well, and load quickly.', image: 'https://i.yourimageshare.com/nVPCm6JvZk.jpg' },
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
    links: socialLinks,
    feed: igSrcs.map((src, i) => ({ src, alt: `Instagram post ${i + 1}` })),
  },
  contactInfo,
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
  cookies: {
    label: 'Cookie notice',
    message: 'We use cookies to improve your experience on our site.',
    accept: 'Accept',
    reject: 'Decline',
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
