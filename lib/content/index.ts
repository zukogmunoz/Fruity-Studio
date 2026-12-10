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
import { getPortfolioCover, getPortfolioImages, isLocale } from './utils'

export { defaultLocale, locales, isLocale, getPortfolioCover, getPortfolioImages }
export type {
  Dictionary,
  LegalDocumentProps,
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

const portfolioImages = (id: string, width: number, height: number): ImageItem[] =>
  ['', '-2', '-3'].map((suffix) => ({
    src: `https://picsum.photos/seed/fruity-${id}${suffix}/${width}/${height}`,
    alt: '',
  }))

const portfolioBase: Omit<PortfolioItem, 'title' | 'description'>[] = [
  { id: 'p1', category: 'flyers', images: portfolioImages('p1', 600, 800), width: 600, height: 800, year: 2025 },
  { id: 'p2', category: 'identidad', images: portfolioImages('p2', 600, 600), width: 600, height: 600, year: 2025 },
  { id: 'p3', category: 'web', images: portfolioImages('p3', 600, 420), width: 600, height: 420, year: 2026 },
  { id: 'p4', category: 'foto', images: portfolioImages('p4', 600, 900), width: 600, height: 900, year: 2024 },
  { id: 'p5', category: 'video', images: portfolioImages('p5', 600, 340), width: 600, height: 340, year: 2026 },
  { id: 'p6', category: 'identidad', images: portfolioImages('p6', 600, 750), width: 600, height: 750, year: 2025 },
  { id: 'p7', category: 'foto', images: portfolioImages('p7', 600, 500), width: 600, height: 500, year: 2024 },
  { id: 'p8', category: 'flyers', images: portfolioImages('p8', 600, 860), width: 600, height: 860, year: 2026 },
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

const portfolioDescriptions: Record<Locale, Record<string, string>> = {
  es: {
    p1: 'Flyers y piezas para redes del festival chamamecero: una identidad vibrante inspirada en el litoral, pensada para frenar el scroll y llenar la pista.',
    p2: 'Identidad visual completa para la panadería: logo, paleta cálida y tipografías artesanales que transmiten tradición y cercanía en cada packaging y cartel.',
    p3: 'Sitio web institucional para el club de remo: historia, actividades y noticias del río en una experiencia rápida y accesible desde cualquier dispositivo.',
    p4: 'Serie fotográfica de retratos urbanos con luz natural: personajes reales de la ciudad en locaciones cotidianas, con una paleta íntima y cinematográfica.',
    p5: 'Cobertura audiovisual de la feria de diseño: piezas cortas para redes y registro completo del evento, con testimonios de emprendedores y artesanos de la región.',
    p6: 'Branding integral para la cervecería artesanal: etiqueta, imagen de marca y sistema gráfico para sus variedades, con raíces bien chaqueñas.',
    p7: 'Registro fotográfico de la bienal internacional de esculturas: las obras monumentales en diálogo con el espacio público y la mirada de los visitantes.',
    p8: 'Campaña gráfica para el ciclo de recitales: afiches y piezas digitales con una estética nocturna, eléctrica y bien local.',
  },
  en: {
    p1: 'Flyers and social media pieces for the chamamé festival: a vibrant identity inspired by the Litoral region, designed to stop the scroll and fill the dance floor.',
    p2: 'Complete visual identity for the bakery: logo, warm color palette and handcrafted typography that convey tradition and warmth in every package and sign.',
    p3: 'Institutional website for the rowing club: history, activities and river news in a fast experience that works beautifully on any device.',
    p4: 'Urban portrait photography series shot with natural light: real people of the city in everyday locations, with an intimate, cinematic palette.',
    p5: 'Audiovisual coverage of the design fair: short social pieces and a full event record, featuring testimonials from regional makers and entrepreneurs.',
    p6: 'Full branding for the craft brewery: labels, brand image and a graphic system for its varieties, with deep Chaco roots.',
    p7: 'Photographic record of the international sculpture biennial: monumental works in dialogue with public space and the gaze of their visitors.',
    p8: 'Graphic campaign for the live music series: posters and digital pieces with a night-time, electric and proudly local aesthetic.',
  },
}

export function getPortfolio(locale: Locale): PortfolioItem[] {
  return portfolioBase.map((item) => ({
    ...item,
    title: portfolioTitles[locale][item.id],
    description: portfolioDescriptions[locale][item.id],
  }))
}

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
    titleBefore: 'Creamos cosas que',
    highlight: ['funcionan', 'se ven bien', 'se recuerdan'],
    kicker: 'Estudio creativo · Resistencia, Chaco',
    subtitle:
      'Somos un estudio creativo remoto con base en Argentina, trabajando para todo el mundo.',
    primaryCta: 'Ver paquetes',
    secondaryCta: 'Ver trabajos',
  },
  marquee: ['Flyers', 'Web', 'Redes', 'Identidad', 'Video'],
  services: {
    kicker: 'Lo que hacemos',
    title: 'Servicios',
    count: (n: number) => `${n} servicios`,
    cta: 'Quiero más información',
    items: [
      { id: 'flyers', name: 'Diseño de flyers', description: 'Piezas que frenan el scroll. Contanos tu proyecto y lo hacemos imposible de ignorar.' },
      { id: 'web', name: 'Desarrollo de software', description: 'Sitios rápidos, lindos y fáciles de usar. Mirá tu marca funcionando en cualquier pantalla.' },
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
        id: 'custom-software', name: 'Software a Medida', price: 'USD 300', period: 'pago único', tagline: 'Tu idea, hecha realidad',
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
    previous: 'Anterior',
    next: 'Siguiente',
    categories: { flyers: 'Flyers', web: 'Web', foto: 'Foto', video: 'Video', identidad: 'Identidad' } as Record<PortfolioCategory, string>,
    items: getPortfolio('es'),
    empty: 'Todavía no hay trabajos en esta categoría.',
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
    customService: 'Prefiero algo a medida',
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
    consentBefore: 'Acepto la',
    privacyLink: 'Política de privacidad',
    consentAfter: 'y autorizo el uso de mis datos únicamente para responder mi consulta.',
  },
  footer: {
    where: 'Dónde estamos',
    sections: 'Secciones',
    socials: 'Redes',
    privacy: 'Privacidad',
    terms: 'Términos',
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
  legal: {
    back: 'Volver al inicio',
    privacy: {
      title: 'Política de privacidad',
      updatedAt: 'Última actualización: diciembre de 2026',
      intro:
        'En Fruity Studio recopilamos la mínima información necesaria para responder tu consulta y hacer funcionar el sitio. Esta página te cuenta exactamente qué datos se guardan, con quién se comparten y cómo protegerlos. Si no estás de acuerdo, podés usar el sitio sin enviarnos el formulario de contacto.',
      sections: [
        {
          heading: 'Qué recopilamos',
          body: [
            'Datos del formulario de contacto (solo si lo enviás y aceptás esta política): nombre, dirección de correo electrónico, número de WhatsApp, servicio y paquete que elegiste, y el mensaje que escribís.',
            'Preferencias locales de tu navegador: idioma elegido, tema claro/oscuro y un registro temporal de tu último envío para evitar spam (bloqueo de 48 horas por correo). Se guardan solo en tu dispositivo.',
            'No recopilamos ni pedimos: ubicación precisa, cámara, micrófono, contactos, notificaciones push ni datos de tarjetas o pagos. Tampoco usamos cookies de rastreo, publicidad o analítica.',
          ],
        },
        {
          heading: 'Para qué usamos tus datos',
          body: [
            'Responder tu consulta y, si contratás, coordinar el trabajo solicitado.',
            'Enviarte el aviso interno correspondiente y evitar envíos duplicados o spam.',
            'Recordar tus preferencias de idioma y tema entre visitas.',
          ],
        },
        {
          heading: 'Con quién compartimos datos',
          body: [
            'Google Firebase (Firestore): almacena los envíos del formulario y el contenido del sitio, con cifrado en reposo y transmisión cifrada (TLS).',
            'Resend: recibe los datos del formulario únicamente para enviar el correo de aviso a nuestro estudio.',
            'Proveedores de imágenes y recursos de terceros: al cargar el sitio, tu navegador puede contactar a los servidores que alojan las fotos e imágenes 3D que ves (por ejemplo, servicios de imágenes de muestra). Esas conexiones exponen tu dirección IP a esos proveedores, como ocurre en cualquier sitio web.',
            'No vendemos tus datos personales ni los compartimos con fines publicitarios.',
          ],
        },
        {
          heading: 'Cookies y almacenamiento local',
          body: [
            'Este sitio no instala cookies propias de rastreo. Usamos almacenamiento local del navegador (localStorage) para recordar: idioma (fruity-locale), tema (fruity-theme) y la hora de tu último envío del formulario (fruity-contact-last-sent).',
            'El panel de administración (de uso interno) inicia sesión con Firebase Authentication, que puede guardar datos de sesión en tu navegador. Podés borrar el almacenamiento local del sitio en cualquier momento desde los ajustes de tu navegador; solo se perderán tus preferencias.',
          ],
        },
        {
          heading: 'Cómo protegemos tus datos',
          body: [
            'Cifrado en reposo y en tránsito en la base de datos (Firestore) y uso de conexiones HTTPS/TLS.',
            'Reglas de acceso del servidor: solo las personas autorizadas del estudio pueden leer los mensajes, y cada envío se valida en el servidor (tipos, tamaños y formato) antes de guardarse.',
            'El identificador de cada envío es un hash SHA-256 de tu correo: tu dirección no queda expuesta en el identificador del registro.',
            'Las claves de servicios externos viven únicamente en el servidor; nunca en el código que ve tu navegador.',
            'Bloqueo anti-spam de 48 horas por correo y controles anti-bots en el formulario.',
          ],
        },
        {
          heading: 'Tus derechos',
          body: [
            'Podés pedir acceso, corrección, supresión u oposición sobre tus datos en cualquier momento escribiéndonos a fruitystudio.team@gmail.com. Respondemos estas solicitudes sin costo y dentro de los plazos de la Ley 25.326 de Protección de Datos Personales (Argentina).',
          ],
        },
        {
          heading: 'Cambios en esta política',
          body: [
            'Si cambiamos cómo tratamos tus datos, actualizamos esta página y su fecha. El uso del sitio después de un cambio implica la aceptación de la versión vigente.',
          ],
        },
      ],
    },
    terms: {
      title: 'Términos de uso',
      updatedAt: 'Última actualización: diciembre de 2026',
      intro:
        'Al navegar este sitio aceptás estos términos. Son breves a propósito: describen qué podés esperar de Fruity Studio, qué queda fuera de nuestra responsabilidad y cómo formalizamos un trabajo cuando decidís contratar.',
      sections: [
        {
          heading: 'Qué es este sitio',
          body: [
            'El sitio presenta nuestros servicios, paquetes y trabajos con fines informativos y comerciales. Los precios, contenidos y ejemplos mostrados son referenciales y se confirman al cotizar cada proyecto.',
          ],
        },
        {
          heading: 'Lo que podés hacer',
          body: [
            'Navegar el sitio, ver el portfolio y usar el formulario de contacto para pedir información o cotizaciones.',
            'Compartir enlaces a nuestras páginas en redes o mensajería.',
          ],
        },
        {
          heading: 'Lo que no podés hacer',
          body: [
            'Usar el sitio con fines ilegales, fraudulentos o para suplantar a otra persona.',
            'Intentar vulnerar la seguridad del sitio, extraer datos de forma masiva (scraping) o interferir con su funcionamiento.',
            'Reutilizar nuestros textos, marca o diseños sin autorización, salvo cita breve con atribución.',
          ],
        },
        {
          heading: 'Propiedad intelectual',
          body: [
            'Los textos, la marca Fruity Studio, el logotipo y el diseño del sitio pertenecen al estudio o a sus autores. Las imágenes y recursos de terceros (fotos de ejemplo, bibliotecas 3D, íconos) pertenecen a sus respectivos autores y se usan según sus licencias.',
          ],
        },
        {
          heading: 'Formularios y contratación',
          body: [
            'Enviar el formulario no crea por sí solo una relación contractual ni una reserva: sirve para iniciar una conversación. Un trabajo se formaliza únicamente mediante un acuerdo concreto (alcance, precio y plazos) entre las partes.',
          ],
        },
        {
          heading: 'Responsabilidad',
          body: [
            'El sitio se ofrece «tal cual»: hacemos lo posible por mantenerlo disponible y actualizado, pero no garantizamos funcionamiento ininterrumpido ni ausencia total de errores.',
            'Hasta el máximo permitido por la ley, no respondemos por daños derivados del uso del sitio, de interrupciones de servicios externos (hosting, bases de datos, correo, redes de terceros) ni de contenidos de sitios enlazados, sobre los cuales no tenemos control.',
            'Nada de lo anterior limita tus derechos como consumidor ni nuestra responsabilidad por los trabajos que efectivamente contratamos y ejecutamos.',
          ],
        },
        {
          heading: 'Cambios y ley aplicable',
          body: [
            'Podemos modificar estos términos y el contenido del sitio en cualquier momento; la versión vigente es la publicada en esta página, con su fecha de actualización.',
            'Estos términos se rigen por las leyes de la República Argentina.',
          ],
        },
      ],
    },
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
    titleBefore: 'We create things that',
    highlight: ['work', 'look good', 'are remembered'],
    kicker: 'Creative studio · Resistencia, Chaco',
    subtitle:
      'We are a creative studio remote based in Argentina, working worldwide.',
    primaryCta: 'See packages',
    secondaryCta: 'See work',
  },
  marquee: ['Flyers', 'Web', 'Social', 'Identity', 'Video'],
  services: {
    kicker: 'What we do',
    title: 'Services',
    count: (n: number) => `${n} services`,
    cta: 'I want more information',
    items: [
      { id: 'flyers', name: 'Flyer design', description: 'Pieces that stop the scroll. Tell us about your project and we make it impossible to ignore.' },
      { id: 'web', name: 'Software development', description: 'Fast, beautiful, easy-to-use sites. See your brand working on any screen.' },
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
    previous: 'Previous',
    next: 'Next',
    categories: { flyers: 'Flyers', web: 'Web', foto: 'Photo', video: 'Video', identidad: 'Identity' },
    items: getPortfolio('en'),
    empty: 'There are no works in this category yet.',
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
    customService: 'I prefer something custom',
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
    consentBefore: 'I accept the',
    privacyLink: 'Privacy Policy',
    consentAfter: 'and authorize the use of my data solely to reply to my inquiry.',
  },
  footer: {
    where: 'Where we are',
    sections: 'Sections',
    socials: 'Social',
    privacy: 'Privacy',
    terms: 'Terms',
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
  legal: {
    back: 'Back to home',
    privacy: {
      title: 'Privacy Policy',
      updatedAt: 'Last updated: December 2026',
      intro:
        'At Fruity Studio we collect only the minimum information needed to answer your inquiry and run the site. This page explains exactly what data is stored, who it is shared with, and how it is protected. If you do not agree, you can use the site without submitting the contact form.',
      sections: [
        {
          heading: 'What we collect',
          body: [
            'Contact form data (only if you submit it and accept this policy): name, email address, WhatsApp number, the service and package you picked, and the message you write.',
            'Local browser preferences: chosen language, light/dark theme, and a temporary record of your last submission to prevent spam (48-hour per-email cooldown). These live only on your device.',
            'We do not collect or ask for: precise location, camera, microphone, contacts, push notifications, or card/payment details. We also do not use tracking, advertising, or analytics cookies.',
          ],
        },
        {
          heading: 'Why we use your data',
          body: [
            'To reply to your inquiry and, if you hire us, to coordinate the requested work.',
            'To send the corresponding internal notification email and prevent duplicate submissions or spam.',
            'To remember your language and theme preferences between visits.',
          ],
        },
        {
          heading: 'Who we share data with',
          body: [
            'Google Firebase (Firestore): stores form submissions and site content, with encryption at rest and encrypted transport (TLS).',
            'Resend: receives your form data solely to send the notification email to our studio.',
            'Third-party image and asset providers: when the site loads, your browser may contact the servers hosting the photos and 3D imagery you see (for example, sample-image services). Those connections expose your IP address to those providers, as on any website.',
            'We do not sell your personal data or share it for advertising purposes.',
          ],
        },
        {
          heading: 'Cookies and local storage',
          body: [
            'This site sets no first-party tracking cookies. We use browser local storage to remember: language (fruity-locale), theme (fruity-theme), and your last form submission time (fruity-contact-last-sent).',
            'The admin panel (internal use only) signs in with Firebase Authentication, which may store session data in your browser. You can clear this site\u2019s local storage at any time in your browser settings; you will only lose your preferences.',
          ],
        },
        {
          heading: 'How we protect your data',
          body: [
            'Encryption at rest and in transit in the database (Firestore), plus HTTPS/TLS connections.',
            'Server access rules: only authorized studio members can read messages, and every submission is validated server-side (types, sizes, and format) before being stored.',
            'Each submission\u2019s identifier is a SHA-256 hash of your email: your address is never exposed in the record identifier.',
            'Third-party service keys live only on the server, never in code your browser sees.',
            'A 48-hour anti-spam cooldown per email plus anti-bot controls on the form.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'You may request access, correction, deletion, or object to the processing of your data at any time by writing to fruitystudio.team@gmail.com. We answer these requests free of charge within the timeframes of Argentina\u2019s Personal Data Protection Law 25,326.',
          ],
        },
        {
          heading: 'Changes to this policy',
          body: [
            'If we change how we handle your data, we will update this page and its date. Using the site after a change means you accept the current version.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      updatedAt: 'Last updated: December 2026',
      intro:
        'By browsing this site you accept these terms. They are intentionally brief: they describe what you can expect from Fruity Studio, what falls outside our responsibility, and how work is formalized when you decide to hire us.',
      sections: [
        {
          heading: 'What this site is',
          body: [
            'The site presents our services, packages, and work for informational and commercial purposes. Prices, content, and examples shown are reference-only and are confirmed when each project is quoted.',
          ],
        },
        {
          heading: 'What you can do',
          body: [
            'Browse the site, view the portfolio, and use the contact form to request information or quotes.',
            'Share links to our pages on social media or messaging apps.',
          ],
        },
        {
          heading: 'What you cannot do',
          body: [
            'Use the site for unlawful or fraudulent purposes, or to impersonate another person.',
            'Attempt to breach the site\u2019s security, scrape data at scale, or interfere with its operation.',
            'Reuse our texts, brand, or designs without permission, except for brief attributed quotes.',
          ],
        },
        {
          heading: 'Intellectual property',
          body: [
            'Texts, the Fruity Studio brand, logo, and site design belong to the studio or its authors. Third-party images and assets (sample photos, 3D libraries, icons) belong to their respective authors and are used under their licenses.',
          ],
        },
        {
          heading: 'Forms and hiring',
          body: [
            'Submitting the form does not by itself create a contractual relationship or a booking: it starts a conversation. Work is formalized only through a concrete agreement (scope, price, and deadlines) between the parties.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'The site is offered \u201cas is\u201d: we do our best to keep it available and up to date, but we do not guarantee uninterrupted operation or a complete absence of errors.',
            'To the maximum extent permitted by law, we are not liable for damages arising from use of the site, interruptions of external services (hosting, databases, email, third-party networks), or content on linked sites, over which we have no control.',
            'Nothing above limits your consumer rights or our responsibility for work we actually contract and deliver.',
          ],
        },
        {
          heading: 'Changes and governing law',
          body: [
            'We may modify these terms and the site content at any time; the current version is the one published on this page, with its update date.',
            'These terms are governed by the laws of the Argentine Republic.',
          ],
        },
      ],
    },
  },
}

export const dictionaries: Record<Locale, Dictionary> = { es, en }
