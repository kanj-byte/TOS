/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar, CustomCursor } from './components/NavbarAndCursor';
import { CinematicFilmExperience } from './components/CinematicFilmExperience';
import { AboutAndIdeaExplorer, FiveStudiosSection } from './components/EditorialSections';
import {
  MakingFloor3D,
  DigitalDesignDesk3D,
} from './components/InteractiveThreeViewports';
import {
  VisualisationShowcase,
  LearnAndMakeSection,
  CreativeWallAndArchive,
} from './components/ShowcaseAndArchive';
import { CommissionAndBookingSection, WonderFooter } from './components/CommissionAndBooking';

export default function App() {
  const [overDarkHero, setOverDarkHero] = useState(true);
  const [bookingPreset, setBookingPreset] = useState<string>('');

  // Observe transition out of the dark cinematic scroll experience into the warm alabaster studio site
  useEffect(() => {
    const checkHeaderTheme = () => {
      const filmEl = document.getElementById('film');
      if (!filmEl) return;
      const rect = filmEl.getBoundingClientRect();
      setOverDarkHero(rect.bottom > 80);
    };
    checkHeaderTheme();
    window.addEventListener('scroll', checkHeaderTheme, { passive: true });
    window.addEventListener('resize', checkHeaderTheme);
    return () => {
      window.removeEventListener('scroll', checkHeaderTheme);
      window.removeEventListener('resize', checkHeaderTheme);
    };
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookExperience = useCallback(
    (preset = '') => {
      setBookingPreset(preset);
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#0F0E0D] text-[#1A1816] overflow-x-clip">
      <CustomCursor />
      <Navbar
        overDarkHero={overDarkHero}
        onBookExperience={(preset) => handleBookExperience(preset)}
      />

      <main>
        {/* 03. THE MAIN CINEMATIC SCROLL EXPERIENCE — ENTER THE OPEN STUDIO */}
        <CinematicFilmExperience onEnterStudio={() => scrollToSection('#about')} />

        {/* A. ABOUT THE OPEN STUDIO, TEAM & FEATURE 01 — THE IDEA EXPLORER */}
        <AboutAndIdeaExplorer onBookExperience={(prog) => handleBookExperience(prog)} />

        {/* B. THE FIVE STUDIOS + FINE ARTS ATELIER */}
        <FiveStudiosSection onBookExperience={(prog) => handleBookExperience(prog)} />

        {/* C. THE MAKING FLOOR & FEATURE 05 — EXPLORE THE SPACE (Interactive 3D Floor) */}
        <section id="making-floor" className="bg-[#12100E] text-[#F7F4EE] py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F7F4EE]/12">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4B47A]">
                  The Making Floor · Explore the Space in 3D
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-normal">
                  Where raw material meets industrial precision.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#F7F4EE]/70 max-w-md leading-relaxed">
                Navigate our shared 2,000 sq ft creative and fabrication floor. Orbit the
                architecture or select any bay — from 5-axis CNC milling and ceramic 3D printing to
                indigo looms and the botanical conservatory.
              </p>
            </div>

            <MakingFloor3D
              onBookStation={(station) => handleBookExperience(`${station} Bench Access`)}
            />
          </div>
        </section>

        {/* D. DIGITAL DESIGN DESK & FEATURE 03 — FROM IDEA TO OBJECT (Interactive 3D Scrubber) */}
        <section
          id="digital-desk"
          className="bg-[#F7F4EE] text-[#1A1816] py-20 sm:py-28 border-t border-[#1A1816]/12"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1816]/12">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
                  Digital Design Desk · From Idea to Object
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-normal">
                  Think beyond the obvious. Test it in three dimensions.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#5A534B] max-w-md leading-relaxed">
                Inspect how digital geometry serves physical craft. Scrub continuously from first
                orthographic sketch lines to parametric wireframe, physical prototype, and finished
                architectural form.
              </p>
            </div>

            <DigitalDesignDesk3D />
          </div>
        </section>

        {/* I. 3D VISUALISATION — Interactive Before / After Showcase */}
        <VisualisationShowcase onBookExperience={(prog) => handleBookExperience(prog)} />

        {/* E. OPEN STUDIO · F. LEARN · G. MAKE */}
        <LearnAndMakeSection onBookExperience={(prog) => handleBookExperience(prog)} />

        {/* FEATURE 04 & 06 — THE CREATIVE WALL & STUDIO ARCHIVE */}
        <CreativeWallAndArchive onBookExperience={(prog) => handleBookExperience(prog)} />

        {/* FEATURE 07 — BOOK A STUDIO EXPERIENCE OR VISIT */}
        <CommissionAndBookingSection presetContext={bookingPreset} />
      </main>

      <WonderFooter />
    </div>
  );
}
