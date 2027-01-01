import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  GOOGLE_MAPS_URL,
  LOCATION_TEXT,
  SCHEDULE,
  WAZE_URL,
  WHATSAPP_DISPLAY,
} from '../data/manpherData';

export function LocationAndFooter() {
  const contactWhatsAppUrl = buildWhatsAppUrl(
    'Hola ManPher, necesito indicaciones para llegar frente a Residenciales La Reserva.'
  );

  return (
    <>
      <section
        id="ubicacion"
        aria-labelledby="location-heading"
        className="border-b border-white/10 bg-[#141416] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left column: Location details, hours, direct navigation */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
                  Ubicación &amp; Contacto
                </p>
                <h2
                  id="location-heading"
                  className="mt-3 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl lg:text-5xl [text-wrap:balance]"
                >
                  Encuéntranos frente a Residenciales La Reserva.
                </h2>

                <div className="mt-7 space-y-5 border-t border-white/10 pt-6">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF5A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[#9A968E]">Dirección</p>
                      <p className="mt-0.5 text-sm font-medium text-[#F8F7F4]">
                        ManPher Beauty Salon + Barber · {LOCATION_TEXT}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF5A]"
                      aria-hidden="true"
                    />
                    <div className="w-full">
                      <p className="text-xs text-[#9A968E]">Horarios de atención</p>
                      <dl className="mt-2 space-y-1.5 text-sm">
                        {SCHEDULE.map((row) => (
                          <div
                            key={row.days}
                            className="flex items-center justify-between gap-4 border-b border-white/5 pb-1.5 last:border-b-0 last:pb-0"
                          >
                            <dt className="text-[#C7C4BC]">{row.days}</dt>
                            <dd className="font-medium text-[#F8F7F4] tabular-nums">
                              {row.hours}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF5A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[#9A968E]">WhatsApp Oficial (Citas y Gift Cards)</p>
                      <a
                        href={contactWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-base font-semibold text-[#D4AF5A] tabular-nums hover:underline underline-offset-4"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Google Maps & Waze navigation buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF5A] px-5 py-3 text-xs font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E] whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir en Google Maps</span>
                </a>

                <a
                  href={WAZE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-xs font-semibold text-[#F8F7F4] transition-colors duration-150 hover:border-[#D4AF5A] hover:text-[#D4AF5A] whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Ir con Waze</span>
                </a>
              </div>
            </div>

            {/* Right column: Interactive map frame */}
            <div className="flex flex-col overflow-hidden rounded-sm border border-white/15 bg-[#0B0B0C] lg:col-span-7">
              <div className="relative min-h-[340px] flex-1 bg-[#141416] lg:min-h-[420px]">
                <iframe
                  title="Mapa de ubicación de ManPher Beauty Salon + Barber frente a Residenciales La Reserva"
                  src="https://www.google.com/maps?q=Residenciales+La+Reserva+Guatemala&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0 grayscale-[35%] contrast-[1.05] lg:min-h-[420px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-xs text-[#C7C4BC]">
                <span>Referencia directa: {LOCATION_TEXT}</span>
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F8F7F4] transition-colors hover:text-[#D4AF5A]"
                  >
                    Instagram
                  </a>
                  <span aria-hidden="true" className="text-white/20">
                    ·
                  </span>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F8F7F4] transition-colors hover:text-[#D4AF5A]"
                  >
                    Facebook
                  </a>
                  <span aria-hidden="true" className="text-white/20">
                    ·
                  </span>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F8F7F4] transition-colors hover:text-[#D4AF5A]"
                  >
                    Google Business
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0B0B0C] py-10 text-xs text-[#9A968E]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-editorial text-xl font-semibold text-[#F8F7F4]">
              ManPher Beauty Salon + Barber
            </p>
            <p className="mt-1">
              {LOCATION_TEXT} <span aria-hidden="true">·</span> WhatsApp {WHATSAPP_DISPLAY}
            </p>
          </div>

          <nav aria-label="Navegación de pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#servicios" className="transition-colors hover:text-[#F8F7F4]">
              Servicios
            </a>
            <a href="#gift-cards" className="transition-colors hover:text-[#F8F7F4]">
              Gift Cards
            </a>
            <a href="#citas" className="transition-colors hover:text-[#F8F7F4]">
              Agendar cita
            </a>
            <a href="#preguntas" className="transition-colors hover:text-[#F8F7F4]">
              Preguntas
            </a>
            <a href="#ubicacion" className="transition-colors hover:text-[#F8F7F4]">
              Ubicación
            </a>
          </nav>

          <p className="tabular-nums">
            © {new Date().getFullYear()} ManPher. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
