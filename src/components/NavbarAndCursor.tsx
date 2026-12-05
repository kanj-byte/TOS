import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookExperience: (presetContext?: string) => void;
  overDarkHero: boolean;
}

const NAV_LINKS = [
  { label: 'Studios', href: '#studios' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#archive' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookExperience, overDarkHero }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 2px Architectural Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-[#B69156] transition-transform duration-100 ease-out origin-left"
          style={{ transform: `scaleX(${scrollPct / 100})` }}
        />
      </div>

      {/* Strict 3-Zone Top Bar Contract: [Brand Wordmark] — [5 single-line nav links] — [1 primary action] */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
          overDarkHero
            ? 'bg-[#0F0E0D]/88 text-[#F7F4EE] border-[#F7F4EE]/12'
            : 'bg-[#F7F4EE]/95 text-[#1A1816] border-[#1A1816]/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo & Wordmark */}
          <a
            href="#film"
            onClick={(e) => handleLinkClick(e, '#film')}
            className="font-serif text-[20px] sm:text-2xl tracking-[-0.02em] font-normal whitespace-nowrap shrink-0 flex items-center gap-3"
          >
            <img
              src={overDarkHero ? '/assets/logo_tos_light.png' : '/assets/logo_tos_dark.png'}
              alt="The Open Studio monogram"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-8 w-auto object-contain shrink-0"
            />
            <span>
              The <em className="italic font-normal text-[#C9A875]">Open</em> Studio
            </span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-[13px] tracking-[0.06em] font-medium"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${
                  overDarkHero
                    ? 'text-[#F7F4EE]/80 hover:text-[#F7F4EE] after:bg-[#B69156]'
                    : 'text-[#1A1816]/75 hover:text-[#1A1816] after:bg-[#1A1816]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookExperience()}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                overDarkHero
                  ? 'bg-[#F7F4EE] text-[#0F0E0D] hover:bg-[#D4B47A]'
                  : 'bg-[#1A1816] text-[#F7F4EE] hover:bg-[#8C6A4A]'
              }`}
            >
              Book a Visit
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors cursor-pointer ${
                overDarkHero
                  ? 'border-[#F7F4EE]/20 text-[#F7F4EE]'
                  : 'border-[#1A1816]/20 text-[#1A1816]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Distinctive Editorial Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 bg-[#0F0E0D] text-[#F7F4EE] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden"
        >
          <nav className="flex flex-col border-t border-[#F7F4EE]/15">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="py-5 border-b border-[#F7F4EE]/15 flex items-baseline justify-between group"
              >
                <span className="font-serif text-3xl text-[#F7F4EE] group-hover:text-[#D4B47A] transition-colors">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-[#F7F4EE]/45 tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="font-serif italic text-lg text-[#F7F4EE]/70">
              “Imagination Has No Fixed Shape.”
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookExperience();
              }}
              className="w-full py-3.5 px-5 bg-[#F7F4EE] text-[#0F0E0D] text-sm font-medium tracking-[0.06em] cursor-pointer"
            >
              Book a Studio Visit
            </button>
          </div>
        </div>
      )}
    </>
  );
};

/**
 * Minimal architectural custom cursor active strictly on fine-pointer desktop devices.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest('a, button, input, select, textarea, [role="button"], [data-interactive="true"]')
      );
      setActive(interactive);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      setPos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[100]"
    >
      <div
        className="fixed top-0 left-0 rounded-full border border-[#B69156] transition-[width,height,border-color] duration-150 ease-out"
        style={{
          width: active ? 42 : 24,
          height: active ? 42 : 24,
          transform: `translate3d(${pos.x - (active ? 21 : 12)}px, ${pos.y - (active ? 21 : 12)}px, 0)`,
          backgroundColor: active ? 'rgba(182, 145, 86, 0.12)' : 'transparent',
        }}
      />
      <div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B69156]"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      />
    </div>
  );
};
