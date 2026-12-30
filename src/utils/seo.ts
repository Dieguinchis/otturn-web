import { SITE } from '@constants/site';

export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function buildTitle(pageTitle?: string): string {
  if (!pageTitle) {
    return `${SITE.name} — ${SITE.tagline}`;
  }
  if (pageTitle.includes(SITE.name)) {
    return pageTitle;
  }
  return `${pageTitle} | ${SITE.name}`;
}

export function buildCanonical(pathname: string): string {
  const base = SITE.url.replace(/\/$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath}`;
}

export function getSoftwareApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: SITE.description,
    url: SITE.url,
    creator: {
      '@type': 'Organization',
      name: SITE.creator.name,
      url: SITE.creator.url,
    },
    featureList: [
      'Reserva online de turnos 24/7',
      'Sitio web propio personalizable con código QR',
      'Recordatorios automáticos por WhatsApp y Email',
      'Agenda diaria y mensual con bloqueo de feriados',
      'Dashboard de facturación, ticket promedio y rankings',
      'Onboarding inteligente por rubro',
      'Gestión de equipo, horarios, servicios y clientes',
    ],
  };
}

export function getFaqSchema(
  items: ReadonlyArray<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
