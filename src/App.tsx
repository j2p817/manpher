import { useCallback, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GalleryAndTestimonials } from './components/GalleryAndTestimonials';
import { GiftCardSection } from './components/GiftCardSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { ServicesSection } from './components/ServicesSection';
import type { ServiceItem } from './data/manpherData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceFromCatalog = useCallback(
    (service: ServiceItem) => {
      setSelectedService(service);
      setSelectionTimestamp(Date.now());
      scrollToSection('citas');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F8F7F4]">
      {/* Accessible skip link for keyboard users */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#D4AF5A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0C]"
      >
        Ir al contenido principal
      </a>

      <Header onBookClick={() => scrollToSection('citas')} />

      <main id="contenido-principal">
        <HeroSection
          onBookClick={() => scrollToSection('citas')}
          onGiftCardClick={() => scrollToSection('gift-cards')}
        />

        <ServicesSection onSelectService={handleSelectServiceFromCatalog} />

        <GiftCardSection />

        <BookingSection
          selectedService={selectedService}
          selectionTimestamp={selectionTimestamp}
        />

        <GalleryAndTestimonials />

        <FaqSection />

        <LocationAndFooter />
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
