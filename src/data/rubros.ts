export interface RubroOption {
  slug: string;
  name: string;
}

export const RUBROS: RubroOption[] = [
  { slug: 'barberias', name: 'Barberías' },
  { slug: 'peluquerias', name: 'Peluquerías' },
  { slug: 'estetica', name: 'Centros de Estética' },
  { slug: 'unas-y-pestanas', name: 'Uñas y Pestañas' },
  { slug: 'spas', name: 'Spas y Bienestar' },
  { slug: 'salud-y-kinesiologia', name: 'Salud y Kinesiología' },
  { slug: 'estudios-de-tatuajes', name: 'Estudios de Tatuajes' },
];
