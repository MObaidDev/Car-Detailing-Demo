import { motion } from 'motion/react';
import { Check, Plus, ShieldCheck } from 'lucide-react';
import {
  AddOnOption,
  PackageTier,
  VehicleSizeId,
  VehicleSizeOption,
  formatPkr,
} from '../config/studioConfig';

interface PackagesSectionProps {
  packages: PackageTier[];
  vehicleSizes: VehicleSizeOption[];
  addOns: AddOnOption[];
  selectedSizeId: VehicleSizeId;
  onSelectSize: (id: VehicleSizeId) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  onSelectPackage: (packageId: string) => void;
}

const EASE_PRECISION: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PackagesSection({
  packages,
  vehicleSizes,
  addOns,
  selectedSizeId,
  onSelectSize,
  selectedAddOnIds,
  onToggleAddOn,
  onSelectPackage,
}: PackagesSectionProps) {
  const activeSize =
    vehicleSizes.find((size) => size.id === selectedSizeId) ?? vehicleSizes[0];

  const addOnTotal = addOns
    .filter((item) => selectedAddOnIds.includes(item.id))
    .reduce((sum, item) => sum + item.pricePkr, 0);

  return (
    <section
      id="packages"
      className="py-14 sm:py-24 bg-[#08090B] border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Header & Vehicle Class Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 sm:pb-10">
          <div>
            <h2
              className="font-display font-bold text-[#F4F5F7] tracking-[-0.025em] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.55rem)' }}
            >
              Transparent Studio Packages
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#9AA0A8] max-w-xl leading-relaxed">
              Select your vehicle class to calculate estimated turnaround and PKR rates. Lock in any package to reserve your inspection slot.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 w-full lg:w-auto">
            <div
              role="radiogroup"
              aria-label="Vehicle size selector"
              className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto p-1 bg-[#101216] border border-white/10 rounded-full"
            >
              {vehicleSizes.map((size) => {
                const isSelected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectSize(size.id)}
                    className={`relative px-2 sm:px-4 py-2.5 sm:py-2 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF6A] ${
                      isSelected
                        ? 'text-[#08090B] font-semibold'
                        : 'text-[#9AA0A8] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="vehicle-size-selector"
                        transition={{ duration: 0.25, ease: EASE_PRECISION }}
                        className="absolute inset-0 bg-[#D4AF6A] rounded-full"
                      />
                    )}
                    <span className="relative z-10 sm:hidden">{size.shortLabel}</span>
                    <span className="relative z-10 hidden sm:inline">{size.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#9AA0A8]">
              Typical vehicles: {activeSize.examples}
            </span>
          </div>
        </div>

        {/* 3-Column Architectural Pricing Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10 rounded-xl overflow-hidden bg-[#101216]">
          {packages.map((tier) => {
            const tierPrice =
              Math.round((tier.basePricePkr * activeSize.multiplier) / 500) * 500;
            const totalWithAddOns = tierPrice + addOnTotal;

            return (
              <div
                key={tier.id}
                className={`p-5 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                  tier.featured ? 'bg-[#161920]' : 'bg-[#101216]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display font-bold text-xl text-[#F4F5F7] tracking-[-0.015em]">
                      {tier.name}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-[#D4AF6A] shrink-0">
                      {tier.baseDurationDays}
                      {activeSize.durationOffsetHours > 0
                        ? ` (+${activeSize.durationOffsetHours}h)`
                        : ''}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-[#9AA0A8] leading-relaxed">
                    {tier.summary}
                  </p>

                  <div className="mt-5 pt-5 border-t border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-2xl sm:text-3xl font-medium text-[#F4F5F7] tabular-nums tracking-tight">
                        {formatPkr(totalWithAddOns)}
                      </span>
                      {tier.id === 'showroom-ppf' && (
                        <span className="font-mono text-xs text-[#9AA0A8]">+</span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-[#9AA0A8] font-mono tabular-nums">
                      {addOnTotal > 0
                        ? `Base ${formatPkr(tierPrice)} + ${formatPkr(addOnTotal)} add-ons`
                        : `Estimated rate · ${activeSize.label}`}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {tier.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#F4F5F7]/85 leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier.id)}
                    className={`w-full py-3.5 px-4 min-h-[46px] text-sm font-semibold rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF6A] focus-visible:outline-offset-2 ${
                      tier.featured
                        ? 'bg-[#D4AF6A] text-[#08090B] hover:bg-[#E4C280]'
                        : 'bg-transparent text-[#F4F5F7] border border-white/20 hover:border-[#D4AF6A] hover:text-[#D4AF6A]'
                    }`}
                  >
                    Lock Estimate &amp; Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional A-La-Carte Add-Ons Bar */}
        <div className="mt-7 pt-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
            <h3 className="text-sm font-semibold text-[#F4F5F7]">
              Optional Bay Add-Ons
            </h3>
            <span className="text-xs font-mono text-[#9AA0A8] tabular-nums">
              {selectedAddOnIds.length > 0
                ? `${selectedAddOnIds.length} selected (+${formatPkr(addOnTotal)})`
                : 'Select to include in your quote'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {addOns.map((addOn) => {
              const active = selectedAddOnIds.includes(addOn.id);
              return (
                <button
                  key={addOn.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onToggleAddOn(addOn.id)}
                  className={`flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] text-left border rounded-lg transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF6A] ${
                    active
                      ? 'bg-[#D4AF6A]/12 border-[#D4AF6A] text-[#F4F5F7]'
                      : 'bg-[#101216] border-white/10 text-[#9AA0A8] hover:border-white/25 hover:text-[#F4F5F7]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">{addOn.label}</div>
                    <div className="mt-0.5 text-xs font-mono tabular-nums text-[#D4AF6A]">
                      + {formatPkr(addOn.pricePkr)}
                    </div>
                  </div>
                  <span
                    className={`w-6 h-6 shrink-0 flex items-center justify-center rounded-full border ${
                      active
                        ? 'bg-[#D4AF6A] border-[#D4AF6A] text-[#08090B]'
                        : 'border-white/15 text-[#9AA0A8]'
                    }`}
                  >
                    {active ? (
                      <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                    ) : (
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Studio Guarantee Bar */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#9AA0A8]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#D4AF6A] shrink-0" />
              <span>Ultrasonic clearcoat thickness log provided before polishing</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#D4AF6A] shrink-0" />
              <span>Written warranty on 8.5 mil PPF &amp; 9H ceramic coatings</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#D4AF6A] shrink-0" />
              <span>Sample demo PKR pricing — customizable per studio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
