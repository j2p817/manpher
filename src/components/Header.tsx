import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#gift-cards', label: 'Gift Cards' },
  { href: '#galeria', label: 'Galería' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#ubicacion', label: 'Ubicación' },
] as const;

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileBook = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-editorial text-2xl font-semibold tracking-wide text-[#F8F7F4] transition-colors duration-150 hover:text-[#D4AF5A] whitespace-nowrap shrink-0 sm:text-[1.75rem]"
        >
          ManPher
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-sm font-medium text-[#C7C4BC] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors duration-150 hover:text-[#F8F7F4] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D4AF5A] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden min-h-10 cursor-pointer items-center justify-center rounded-sm bg-[#D4AF5A] px-5 py-2 text-xs font-semibold tracking-wide text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Agendar cita
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-white/15 text-[#F8F7F4] transition-colors duration-150 hover:border-[#D4AF5A]/60 hover:text-[#D4AF5A] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-[#141416] px-4 py-5 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="flex min-h-11 items-center border-b border-white/5 px-2 text-base font-medium text-[#F8F7F4] transition-colors duration-150 hover:text-[#D4AF5A]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleMobileBook}
              className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-sm bg-[#D4AF5A] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E]"
            >
              Agendar cita por WhatsApp
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
