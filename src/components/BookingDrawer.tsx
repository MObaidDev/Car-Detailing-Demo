import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { StudioConfig, VehicleSizeId } from '../config/studioConfig';
import { BookingForm } from './BookingForm';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  config: StudioConfig;
  selectedSizeId: VehicleSizeId;
  onSelectSize: (id: VehicleSizeId) => void;
  selectedPackageId: string;
  onSelectPackageId: (id: string) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  preselectedNote?: string;
}

const EASE_PRECISION: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BookingDrawer({
  open,
  onClose,
  config,
  selectedSizeId,
  onSelectSize,
  selectedPackageId,
  onSelectPackageId,
  selectedAddOnIds,
  onToggleAddOn,
  preselectedNote,
}: BookingDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: EASE_PRECISION }}
            className="relative z-10 w-full max-w-xl h-full overflow-y-auto bg-[#0B0C0E] border-l border-white/12 p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div>
                <h2
                  id="booking-drawer-title"
                  className="font-display font-bold text-xl sm:text-2xl text-[#F4F5F7] tracking-[-0.02em]"
                >
                  Book Inspection &amp; Bay
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#9AA0A8]">
                  {config.businessName} · {config.sectorAddress}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="w-10 h-10 flex items-center justify-center border border-white/15 rounded-full text-[#9AA0A8] hover:text-[#F4F5F7] hover:border-white/30 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
