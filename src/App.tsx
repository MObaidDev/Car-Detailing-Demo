/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  DEFAULT_STUDIO_CONFIG,
  StudioConfig,
  VehicleSizeId,
} from './config/studioConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { PackagesSection } from './components/PackagesSection';
import { BookingAndStudioSection } from './components/BookingAndStudioSection';
import { BookingDrawer } from './components/BookingDrawer';
import { PitchConfigDrawer } from './components/PitchConfigDrawer';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'atelier_islamabad_pitch_config_v2';

function loadSavedConfig(): StudioConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STUDIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StudioConfig>;
    return {
      ...DEFAULT_STUDIO_CONFIG,
      ...parsed,
      disciplines: DEFAULT_STUDIO_CONFIG.disciplines,
      packages: DEFAULT_STUDIO_CONFIG.packages,
      addOns: DEFAULT_STUDIO_CONFIG.addOns,
      vehicleSizes: DEFAULT_STUDIO_CONFIG.vehicleSizes,
      comparisons: DEFAULT_STUDIO_CONFIG.comparisons,
    };
  } catch {
    return DEFAULT_STUDIO_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<StudioConfig>(loadSavedConfig);
  const [selectedSizeId, setSelectedSizeId] = useState<VehicleSizeId>('suv');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('correction-ceramic');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [pitchDrawerOpen, setPitchDrawerOpen] = useState(false);

  useEffect(() => {
    document.title = `${config.businessName} — Paint Correction & Protection Studio`;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [config]);

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBookDiscipline = (disciplineTitle: string) => {
    setPreselectedNote(disciplineTitle);
    setBookingDrawerOpen(true);
  };

  const handleSelectPackageAndScroll = (packageId: string) => {
    setSelectedPackageId(packageId);
    setPreselectedNote(undefined);
    const bookingEl = document.getElementById('book-bay');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setBookingDrawerOpen(true);
    }
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_STUDIO_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090B] text-[#F4F5F7]">
        <Navbar
          businessName={config.businessName}
          onBookClick={() => {
            setPreselectedNote(undefined);
            setBookingDrawerOpen(true);
          }}
        />

        <main>
          <HeroSection
            config={config}
            onBookBay={() => {
              setPreselectedNote(undefined);
              setBookingDrawerOpen(true);
            }}
          />

          <CapabilitiesSection
            disciplines={config.disciplines}
            onBookDiscipline={handleBookDiscipline}
          />

          <BeforeAfterSlider presets={config.comparisons} />

          <PackagesSection
            packages={config.packages}
            vehicleSizes={config.vehicleSizes}
            addOns={config.addOns}
            selectedSizeId={selectedSizeId}
            onSelectSize={setSelectedSizeId}
            selectedAddOnIds={selectedAddOnIds}
            onToggleAddOn={handleToggleAddOn}
            onSelectPackage={handleSelectPackageAndScroll}
          />

          <BookingAndStudioSection
            config={config}
            selectedSizeId={selectedSizeId}
            onSelectSize={setSelectedSizeId}
            selectedPackageId={selectedPackageId}
            onSelectPackageId={setSelectedPackageId}
            selectedAddOnIds={selectedAddOnIds}
            onToggleAddOn={handleToggleAddOn}
            preselectedNote={preselectedNote}
          />
        </main>

        <Footer
          config={config}
          onOpenPitchConfig={() => setPitchDrawerOpen(true)}
        />

        <BookingDrawer
          open={bookingDrawerOpen}
          onClose={() => setBookingDrawerOpen(false)}
          config={config}
          selectedSizeId={selectedSizeId}
          onSelectSize={setSelectedSizeId}
          selectedPackageId={selectedPackageId}
          onSelectPackageId={setSelectedPackageId}
          selectedAddOnIds={selectedAddOnIds}
          onToggleAddOn={handleToggleAddOn}
          preselectedNote={preselectedNote}
        />

        <PitchConfigDrawer
          open={pitchDrawerOpen}
          onClose={() => setPitchDrawerOpen(false)}
          config={config}
          onUpdateConfig={setConfig}
          onResetConfig={handleResetConfig}
        />
      </div>
    </MotionConfig>
  );
}
