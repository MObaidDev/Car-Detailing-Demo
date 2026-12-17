import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { StudioConfig, VehicleSizeId } from '../config/studioConfig';
import { BookingForm } from './BookingForm';
import { ResilientImage } from './ResilientImage';

interface BookingAndStudioSectionProps {
  config: StudioConfig;
  selectedSizeId: VehicleSizeId;
  onSelectSize: (id: VehicleSizeId) => void;
  selectedPackageId: string;
  onSelectPackageId: (id: string) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  preselectedNote?: string;
}

const BAY_STEPS = [
  {
    step: '01.',
    title: 'Free Paint & Film Inspection',
    detail:
      'Every panel is measured in microns under multi-Kelvin scangrip lighting so you receive an exact quote before work begins.',
  },
  {
    step: '02.',
    title: 'Climate-Controlled Single Bay',
    detail:
      'PPF and 9H ceramic layers are installed inside dust-free, positive-pressure bays with infrared curing.',
  },
  {
    step: '03.',
    title: 'Handover & 30-Day Checkup',
    detail:
      'Collect your vehicle with a wash-safe maintenance guide, warranty record, and complimentary 30-day inspection.',
  },
];

export function BookingAndStudioSection({
  config,
  selectedSizeId,
  onSelectSize,
  selectedPackageId,
  onSelectPackageId,
  selectedAddOnIds,
  onToggleAddOn,
  preselectedNote,
}: BookingAndStudioSectionProps) {
  const cleanWhatsapp = config.whatsappNumber.replace(/\D/g, '');
  const cleanTel = config.phoneDisplay.replace(/[^+\d]/g, '');
  const mapsQuery = encodeURIComponent(
    `${config.businessName}, ${config.sectorAddress}, ${config.city}`
  );

  return (
    <>
      {/* Booking & Instant Quote Section */}
      <section
        id="book-bay"
        className="py-14 sm:py-24 bg-[#08090B] border-b border-white/10 scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <h2
                className="font-display font-bold text-[#F4F5F7] tracking-[-0.025em] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.55rem)' }}
              >
                Get Your Free Estimate &amp; Reserve a Bay
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-[#9AA0A8] leading-relaxed max-w-md">
                Book an in-studio inspection or request enclosed pickup. Transparent turnaround and pricing locked before we touch your vehicle.
              </p>

              <div className="mt-7 border-t border-white/10">
                {BAY_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="py-4 sm:py-5 border-b border-white/10 flex items-start gap-3.5"
                  >
                    <span className="font-mono text-xs text-[#D4AF6A] tabular-nums pt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F4F5F7]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#9AA0A8] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm
                config={config}
                selectedSizeId={selectedSizeId}
                onSelectSize={onSelectSize}
                selectedPackageId={selectedPackageId}
                onSelectPackageId={onSelectPackageId}
                selectedAddOnIds={selectedAddOnIds}
                onToggleAddOn={onToggleAddOn}
                preselectedNote={preselectedNote}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Location & Local Trust Section */}
      <section
        id="studio"
        className="py-14 sm:py-24 bg-[#08090B] border-b border-white/10"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-stretch">
            <div className="lg:col-span-7">
              <div className="relative w-full h-[260px] sm:h-[380px] lg:h-full lg:min-h-[420px] bg-[#101216] border border-white/10 rounded-xl overflow-hidden">
                <ResilientImage
                  src={config.locationImage}
                  alt={`${config.businessName} facility in ${config.city}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#F4F5F7]">
                  <span>{config.businessName}</span>
                  <span className="text-[#D4AF6A] tabular-nums">
                    {config.sectorAddress} · {config.city}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#101216] border border-white/10 rounded-xl p-5 sm:p-8">
              <div>
                <h2
                  className="font-display font-bold text-[#F4F5F7] tracking-[-0.025em] leading-[1.1]"
                  style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2rem)' }}
                >
                  Visit the {config.city} Studio
                </h2>

                <div className="mt-5 py-4 border-t border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#D4AF6A] fill-[#D4AF6A]" />
                    <span className="font-mono text-lg font-medium text-[#F4F5F7] tabular-nums">
                      {config.googleRating} / 5.0
                    </span>
                  </div>
                  <span className="text-xs text-[#9AA0A8] tabular-nums">
                    {config.reviewCount} Client Reviews
                  </span>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs text-[#9AA0A8]">Studio Address</dt>
                      <dd className="text-[#F4F5F7] mt-0.5">
                        {config.sectorAddress}, {config.city}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs text-[#9AA0A8]">Operating Hours</dt>
                      <dd className="text-[#F4F5F7] font-mono text-xs tabular-nums mt-0.5">
                        {config.hours}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs text-[#9AA0A8]">Direct Desk &amp; WhatsApp</dt>
                      <dd className="text-[#F4F5F7] font-mono tabular-nums mt-0.5">
                        <a
                          href={`tel:${cleanTel}`}
                          className="hover:text-[#D4AF6A] transition-colors"
                        >
                          {config.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`https://maps.google.com/?q=${mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold bg-[#F4F5F7] text-[#08090B] rounded-full hover:bg-white transition-colors"
                >
                  <span>Open Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                    `Hello ${config.businessName}, I would like to book a free paint inspection for my vehicle.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold border border-[#D4AF6A]/60 text-[#D4AF6A] rounded-full hover:bg-[#D4AF6A] hover:text-[#08090B] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Studio</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
