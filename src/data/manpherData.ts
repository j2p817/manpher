export type ServiceArea = 'beauty' | 'barber';

export interface ServiceItem {
  id: string;
  area: ServiceArea;
  category: string;
  name: string;
  description: string;
  duration: string;
  priceLabel: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  category: 'beauty' | 'barber' | 'studio';
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  service: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_DISPLAY = '5435-0613';
export const WHATSAPP_E164 = '50254350613';
export const LOCATION_TEXT = 'Frente a Residenciales La Reserva';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Residenciales+La+Reserva+Guatemala';
export const WAZE_URL =
  'https://waze.com/ul?q=Residenciales%20La%20Reserva%20Guatemala&navigate=yes';

const ASSET_BASE = import.meta.env.BASE_URL;

export const IMAGES = {
  hero: `${ASSET_BASE}src/assets/images/hero_manpher_studio_1798763301194.jpg`,
  balayage: `${ASSET_BASE}src/assets/images/gallery_beauty_balayage_1798763302276.jpg`,
  barberFade: `${ASSET_BASE}src/assets/images/gallery_barber_fade_1798763302013.jpg`,
  barberTowel: `${ASSET_BASE}src/assets/images/gallery_barber_towel_1798763303093.jpg`,
  beautyMakeup: `${ASSET_BASE}src/assets/images/gallery_beauty_makeup_1798763304002.jpg`,
  giftCard: `${ASSET_BASE}src/assets/images/gallery_giftcard_luxury_1798763304232.jpg`,
} as const;

export const SERVICES: ServiceItem[] = [
  // Beauty Salon
  {
    id: 'beauty-corte',
    area: 'beauty',
    category: 'Cabello',
    name: 'Corte de Diseño & Brushing',
    description:
      'Diagnóstico personalizado según textura y rostro, lavado relajante, corte de precisión y secado estilizado.',
    duration: '60 min',
    priceLabel: 'Desde Q160',
    featured: true,
  },
  {
    id: 'beauty-balayage',
    area: 'beauty',
    category: 'Coloración',
    name: 'Coloración & Balayage Luminoso',
    description:
      'Técnicas de iluminación natural, matización personalizada y protección de la fibra capilar para un brillo duradero.',
    duration: '150–210 min',
    priceLabel: 'Q480 – Q950',
    featured: true,
  },
  {
    id: 'beauty-peinado',
    area: 'beauty',
    category: 'Styling',
    name: 'Peinado Social & Ondas de Evento',
    description:
      'Recogidos elegantes, ondas pulidas o blowout de alta fijación para bodas, graduaciones y celebraciones.',
    duration: '60 min',
    priceLabel: 'Q180 – Q280',
  },
  {
    id: 'beauty-tratamiento',
    area: 'beauty',
    category: 'Tratamientos',
    name: 'Hidratación Profunda & Keratina',
    description:
      'Nutrición intensiva, botox capilar o alisado progresivo para eliminar frizz y devolver suavidad inmediata.',
    duration: '90–150 min',
    priceLabel: 'Q220 – Q680',
  },
  {
    id: 'beauty-maquillaje',
    area: 'beauty',
    category: 'Maquillaje',
    name: 'Maquillaje Profesional de Evento',
    description:
      'Preparación de piel luminosa, maquillaje de larga duración adaptado a tu tono y aplicación de pestañas.',
    duration: '75 min',
    priceLabel: 'Q275 – Q380',
    featured: true,
  },
  {
    id: 'beauty-unas',
    area: 'beauty',
    category: 'Manos & Pies',
    name: 'Manicure & Pedicure Spa',
    description:
      'Cuidado detallado de cutícula, exfoliación aromática y esmaltado tradicional o semipermanente en gel.',
    duration: '75 min',
    priceLabel: 'Q150 – Q240',
  },

  // Barbería
  {
    id: 'barber-corte',
    area: 'barber',
    category: 'Corte',
    name: 'Corte Clásico o Fade Moderno',
    description:
      'Asesoría de estilo, degradado limpio a tijera o máquina, lavado refrescante y acabado con producto premium.',
    duration: '45 min',
    priceLabel: 'Q85 – Q110',
    featured: true,
  },
  {
    id: 'barber-barba',
    area: 'barber',
    category: 'Barba',
    name: 'Perfilado & Diseño de Barba',
    description:
      'Definición de contornos a navaja, rebaje simétrico, aceite nutritivo e hidratación calmante para la piel.',
    duration: '30 min',
    priceLabel: 'Q75',
  },
  {
    id: 'barber-toalla',
    area: 'barber',
    category: 'Ritual',
    name: 'Ritual de Toalla Caliente',
    description:
      'Afeitado tradicional o arreglo de barba con compresas aromáticas calientes, espuma densa y bálsamo frío.',
    duration: '40 min',
    priceLabel: 'Q110',
    featured: true,
  },
  {
    id: 'barber-combo',
    area: 'barber',
    category: 'Combos',
    name: 'Combo ManPher Signature',
    description:
      'Nuestra experiencia insignia: corte clásico o fade, diseño de barba completo, ritual de toalla caliente y lavado.',
    duration: '75 min',
    priceLabel: 'Q165',
    featured: true,
  },
  {
    id: 'barber-facial',
    area: 'barber',
    category: 'Cuidado',
    name: 'Limpieza Facial Express & Mascarilla',
    description:
      'Exfoliación suave, mascarilla purificante negra e hidratación para revitalizar el rostro después del corte.',
    duration: '30 min',
    priceLabel: 'Q95',
  },
  {
    id: 'barber-junior',
    area: 'barber',
    category: 'Juvenil',
    name: 'Corte Infantil & Juvenil',
    description:
      'Atención paciente y estilizada para niños y jóvenes, con acabado limpio y fácil de peinar.',
    duration: '35 min',
    priceLabel: 'Q75',
  },
];

export const GIFT_CARD_AMOUNTS = [150, 250, 400, 600] as const;

export const GIFT_CARD_PRESET_MESSAGES = [
  'ManPher te consiente',
  'Un momento solo para ti',
  'Feliz cumpleaños, disfrútalo al máximo',
  'Gracias por todo, te mereces esto',
] as const;

export const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '15:30',
  '17:00',
  '18:00',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-balayage',
    category: 'beauty',
    categoryLabel: 'Beauty Salon',
    title: 'Balayage Miel & Ondas de Seda',
    caption: 'Iluminación progresiva con matización cálida y sellado hidratante.',
    image: IMAGES.balayage,
    alt: 'Resultado de balayage cálido con ondas suaves realizado en ManPher Beauty Salon',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-fade',
    category: 'barber',
    categoryLabel: 'Barbería',
    title: 'Skin Fade & Perfilado de Precisión',
    caption: 'Degradado limpio con diseño geométrico de barba terminado a navaja.',
    image: IMAGES.barberFade,
    alt: 'Barbero realizando un corte fade moderno y perfilado de barba en ManPher Barbería',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-giftcard',
    category: 'studio',
    categoryLabel: 'Gift Cards',
    title: 'Empaque Física Negro & Dorado',
    caption: 'Tarjeta rígida negro mate con detalles dorados y sobre de regalo listo para entregar.',
    image: IMAGES.giftCard,
    alt: 'Gift Card física de ManPher en tarjeta negra mate con detalles dorados y lazo satinado',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-makeup',
    category: 'beauty',
    categoryLabel: 'Beauty Salon',
    title: 'Maquillaje Soft-Glam & Recogido',
    caption: 'Acabado luminoso de larga duración acompañado de peinado bajo estructurado.',
    image: IMAGES.beautyMakeup,
    alt: 'Maquillaje profesional de noche y peinado recogido elegante de ManPher Beauty Salon',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-towel',
    category: 'barber',
    categoryLabel: 'Barbería',
    title: 'Ritual de Toalla Caliente',
    caption: 'Compresas térmicas aromáticas, aceites esenciales y afeitado clásico sin irritación.',
    image: IMAGES.barberTowel,
    alt: 'Toallas calientes con vapor, navaja clásica y aceite de barba en ManPher Barbería',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-studio',
    category: 'studio',
    categoryLabel: 'El Estudio',
    title: 'Ambiente Dual Frente a La Reserva',
    caption: 'Estaciones de estilismo y sillas de barbería diseñadas en negro, mármol y oro cepillado.',
    image: IMAGES.hero,
    alt: 'Interior del estudio ManPher Beauty Salon + Barber con espejos dorados y sillas de barbería',
    aspectClass: 'aspect-[4/3]',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Andrea Morales',
    role: 'Vecina de Residenciales La Reserva',
    service: 'Balayage & Tratamiento Capilar',
    quote:
      'Buscaba un salón cerca de casa donde cuidaran mi cabello sin maltratarlo. Me hicieron un balayage miel impecable y el cabello quedó más suave que antes de entrar.',
  },
  {
    id: 'test-2',
    name: 'Carlos Eduardo Méndez',
    role: 'Cliente frecuente de Barbería',
    service: 'Combo ManPher Signature',
    quote:
      'Reservar por WhatsApp toma menos de un minuto y siempre me atienden puntuales. El fade y la toalla caliente son otro nivel, especialmente la atención al detalle en la barba.',
  },
  {
    id: 'test-3',
    name: 'Sofía Castellanos',
    role: 'Compra de Gift Card Física',
    service: 'Gift Card Q400 con Empaque',
    quote:
      'Necesitaba un regalo elegante el mismo día para el cumpleaños de mi mamá. Personalicé la Gift Card desde el celular, coordiné por WhatsApp y la recogí en un sobre negro y dorado precioso.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-giftcard',
    question: '¿Cómo funciona la Gift Card digital vs. física de ManPher?',
    answer:
      'La Gift Card Digital se personaliza con el nombre del destinatario, monto y dedicatoria, y se envía el mismo día por WhatsApp lista para reenviar al instante. La Gift Card Física se presenta en tarjeta negro mate con bordes dorados dentro de un sobre de regalo con lazo satinado; puedes recogerla en nuestro salón frente a Residenciales La Reserva o coordinar entrega local.',
  },
  {
    id: 'faq-ubicacion',
    question: '¿Dónde están ubicados exactamente?',
    answer:
      'Estamos ubicados frente a Residenciales La Reserva, en una zona de fácil acceso y con comodidad para llegar desde el residencial o sectores cercanos. En la sección de Ubicación tienes botones directos para abrir la ruta en Google Maps o Waze.',
  },
  {
    id: 'faq-dual',
    question: '¿Atienden mujeres y hombres en el mismo espacio?',
    answer:
      'Sí. ManPher combina dos áreas especializadas bajo un mismo techo: Beauty Salon (corte, coloración, balayage, peinados, tratamientos capilares, maquillaje y spa de uñas) y Barbería (corte clásico o fade moderno, diseño de barba y ritual de toalla caliente). Ideal incluso para venir en pareja o familia.',
  },
  {
    id: 'faq-cita',
    question: '¿Cómo puedo agendar una cita y con cuánta anticipación?',
    answer:
      'Puedes elegir cualquier servicio en nuestro catálogo o completar el formulario de citas con tu fecha y horario preferido. Al confirmar, tu solicitud se abre ordenada y lista en nuestro WhatsApp oficial (5435-0613) para confirmación rápida. Para coloración o fines de semana sugerimos reservar con 24 a 48 horas de anticipación.',
  },
  {
    id: 'faq-pagos',
    question: '¿Qué formas de pago aceptan para servicios y Gift Cards?',
    answer:
      'Aceptamos efectivo, transferencia bancaria y tarjeta de débito o crédito en el salón. Si solicitas una Gift Card digital, puedes cancelar por transferencia bancaria y te la entregamos en minutos por WhatsApp.',
  },
  {
    id: 'faq-horarios',
    question: '¿Cuáles son los horarios de atención?',
    answer:
      'Atendemos de lunes a sábado de 9:00 a 19:00 horas y domingos de 10:00 a 16:00 horas. Para citas de eventos especiales fuera de horario regular, escríbenos por WhatsApp al 5435-0613 para consultar disponibilidad.',
  },
];

export const SCHEDULE = [
  { days: 'Lunes a Viernes', hours: '09:00 – 19:00' },
  { days: 'Sábado', hours: '09:00 – 19:00' },
  { days: 'Domingo', hours: '10:00 – 16:00' },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}

export function formatQuetzales(amount: number): string {
  return `Q${amount.toLocaleString('es-GT')}`;
}
