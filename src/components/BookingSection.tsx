import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Calendar, Check, Clock, Copy, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES,
  TIME_SLOTS,
  WHATSAPP_DISPLAY,
  type ServiceArea,
  type ServiceItem,
} from '../data/manpherData';

interface BookingSectionProps {
  selectedService: ServiceItem | null;
  selectionTimestamp: number;
}

function getDefaultDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

export function BookingSection({
  selectedService,
  selectionTimestamp,
}: BookingSectionProps) {
  const [area, setArea] = useState<ServiceArea>('beauty');
  const [serviceName, setServiceName] = useState<string>(SERVICES[0].name);
  const [preferredDate, setPreferredDate] = useState<string>(() => getDefaultDateString());
  const [preferredTime, setPreferredTime] = useState<string>('10:30');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [fromCatalogBanner, setFromCatalogBanner] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [bookingReady, setBookingReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const areaServices = useMemo(
    () => SERVICES.filter((item) => item.area === area),
    [area]
  );

  // Sync when user clicks "Reservar" from ServicesSection
  useEffect(() => {
    if (!selectedService || selectionTimestamp === 0) return;
    setArea(selectedService.area);
    setServiceName(selectedService.name);
    setFromCatalogBanner(selectedService.name);
    setBookingReady(false);
    setErrorMessage(null);
  }, [selectedService, selectionTimestamp]);

  const handleAreaSwitch = (nextArea: ServiceArea) => {
    setArea(nextArea);
    const firstService = SERVICES.find((s) => s.area === nextArea);
    if (firstService) {
      setServiceName(firstService.name);
    }
    setFromCatalogBanner(null);
    setBookingReady(false);
  };

  const formattedMessage = useMemo(() => {
    const areaLabel = area === 'beauty' ? 'Beauty Salon' : 'Barbería';
    const lines = [
      'Hola ManPher, deseo solicitar una cita:',
      `• Área: ${areaLabel}`,
      `• Servicio: ${serviceName}`,
      `• Fecha preferida: ${preferredDate || 'Por definir'}`,
      `• Horario preferido: ${preferredTime}`,
      `• Nombre: ${clientName.trim()}`,
      `• Teléfono: ${clientPhone.trim()}`,
    ];

    if (notes.trim()) {
      lines.push(`• Nota adicional: ${notes.trim()}`);
    }

    lines.push('Quedo atento(a) a la confirmación de disponibilidad.');
    return lines.join('\n');
  }, [area, serviceName, preferredDate, preferredTime, clientName, clientPhone, notes]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    if (!clientName.trim()) {
      setErrorMessage('Por favor ingresa tu nombre completo para agendar tu cita.');
      setBookingReady(false);
      return;
    }

    const digitsOnly = clientPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setErrorMessage('Ingresa un número de teléfono válido de al menos 8 dígitos.');
      setBookingReady(false);
      return;
    }

    if (!preferredDate) {
      setErrorMessage('Selecciona una fecha preferida para tu cita.');
      setBookingReady(false);
      return;
    }

    setErrorMessage(null);
    setBookingReady(true);
  };

  const handleCopyBooking = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="citas"
      aria-labelledby="booking-heading"
      className="border-b border-white/10 bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left editorial guidance column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
              Solicitud de Citas
            </p>
            <h2
              id="booking-heading"
              className="mt-3 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl lg:text-5xl [text-wrap:balance]"
            >
              Reserva tu espacio sin llamadas ni esperas.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C7C4BC] sm:text-base">
              Indícanos el servicio, fecha y horario que prefieres. Formateamos tu solicitud para
              que llegue ordenada al WhatsApp oficial de ManPher ({WHATSAPP_DISPLAY}) y confirmemos
              tu espacio rápidamente.
            </p>

            {/* Clear 3-step editorial breakdown */}
            <ol className="mt-8 space-y-5 border-t border-white/10 pt-7">
              <li className="flex gap-4">
                <span className="font-editorial text-2xl font-semibold text-[#D4AF5A] tabular-nums">
                  01
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#F8F7F4]">
                    Selecciona área y servicio
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A968E]">
                    Elige Beauty Salon o Barbería y agrega notas sobre tu estilista o barbero de
                    preferencia.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="font-editorial text-2xl font-semibold text-[#D4AF5A] tabular-nums">
                  02
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#F8F7F4]">
                    Define fecha y horario
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A968E]">
                    Trabajamos de lunes a sábado de 9:00 a 19:00 y domingos de 10:00 a 16:00.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="font-editorial text-2xl font-semibold text-[#D4AF5A] tabular-nums">
                  03
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#F8F7F4]">
                    Confirmación directa por WhatsApp
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A968E]">
                    Nuestro equipo valida disponibilidad al instante y reserva tu lugar en agenda.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Right interactive booking form */}
          <div className="rounded-sm border border-white/10 bg-[#141416] p-6 sm:p-8 lg:col-span-7">
            {fromCatalogBanner && (
              <div
                aria-live="polite"
                className="mb-6 flex items-center justify-between gap-3 rounded-sm border border-[#D4AF5A]/45 bg-[#D4AF5A]/10 px-4 py-3 text-xs text-[#F8F7F4]"
              >
                <span>
                  Servicio preseleccionado:{' '}
                  <strong className="font-semibold text-[#D4AF5A]">{fromCatalogBanner}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setFromCatalogBanner(null)}
                  className="cursor-pointer text-[#C7C4BC] underline hover:text-[#F8F7F4]"
                >
                  Ocultar
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Area selector */}
              <fieldset>
                <legend className="text-xs font-semibold tracking-wide text-[#F8F7F4] uppercase">
                  Área de atención
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleAreaSwitch('beauty')}
                    aria-pressed={area === 'beauty'}
                    className={`min-h-11 cursor-pointer rounded-sm border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                      area === 'beauty'
                        ? 'border-[#D4AF5A] bg-[#D4AF5A] text-[#0B0B0C]'
                        : 'border-white/15 bg-[#0B0B0C] text-[#C7C4BC] hover:border-white/30 hover:text-[#F8F7F4]'
                    }`}
                  >
                    Beauty Salon
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAreaSwitch('barber')}
                    aria-pressed={area === 'barber'}
                    className={`min-h-11 cursor-pointer rounded-sm border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                      area === 'barber'
                        ? 'border-[#D4AF5A] bg-[#D4AF5A] text-[#0B0B0C]'
                        : 'border-white/15 bg-[#0B0B0C] text-[#C7C4BC] hover:border-white/30 hover:text-[#F8F7F4]'
                    }`}
                  >
                    Barbería
                  </button>
                </div>
              </fieldset>

              {/* Service dropdown */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-medium text-[#C7C4BC]"
                >
                  Servicio deseado <span className="text-[#D4AF5A]">*</span>
                </label>
                <select
                  id="booking-service"
                  value={serviceName}
                  onChange={(e) => {
                    setServiceName(e.target.value);
                    setBookingReady(false);
                  }}
                  className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F8F7F4] focus:border-[#D4AF5A]"
                >
                  {areaServices.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} ({item.priceLabel})
                    </option>
                  ))}
                  <option value="Asesoría personalizada / Otro servicio">
                    Asesoría personalizada / Otro servicio
                  </option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#C7C4BC]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                    <span>
                      Fecha preferida <span className="text-[#D4AF5A]">*</span>
                    </span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayDateString()}
                    required
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setBookingReady(false);
                    }}
                    className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F8F7F4] tabular-nums focus:border-[#D4AF5A]"
                  />
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[#C7C4BC]">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
                    <span>Horario preferido</span>
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Horarios disponibles"
                    className="mt-1.5 grid grid-cols-4 gap-2"
                  >
                    {TIME_SLOTS.map((slot) => {
                      const active = preferredTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setPreferredTime(slot);
                            setBookingReady(false);
                          }}
                          className={`min-h-10 cursor-pointer rounded-sm border px-2 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 ${
                            active
                              ? 'border-[#D4AF5A] bg-[#D4AF5A]/20 text-[#F8F7F4]'
                              : 'border-white/15 bg-[#0B0B0C] text-[#C7C4BC] hover:border-white/30'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Client details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#C7C4BC]"
                  >
                    Tu nombre <span className="text-[#D4AF5A]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      setBookingReady(false);
                    }}
                    placeholder="Ej. Andrea Morales"
                    className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-[#C7C4BC]"
                  >
                    Teléfono / WhatsApp <span className="text-[#D4AF5A]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={clientPhone}
                    onChange={(e) => {
                      setClientPhone(e.target.value);
                      setBookingReady(false);
                    }}
                    placeholder="Ej. 5435-0613"
                    className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F8F7F4] tabular-nums placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-medium text-[#C7C4BC]"
                >
                  Nota adicional (opcional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setBookingReady(false);
                  }}
                  placeholder="Ej. Estilista o barbero de preferencia, si tienes Gift Card o algún detalle especial."
                  className="mt-1.5 w-full rounded-sm border border-white/20 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-sm border border-amber-400/50 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-200"
                >
                  Atención: {errorMessage}
                </div>
              )}

              {!bookingReady ? (
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D4AF5A] px-6 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E]"
                >
                  <span>Confirmar datos y preparar WhatsApp</span>
                </button>
              ) : (
                <div
                  aria-live="polite"
                  className="rounded-sm border border-[#D4AF5A]/50 bg-[#0B0B0C] p-5"
                >
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-sm font-semibold text-[#D4AF5A]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Solicitud lista para confirmar en WhatsApp</span>
                  </div>

                  <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#C7C4BC]">
                    {formattedMessage}
                  </pre>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF5A] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar cita al {WHATSAPP_DISPLAY}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBooking}
                      className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-3 text-xs font-semibold text-[#F8F7F4] transition-colors duration-150 hover:border-[#D4AF5A] hover:text-[#D4AF5A] whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#D4AF5A]" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar mensaje</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
