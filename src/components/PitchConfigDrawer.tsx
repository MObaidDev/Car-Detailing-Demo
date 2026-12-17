import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_STUDIO_CONFIG,
  LEAD_PRESETS,
  StudioConfig,
} from '../config/studioConfig';

interface PitchConfigDrawerProps {
  open: boolean;
  onClose: () => void;
  config: StudioConfig;
  onUpdateConfig: (next: StudioConfig) => void;
  onResetConfig: () => void;
}

const EASE_PRECISION: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PitchConfigDrawer({
  open,
  onClose,
  config,
  onUpdateConfig,
  onResetConfig,
}: PitchConfigDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const updateField = <K extends keyof StudioConfig>(
    key: K,
    value: StudioConfig[K]
  ) => {
    onUpdateConfig({ ...config, [key]: value });
  };

  const applyPreset = (presetIndex: number) => {
    const preset = LEAD_PRESETS[presetIndex];
    if (!preset) return;
    onUpdateConfig({
      ...config,
      businessName: preset.businessName,
      sectorAddress: preset.sectorAddress,
      phoneDisplay: preset.phoneDisplay,
      whatsappNumber: preset.whatsappNumber,
      googleRating: preset.googleRating,
      reviewCount: preset.reviewCount,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pitch-config-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: EASE_PRECISION }}
            className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-[#08090B] border-l border-white/15 p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <h2
                  id="pitch-config-title"
                  className="font-display font-bold text-lg text-[#F4F5F7]"
                >
                  Demo Pitch Config
                </h2>
                <p className="mt-1 text-xs text-[#9AA0A8]">
                  Live-swap studio identity for client screen-recordings and WhatsApp demos. Saved locally in browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close pitch configuration"
                className="w-9 h-9 flex items-center justify-center border border-white/15 rounded-full text-[#9AA0A8] hover:text-[#F4F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Presets */}
            <div className="mt-6">
              <div className="text-xs font-medium text-[#9AA0A8] mb-2.5">
                Quick Islamabad Lead Presets
              </div>
              <div className="grid grid-cols-1 gap-2">
                {LEAD_PRESETS.map((preset, idx) => {
                  const isCurrent = config.businessName === preset.businessName;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(idx)}
                      className={`px-3.5 py-2.5 text-left text-xs border rounded-lg transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#D4AF6A]/15 border-[#D4AF6A] text-[#F4F5F7]'
                          : 'bg-[#121418] border-white/10 text-[#9AA0A8] hover:border-white/25 hover:text-[#F4F5F7]'
                      }`}
                    >
                      <div className="font-semibold text-[#F4F5F7]">
                        {preset.businessName}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#9AA0A8]">
                        {preset.sectorAddress} · {preset.phoneDisplay}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Custom Fields */}
            <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
              <div>
                <label
                  htmlFor="pitch-name"
                  className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                >
                  Studio / Business Name
                </label>
                <input
                  id="pitch-name"
                  type="text"
                  value={config.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                />
              </div>

              <div>
                <label
                  htmlFor="pitch-sector"
                  className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                >
                  Sector / Street Address
                </label>
                <input
                  id="pitch-sector"
                  type="text"
                  value={config.sectorAddress}
                  onChange={(e) => updateField('sectorAddress', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pitch-city"
                    className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="pitch-city"
                    type="text"
                    value={config.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pitch-hours"
                    className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                  >
                    Hours
                  </label>
                  <input
                    id="pitch-hours"
                    type="text"
                    value={config.hours}
                    onChange={(e) => updateField('hours', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pitch-phone"
                    className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                  >
                    Display Phone
                  </label>
                  <input
                    id="pitch-phone"
                    type="text"
                    value={config.phoneDisplay}
                    onChange={(e) => {
                      const nextPhone = e.target.value;
                      const digits = nextPhone.replace(/\D/g, '');
                      onUpdateConfig({
                        ...config,
                        phoneDisplay: nextPhone,
                        whatsappNumber: digits || config.whatsappNumber,
                      });
                    }}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pitch-whatsapp"
                    className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                  >
                    WhatsApp Digits
                  </label>
                  <input
                    id="pitch-whatsapp"
                    type="text"
                    value={config.whatsappNumber}
                    onChange={(e) => updateField('whatsappNumber', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pitch-rating"
                    className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                  >
                    Google Rating
                  </label>
                  <input
                    id="pitch-rating"
                    type="text"
                    value={config.googleRating}
                    onChange={(e) => updateField('googleRating', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pitch-reviews"
                    className="block text-xs font-medium text-[#9AA0A8] mb-1.5"
                  >
                    Review Count
                  </label>
                  <input
                    id="pitch-reviews"
                    type="text"
                    value={config.reviewCount}
                    onChange={(e) => updateField('reviewCount', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#121418] border border-white/15 rounded-lg text-[#F4F5F7] focus:outline-none focus:border-[#D4AF6A]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetConfig}
                disabled={config.businessName === DEFAULT_STUDIO_CONFIG.businessName && config.sectorAddress === DEFAULT_STUDIO_CONFIG.sectorAddress}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-white/15 text-[#9AA0A8] rounded-full hover:text-[#F4F5F7] hover:border-white/30 disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-xs font-semibold bg-[#D4AF6A] text-[#0B0C0E] rounded-full hover:bg-[#E1BE7C] cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
