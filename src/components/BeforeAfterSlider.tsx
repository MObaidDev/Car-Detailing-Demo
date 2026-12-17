import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { ComparisonPreset } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  presets: ComparisonPreset[];
}

const EASE_PRECISION: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BeforeAfterSlider({ presets }: BeforeAfterSliderProps) {
  const [activePresetId, setActivePresetId] = useState<string>(presets[0]?.id ?? '');
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activePreset =
    presets.find((preset) => preset.id === activePresetId) ?? presets[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSplitPercent(Math.round(clamped * 10) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(4, prev - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(96, prev + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPercent(96);
    }
  };

  const beforeFilterStyle =
    activePreset.defectMode === 'swirls'
      ? 'brightness(0.86) contrast(0.76) saturate(0.65) blur(0.4px)'
      : activePreset.defectMode === 'interior'
      ? 'brightness(0.92) contrast(0.78) saturate(0.68) sepia(0.14)'
      : 'brightness(0.84) contrast(0.72) saturate(0.55) blur(0.6px)';

  return (
    <section
      id="before-after"
      className="py-14 sm:py-24 bg-[#08090B] border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 sm:pb-10">
          <div>
            <h2
              className="font-display font-bold text-[#F4F5F7] tracking-[-0.025em] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.55rem)' }}
            >
              Optical Inspection: Before &amp; After
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#9AA0A8] max-w-xl leading-relaxed">
              Slide across the panel to compare swirl-marred clearcoat, oil-glazed leather, and flat water sheeting against finished studio correction.
            </p>
          </div>

          {/* Preset Filter Controls - Mobile 3-col fit */}
          <div
            role="tablist"
            aria-label="Inspection comparison presets"
            className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto p-1 bg-[#101216] border border-white/10 rounded-full"
          >
            {presets.map((preset) => {
              const isSelected = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActivePresetId(preset.id);
                    setSplitPercent(52);
                  }}
                  className={`relative px-2 sm:px-4 py-2.5 sm:py-2 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF6A] ${
                    isSelected
                      ? 'text-[#08090B] font-semibold'
                      : 'text-[#9AA0A8] hover:text-[#F4F5F7]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="comparison-preset-pill"
                      transition={{ duration: 0.25, ease: EASE_PRECISION }}
                      className="absolute inset-0 bg-[#D4AF6A] rounded-full"
                    />
                  )}
                  <span className="relative z-10 sm:hidden">{preset.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Frame */}
        <div className="border border-white/10 bg-[#101216] rounded-xl overflow-hidden">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after comparison slider for ${activePreset.label}`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(splitPercent)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[580px] select-none touch-none cursor-ew-resize overflow-hidden focus-visible:outline-2 focus-visible:outline-[#D4AF6A] focus-visible:outline-offset-[-2px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePreset.id}
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.55 }}
                transition={{ duration: 0.22 }}
                className="absolute inset-0"
              >
                {/* AFTER Layer */}
                <ResilientImage
                  src={activePreset.afterImage}
                  alt={`${activePreset.imageAlt} — restored finish`}
                  className="w-full h-full object-cover pointer-events-none"
                />

                {/* BEFORE Layer */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                  }}
                >
                  <div className="w-full h-full" style={{ filter: beforeFilterStyle }}>
                    <ResilientImage
                      src={activePreset.afterImage}
                      alt={`${activePreset.imageAlt} — uncorrected condition`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {activePreset.defectMode === 'swirls' && (
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full opacity-55 mix-blend-screen"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <radialGradient id="swirlHaloA" cx="35%" cy="48%" r="28%">
                          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
                          <stop offset="60%" stopColor="#d4d8df" stopOpacity="0.08" />
                          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                        </radialGradient>
                        <pattern
                          id="microSwirls"
                          width="120"
                          height="120"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle
                            cx="60"
                            cy="60"
                            r="42"
                            fill="none"
                            stroke="rgba(255,255,255,0.22)"
                            strokeWidth="0.7"
                            strokeDasharray="18 14 9 20"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="29"
                            fill="none"
                            stroke="rgba(255,255,255,0.28)"
                            strokeWidth="0.6"
                            strokeDasharray="12 10 15 8"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="18"
                            fill="none"
                            stroke="rgba(255,255,255,0.25)"
                            strokeWidth="0.55"
                            strokeDasharray="8 11 5 12"
                          />
                          <path
                            d="M15 35 Q 45 20 85 45 M 20 85 Q 60 105 100 72"
                            fill="none"
                            stroke="rgba(255,255,255,0.16)"
                            strokeWidth="0.65"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#microSwirls)" />
                      <rect width="100%" height="100%" fill="url(#swirlHaloA)" />
                    </svg>
                  )}

                  {activePreset.defectMode === 'interior' && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-[#8c7a5b]/22 via-white/8 to-black/25 mix-blend-screen"
                    />
                  )}

                  {activePreset.defectMode === 'hydrophobic' && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-tr from-[#9AA0A8]/25 via-white/10 to-transparent backdrop-blur-[1px]"
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Corner Labels */}
            <div
              aria-hidden="true"
              className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 pointer-events-none bg-[#08090B]/85 border border-white/15 px-3 py-1 text-[11px] sm:text-xs font-mono text-[#F4F5F7] rounded-full"
            >
              Before
            </div>
            <div
              aria-hidden="true"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 pointer-events-none bg-[#08090B]/85 border border-[#D4AF6A]/45 px-3 py-1 text-[11px] sm:text-xs font-mono text-[#D4AF6A] rounded-full"
            >
              After
            </div>

            {/* Draggable Vertical Hairline Divider & Tactile Handle */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 z-20 pointer-events-none"
              style={{ left: `${splitPercent}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-[1px] h-full bg-[#D4AF6A] shadow-[0_0_14px_rgba(212,175,106,0.45)] mx-auto" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-[#08090B] border border-[#D4AF6A] text-[#D4AF6A] rounded-full flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-4 h-4" strokeWidth={1.75} />
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 text-xs">
            <div className="text-[#9AA0A8]">
              <span className="text-[#F4F5F7] font-medium">Before:</span>{' '}
              {activePreset.beforeCaption}
            </div>
            <div className="text-[#D4AF6A] md:text-center font-mono tabular-nums">
              {activePreset.inspectionMetric}
            </div>
            <div className="text-[#9AA0A8] md:text-right">
              <span className="text-[#F4F5F7] font-medium">After:</span>{' '}
              {activePreset.afterCaption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
