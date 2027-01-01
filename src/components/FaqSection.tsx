import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  FAQ_ITEMS,
  WHATSAPP_DISPLAY,
} from '../data/manpherData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const faqWhatsAppUrl = buildWhatsAppUrl(
    'Hola ManPher, tengo una consulta sobre sus servicios y horarios.'
  );

  return (
    <section
      id="preguntas"
      aria-labelledby="faq-heading"
      className="border-b border-white/10 bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: clear AEO/GEO positioning */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
              Preguntas Frecuentes
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl [text-wrap:balance]"
            >
              Respuestas claras antes de tu visita.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C7C4BC]">
              Todo lo que necesitas saber sobre nuestras Gift Cards digitales y físicas, ubicación
              frente a Residenciales La Reserva, pagos y agenda.
            </p>

            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-xs text-[#9A968E]">¿Tienes una consulta específica?</p>
              <a
                href={faqWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#D4AF5A]/60 px-4 py-2 text-xs font-semibold text-[#F8F7F4] transition-colors duration-150 hover:bg-[#D4AF5A] hover:text-[#0B0B0C] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Escribir al {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Right column: Accessible FAQ Accordion */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#F8F7F4] transition-colors duration-150 hover:text-[#D4AF5A]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#D4AF5A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pr-8 text-sm leading-relaxed text-[#C7C4BC]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
