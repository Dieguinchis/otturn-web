export interface ModuleItem {
  id: string;
  label: string;
  routeTag: string;
  title: string;
  description: string;
  highlights: string[];
  mockupKey: 'dashboard' | 'agenda' | 'services' | 'team' | 'clients';
}

export const MODULES: ModuleItem[] = [
  {
    id: 'agenda',
    label: 'Agenda y Turnos',
    routeTag: '/agenda',
    title: 'Agenda mensual y diaria con control real de ocupación',
    description:
      'Organizá cada cita del equipo en segundos, registrá turnos presenciales o telefónicos y bloqueá feriados o días no laborables automáticamente.',
    highlights: [
      'Vistas Mensual y Diaria con lectura clara de horarios disponibles.',
      'Estados completos: Pendiente, Confirmada, Completada, Cancelada y No asistió.',
      'Alta manual, reprogramación rápida y bloqueo de feriados nacionales.',
    ],
    mockupKey: 'agenda',
  },
  {
    id: 'dashboard',
    label: 'Dashboard y Métricas',
    routeTag: '/dashboard',
    title: 'Control total de facturación y rendimiento en tiempo real',
    description:
      'Dejá de adivinar cómo viene el mes. Visualizá ingresos realizados vs. esperados, ocupación del equipo y qué canal te trae más clientes.',
    highlights: [
      'Ingresos realizados vs. previstos, ticket medio y curva de evolución diaria.',
      'Desglose por medio de pago (efectivo, transferencia, débito y crédito).',
      'Origen de cada reserva (Web, WhatsApp, presencial, teléfono) y rankings top.',
    ],
    mockupKey: 'dashboard',
  },
  {
    id: 'services',
    label: 'Servicios y Categorías',
    routeTag: '/services',
    title: 'Catálogo profesional listo para reservar online',
    description:
      'Cargá tus servicios con precio, duración exacta, descripción e imagen. Agrupalos en categorías para que tus clientes elijan sin dudas.',
    highlights: [
      'Duración en minutos, precio, foto y activación/desactivación con un clic.',
      'Agrupación ordenada por categorías y filtros rápidos en PC y móvil.',
      'Precargado automáticamente según tu rubro durante el onboarding inicial.',
    ],
    mockupKey: 'services',
  },
  {
    id: 'team',
    label: 'Equipo y Horarios',
    routeTag: '/employees',
    title: 'Cada profesional con sus servicios y agenda sincronizada',
    description:
      'Sumá a todo tu staff, definí qué prestaciones realiza cada persona y configurá sus jornadas laborales desde un editor visual simple.',
    highlights: [
      'Alta ilimitada de profesionales y asignación específica de servicios.',
      'Editor visual de horarios laborales por día de la semana.',
      'Sincronizado automáticamente con los días operativos y feriados del negocio.',
    ],
    mockupKey: 'team',
  },
  {
    id: 'clients',
    label: 'Base de Clientes',
    routeTag: '/clients',
    title: 'Conocé a tus clientes y hacelos volver más seguido',
    description:
      'Cada reserva construye automáticamente tu base de datos con historial y etiquetas inteligentes para que puedas fidelizar mejor a tus clientes.',
    highlights: [
      'Ficha completa de contacto e historial de turnos por cliente.',
      'Segmentación con etiquetas de comportamiento (nuevos, frecuentes, VIP).',
      'Historial ordenado para seguimiento y promociones personalizadas.',
    ],
    mockupKey: 'clients',
  },
];
