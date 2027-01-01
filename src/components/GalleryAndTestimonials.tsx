import { useEffect, useMemo, useState } from 'react';
import { Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  TESTIMONIALS,
  type GalleryItem,
} from '../data/manpherData';
import { ResilientImage } from './ResilientImage';

type GalleryFilter = 'all' | 'beauty' | 'barber' | 'studio';

const FILTER_OPTIONS: { value: GalleryFilter; label: string }[] = [
  { value: 'all', label: 'Todo' },
  { value: 'beauty', label: 'Beauty Salon' },
  { value: 'barber', label: 'Barbería' },
  { value: 'studio', label: 'Gift Cards & Espacio' },
];

export function GalleryAndTestimonials() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="galeria"
      aria-labelledby="gallery-heading"
      className="border-b border-white/10 bg-[#141416] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Gallery header & filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
              Portafolio &amp; Ambiente
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl lg:text-5xl [text-wrap:balance]"
            >
              Trabajos recientes y el detalle de nuestro estudio.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar galería por categoría"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  aria-pressed={active}
                  className={`min-h-10 cursor-pointer rounded-sm border px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                    active
                      ? 'border-[#D4AF5A] bg-[#D4AF5A] text-[#0B0B0C]'
                      : 'border-white/15 bg-[#0B0B0C] text-[#C7C4BC] hover:border-white/30 hover:text-[#F8F7F4]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-column uniform gallery grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-sm border border-white/10 bg-[#0B0B0C] transition-colors duration-150 hover:border-[#D4AF5A]/50"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Ver detalle de ${item.title}`}
                className="relative block w-full cursor-pointer overflow-hidden text-left"
              >
                <div className={`${item.aspectClass} w-full overflow-hidden`}>
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#0B0B0C]/75 text-[#F8F7F4] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="p-5">
                <p className="text-xs text-[#D4AF5A]">{item.categoryLabel}</p>
                <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#F8F7F4]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C7C4BC]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Adjacent Client Testimonials */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
              Experiencias Reales
            </p>
            <h3 className="mt-2 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl">
              Lo que destacan nuestros clientes en La Reserva.
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <figure
                key={testimonial.id}
                className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#0B0B0C] p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#C7C4BC]">
                  “{testimonial.quote}”
                </blockquote>

                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-[#F8F7F4]">{testimonial.name}</p>
                  <p className="mt-0.5 text-xs text-[#9A968E]">
                    {testimonial.role} <span aria-hidden="true">·</span>{' '}
                    <span className="text-[#D4AF5A]">{testimonial.service}</span>
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-sm border border-white/15 bg-[#141416]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs text-[#D4AF5A]">{lightboxItem.categoryLabel}</p>
                <h3
                  id="lightbox-title"
                  className="font-editorial text-2xl font-semibold text-[#F8F7F4]"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar imagen ampliada"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-white/15 text-[#F8F7F4] transition-colors duration-150 hover:border-[#D4AF5A] hover:text-[#D4AF5A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full bg-[#0B0B0C]">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fallbackTitle={lightboxItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="px-5 py-4 text-sm text-[#C7C4BC]">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
