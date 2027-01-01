import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceArea, type ServiceItem } from '../data/manpherData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeArea, setActiveArea] = useState<ServiceArea>('beauty');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const areaServices = useMemo(
    () => SERVICES.filter((service) => service.area === activeArea),
    [activeArea]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(areaServices.map((s) => s.category)));
    return ['Todos', ...unique];
  }, [areaServices]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'Todos') return areaServices;
    return areaServices.filter((service) => service.category === selectedCategory);
  }, [areaServices, selectedCategory]);

  const handleAreaChange = (area: ServiceArea) => {
    setActiveArea(area);
    setSelectedCategory('Todos');
  };

  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="border-b border-white/10 bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header & area switcher */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
              Carta de Servicios
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl lg:text-5xl [text-wrap:balance]"
            >
              Beauty Salon y Barbería bajo el mismo estándar.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C7C4BC] sm:text-base">
              Explora nuestras especialidades y elige tu servicio favorito para pasar directo al
              formulario con tu selección lista.
            </p>
          </div>

          {/* Interactive segmented tab control for Beauty Salon vs Barbería */}
          <div
            role="tablist"
            aria-label="Áreas de servicio de ManPher"
            className="inline-flex w-full rounded-sm border border-white/15 bg-[#141416] p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeArea === 'beauty'}
              onClick={() => handleAreaChange('beauty')}
              className={`min-h-11 flex-1 cursor-pointer rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap sm:flex-initial ${
                activeArea === 'beauty'
                  ? 'bg-[#D4AF5A] text-[#0B0B0C]'
                  : 'text-[#C7C4BC] hover:text-[#F8F7F4]'
              }`}
            >
              Beauty Salon
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeArea === 'barber'}
              onClick={() => handleAreaChange('barber')}
              className={`min-h-11 flex-1 cursor-pointer rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap sm:flex-initial ${
                activeArea === 'barber'
                  ? 'bg-[#D4AF5A] text-[#0B0B0C]'
                  : 'text-[#C7C4BC] hover:text-[#F8F7F4]'
              }`}
            >
              Barbería
            </button>
          </div>
        </div>

        {/* Category quick filters */}
        <div
          aria-label="Filtrar por categoría"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 cursor-pointer rounded-sm border px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-[#D4AF5A] bg-[#D4AF5A]/15 text-[#F8F7F4]'
                    : 'border-white/10 bg-transparent text-[#C7C4BC] hover:border-white/25 hover:text-[#F8F7F4]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial 2-column menu grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredServices.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#141416] p-6 transition-colors duration-150 hover:border-[#D4AF5A]/45 sm:p-7"
            >
              <div>
                {/* Quiet unboxed metadata line */}
                <div className="flex items-center justify-between gap-4 text-xs text-[#9A968E]">
                  <div className="flex items-center gap-2">
                    <span className="tabular-nums text-[#D4AF5A]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{service.duration}</span>
                  </div>
                  {service.featured && (
                    <span className="font-medium text-[#D4AF5A]">Solicitado</span>
                  )}
                </div>

                <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#F8F7F4]">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#C7C4BC]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="block text-[11px] text-[#9A968E]">Tarifa referencial</span>
                  <span className="text-base font-semibold text-[#F8F7F4] tabular-nums">
                    {service.priceLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#D4AF5A]/60 px-4 py-2 text-xs font-semibold text-[#F8F7F4] transition-colors duration-150 hover:bg-[#D4AF5A] hover:text-[#0B0B0C] whitespace-nowrap shrink-0"
                >
                  <span>Reservar</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#9A968E]">
          Los precios de coloración, keratina y tratamientos varían según largo y densidad del
          cabello. Te confirmamos el valor exacto antes de iniciar tu servicio.
        </p>
      </div>
    </section>
  );
}
