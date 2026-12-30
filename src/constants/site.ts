export const SITE = {
  name: 'OtterTurn',
  tagline: 'Sistema de turnos online con recordatorios automáticos',
  description:
    'OtterTurn (by Otterly) es la plataforma SaaS de gestión y reserva online de turnos con sitio web propio, código QR y recordatorios automáticos por WhatsApp y Email.',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://otterturn.com',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || 'hola@otterturn.com',
  whatsappNumber: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '5491100000000',
  instagram: import.meta.env.PUBLIC_INSTAGRAM_URL || 'https://instagram.com/otterly.ar',
  locale: 'es_AR',
  creator: {
    name: 'Otterly',
    url: 'https://otter-ly.netlify.app/',
    tagline: 'Estudio de desarrollo de software y soluciones digitales',
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Cómo funciona', href: '/#como-funciona' },
  { label: 'Módulos', href: '/#modulos' },
  { label: 'Sitio Web', href: '/#sitio-reservas' },
  { label: 'Precios', href: '/#precios' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export const FOOTER_LINKS = {
  producto: [
    { label: 'Onboarding por rubro', href: '/#como-funciona' },
    { label: 'Módulos del panel', href: '/#modulos' },
    { label: 'Mi Sitio Web y QR', href: '/#sitio-reservas' },
    { label: 'Planes y precios', href: '/precios' },
  ],
  empresa: [
    { label: 'Contacto', href: '/contacto' },
    { label: 'Preguntas frecuentes', href: '/#faq' },
    { label: 'Portfolio de Otterly', href: SITE.creator.url, external: true },
    { label: 'Términos y condiciones', href: '/legal/terminos' },
    { label: 'Política de privacidad', href: '/legal/privacidad' },
  ],
} as const;
