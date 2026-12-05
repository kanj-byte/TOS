import React, { useState } from 'react';
import { ArrowUpRight, MoveHorizontal, X } from 'lucide-react';
import {
  LEARN_PROGRAMMES,
  STUDIO_IMAGES,
  VISUALISATION_SHOWCASE,
  WONDER_ARCHIVE,
  type ArchiveItem,
} from '../data/studioData';

interface ShowcaseAndArchiveProps {
  onBookExperience: (programmeName?: string) => void;
}

// ============================================================================
// I. 3D VISUALISATION — Interactive Before / After Render Comparison
// ============================================================================
export const VisualisationShowcase: React.FC<{
  onBookExperience: (programmeName?: string) => void;
}> = ({ onBookExperience }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(46);
  const item = VISUALISATION_SHOWCASE[activeIdx] ?? VISUALISATION_SHOWCASE[0];

  return (
    <section className="bg-[#151311] text-[#F7F4EE] py-20 sm:py-28 border-y border-[#F7F4EE]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F7F4EE]/12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4B47A]">
              3D Visualisation Practice · Architecture, Interiors &amp; Objects
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] font-normal">
              See the light before a single stone is cut.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F7F4EE]/70 max-w-md leading-relaxed">
            Our dedicated visualisation unit builds physically calibrated architectural renders,
            interior daylight studies, industrial product turntables, and concept films for global
            studios and brands.
          </p>
        </div>

        {/* Scene Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {VISUALISATION_SHOWCASE.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  idx === activeIdx
                    ? 'bg-[#F7F4EE] text-[#0F0E0D] border-[#F7F4EE]'
                    : 'border-[#F7F4EE]/18 text-[#F7F4EE]/75 hover:border-[#D4B47A]'
                }`}
              >
                0{idx + 1}. {v.title}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-[#D4B47A] tabular-nums">
            Drag divider to inspect Clay Pass vs. Final Render ({splitPct}%)
          </p>
        </div>

        {/* Interactive Before / After Comparison Frame */}
        <div className="relative w-full h-[360px] sm:h-[520px] lg:h-[580px] overflow-hidden border border-[#F7F4EE]/15 select-none bg-[#1B1917]">
          {/* AFTER Layer: Full Photorealistic Render */}
          <img
            src={item.image}
            alt={`${item.title} final physically based 3D render`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* BEFORE Layer: Technical Clay & Architectural Wireframe Pass (clipped to splitPct) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={item.image}
              alt={`${item.title} clay geometry and wireframe massing study`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale contrast-[1.18] brightness-[0.88]"
            />
            {/* Crisp SVG Architectural Construction Wireframe & Elevation Grid Overlay */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
              preserveAspectRatio="none"
              viewBox="0 0 1200 640"
            >
              <defs>
                <pattern id="wireGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="#D4B47A"
                    strokeWidth="0.7"
                    strokeOpacity="0.45"
                  />
                </pattern>
              </defs>
              <rect width="1200" height="640" fill="rgba(20, 22, 26, 0.32)" />
              <rect width="1200" height="640" fill="url(#wireGrid)" />
              <line x1="0" y1="320" x2="1200" y2="320" stroke="#F7F4EE" strokeWidth="0.8" strokeDasharray="6 6" strokeOpacity="0.55" />
              <line x1="600" y1="0" x2="600" y2="640" stroke="#F7F4EE" strokeWidth="0.8" strokeDasharray="6 6" strokeOpacity="0.55" />
              <line x1="0" y1="640" x2="600" y2="320" stroke="#D4B47A" strokeWidth="0.9" strokeOpacity="0.65" />
              <line x1="1200" y1="640" x2="600" y2="320" stroke="#D4B47A" strokeWidth="0.9" strokeOpacity="0.65" />
              <rect x="260" y="150" width="680" height="340" fill="none" stroke="#F7F4EE" strokeWidth="0.9" strokeOpacity="0.45" />
            </svg>
          </div>

          {/* Vertical Divider Line + Handle */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-[1.5px] bg-[#D4B47A] pointer-events-none"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#0F0E0D] border border-[#D4B47A] text-[#F7F4EE] flex items-center justify-center">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>

          {/* Accessible Full-Area Interactive Range Input */}
          <input
            type="range"
            min={5}
            max={95}
            value={splitPct}
            aria-label="Compare clay wireframe pass against final photorealistic render"
            onChange={(e) => setSplitPct(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />

          {/* Quiet Measured Captions */}
          <div className="absolute bottom-4 left-4 bg-[#0F0E0D]/85 border border-[#F7F4EE]/15 px-3 py-1.5 text-[11px] font-mono text-[#F7F4EE] pointer-events-none">
            {item.beforeCaption}
          </div>
          <div className="absolute bottom-4 right-4 bg-[#0F0E0D]/85 border border-[#F7F4EE]/15 px-3 py-1.5 text-[11px] font-mono text-[#D4B47A] pointer-events-none">
            {item.afterCaption}
          </div>
        </div>

        {/* Visualisation Capabilities & Action Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE]/50">
                Practice Area
              </p>
              <p className="text-sm text-[#F7F4EE] mt-1">{item.discipline}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE]/50">
                Pipeline &amp; Lighting
              </p>
              <p className="text-sm text-[#F7F4EE] mt-1">{item.renderEngine}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE]/50">
                Deliverables
              </p>
              <p className="text-sm text-[#F7F4EE] mt-1">{item.deliverables}</p>
            </div>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onBookExperience('3D Visualisation & Digital Prototyping Lab')}
              className="px-5 py-3 bg-[#F7F4EE] text-[#0F0E0D] hover:bg-[#D4B47A] text-xs font-medium tracking-[0.06em] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a 3D Lab Session</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// E. OPEN STUDIO · F. LEARN · G. MAKE
// ============================================================================
export const LearnAndMakeSection: React.FC<ShowcaseAndArchiveProps> = ({ onBookExperience }) => {
  const [selectedProgId, setSelectedProgId] = useState(LEARN_PROGRAMMES[4].id); // Pathfinder highlighted
  const activeProg =
    LEARN_PROGRAMMES.find((p) => p.id === selectedProgId) ?? LEARN_PROGRAMMES[0];

  return (
    <section className="bg-[#F7F4EE] text-[#1A1816] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-24">
        {/* F. LEARN — Practical & Exploratory Studio Education */}
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1816]/12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
                Learn at The Open Studio · Workshops, Pathfinder &amp; Mentorship
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-normal">
                Explore what you could become.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#59524A] max-w-md leading-relaxed">
              No lecture halls or theoretical slides. Learning happens at the workbench, loom,
              drafting table, and CNC gantry alongside practicing designers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Programme Index Column */}
            <div className="lg:col-span-5 divide-y divide-[#1A1816]/12 border-y border-[#1A1816]/12">
              {LEARN_PROGRAMMES.map((prog, idx) => {
                const isSelected = prog.id === activeProg.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setSelectedProgId(prog.id)}
                    className={`w-full text-left py-4 px-4 transition-colors flex items-baseline justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1816] text-[#F7F4EE]'
                        : 'hover:bg-[#EBE6DF] text-[#1A1816]'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.12em] block ${
                          isSelected ? 'text-[#D4B47A]' : 'text-[#8C6A4A]'
                        }`}
                      >
                        0{idx + 1}. {prog.category}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl mt-0.5 block">
                        {prog.title}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-[#F7F4EE]/70' : 'text-[#726B62]'
                      }`}
                    >
                      {prog.duration.split(' · ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Programme Editorial Detail Card */}
            <div className="lg:col-span-7 bg-[#EBE6DF] border border-[#1A1816]/12 p-7 sm:p-11 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#726B62]">
                  <span className="text-[#8C6A4A] uppercase tracking-[0.12em]">
                    {activeProg.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProg.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProg.format}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-5xl leading-[1.08] text-[#1A1816] font-normal">
                  {activeProg.title}
                </h3>

                <p className="text-base text-[#423D37] leading-[1.75] max-w-2xl">
                  {activeProg.summary}
                </p>
              </div>

              <div className="space-y-6 pt-6 border-t border-[#1A1816]/12">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#726B62] mb-1">
                    What You Walk Away With
                  </p>
                  <p className="font-serif italic text-xl text-[#1A1816]">{activeProg.outcome}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onBookExperience(activeProg.title)}
                    className="px-6 py-3 bg-[#1A1816] text-[#F7F4EE] hover:bg-[#8C6A4A] text-xs font-medium tracking-[0.06em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Reserve a Seat</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#6B645C]">
                    Small studio cohorts · Materials and safety induction included
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* E. OPEN STUDIO & G. MAKE — Access Tools, Materials & Guidance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-6 border-t border-[#1A1816]/12">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
                Open Studio &amp; Make · Resident Bench Access
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] font-normal">
                Come in curious. Leave with something.
              </h2>
              <p className="text-sm sm:text-base text-[#4A443E] leading-[1.75]">
                Our Open Studio membership unlocks direct physical access to timber tables, 3D
                printers, laser beds, textile looms, plaster wet benches, and our curated raw
                material library — backed by technical specialists whenever you hit an engineering
                or aesthetic crossroads.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-5 border-t border-[#1A1816]/12">
              <div>
                <p className="font-serif text-2xl text-[#1A1816]">Day Pass</p>
                <p className="text-xs text-[#6B645C] mt-1 leading-relaxed">
                  Full workbench access, material library consultation, and laser/print queue.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#1A1816]">Maker Residency</p>
                <p className="text-xs text-[#6B645C] mt-1 leading-relaxed">
                  Monthly dedicated project storage, CNC operator hours, and weekly studio critique.
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onBookExperience('Open Studio & Making Floor Pass')}
                className="px-6 py-3 bg-[#1A1816] text-[#F7F4EE] hover:bg-[#8C6A4A] text-xs font-medium tracking-[0.06em] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Apply for Open Studio Access</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="border border-[#1A1816]/12 overflow-hidden min-h-[260px] bg-[#1A1816]">
              <img
                src={STUDIO_IMAGES.openStudio}
                alt="Collaborative studio tables with architectural models and textile swatches"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="border border-[#1A1816]/12 overflow-hidden min-h-[260px] bg-[#1A1816]">
              <img
                src={STUDIO_IMAGES.makingAtelier}
                alt="Multidisciplinary workshop table with interlocking oak joinery, woodblocks, linen swatches, blueprints, and terracotta tiles"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// FEATURE 04 (THE CREATIVE WALL) & FEATURE 06 (THE WONDER ARCHIVE)
// ============================================================================
const ARCHIVE_FILTERS = ['All', 'Space', 'Object', 'Textile', 'Art', 'Living Systems', 'Experiment'] as const;

const ArchitecturalPlateSVG: React.FC<{ item: ArchiveItem }> = ({ item }) => {
  const { bg, fg, accent, motif } = item.plateTheme;
  return (
    <div
      className="w-full h-full flex flex-col justify-between p-6"
      style={{ backgroundColor: bg, color: fg }}
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase opacity-70">
        <span>{item.accession}</span>
        <span>{item.year}</span>
      </div>

      <svg
        viewBox="0 0 240 160"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[210px] mx-auto my-3"
      >
        {motif === 'grid' && (
          <>
            <rect x="20" y="20" width="200" height="120" stroke={fg} strokeOpacity="0.3" strokeWidth="1" />
            <path d="M20 60H220M20 100H220M86 20V140M154 20V140" stroke={fg} strokeOpacity="0.25" strokeWidth="1" />
            <rect x="65" y="42" width="110" height="76" stroke={accent} strokeWidth="1.5" />
            <line x1="65" y1="42" x2="175" y2="118" stroke={accent} strokeWidth="1" />
          </>
        )}
        {motif === 'vessel' && (
          <>
            <ellipse cx="120" cy="36" rx="34" ry="9" stroke={accent} strokeWidth="1.4" />
            <path
              d="M86 36 C74 72, 74 114, 94 134 L146 134 C166 114, 166 72, 154 36"
              stroke={fg}
              strokeWidth="1.4"
            />
            <line x1="120" y1="20" x2="120" y2="146" stroke={accent} strokeDasharray="3 4" strokeWidth="0.9" />
            <ellipse cx="120" cy="134" rx="26" ry="7" stroke={fg} strokeOpacity="0.4" strokeWidth="1" />
          </>
        )}
        {(motif === 'arch' || motif === 'weave' || motif === 'brush' || motif === 'botany') && (
          <>
            <path d="M40 140V75C40 42 75 24 120 24C165 24 200 42 200 75V140" stroke={accent} strokeWidth="1.4" />
            <path d="M72 140V84C72 62 93 48 120 48C147 48 168 62 168 84V140" stroke={fg} strokeOpacity="0.45" strokeWidth="1" />
            <line x1="20" y1="140" x2="220" y2="140" stroke={fg} strokeOpacity="0.4" strokeWidth="1" />
          </>
        )}
      </svg>

      <div className="text-xs font-mono opacity-65 truncate">{item.dimensions}</div>
    </div>
  );
};

export const CreativeWallAndArchive: React.FC<{
  onBookExperience: (programmeName?: string) => void;
}> = ({ onBookExperience }) => {
  const [filter, setFilter] = useState<(typeof ARCHIVE_FILTERS)[number]>('All');
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);

  const visibleItems =
    filter === 'All'
      ? WONDER_ARCHIVE
      : WONDER_ARCHIVE.filter((it) => it.discipline === filter);

  return (
    <section id="archive" className="bg-[#EBE6DF] text-[#1A1816] py-20 sm:py-28 border-t border-[#1A1816]/12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1816]/12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
              The Creative Wall &amp; Studio Archive
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-normal">
              Experiments, material proofs, and completed works.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter Studio Archive by discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ARCHIVE_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === f
                    ? 'bg-[#1A1816] text-[#F7F4EE] border-[#1A1816]'
                    : 'bg-[#F7F4EE]/70 text-[#1A1816] border-[#1A1816]/15 hover:border-[#1A1816]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Archival Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left bg-[#F7F4EE] border border-[#1A1816]/12 flex flex-col justify-between transition-colors hover:border-[#1A1816] cursor-pointer"
            >
              <div className="h-[230px] w-full overflow-hidden bg-[#1A1816]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.medium}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <ArchitecturalPlateSVG item={item} />
                )}
              </div>

              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#726B62] tabular-nums">
                    <span>{item.accession}</span>
                    <span>
                      {item.discipline} · {item.year}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl leading-snug text-[#1A1816] group-hover:text-[#8C6A4A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5A534B] leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1A1816]/10 flex items-center justify-between text-[11px] font-medium text-[#1A1816]">
                  <span className="truncate pr-2 text-[#6B645C]">{item.dimensions}</span>
                  <span className="inline-flex items-center gap-1 shrink-0 group-hover:text-[#8C6A4A]">
                    Inspect <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Archival Accession Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Archive detail for ${selectedItem.title}`}
          className="fixed inset-0 z-[70] bg-[#0F0E0D]/80 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#F7F4EE] text-[#1A1816] border border-[#1A1816]/20 overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:w-1/2 min-h-[260px] md:min-h-[460px] bg-[#1A1816]">
              {selectedItem.image ? (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ArchitecturalPlateSVG item={selectedItem} />
              )}
            </div>

            <div className="md:w-1/2 p-6 sm:p-9 overflow-y-auto flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C6A4A] tabular-nums">
                      {selectedItem.accession} · {selectedItem.discipline}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl mt-1 leading-tight">
                      {selectedItem.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label="Close archive detail"
                    onClick={() => setSelectedItem(null)}
                    className="w-9 h-9 border border-[#1A1816]/18 flex items-center justify-center hover:bg-[#1A1816] hover:text-[#F7F4EE] transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#3F3A35] leading-relaxed">{selectedItem.summary}</p>

                <dl className="divide-y divide-[#1A1816]/12 border-y border-[#1A1816]/12 text-xs">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono uppercase text-[#726B62]">Medium</dt>
                    <dd className="text-right text-[#1A1816]">{selectedItem.medium}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono uppercase text-[#726B62]">Dimensions</dt>
                    <dd className="font-mono text-right text-[#1A1816] tabular-nums">
                      {selectedItem.dimensions}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-mono uppercase text-[#726B62]">Year</dt>
                    <dd className="font-mono text-right text-[#1A1816] tabular-nums">
                      {selectedItem.year}
                    </dd>
                  </div>
                </dl>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#726B62] mb-1.5">
                    Studio Process Notes
                  </p>
                  <p className="font-serif italic text-base text-[#4A443E] leading-relaxed">
                    {selectedItem.processNotes}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1A1816]/12 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const disc = selectedItem.discipline;
                    setSelectedItem(null);
                    onBookExperience(`${disc} Studio Session`);
                  }}
                  className="px-5 py-2.5 bg-[#1A1816] text-[#F7F4EE] hover:bg-[#8C6A4A] text-xs font-medium tracking-[0.05em] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore This Discipline in Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
