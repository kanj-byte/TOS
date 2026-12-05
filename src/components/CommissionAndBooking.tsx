import React, { useEffect, useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';

interface StudioBookingProps {
  presetContext: string;
}

const EXPERIENCE_OPTIONS = [
  'Private Guided Visit — 2,000 sq ft Open Studio',
  'Fine Arts, Painting, Mural & Glass Studio Session',
  'NID · UID · NIFT · CEPT Design Entrance Mentorship',
  'Weekend Material Intensive Workshop',
  '5-Day Multidisciplinary Creative Camp',
  '6-Week Architectural & Object Short Course',
  'Pathfinder Career-Clarity Residency',
  'Open Studio & Making Floor Pass',
  '3D Visualisation & Digital Prototyping Lab',
];

const STUDIO_INTERESTS = [
  'Art Studio (Fine Arts, Mural, Glass & Mentorship)',
  'Space Studio (Architecture & Interiors)',
  'Object Studio (Industrial Design & Fabrication)',
  'Textile & Wear Studio (Loom, Dye & Apparel)',
  'Living Systems Studio (Biophilic & Ecology)',
  'Multidisciplinary / Explore Everything',
];

export const CommissionAndBookingSection: React.FC<StudioBookingProps> = ({ presetContext }) => {
  const [experience, setExperience] = useState<string>(EXPERIENCE_OPTIONS[0]);
  const [studioFocus, setStudioFocus] = useState<string>(STUDIO_INTERESTS[0]);
  const [preferredDate, setPreferredDate] = useState<string>('2026-12-12');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [background, setBackground] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!presetContext) return;
    const lower = presetContext.toLowerCase();

    const expMatch = EXPERIENCE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(lower.split(' ')[0])
    );
    if (expMatch) {
      setExperience(expMatch);
    } else if (lower.includes('art') || lower.includes('mural') || lower.includes('glass') || lower.includes('painting')) {
      setExperience(EXPERIENCE_OPTIONS[1]);
    } else if (lower.includes('nid') || lower.includes('mentorship')) {
      setExperience(EXPERIENCE_OPTIONS[2]);
    } else if (lower.includes('3d') || lower.includes('visual')) {
      setExperience(EXPERIENCE_OPTIONS[8]);
    } else {
      setNotes(`Interested in: ${presetContext}`);
    }

    const focusMatch = STUDIO_INTERESTS.find((s) =>
      lower.includes(s.toLowerCase().split(' ')[0])
    );
    if (focusMatch) {
      setStudioFocus(focusMatch);
    }
  }, [presetContext]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address so our studio desk can reply.');
      return;
    }
    setError(null);
    const code = `OS-EXP-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setNotes('');
    setError(null);
  };

  return (
    <section id="contact" className="bg-[#F7F4EE] text-[#1A1816] py-20 sm:py-28 border-t border-[#1A1816]/12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C6A4A]">
                Book an Experience · Visit The Open Studio
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] font-normal">
                Ideas are only the beginning.
              </h2>
              <p className="text-base text-[#4A443E] leading-[1.75]">
                Step inside our 2,000 sq ft creative and making laboratory. Reserve a guided studio
                visit, join a weekend workshop, book an art and design mentorship session, or claim
                a bench on our open studio floor.
              </p>
            </div>

            <dl className="space-y-5 pt-6 border-t border-[#1A1816]/12 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#726B62]">
                  Studio Laboratory &amp; Gallery · 2,000 sq ft
                </dt>
                <dd className="mt-1 text-[#1A1816]">
                  Ahmedabad Creative District · Open Tuesday – Sunday, 10:00 – 19:00
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#726B62]">
                  Direct Studio Desk
                </dt>
                <dd className="mt-1 text-[#1A1816]">
                  <a
                    href="tel:+917874219222"
                    className="font-mono text-[13px] tabular-nums hover:text-[#8C6A4A] transition-colors"
                  >
                    +91 78742 19222
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#726B62]">
                  Response Cadence
                </dt>
                <dd className="mt-1 text-[#5A534B]">
                  Every workshop, mentorship, and studio visit request receives a personal reply
                  from our faculty and studio desk within two working days.
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Functional Studio Experience & Visit Booking Form */}
          <div className="lg:col-span-7 bg-[#EBE6DF] border border-[#1A1816]/14 p-6 sm:p-10">
            <div className="pb-6 mb-7 border-b border-[#1A1816]/12 flex items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6A4A]">
                  Studio Reservations
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1816] mt-1 font-normal">
                  Book a Studio Experience or Visit
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#726B62] tabular-nums hidden sm:inline">
                2,000 sq ft Floor
              </span>
            </div>

            {submittedRef ? (
              <div className="py-10 space-y-6">
                <div className="w-11 h-11 bg-[#1F4E3D] text-[#F7F4EE] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1F4E3D] tabular-nums">
                    Booking Request Logged · Reference {submittedRef}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1816]">
                    Thank you, {name}. Your seat is on the studio schedule.
                  </h3>
                  <p className="text-sm text-[#4A443E] leading-relaxed max-w-xl">
                    We have recorded your request for {experience} ({studioFocus}) around{' '}
                    {preferredDate} and will confirm studio availability at {email}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 border border-[#1A1816] text-xs font-medium hover:bg-[#1A1816] hover:text-[#F7F4EE] transition-colors cursor-pointer"
                >
                  Book Another Experience
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-1.5">
                  <label htmlFor="os-experience" className="block text-xs font-medium text-[#1A1816]">
                    Programme, Workshop, or Studio Visit
                  </label>
                  <select
                    id="os-experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816]"
                  >
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="os-focus" className="block text-xs font-medium text-[#1A1816]">
                      Primary Studio Interest
                    </label>
                    <select
                      id="os-focus"
                      value={studioFocus}
                      onChange={(e) => setStudioFocus(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816]"
                    >
                      {STUDIO_INTERESTS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="os-date" className="block text-xs font-medium text-[#1A1816]">
                      Preferred Date
                    </label>
                    <input
                      id="os-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="os-name" className="block text-xs font-medium text-[#1A1816]">
                      Full Name
                    </label>
                    <input
                      id="os-name"
                      type="text"
                      required
                      placeholder="Aarav Mehta"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="os-email" className="block text-xs font-medium text-[#1A1816]">
                      Email Address
                    </label>
                    <input
                      id="os-email"
                      type="email"
                      required
                      placeholder="aarav@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="os-bg" className="block text-xs font-medium text-[#1A1816]">
                    Student, Creative Professional, or Curious Explorer (Optional)
                  </label>
                  <input
                    id="os-bg"
                    type="text"
                    placeholder="Design Aspirant (NID / CEPT) · Independent Maker · Architect"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="os-notes" className="block text-xs font-medium text-[#1A1816]">
                    Tell Us What You Would Like to Explore or Make
                  </label>
                  <textarea
                    id="os-notes"
                    rows={4}
                    placeholder="Share your curiosity, art or craft mediums you want to try, or mentorship goals..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#1A1816]/18 text-sm text-[#1A1816] resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#9A3412] font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-[#1A1816] text-[#F7F4EE] hover:bg-[#8C6A4A] text-xs font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Experience Booking</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-[#6B645C]">
                    Small studio cohorts · Personal confirmation from our team
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// EDITORIAL ARCHITECTURAL FOOTER (Clean, Quiet, Zero Telemetry)
// ============================================================================
export const WonderFooter: React.FC = () => {
  return (
    <footer className="bg-[#0F0E0D] text-[#F7F4EE] border-t border-[#F7F4EE]/12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F7F4EE]/12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#film"
              className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] font-normal text-[#F7F4EE] inline-flex items-center gap-3.5"
            >
              <img
                src="/assets/logo_tos_light.png"
                alt="The Open Studio monogram"
                referrerPolicy="no-referrer"
                className="h-9 sm:h-10 w-auto object-contain shrink-0"
              />
              <span>
                The <em className="italic font-normal text-[#D4B47A]">Open</em> Studio
              </span>
            </a>
            <p className="font-serif italic text-xl text-[#D4B47A]">
              “Imagination Has No Fixed Shape.”
            </p>
            <p className="text-xs text-[#F7F4EE]/60 max-w-sm leading-relaxed">
              A 2,000 sq ft multidisciplinary design studio, fine arts atelier, and making
              laboratory uniting Space, Object, Textile &amp; Wear, Art, and Living Systems.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7F4EE]/45">
              Five Studios
            </p>
            <ul className="space-y-2 text-xs text-[#F7F4EE]/75">
              <li><a href="#studios" className="hover:text-[#D4B47A] transition-colors">01. Space Studio</a></li>
              <li><a href="#studios" className="hover:text-[#D4B47A] transition-colors">02. Object Studio</a></li>
              <li><a href="#studios" className="hover:text-[#D4B47A] transition-colors">03. Textile &amp; Wear</a></li>
              <li><a href="#studios" className="hover:text-[#D4B47A] transition-colors">04. Art Studio</a></li>
              <li><a href="#studios" className="hover:text-[#D4B47A] transition-colors">05. Living Systems</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7F4EE]/45">
              Explore
            </p>
            <ul className="space-y-2 text-xs text-[#F7F4EE]/75">
              <li><a href="#about" className="hover:text-[#D4B47A] transition-colors">About Us &amp; Team</a></li>
              <li><a href="#making-floor" className="hover:text-[#D4B47A] transition-colors">The Making Floor</a></li>
              <li><a href="#digital-desk" className="hover:text-[#D4B47A] transition-colors">Digital Design Desk</a></li>
              <li><a href="#archive" className="hover:text-[#D4B47A] transition-colors">Studio Archive</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7F4EE]/45">
              Visit &amp; Contact
            </p>
            <p className="text-xs text-[#F7F4EE]/70 leading-relaxed">
              The Open Studio · 2,000 sq ft
              <br />
              Ahmedabad Creative District
              <br />
              Tue – Sun, 10:00 – 19:00
              <br />
              <a
                href="tel:+917874219222"
                className="inline-block mt-1.5 font-mono text-[#D4B47A] hover:text-[#F7F4EE] transition-colors tabular-nums"
              >
                +91 78742 19222
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F7F4EE]/45">
          <p>© {new Date().getFullYear()} The Open Studio Design Laboratory. All rights reserved.</p>
          <p className="font-serif italic text-xs text-[#F7F4EE]/60">
            Think beyond the obvious.
          </p>
        </div>
      </div>
    </footer>
  );
};
