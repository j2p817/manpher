import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '../data/manpherData';

export function FloatingWhatsApp() {
  const quickUrl = buildWhatsAppUrl(
    'Hola ManPher, vengo desde su sitio web y me gustaría agendar una cita o consultar por una Gift Card.'
  );

  return (
    <a
      href={quickUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chatear por WhatsApp con ManPher al ${WHATSAPP_DISPLAY}`}
      className="group fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#D4AF5A]/60 bg-[#0B0B0C]/95 px-4 text-xs font-semibold text-[#F8F7F4] shadow-xl backdrop-blur-md transition-colors duration-150 hover:border-[#D4AF5A] hover:bg-[#D4AF5A] hover:text-[#0B0B0C] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle
        className="h-4 w-4 shrink-0 text-[#D4AF5A] transition-colors duration-150 group-hover:text-[#0B0B0C]"
        aria-hidden="true"
      />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
