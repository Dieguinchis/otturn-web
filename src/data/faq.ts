export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cuánto tiempo lleva empezar a usar OtterTurn?',
    answer:
      'Menos de 5 minutos. En tu primer ingreso elegís el rubro de tu negocio (barbería, peluquería, estética, salud, tatuajes, etc.) y el onboarding inteligente te precarga automáticamente categorías, servicios, precios y duraciones editables para que nunca arranques con el panel vacío.',
  },
  {
    question: '¿Mis clientes tienen que descargar alguna aplicación para sacar turno?',
    answer:
      'No. Cada negocio recibe su propio Sitio Web de Reservas con link único y código QR descargable. Tus clientes entran desde Instagram, WhatsApp o escaneando el QR en tu local y reservan desde el navegador de su celular en segundos.',
  },
  {
    question: '¿Cómo funcionan los recordatorios automáticos de turnos?',
    answer:
      'OtterTurn envía recordatorios y confirmaciones automáticas por WhatsApp y correo electrónico antes de cada cita para reducir ausencias, además de permitir seguimiento post-servicio y campañas promocionales configurables.',
  },
  {
    question: '¿Qué diferencia hay entre el Sitio Simple y el Sitio Personalizado (Custom)?',
    answer:
      'El Sitio Simple viene listo para usar y es 100% autoadministrable en pocos pasos (logo, colores, banner, horarios, ubicación y redes). El Sitio Personalizado (custom) es diseñado a medida por Otterly, incluye dominio propio, galería general del negocio y fotos individuales por cada servicio.',
  },
  {
    question: '¿Puedo agendar turnos manuales de clientes que llaman o vienen al local?',
    answer:
      'Sí. Desde la Agenda podés cargar turnos presenciales o telefónicos en segundos, reprogramarlos fácilmente, marcar estados (Pendiente, Confirmada, Completada, Cancelada o No asistió) y bloquear feriados o días no laborables.',
  },
  {
    question: '¿Sirve si trabajo solo o si tengo un equipo de varios profesionales?',
    answer:
      'Funciona perfecto en ambos casos. Podés operar como profesional independiente o cargar a todo tu equipo, asignar qué servicios hace cada persona y definir los horarios laborales de cada miembro sincronizados con los días abiertos del negocio.',
  },
  {
    question: '¿Funciona desde el celular y la computadora?',
    answer:
      'Sí, OtterTurn es 100% web y adaptable: administrás tu agenda, dashboard y servicios desde la PC en recepción o desde tu celular en cualquier momento, sin instalar programas pesados.',
  },
  {
    question: '¿Quién desarrolla OtterTurn y cómo recibo soporte?',
    answer:
      'OtterTurn es desarrollado y mantenido por Otterly. Contás con acompañamiento directo para la puesta en marcha, soporte cercano por WhatsApp y actualizaciones continuas incluidas.',
  },
];
