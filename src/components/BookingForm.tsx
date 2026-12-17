import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import {
  StudioConfig,
  VehicleSizeId,
  formatPkr,
} from '../config/studioConfig';

interface BookingFormProps {
  config: StudioConfig;
  selectedSizeId: VehicleSizeId;
  onSelectSize: (id: VehicleSizeId) => void;
  selectedPackageId: string;
  onSelectPackageId: (id: string) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  preselectedNote?: string;
}

interface BookingConfirmation {
  reference: string;
  vehicle: string;
  sizeLabel: string;
  packageName: string;
  addOnLabels: string[];
  date: string;
  slot: string;
  sector: string;
  customerName: string;
  phone: string;
  estimatedTotal: number;
}

const TIME_SLOTS = [
  '10:00 AM · Morning Drop-Off',
  '1:30 PM · Midday Inspection',
  '4:30 PM · Late Afternoon Bay',
];

const ISLAMABAD_SECTORS = [
  'Drop-off directly at Studio',
  'Sector F-6 / F-7 · Valet Pickup',
  'Sector F-8 / E-7 · Valet Pickup',
  'Blue Area / G-6 · Valet Pickup',
  'Sector F-10 / F-11 · Valet Pickup',
  'DHA Phase II / Bahria · Enclosed Carrier',
];

function getTomorrowIsoDate(): string {
  const tomorrow = new Date(Date.now() + 86400000);
  return tomorrow.toISOString().split('T')[0];
}

export function BookingForm({
  config,
  selectedSizeId,
  onSelectSize,
  selectedPackageId,
  onSelectPackageId,
  selectedAddOnIds,
  onToggleAddOn,
  preselectedNote,
}: BookingFormProps) {
  const [vehicle, setVehicle] = useState('');
  const [date, setDate] = useState(getTomorrowIsoDate);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [sector, setSector] = useState(ISLAMABAD_SECTORS[0]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const activeSize =
    config.vehicleSizes.find((s) => s.id === selectedSizeId) ??
    config.vehicleSizes[0];
  const activePackage =
    config.packages.find((p) => p.id === selectedPackageId) ??
    config.packages[1] ??
    config.packages[0];

  const selectedAddOns = useMemo(
    () => config.addOns.filter((a) => selectedAddOnIds.includes(a.id)),
    [config.addOns, selectedAddOnIds]
  );

  const estimatedTotal = useMemo(() => {
    const base =
      Math.round((activePackage.basePricePkr * activeSize.multiplier) / 500) *
      500;
    const addOnSum = selectedAddOns.reduce((sum, item) => sum + item.pricePkr, 0);
    return base + addOnSum;
  }, [activePackage, activeSize, selectedAddOns]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!vehicle.trim() || vehicle.trim().length < 3) {
      nextErrors.vehicle = 'Enter vehicle make, model & year (e.g. Civic RS 2024).';
    }
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number (min 7 digits).';
    }
    if (!date) {
      nextErrors.date = 'Select a preferred bay date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refCode = `BAY-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      reference: refCode,
      vehicle: vehicle.trim(),
      sizeLabel: activeSize.label,
      packageName: activePackage.name,
      addOnLabels: selectedAddOns.map((a) => a.label),
      date,
      slot,
      sector,
      customerName: customerName.trim(),
      phone: phone.trim(),
      estimatedTotal,
    });
  };

  const cleanWhatsapp = config.whatsappNumber.replace(/\D/g, '');
  const cleanTel = config.phoneDisplay.replace(/[^+\d]/g, '');

  return (
    <AnimatePresence mode="wait">
      {confirmation ? (
        <motion.div
          key="confirmation"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="bg-[#101216] border border-[#D4AF6A]/45 rounded-xl p-4 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF6A] shrink-0" />
              <div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#F4F5F7]">
                  Inspection Bay Request Logged
                </h3>
                <p className="text-xs text-[#9AA0A8] mt-0.5">
                  Our bay lead at {config.businessName} will confirm slot availability shortly.
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#D4AF6A] tabular-nums shrink-0">
              {confirmation.reference}
            </span>
          </div>

          <dl className="mt-5 divide-y divide-white/10 text-sm">
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-[#9AA0A8]">Vehicle</dt>
              <dd className="font-medium text-[#F4F5F7] text-right">
                {confirmation.vehicle} · {confirmation.sizeLabel}
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-[#9AA0A8]">Selected Package</dt>
              <dd className="font-medium text-[#F4F5F7] text-right">
                {confirmation.packageName}
              </dd>
            </div>
            {confirmation.addOnLabels.length > 0 && (
              <div className="py-3 flex items-start justify-between gap-4">
                <dt className="text-[#9AA0A8]">Add-Ons</dt>
                <dd className="text-[#F4F5F7]/90 text-right max-w-xs">
                  {confirmation.addOnLabels.join(', ')}
                </dd>
              </div>
            )}
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-[#9AA0A8]">Preferred Slot</dt>
              <dd className="font-mono text-xs text-[#F4F5F7] tabular-nums text-right">
                {confirmation.date} · {confirmation.slot}
              </dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-[#9AA0A8]">Sector / Handover</dt>
              <dd className="text-[#F4F5F7] text-right">{confirmation.sector}</dd>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <dt className="text-[#9AA0A8]">Estimated Quote</dt>
              <dd className="font-mono text-base font-semibold text-[#D4AF6A] tabular-nums text-right">
                {formatPkr(confirmation.estimatedTotal)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                `Hello ${config.businessName}, I booked bay inspection ${confirmation.reference} for my ${confirmation.vehicle} (${confirmation.packageName}) on ${confirmation.date} (${confirmation.slot}). Estimated quote: ${formatPkr(confirmation.estimatedTotal)}. Name: ${confirmation.customerName}, Phone: ${confirmation.phone}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#D4AF6A] text-[#0B0C0E] rounded-full hover:bg-[#E1BE7C] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send via WhatsApp</span>
            </a>

            <a
              href={`tel:${cleanTel}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-white/20 text-[#F4F5F7] rounded-full hover:border-white/40 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Studio</span>
            </a>

            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="px-4 py-3 text-xs font-medium text-[#9AA0A8] hover:text-[#F4F5F7] transition-colors cursor-pointer"
            >
              Edit Details
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onSubmit={handleSubmit}
          noValidate
          className="bg-[#101216] border border-white/10 rounded-xl p-4 sm:p-8 space-y-4 sm:space-y-5"
        >
          {preselectedNote && (
            <div className="pb-4 border-b border-white/10 text-xs font-mono text-[#D4AF6A]">
              Focus inquiry: {preselectedNote}
            </div>
          )}

          {/* Row 1: Vehicle & Size */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7">
              <label
                htmlFor="booking-vehicle"
                className="block text-xs font-medium text-[#9AA0A8] mb-2"
              >
                Vehicle Make, Model &amp; Year
              </label>
              <input
                id="booking-vehicle"
                type="text"
                value={vehicle}
                onChange={(e) => {
                  setVehicle(e.target.value);
                  if (errors.vehicle) setErrors((prev) => ({ ...prev, vehicle: '' }));
                }}
                placeholder="e.g. Porsche Macan GTS · 2023"
                className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] placeholder:text-[#9AA0A8]/50 focus:outline-none focus:border-[#D4AF6A] transition-colors"
              />
              {errors.vehicle && (
                <p className="mt-1.5 text-xs text-amber-400">{errors.vehicle}</p>
              )}
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="booking-size"
                className="block text-xs font-medium text-[#9AA0A8] mb-2"
              >
                Vehicle Class
              </label>
              <select
                id="booking-size"
                value={selectedSizeId}
                onChange={(e) => onSelectSize(e.target.value as VehicleSizeId)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A] transition-colors"
              >
                {config.vehicleSizes.map((size) => (
                  <option key={size.id} value={size.id}>
                    {size.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Package Selection */}
          <div>
            <label
              htmlFor="booking-package"
              className="block text-xs font-medium text-[#9AA0A8] mb-2"
            >
              Studio Package
            </label>
            <select
              id="booking-package"
              value={activePackage.id}
              onChange={(e) => onSelectPackageId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A] transition-colors"
            >
              {config.packages.map((pkg) => {
                const tierPrice =
                  Math.round((pkg.basePricePkr * activeSize.multiplier) / 500) *
                  500;
                return (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} — {formatPkr(tierPrice)} ({pkg.baseDurationDays})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Compact Add-On Toggles */}
          <div>
            <div className="text-xs font-medium text-[#9AA0A8] mb-2">
              Optional Add-Ons
            </div>
            <div className="flex flex-wrap gap-2">
              {config.addOns.map((addOn) => {
                const active = selectedAddOnIds.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleAddOn(addOn.id)}
                    className={`px-3 py-1.5 text-xs border rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D4AF6A]/15 border-[#D4AF6A] text-[#F4F5F7]'
                        : 'bg-[#0B0C0E] border-white/12 text-[#9AA0A8] hover:border-white/25 hover:text-[#F4F5F7]'
                    }`}
                  >
                    {addOn.label} (+{formatPkr(addOn.pricePkr)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 3: Date, Time Slot & Islamabad Sector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-date"
                className="block text-xs font-medium text-[#9AA0A8] mb-2"
              >
                Preferred Date
              </label>
              <div className="relative">
                <input
                  id="booking-date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                  }}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A] transition-colors [color-scheme:dark]"
                />
                <Calendar className="w-4 h-4 text-[#9AA0A8] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 opacity-50 hidden" />
              </div>
              {errors.date && (
                <p className="mt-1.5 text-xs text-amber-400">{errors.date}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-slot"
                className="block text-xs font-medium text-[#9AA0A8] mb-2"
              >
                Bay Time Slot
              </label>
              <select
                id="booking-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A] transition-colors"
              >
                {TIME_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-sector"
              className="block text-xs font-medium text-[#9AA0A8] mb-2"
            >
              Islamabad Sector / Vehicle Handover
            </label>
            <select
              id="booking-sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A] transition-colors"
            >
              {ISLAMABAD_SECTORS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Row 4: Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-medium text-[#9AA0A8] mb-2"
              >
                Full Name
              </label>
              <input
                id="booking-name"
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.customerName)
                    setErrors((prev) => ({ ...prev, customerName: '' }));
                }}
                placeholder="Hamza Tariq"
                className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] placeholder:text-[#9AA0A8]/50 focus:outline-none focus:border-[#D4AF6A] transition-colors"
              />
              {errors.customerName && (
                <p className="mt-1.5 text-xs text-amber-400">
                  {errors.customerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-xs font-medium text-[#9AA0A8] mb-2"
              >
                Phone / WhatsApp Number
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                placeholder="+1234567"
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono tabular-nums bg-[#0B0C0E] border border-white/15 rounded-lg text-[#F4F5F7] placeholder:text-[#9AA0A8]/50 focus:outline-none focus:border-[#D4AF6A] transition-colors"
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-amber-400">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Live Quote Bar & Submit */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#9AA0A8]">Estimated Bay Total</div>
              <div className="font-mono text-2xl font-medium text-[#F4F5F7] tabular-nums">
                {formatPkr(estimatedTotal)}
              </div>
            </div>

            <button
              type="submit"
              className="px-7 py-3.5 text-sm font-semibold bg-[#D4AF6A] text-[#0B0C0E] rounded-full hover:bg-[#E1BE7C] active:translate-y-[0.5px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4F5F7] focus-visible:outline-offset-2"
            >
              Reserve Detailing Bay
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
