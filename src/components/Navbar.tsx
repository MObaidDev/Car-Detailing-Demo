import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  businessName: string;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#before-after', label: 'Before & After' },
  { href: '#packages', label: 'Packages' },
  { href: '#book-bay', label: 'Book Bay' },
];

export function Navbar({ businessName, onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#08090B]/88 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display font-bold text-base sm:text-lg tracking-[-0.02em] text-[#F4F5F7] whitespace-nowrap shrink-0 truncate max-w-[180px] sm:max-w-[260px] focus-visible:outline-2 focus-visible:outline-[#D4AF6A] focus-visible:outline-offset-4"
        >
          {businessName}
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#B8BEC7] hover:text-[#F4F5F7] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#D4AF6A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF6A] focus-visible:outline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 sharp primary action button (+ mobile menu toggle) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-2.5 text-xs font-semibold tracking-wide bg-[#F4F5F7] text-[#08090B] rounded-full hover:bg-[#D4AF6A] active:translate-y-[0.5px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF6A] focus-visible:outline-offset-2"
          >
            Free Estimate
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-white/15 text-[#F4F5F7] rounded-full hover:border-white/30 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Precision scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] bg-[#D4AF6A] origin-left"
        style={{ scaleX }}
      />

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#101216] border-b border-white/10 px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 px-2 text-base font-medium text-[#F4F5F7] border-b border-white/8 last:border-b-0 hover:text-[#D4AF6A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
