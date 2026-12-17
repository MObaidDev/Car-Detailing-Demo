import { ArrowUpRight } from 'lucide-react';
import { ServiceDiscipline, formatPkr } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface CapabilitiesSectionProps {
  disciplines: ServiceDiscipline[];
  onBookDiscipline: (disciplineTitle: string) => void;
}

export function CapabilitiesSection({
  disciplines,
  onBookDiscipline,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="services"
      className="py-14 sm:py-24 bg-[#08090B] border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 sm:pb-12">
          <div>
            <h2
              className="font-display font-bold text-[#F4F5F7] tracking-[-0.025em] leading-[1.08] max-w-2xl text-balance"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.65rem)' }}
            >
              Protection &amp; Restyling Services
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#9AA0A8] max-w-md leading-relaxed">
            Every vehicle enters a single-car bay with ultrasonic paint depth logging before any machine polishing or film installation begins.
          </p>
        </div>

        {/* 2x2 Architectural Gallery Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {disciplines.map((item) => (
            <article
              key={item.id}
              className="group bg-[#101216] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[#D4AF6A]/45"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090B]">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101216] via-[#08090B]/35 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#D4AF6A] tabular-nums">
                      {item.index}. {item.outcome}
                    </span>
                    <h3 className="mt-1 font-display font-bold text-lg sm:text-2xl text-[#F4F5F7] tracking-[-0.015em]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-sm text-[#9AA0A8] leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono tabular-nums text-[#F4F5F7]/80">
                    {item.specs.map((spec, idx) => (
                      <span key={spec} className="inline-flex items-center gap-2.5">
                        <span>{spec}</span>
                        {idx < item.specs.length - 1 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="text-xs text-[#9AA0A8]">
                    From{' '}
                    <span className="font-mono text-sm font-medium text-[#F4F5F7] tabular-nums">
                      {formatPkr(item.startingPricePkr)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookDiscipline(item.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#D4AF6A] border border-[#D4AF6A]/45 rounded-full hover:bg-[#D4AF6A] hover:text-[#08090B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
                  >
                    <span>Estimate Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
