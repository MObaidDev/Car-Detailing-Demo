import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { StudioConfig } from '../config/studioConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  config: StudioConfig;
  onBookBay: () => void;
}

const EASE_PRECISION: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ config, onBookBay }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.11]);
  const cleanTel = config.phoneDisplay.replace(/[^+\d]/g, '');

  return (
    <section
      ref={heroRef}
      className="relative min-h-[86svh] sm:min-h-[90svh] flex flex-col justify-between pt-24 sm:pt-28 bg-[#08090B] border-b border-white/10 overflow-hidden"
    >
      {/* Full-Bleed Atmospheric Studio Background */}
      <motion.div
        aria-hidden="true"
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <ResilientImage
          src={config.heroImage}
          alt={`${config.businessName} precision detailing studio bay`}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/80 via-[#08090B]/55 to-[#08090B]" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#08090B]/30 to-[#08090B]/80" />
      </motion.div>

      {/* Main Centered Conversion Focal Block */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-[1360px] w-full mx-auto px-4 sm:px-8 py-12 sm:py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_PRECISION }}
          className="font-display font-extrabold text-[#F4F5F7] tracking-[-0.03em] leading-[1.03] max-w-4xl text-balance"
          style={{ fontSize: 'clamp(2.15rem, 5vw, 4.35rem)' }}
        >
          Paint Protection &amp; Correction in {config.city}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_PRECISION }}
          className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#E2E6EC] font-medium tracking-wide max-w-2xl"
        >
          Quality. Precision. Showroom Clarity.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_PRECISION }}
          className="mt-3 text-xs sm:text-[15px] text-[#B8BEC7] max-w-xl leading-relaxed"
        >
          Multi-stage clearcoat levelling, self-healing 8.5 mil PPF, and 9H ceramic protection inside dust-controlled bays at {config.sectorAddress}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE_PRECISION }}
          className="mt-7 sm:mt-9 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4"
        >
          <button
            type="button"
            onClick={onBookBay}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] text-sm font-semibold bg-[#D4AF6A] text-[#08090B] rounded-full hover:bg-[#E4C280] active:translate-y-[0.5px] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4F5F7] focus-visible:outline-offset-2"
          >
            <span>Get Free Estimate</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </button>

          <a
            href={`tel:${cleanTel}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] text-sm font-medium text-[#F4F5F7] bg-[#08090B]/65 backdrop-blur-sm border border-white/25 rounded-full hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4AF6A] focus-visible:outline-offset-2"
          >
            <Phone className="w-4 h-4" strokeWidth={1.75} />
            <span className="font-mono tabular-nums">Call {config.phoneDisplay}</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Anchored Studio Benchmark Bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#08090B]/85 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          <div className="py-4 sm:py-5 pr-3 lg:pr-8">
            <div className="font-mono text-xl sm:text-2xl font-medium text-[#F4F5F7] tabular-nums">
              98%
            </div>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#9AA0A8]">
              Swirl &amp; oxidation elimination
            </p>
          </div>
          <div className="py-4 sm:py-5 pl-3 sm:px-4 lg:px-8">
            <div className="font-mono text-xl sm:text-2xl font-medium text-[#F4F5F7] tabular-nums">
              8.5 mil
            </div>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#9AA0A8]">
              Self-healing optical TPU film
            </p>
          </div>
          <div className="py-4 sm:py-5 pr-3 lg:px-8">
            <div className="font-mono text-xl sm:text-2xl font-medium text-[#F4F5F7] tabular-nums">
              115°
            </div>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#9AA0A8]">
              Ceramic water contact angle
            </p>
          </div>
          <div className="py-4 sm:py-5 pl-3 sm:px-4 lg:pl-8">
            <div className="font-mono text-xl sm:text-2xl font-medium text-[#D4AF6A] tabular-nums">
              {config.googleRating} ★ ({config.reviewCount})
            </div>
            <p className="mt-0.5 text-[11px] sm:text-xs text-[#9AA0A8]">
              Verified client studio rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
