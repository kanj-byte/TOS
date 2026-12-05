import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ABOUT_TEAM_MEMBERS,
  ART_STUDIO_PRACTICES,
  FIVE_STUDIOS,
  IDEA_EXPLORER_ITEMS,
  STUDIO_IMAGES,
  type IdeaExplorerDiscipline,
  type StudioDefinition,
} from '../data/studioData';

interface EditorialSectionsProps {
  onBookExperience: (programmeName?: string) => void;
}

export const AboutAndIdeaExplorer: React.FC<EditorialSectionsProps> = ({
  onBookExperience,
}) => {
  const [selectedIdea, setSelectedIdea] = useState<IdeaExplorerDiscipline>(IDEA_EXPLORER_ITEMS[0]);

  return (
    <section id="about" className="bg-[#F7F4EE] text-[#1A1816]">
      {/* A. ABOUT THE OPEN STUDIO — Architectural Overview Spread */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#8C6A4A]">
                About The Open Studio · Multidisciplinary Laboratory
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] tracking-[-0.02em] text-[#1A1816] font-normal">
                What if you could explore everything?
              </h2>
              <p className="text-base sm:text-[17px] text-[#45403A] leading-[1.75] max-w-xl">
                The Open Studio is a working design studio, fabrication floor, and creative
                laboratory under one architectural roof. Architects collaborate beside textile
                weavers; fine artists and visual educators share daylight with engineers, makers,
                and botanical researchers.
              </p>
              <p className="text-sm sm:text-[15px] text-[#5D564E] leading-[1.75] max-w-xl">
                Whether you arrive to learn fine arts and professional craft, prepare a portfolio
                for leading design institutes, prototype an object that does not exist yet, or work
                alongside resident mentors — every idea is given real material, tools, and time.
              </p>
            </div>

            <div className="pt-6 border-t border-[#1A1816]/12 grid grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#1A1816] tabular-nums">05</p>
                <p className="text-xs text-[#6B645C] mt-1">Integrated Design Studios</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#1A1816] tabular-nums">
                  2,000 sq ft
                </p>
                <p className="text-xs text-[#6B645C] mt-1">Creative &amp; Making Space</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-[#1A1816] tabular-nums">40+</p>
                <p className="text-xs text-[#6B645C] mt-1">Fabrication &amp; Craft Tools</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] bg-[#E6DFD5] overflow-hidden border border-[#1A1816]/10">
              <img
                src={STUDIO_IMAGES.openStudio}
                alt="The Open Studio sunlit main hall with architects, textile artists, and makers collaborating around timber worktables"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 font-serif italic text-xs text-[#6B645C]">
              Fig. 01 — The 2,000 sq ft Open Studio floor during a cross-disciplinary spatial,
              fine arts, and textile critique.
            </p>
          </div>
        </div>
      </div>

      {/* ABOUT US — FOUNDERS, EDUCATORS & CREATIVE MINDS (In-Line Editorial Monograph) */}
      <div className="border-t border-[#1A1816]/12 bg-[#F2EDE4]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-28 space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1816]/12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
                About Us · The People Behind The Open Studio
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#1A1816] font-normal">
                Artists, designers, educators, and builders under one roof.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#59524A] max-w-md leading-relaxed">
              The Open Studio brings together practicing visual artists, interior and urban
              designers, technologists, and strategic leaders united by curiosity and craft.
            </p>
          </div>

          {/* All 5 Portraits & Full Introductions In Line */}
          <div className="divide-y divide-[#1A1816]/12">
            {ABOUT_TEAM_MEMBERS.map((member, idx) => {
              const portraitFirstOnDesktop = idx % 2 === 0;
              return (
                <article
                  key={member.id}
                  className="py-12 first:pt-2 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
                >
                  {/* Monochrome Portrait Column */}
                  <div
                    className={`lg:col-span-4 ${
                      portraitFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full max-w-[360px] mx-auto lg:mx-0 overflow-hidden bg-[#181614] border border-[#1A1816]/15">
                      <img
                        src={member.portrait}
                        alt={`${member.name} — ${member.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top scale-[1.08] origin-top"
                      />
                    </div>
                    <div className="mt-3 max-w-[360px] mx-auto lg:mx-0 flex items-center justify-between font-mono text-[11px] text-[#726B62] tabular-nums">
                      <span>Profile {member.index} / 05</span>
                      <span className="truncate ml-3">{member.name}</span>
                    </div>
                  </div>

                  {/* Full Editorial Biography Column */}
                  <div
                    className={`lg:col-span-8 flex flex-col justify-between space-y-6 ${
                      portraitFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C6A4A]">
                        {member.index} · {member.role}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-[#1A1816] font-normal">
                        {member.name}
                      </h3>
                      <p className="text-xs font-mono text-[#6B645C]">{member.credentials}</p>
                    </div>

                    <p className="font-serif italic text-xl sm:text-2xl text-[#2E2A26] leading-snug max-w-2xl">
                      “{member.highlightQuote}”
                    </p>

                    <div className="space-y-4 max-w-[68ch]">
                      {member.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-[15px] text-[#45403A] leading-[1.78]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-[#1A1816]/12">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#726B62] mb-1.5">
                        Areas of Expertise
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#1A1816]/85 leading-relaxed">
                        {member.expertise.join('  ·  ')}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* FEATURE 01 — THE IDEA EXPLORER (Environment transforms by creative interest) */}
      <div
        id="experiences"
        className="border-y border-[#1A1816]/12 transition-colors duration-500"
        style={{ backgroundColor: selectedIdea.surfaceBg }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-18 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1816]/12">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#726B62]">
                Interactive Feature 01 · The Idea Explorer
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1816] font-normal">
                Follow your curiosity. Watch the room respond.
              </h2>
            </div>

            {/* Interactive Discipline Segmented Selector */}
            <div
              role="tablist"
              aria-label="Select a creative interest"
              className="flex flex-wrap items-center gap-1.5"
            >
              {IDEA_EXPLORER_ITEMS.map((item) => {
                const active = item.id === selectedIdea.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIdea(item)}
                    className={`px-4 py-2 text-xs font-medium tracking-[0.04em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#F7F4EE] border-transparent'
                        : 'bg-[#F7F4EE]/70 text-[#1A1816] border-[#1A1816]/16 hover:border-[#1A1816]'
                    }`}
                    style={active ? { backgroundColor: item.accent } : undefined}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p
                  className="font-mono text-xs uppercase tracking-[0.15em]"
                  style={{ color: selectedIdea.accent }}
                >
                  {selectedIdea.studioName}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl leading-[1.12] text-[#1A1816]">
                  {selectedIdea.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#4A443E] leading-[1.7]">
                  {selectedIdea.description}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#1A1816]/12">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#726B62] mb-1">
                    Primary Tactile Materials
                  </p>
                  <p className="text-sm text-[#1A1816]">
                    {selectedIdea.materials.join('  ·  ')}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#726B62] mb-1">
                    Recommended Starting Pathway
                  </p>
                  <p className="font-serif italic text-lg text-[#1A1816]">
                    {selectedIdea.recommendedPath}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onBookExperience(selectedIdea.recommendedPath)}
                    className="px-5 py-2.5 text-xs font-medium tracking-[0.05em] text-[#F7F4EE] inline-flex items-center gap-2 transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ backgroundColor: selectedIdea.accent }}
                  >
                    <span>Explore This Pathway</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px] border border-[#1A1816]/12 overflow-hidden bg-[#1A1816]">
              <img
                key={selectedIdea.id}
                src={selectedIdea.image}
                alt={`${selectedIdea.studioName} creative discipline view`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#F7F4EE]">
                <p className="font-serif italic text-lg sm:text-xl">
                  “The world is your material.”
                </p>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-80">
                  {selectedIdea.label} Focus
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// B. THE FIVE STUDIOS — Five Distinct Bespoke Architectural Compositions
//    + Dedicated Fine Arts & Visual Expression Atelier Explorer
// ============================================================================
const StudioInteractiveProjects: React.FC<{
  studio: StudioDefinition;
  dark?: boolean;
  onBookStudio: (studioName: string) => void;
}> = ({ studio, dark = false, onBookStudio }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const proj = studio.projects[activeIdx] ?? studio.projects[0];

  return (
    <div className="space-y-5">
      {/* Interactive Project Switcher */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b pb-3 border-current/15">
        {studio.projects.map((p, idx) => (
          <button
            key={p.title}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`text-xs font-medium tracking-[0.03em] transition-opacity whitespace-nowrap cursor-pointer ${
              idx === activeIdx
                ? 'opacity-100 underline underline-offset-8'
                : 'opacity-50 hover:opacity-85'
            }`}
            style={idx === activeIdx ? { textDecorationColor: studio.accent } : undefined}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Selected Project Detail */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] opacity-65 tabular-nums">
          <span>{proj.year}</span>
          <span aria-hidden="true">·</span>
          <span>{proj.location}</span>
          <span aria-hidden="true">·</span>
          <span>{proj.spec}</span>
        </div>
        <p className="text-sm leading-relaxed opacity-85">{proj.summary}</p>
      </div>

      {/* Capabilities inline editorial text (Zero Pills) */}
      <div className="pt-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-55 mb-1.5">
          Disciplines &amp; Craft
        </p>
        <p className="text-xs leading-relaxed opacity-80">
          {studio.capabilities.join('  /  ')}
        </p>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => onBookStudio(`${studio.name} Workshop & Studio Session`)}
          className={`px-5 py-2.5 text-xs font-medium tracking-[0.05em] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            dark
              ? 'bg-[#F7F4EE] text-[#0F0E0D] hover:bg-[#D4B47A]'
              : 'bg-[#1A1816] text-[#F7F4EE] hover:bg-[#8C6A4A]'
          }`}
        >
          <span>Book a {studio.name} Session</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const FiveStudiosSection: React.FC<{
  onBookExperience: (programmeName: string) => void;
}> = ({ onBookExperience }) => {
  const [space, obj, textile, art, living] = FIVE_STUDIOS;
  const [selectedArtIdx, setSelectedArtIdx] = useState(0);
  const activeArtPractice = ART_STUDIO_PRACTICES[selectedArtIdx] ?? ART_STUDIO_PRACTICES[0];

  return (
    <section id="studios" className="bg-[#F7F4EE] text-[#1A1816] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-24">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1816]/12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
              The Five Studios · Distinct Practices, One Roof
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#1A1816] font-normal">
              Make something that doesn’t exist yet.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A534B] max-w-md leading-relaxed">
            Each studio maintains its own spatial atmosphere, master craftspeople, and material
            language — yet every doorway opens directly into the next discipline.
          </p>
        </div>

        {/* STUDIO 01 — SPACE: Monumental Wide Architectural Monograph Spread */}
        <article className="space-y-8">
          <div className="relative h-[360px] sm:h-[480px] overflow-hidden border border-[#1A1816]/12 bg-[#1A1816]">
            <img
              src={space.image}
              alt="Space Studio brutalist travertine architectural pavilion with basswood scale model"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#F7F4EE]">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#D4B47A]">
                  {space.number} — Architecture &amp; Spatial Practice
                </p>
                <h3 className="font-serif text-4xl sm:text-6xl font-normal mt-1">{space.name}</h3>
              </div>
              <p className="font-serif italic text-xl sm:text-2xl text-[#F7F4EE]/90 max-w-md">
                “{space.tagline}”
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-base text-[#2E2A26] leading-[1.7]">{space.description}</p>
              <p className="font-serif italic text-lg text-[#6B645C] leading-relaxed">
                {space.philosophy}
              </p>
            </div>
            <div className="lg:col-span-7">
              <StudioInteractiveProjects studio={space} onBookStudio={onBookExperience} />
            </div>
          </div>
        </article>

        {/* STUDIO 02 — OBJECT: Dark Industrial Charcoal Tactile Split */}
        <article className="bg-[#181614] text-[#F7F4EE] border border-[#1A1816]/15 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#D4B47A]">
                {obj.number} — Industrial Design &amp; Fabrication
              </p>
              <h3 className="font-serif text-4xl sm:text-5xl font-normal">{obj.name}</h3>
              <p className="font-serif italic text-xl text-[#D4B47A]">{obj.tagline}</p>
              <p className="text-sm sm:text-base text-[#F7F4EE]/75 leading-relaxed">
                {obj.description}
              </p>
            </div>
            <StudioInteractiveProjects studio={obj} dark onBookStudio={onBookExperience} />
          </div>
          <div className="lg:col-span-6 min-h-[340px] bg-[#12100E] overflow-hidden">
            <img
              src={obj.image}
              alt="Object Studio CNC milled brushed brass vessel, walnut prototype, and terracotta maquette"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </article>

        {/* STUDIO 03 (TEXTILE & WEAR) & STUDIO 04 (ART): Asymmetric Editorial Diptych */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Studio 03 — Vertical Fashion Monograph Column (Indigo Tinted Atelier) */}
          <article className="lg:col-span-5 bg-[#E7ECF1] text-[#152232] border border-[#1E3A5F]/15 flex flex-col justify-between">
            <div className="h-[380px] sm:h-[430px] overflow-hidden bg-[#152232]">
              <img
                src={textile.image}
                alt="Textile and Wear Studio pleated raw linen and natural indigo drapery over oak loom table"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-9 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#1E3A5F]">
                  {textile.number} — Fiber, Loom &amp; Apparel
                </p>
                <h3 className="font-serif text-4xl font-normal">{textile.name}</h3>
                <p className="font-serif italic text-lg text-[#1E3A5F]">{textile.tagline}</p>
                <p className="text-sm text-[#2A3B4F] leading-relaxed">{textile.description}</p>
              </div>
              <StudioInteractiveProjects studio={textile} onBookStudio={onBookExperience} />
            </div>
          </article>

          {/* Studio 04 — Fine Art Gallery Exhibition Composition */}
          <article className="lg:col-span-7 bg-[#EFE9E1] text-[#1A1816] border border-[#1A1816]/12 flex flex-col justify-between p-7 sm:p-10 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#9A3412]">
                {art.number} — Fine Arts, Murals, Glass Painting &amp; Mentorship
              </p>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <h3 className="font-serif text-4xl sm:text-5xl font-normal">{art.name}</h3>
                <p className="font-serif italic text-lg text-[#9A3412] max-w-xs sm:text-right">
                  {art.tagline}
                </p>
              </div>
            </div>

            <div className="h-[290px] sm:h-[340px] overflow-hidden border border-[#1A1816]/12 bg-[#1A1816]">
              <img
                src={art.image}
                alt="Art Studio raw linen impasto painting and plaster relief sculptures in skylight atelier"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-sm sm:text-base text-[#46403A] leading-relaxed">{art.description}</p>
              <StudioInteractiveProjects studio={art} onBookStudio={onBookExperience} />
            </div>
          </article>
        </div>

        {/* FINE ARTS & VISUAL EXPRESSION ATELIER — Deep-Dive Art Practice Showcase */}
        <article className="bg-[#211815] text-[#F7F4EE] border border-[#9A3412]/30 p-7 sm:p-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F7F4EE]/12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E08A63]">
                Art at The Open Studio · Fine Arts &amp; Visual Expression
              </p>
              <h3 className="font-serif text-3xl sm:text-5xl leading-[1.08] font-normal">
                Where fine art trains the eye, the hand, and the imagination.
              </h3>
            </div>
            <p className="text-sm text-[#F7F4EE]/72 max-w-md leading-relaxed">
              Art is the living heartbeat of our studio. From raw charcoal sketching and mural walls
              to luminous glass painting and guided NID, UID, NIFT, and CEPT portfolio mentorship,
              every practice begins with fearless visual observation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Medium & Practice List */}
            <div
              role="tablist"
              aria-label="Explore Fine Arts practices"
              className="lg:col-span-5 divide-y divide-[#F7F4EE]/12 border-y border-[#F7F4EE]/12"
            >
              {ART_STUDIO_PRACTICES.map((practice, idx) => {
                const active = idx === selectedArtIdx;
                return (
                  <button
                    key={practice.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedArtIdx(idx)}
                    className={`w-full text-left py-4 px-4 transition-colors flex items-baseline justify-between gap-4 cursor-pointer ${
                      active
                        ? 'bg-[#F7F4EE] text-[#1A1816]'
                        : 'text-[#F7F4EE] hover:bg-[#F7F4EE]/8'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.14em] block ${
                          active ? 'text-[#9A3412]' : 'text-[#E08A63]'
                        }`}
                      >
                        {practice.code} · {practice.subtitle}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl mt-0.5 block">
                        {practice.title}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 ${active ? 'text-[#9A3412]' : 'opacity-45'}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Fine Arts Practice Monograph Detail */}
            <div className="lg:col-span-7 bg-[#17110F] border border-[#F7F4EE]/12 p-7 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E08A63]">
                  Practice {activeArtPractice.code} · {activeArtPractice.subtitle}
                </p>
                <h4 className="font-serif text-3xl sm:text-4xl text-[#F7F4EE] font-normal">
                  {activeArtPractice.title}
                </h4>
                <p className="text-sm sm:text-base text-[#F7F4EE]/80 leading-[1.78] max-w-2xl">
                  {activeArtPractice.description}
                </p>
              </div>

              <div className="space-y-5 pt-6 border-t border-[#F7F4EE]/12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE]/50 mb-1.5">
                      Primary Mediums &amp; Surfaces
                    </p>
                    <p className="text-xs sm:text-sm text-[#F7F4EE]/90 leading-relaxed">
                      {activeArtPractice.mediums}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE]/50 mb-1.5">
                      Studio Outcome
                    </p>
                    <p className="font-serif italic text-base text-[#E08A63] leading-relaxed">
                      {activeArtPractice.sessionOutcome}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onBookExperience(`Art Studio — ${activeArtPractice.title}`)
                    }
                    className="px-6 py-3 bg-[#F7F4EE] text-[#1A1816] hover:bg-[#E08A63] hover:text-[#1A1816] text-xs font-medium tracking-[0.05em] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book an Art Studio Session</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#F7F4EE]/60">
                    Open to beginners, practicing artists &amp; NID / UID / NIFT / CEPT aspirants
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* STUDIO 05 — LIVING SYSTEMS: Panoramic Conservatory Showcase */}
        <article className="bg-[#15241D] text-[#F2F5F2] border border-[#1F4E3D]/30 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] relative">
              <img
                src={living.image}
                alt="Living Systems architectural conservatory with cantilevered concrete planters and lush ferns"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-11 flex flex-col justify-between space-y-7">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#86C4A4]">
                  {living.number} — Biophilic Architecture &amp; Ecology
                </p>
                <h3 className="font-serif text-4xl sm:text-5xl font-normal">{living.name}</h3>
                <p className="font-serif italic text-xl text-[#86C4A4]">{living.tagline}</p>
                <p className="text-sm text-[#E2ECE6]/80 leading-relaxed">{living.description}</p>
              </div>
              <StudioInteractiveProjects studio={living} dark onBookStudio={onBookExperience} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
