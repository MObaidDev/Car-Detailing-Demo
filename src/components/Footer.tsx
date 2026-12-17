import { SlidersHorizontal } from 'lucide-react';
import { StudioConfig } from '../config/studioConfig';

interface FooterProps {
  config: StudioConfig;
  onOpenPitchConfig: () => void;
}

export function Footer({ config, onOpenPitchConfig }: FooterProps) {
  const cleanTel = config.phoneDisplay.replace(/[^+\d]/g, '');

  return (
    <footer className="bg-[#08090B] py-12 sm:py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="font-display font-bold text-lg text-[#F4F5F7] tracking-[-0.02em]">
              {config.businessName}
            </div>
            <p className="mt-2.5 text-sm text-[#9AA0A8] max-w-sm leading-relaxed">
              {config.sectorAddress}, {config.city}. Climate-controlled paint correction, self-healing PPF, and ceramic surface preservation.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <div className="text-xs font-medium text-[#9AA0A8]">Studio Desk</div>
            <div>
              <a
                href={`tel:${cleanTel}`}
                className="font-mono text-[#F4F5F7] hover:text-[#D4AF6A] transition-colors tabular-nums"
              >
                {config.phoneDisplay}
              </a>
            </div>
            <div className="text-xs text-[#9AA0A8] font-mono tabular-nums">
              {config.hours}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 text-sm">
            <div className="text-xs font-medium text-[#9AA0A8]">Navigation</div>
            <a
              href="#services"
              className="text-[#F4F5F7]/85 hover:text-[#D4AF6A] transition-colors w-fit"
            >
              Services
            </a>
            <a
              href="#before-after"
              className="text-[#F4F5F7]/85 hover:text-[#D4AF6A] transition-colors w-fit"
            >
              Before &amp; After
            </a>
            <a
              href="#packages"
              className="text-[#F4F5F7]/85 hover:text-[#D4AF6A] transition-colors w-fit"
            >
              Packages
            </a>
            <a
              href="#book-bay"
              className="text-[#F4F5F7]/85 hover:text-[#D4AF6A] transition-colors w-fit"
            >
              Book Bay
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9AA0A8]">
          <div>
            © {new Date().getFullYear()} {config.businessName}. All rights reserved.
          </div>

          <button
            type="button"
            onClick={onOpenPitchConfig}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[#9AA0A8] border border-white/12 rounded-full hover:border-[#D4AF6A]/60 hover:text-[#F4F5F7] transition-colors self-start sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>Demo Pitch Config</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
