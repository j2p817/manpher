import { ArrowRight, Gift, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  IMAGES,
  LOCATION_TEXT,
  WHATSAPP_DISPLAY,
} from '../data/manpherData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onGiftCardClick: () => void;
}

export function HeroSection({ onBookClick, onGiftCardClick }: HeroSectionProps) {
  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hola ManPher, me gustaría recibir información sobre sus servicios de salón y barbería.'
  );

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0B0C]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        {/* Asymmetric 2-column stretched split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy column */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
              Beauty Salon + Barbería · {LOCATION_TEXT}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-editorial text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.04] font-semibold tracking-tight text-[#F8F7F4] [text-wrap:balance]"
            >
              Estética de salón y precisión de barbería en un solo lugar.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C7C4BC] sm:text-lg">
              Desde coloración luminosa, tratamientos capilares y maquillaje hasta fade moderno y
              ritual de toalla caliente. Agenda tu cita en segundos o regala una Gift Card digital o
              física directo por WhatsApp.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D4AF5A] px-7 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E] whitespace-nowrap shrink-0"
              >
                <span>Agendar cita</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGiftCardClick}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/25 bg-transparent px-7 py-3 text-sm font-semibold text-[#F8F7F4] transition-colors duration-150 hover:border-[#D4AF5A] hover:text-[#D4AF5A] whitespace-nowrap shrink-0"
              >
                <Gift className="h-4 w-4 text-[#D4AF5A]" aria-hidden="true" />
                <span>Pedir Gift Card</span>
              </button>
            </div>

            {/* Quiet direct contact metadata row (zero pills) */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9A968E] sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-[#C7C4BC]">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                {LOCATION_TEXT}
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F8F7F4] underline decoration-[#D4AF5A]/50 underline-offset-4 transition-colors duration-150 hover:text-[#D4AF5A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>

          {/* Right stretched architectural imagery */}
          <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#141416] lg:col-span-6">
            <div className="aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-[460px]">
              <ResilientImage
                src={IMAGES.hero}
                alt="Interior elegante de ManPher Beauty Salon + Barber con espejos dorados, tocadores de mármol y sillas de barbería"
                fallbackTitle="ManPher Beauty Salon + Barber"
                priority
                className="h-full w-full object-cover object-[22%_center]"
              />
            </div>
            {/* Measured bottom contrast scrim for editorial caption */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-xs text-[#D4AF5A]">Estudio Dual</p>
                <p className="font-editorial text-xl text-[#F8F7F4] sm:text-2xl">
                  Atención personalizada para mujer y hombre
                </p>
              </div>
              <p className="hidden text-right text-xs text-[#C7C4BC] tabular-nums sm:block">
                Lun–Sáb 09:00–19:00
                <br />
                Dom 10:00–16:00
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio summary strip below hero split */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div className="border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0">
              <dt className="text-xs font-medium text-[#9A968E]">Ubicación</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F8F7F4]">{LOCATION_TEXT}</dd>
            </div>

            <div className="border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0">
              <dt className="text-xs font-medium text-[#9A968E]">Dos áreas especializadas</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F8F7F4]">
                Beauty Salon &amp; Barbería Clásica
              </dd>
            </div>

            <div className="border-b border-white/10 pb-5 sm:border-b-0 sm:pb-0">
              <dt className="text-xs font-medium text-[#9A968E]">Gift Cards al instante</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F8F7F4]">
                Digital por WhatsApp o Física en sobre
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#9A968E]">Confirmación directa</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#D4AF5A] tabular-nums">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
