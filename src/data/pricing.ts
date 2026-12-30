export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  priceSubtext: string;
  featured?: boolean;
  ctaLabel: string;
  ctaMessage: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'simple',
    name: 'Simple',
    description: 'Agenda online, QR y recordatorios automáticos.',
    priceLabel: 'Consultar',
    priceSubtext: 'Abono mensual · Sin comisiones',
    ctaLabel: 'Elegir Simple',
    ctaMessage: 'Hola! Quiero consultar el precio del Plan Simple de OtterTurn.',
    features: [
      'Onboarding precargado por rubro',
      'Agenda, dashboard, equipo y clientes',
      'Sitio web simple + código QR',
      'Recordatorios automáticos (WhatsApp y Email)',
    ],
  },
  {
    id: 'personalization',
    name: 'Personalization',
    description: 'Automatización completa, seguimiento y campañas.',
    priceLabel: 'Consultar',
    priceSubtext: 'Para equipos en crecimiento',
    featured: true,
    ctaLabel: 'Elegir Personalization',
    ctaMessage: 'Hola! Me interesa el Plan Personalization de OtterTurn.',
    features: [
      'Todo lo del Plan Simple',
      'Seguimiento automático post-servicio',
      'Campañas promocionales automáticas',
      'Reglas personalizadas cliente por cliente',
    ],
  },
  {
    id: 'custom',
    name: 'Sitio Custom',
    description: 'Tu marca con diseño exclusivo y dominio propio.',
    priceLabel: 'A medida',
    priceSubtext: 'Diseñado por Otterly',
    ctaLabel: 'Cotizar Custom',
    ctaMessage: 'Hola! Quiero cotizar OtterTurn con Sitio Web Personalizado (Custom).',
    features: [
      'Todo lo de Personalization',
      'Diseño a medida + dominio propio',
      'Galería y fotos por servicio',
      'SEO local + soporte directo',
    ],
  },
];
