import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause, ArrowDown, ArrowRight } from 'lucide-react';
import { FILM_SCENES } from '../data/studioData';
import { wonderAudio } from '../utils/ambientAudio';

interface CinematicFilmExperienceProps {
  onEnterStudio: () => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const CinematicFilmExperience: React.FC<CinematicFilmExperienceProps> = ({
  onEnterStudio,
}) => {
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  // Direct DOM refs for rock-solid, zero-jitter 60fps GPU-composited scroll animation
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const portalFrameRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const dossierCardRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const autoPlayRef = useRef(false);
  const isVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scrollToScene = useCallback((sceneIdx: number) => {
    const el = scrollTrackRef.current;
    if (!el) return;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const totalScenes = FILM_SCENES.length;
    const targetNorm =
      sceneIdx === 0
        ? 0
        : sceneIdx === totalScenes - 1
          ? 0.995
          : (sceneIdx + 0.22) / totalScenes;

    window.scrollTo({
      top: trackTop + totalScrollable * clamp01(targetNorm),
      behavior: 'smooth',
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    const enabled = wonderAudio.toggle();
    setSoundOn(enabled);
    if (enabled) {
      wonderAudio.setSceneProgress(smoothProgressRef.current);
      wonderAudio.playSubtleChime(392);
    }
  }, []);

  const handleToggleAutoPlay = useCallback(() => {
    setAutoPlay((prev) => {
      const next = !prev;
      autoPlayRef.current = next;
      return next;
    });
  }, []);

  useEffect(() => {
    const totalScenes = FILM_SCENES.length;
    const transitionStart = 0.66; // Clean architectural doorway transition across last 34% of each room

    const updateScrollTarget = () => {
      const el = scrollTrackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetProgressRef.current = clamp01(-rect.top / totalScrollable);
      isVisibleRef.current = rect.bottom > -120 && rect.top < window.innerHeight + 120;
    };

    const applyFrame = (p: number) => {
      const scaled = p * (totalScenes - 0.0001);
      const idxA = Math.min(totalScenes - 1, Math.floor(scaled));
      const idxB = Math.min(totalScenes - 1, idxA + 1);
      const localA = scaled - idxA;

      const rawMix = idxA === idxB ? 0 : clamp01((localA - transitionStart) / (1 - transitionStart));
      const mix = smootherstep(0, 1, rawMix);

      const sceneA = FILM_SCENES[idxA];
      const noMotion = reducedMotionRef.current;

      // Update each native crisp photographic plate strictly via GPU compositor properties
      for (let i = 0; i < totalScenes; i++) {
        const layer = layerRefs.current[i];
        const img = imgRefs.current[i];
        if (!layer || !img) continue;

        if (i === idxA) {
          layer.style.visibility = 'visible';
          layer.style.opacity = '1';
          layer.style.zIndex = '2';
          layer.style.clipPath = 'inset(0% 0% 0% 0%)';

          // Ultra-stable Steadicam glide (1.00 -> 1.055 max so photography remains 100% tack-sharp)
          const scaleA = noMotion
            ? 1
            : sceneA.glideMode === 'out'
              ? lerp(1.055, 1.0, localA)
              : lerp(1.0, 1.055, localA) + mix * 0.035;
          img.style.transform = `translate3d(0, 0, 0) scale(${scaleA.toFixed(4)})`;
        } else if (i === idxB && mix > 0.001) {
          layer.style.visibility = 'visible';
          layer.style.zIndex = '3';

          // Architectural Doorway Portal Expansion:
          // Room B opens crisply from Room A's centered doorway rect and glides smoothly to full frame
          const [topStart, rightStart, bottomStart, leftStart] = sceneA.doorwayInset;
          const expand = smootherstep(0.02, 0.96, rawMix);
          const insetTop = noMotion ? 0 : lerp(topStart, 0, expand);
          const insetRight = noMotion ? 0 : lerp(rightStart, 0, expand);
          const insetBottom = noMotion ? 0 : lerp(bottomStart, 0, expand);
          const insetLeft = noMotion ? 0 : lerp(leftStart, 0, expand);

          layer.style.clipPath = `inset(${insetTop.toFixed(2)}% ${insetRight.toFixed(2)}% ${insetBottom.toFixed(2)}% ${insetLeft.toFixed(2)}%)`;
          layer.style.opacity = smootherstep(0.0, 0.24, rawMix).toFixed(4);

          const scaleB = noMotion ? 1 : lerp(1.04, 1.0, expand);
          img.style.transform = `translate3d(0, 0, 0) scale(${scaleB.toFixed(4)})`;
        } else {
          layer.style.visibility = 'hidden';
          layer.style.opacity = '0';
          layer.style.zIndex = '1';
        }
      }

      // Crisp architectural brass doorway frame (100% GPU compositor transform, zero layout reflow)
      if (portalFrameRef.current) {
        if (!noMotion && idxA !== idxB && rawMix > 0.02 && rawMix < 0.92) {
          const [topStart, rightStart, bottomStart, leftStart] = sceneA.doorwayInset;
          const expand = smootherstep(0.02, 0.96, rawMix);
          const top = lerp(topStart, 0, expand);
          const right = lerp(rightStart, 0, expand);
          const bottom = lerp(bottomStart, 0, expand);
          const left = lerp(leftStart, 0, expand);
          const widthFrac = Math.max(0.01, (100 - left - right) / 100);
          const heightFrac = Math.max(0.01, (100 - top - bottom) / 100);
          const shiftX = (left - right) / 2;
          const shiftY = (top - bottom) / 2;
          const frameOpacity = Math.sin(clamp01((rawMix - 0.02) / 0.9) * Math.PI) * 0.65;

          portalFrameRef.current.style.opacity = frameOpacity.toFixed(3);
          portalFrameRef.current.style.transform = `translate3d(${shiftX.toFixed(2)}%, ${shiftY.toFixed(2)}%, 0) scale(${widthFrac.toFixed(4)}, ${heightFrac.toFixed(4)})`;
        } else {
          portalFrameRef.current.style.opacity = '0';
        }
      }

      // Smooth HealthEdge-style vertical spine progress fill
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${clamp01(p).toFixed(4)})`;
      }

      // Smooth scroll-scrubbed editorial typography & room artifact card choreography (zero shake)
      const displayIdx = rawMix > 0.52 ? idxB : idxA;
      const inTransitionFade =
        idxA === idxB
          ? 1
          : rawMix > 0.35 && rawMix < 0.72
            ? 1 - Math.sin(((rawMix - 0.35) / 0.37) * Math.PI) * 0.78
            : 1;
      const yShift =
        noMotion || idxA === idxB
          ? 0
          : rawMix > 0.35 && rawMix <= 0.52
            ? lerp(0, -14, (rawMix - 0.35) / 0.17)
            : rawMix > 0.52 && rawMix < 0.76
              ? lerp(14, 0, (rawMix - 0.52) / 0.24)
              : 0;

      if (textGroupRef.current) {
        textGroupRef.current.style.opacity = inTransitionFade.toFixed(3);
        textGroupRef.current.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0)`;
      }
      if (dossierCardRef.current) {
        dossierCardRef.current.style.opacity = inTransitionFade.toFixed(3);
        dossierCardRef.current.style.transform = `translate3d(0, ${(yShift * 0.75).toFixed(1)}px, 0)`;
      }

      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${Math.round(p * 100)}%`;
      }

      return displayIdx;
    };

    updateScrollTarget();
    smoothProgressRef.current = targetProgressRef.current;
    let lastReportedIdx = applyFrame(smoothProgressRef.current);
    setActiveSceneIdx(lastReportedIdx);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (autoPlayRef.current && scrollTrackRef.current) {
        const el = scrollTrackRef.current;
        const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
        const nextP = targetProgressRef.current + dt * 0.036;
        if (nextP >= 1) {
          autoPlayRef.current = false;
          setAutoPlay(false);
        } else {
          const trackTop = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: trackTop + maxScroll * nextP });
        }
      }

      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const diff = target - current;

      // Critically damped exponential smoothing — zero bounce, zero overshoot, rock-steady stop
      let next = current;
      if (Math.abs(diff) > 0.00008) {
        const alpha = 1 - Math.exp(-9.0 * dt);
        next = current + diff * alpha;
      } else {
        next = target;
      }

      if (next !== current || autoPlayRef.current) {
        smoothProgressRef.current = next;
        wonderAudio.setSceneProgress(next);
        if (isVisibleRef.current) {
          const displayIdx = applyFrame(next);
          if (displayIdx !== lastReportedIdx) {
            lastReportedIdx = displayIdx;
            setActiveSceneIdx(displayIdx);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
    };
  }, []);

  const currentScene = FILM_SCENES[activeSceneIdx] ?? FILM_SCENES[0];
  const nextScene = FILM_SCENES[Math.min(FILM_SCENES.length - 1, activeSceneIdx + 1)];
  const isFinale = activeSceneIdx === FILM_SCENES.length - 1;

  return (
    <section
      id="film"
      ref={scrollTrackRef}
      aria-label="Enter The Open Studio — Architectural Room-to-Room Scroll Experience"
      className="relative w-full h-[640vh] md:h-[760vh] bg-[#0F0E0D]"
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#0F0E0D]">
        {/* Razor-Sharp, Zero-Shake Native Resolution Architectural Plates */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          {FILM_SCENES.map((sc, i) => (
            <div
              key={sc.code}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              className="absolute inset-0 w-full h-full overflow-hidden will-change-[clip-path,opacity]"
              style={{
                visibility: i === 0 ? 'visible' : 'hidden',
                opacity: i === 0 ? 1 : 0,
                zIndex: i === 0 ? 2 : 1,
              }}
            >
              <img
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={sc.plate}
                alt={sc.headline}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding={i < 2 ? 'sync' : 'async'}
                className="w-full h-full object-cover object-center will-change-transform select-none"
              />
            </div>
          ))}

          {/* Precision Architectural Brass Doorway Threshold Hairline */}
          <div
            ref={portalFrameRef}
            className="absolute inset-0 z-[4] pointer-events-none border border-[#D4B47A]/70 will-change-[transform,opacity]"
            style={{ opacity: 0 }}
          />
        </div>

        {/* Measured Contrast Scrim for Guaranteed Editorial Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,11,10,0.52) 0%, rgba(12,11,10,0.08) 28%, rgba(12,11,10,0.16) 56%, rgba(12,11,10,0.84) 100%)',
          }}
        />

        {/* HealthEdge-Style Left Precision Chapter Spine (Desktop XL) */}
        <aside
          aria-label="Room-to-room studio sequence"
          className="hidden xl:flex flex-col justify-center absolute left-8 top-1/2 -translate-y-1/2 z-20 pointer-events-auto"
        >
          <div className="relative pl-5 space-y-3.5">
            {/* Background Hairline Track */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-[1.5px] bg-[#F7F4EE]/18"
            />
            {/* Live Continuously Scrubbed Gold Progress Fill */}
            <div
              ref={railFillRef}
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-[1.5px] bg-[#D4B47A] origin-top will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />

            {FILM_SCENES.map((sc) => {
              const isActive = sc.index === activeSceneIdx;
              const isPassed = sc.index < activeSceneIdx;
              return (
                <button
                  key={sc.code}
                  type="button"
                  onClick={() => scrollToScene(sc.index)}
                  className="group flex items-center gap-2.5 text-left transition-opacity cursor-pointer"
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-colors ${
                      isActive
                        ? 'text-[#D4B47A] font-medium'
                        : isPassed
                          ? 'text-[#F7F4EE]/65'
                          : 'text-[#F7F4EE]/40 group-hover:text-[#F7F4EE]/80'
                    }`}
                  >
                    {sc.code}
                  </span>
                  <span
                    className={`text-[11px] tracking-[0.02em] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[#F7F4EE] font-medium'
                        : 'text-[#F7F4EE]/45 group-hover:text-[#F7F4EE]/85'
                    }`}
                  >
                    {sc.label}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Editorial Stage Overlay */}
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-10 xl:pl-48 pt-24 pb-20 flex flex-col justify-between pointer-events-none">
          {/* Top Quiet Spatial Route Header */}
          <div className="flex items-center justify-between text-xs text-[#F7F4EE]/85">
            <div className="flex items-center gap-3 font-mono tracking-[0.12em] uppercase tabular-nums">
              <span style={{ color: currentScene.accent }}>
                Room {currentScene.code} / 08
              </span>
              <span aria-hidden="true" className="text-[#F7F4EE]/30">
                ·
              </span>
              <span className="hidden sm:inline text-[#F7F4EE]/90">
                {currentScene.spatialNote}
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[#F7F4EE]/75 tabular-nums">
              <span className="hidden md:inline">Axis {currentScene.distanceMeters}</span>
              <span aria-hidden="true" className="hidden md:inline text-[#F7F4EE]/30">
                ·
              </span>
              <span ref={progressTextRef}>0%</span>
            </div>
          </div>

          {/* Bottom Split: Editorial Narrative (Left) + Scroll-Exclusive Room Artifact Dossier (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-2">
            {/* Narrative Copy */}
            <div
              ref={textGroupRef}
              className="lg:col-span-7 max-w-2xl will-change-[transform,opacity]"
            >
              {activeSceneIdx === 0 && (
                <img
                  src="/assets/logo_tos_light.png"
                  alt="The Open Studio monogram"
                  referrerPolicy="no-referrer"
                  className="h-10 sm:h-12 w-auto object-contain mb-4 opacity-95"
                />
              )}
              <p
                className="font-sans text-xs sm:text-[13px] tracking-[0.16em] uppercase mb-2.5 transition-colors duration-300"
                style={{ color: currentScene.accent }}
              >
                {currentScene.eyebrow}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] leading-[1.03] tracking-[-0.025em] text-[#F7F4EE] font-normal">
                {activeSceneIdx === 0 ? (
                  <>
                    The <em className="italic font-normal text-[#D4B47A]">Open</em> Studio
                  </>
                ) : (
                  currentScene.headline
                )}
              </h1>
              <p className="mt-3.5 font-serif italic text-xl sm:text-2xl text-[#F7F4EE]/88 leading-snug max-w-xl">
                {currentScene.subline}
              </p>

              {activeSceneIdx === 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-5 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => scrollToScene(1)}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#F7F4EE] text-[#0F0E0D] text-xs font-medium tracking-[0.06em] hover:bg-[#D4B47A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Begin Studio Walkthrough</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-[#F7F4EE]/75 hidden sm:inline">
                    Scroll steadily to glide through each connected room
                  </span>
                </div>
              )}

              {isFinale && (
                <div className="mt-6 flex flex-wrap items-center gap-4 pointer-events-auto">
                  <button
                    type="button"
                    onClick={onEnterStudio}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#F7F4EE] text-[#0F0E0D] text-xs font-medium tracking-[0.06em] hover:bg-[#D4B47A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore the Five Studios</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToScene(0)}
                    className="inline-flex items-center gap-2 px-4 py-3 border border-[#F7F4EE]/30 bg-[#0F0E0D]/70 text-[#F7F4EE] text-xs font-medium tracking-[0.06em] hover:border-[#D4B47A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Replay Walkthrough
                  </button>
                </div>
              )}
            </div>

            {/* Scroll-Exclusive Architectural Room Artifact Dossier (Right) */}
            <div
              ref={dossierCardRef}
              className="hidden md:block lg:col-span-5 lg:justify-self-end w-full max-w-[390px] bg-[#12100E]/88 border border-[#F7F4EE]/15 p-5 pointer-events-auto will-change-[transform,opacity]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#F7F4EE]/12">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE]/60">
                  In This Room
                </span>
                <span className="font-mono text-[10px] text-[#D4B47A] tabular-nums">
                  {currentScene.lightSpec}
                </span>
              </div>

              <div className="py-3.5 space-y-1.5">
                <p className="font-serif text-xl text-[#F7F4EE] leading-snug">
                  {currentScene.activeCraft}
                </p>
                <p className="text-xs text-[#F7F4EE]/70 leading-relaxed">
                  {currentScene.craftDetail}
                </p>
              </div>

              {/* Physical Material Swatch Strip */}
              <div className="pt-3 border-t border-[#F7F4EE]/12 grid grid-cols-3 gap-2.5">
                {currentScene.swatches.map((sw) => (
                  <div key={sw.name} className="space-y-1.5">
                    <div
                      className="h-2.5 w-full border border-[#F7F4EE]/20"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <p className="text-[10px] text-[#F7F4EE]/75 leading-tight truncate">
                      {sw.name}
                    </p>
                  </div>
                ))}
              </div>

              {!isFinale && (
                <div className="mt-3.5 pt-3 border-t border-[#F7F4EE]/12 flex items-center justify-between">
                  <span className="text-[11px] text-[#F7F4EE]/55">Next doorway ahead</span>
                  <button
                    type="button"
                    onClick={() => scrollToScene(nextScene.index)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#D4B47A] hover:text-[#F7F4EE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{nextScene.label}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean Single-Row Bottom Control Bar */}
        <div className="absolute bottom-4 left-5 right-5 sm:left-10 sm:right-10 xl:left-48 z-20 max-w-[1440px] mx-auto flex items-center justify-between gap-3">
          {/* Compact Room Stepper on Viewports Without Left Rail */}
          <div
            role="tablist"
            aria-label="Room sequence chapters"
            className="flex xl:hidden items-center gap-1 bg-[#12100E]/90 border border-[#F7F4EE]/15 px-2 py-1 overflow-x-auto no-scrollbar"
          >
            {FILM_SCENES.map((sc) => {
              const isCurrent = sc.index === activeSceneIdx;
              return (
                <button
                  key={sc.code}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => scrollToScene(sc.index)}
                  className={`px-2 py-1 text-[11px] font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#F7F4EE] text-[#0F0E0D] font-medium'
                      : 'text-[#F7F4EE]/65 hover:text-[#F7F4EE]'
                  }`}
                >
                  {sc.code}
                </button>
              );
            })}
          </div>

          <div className="hidden xl:block text-[11px] font-mono text-[#F7F4EE]/55 tracking-[0.06em]">
            Continuous architectural room-to-room sequence · 08 spaces
          </div>

          <div className="flex items-center gap-2 shrink-0 bg-[#12100E]/90 border border-[#F7F4EE]/15 px-2.5 py-1.5">
            <button
              type="button"
              onClick={handleToggleAutoPlay}
              aria-label={autoPlay ? 'Pause guided walkthrough' : 'Auto-glide through all rooms'}
              className="px-2.5 py-1 text-[11px] font-medium text-[#F7F4EE]/85 hover:text-[#D4B47A] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{autoPlay ? 'Pause' : 'Auto-Glide'}</span>
            </button>

            <span aria-hidden="true" className="text-[#F7F4EE]/20 text-xs">
              |
            </span>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundOn ? 'Mute studio ambient sound' : 'Enable studio ambient sound'}
              className="px-2.5 py-1 text-[11px] font-medium text-[#F7F4EE]/85 hover:text-[#D4B47A] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Muted'}</span>
            </button>

            <span aria-hidden="true" className="text-[#F7F4EE]/20 text-xs">
              |
            </span>

            <button
              type="button"
              onClick={onEnterStudio}
              className="px-2.5 py-1 text-[11px] font-medium text-[#D4B47A] hover:text-[#F7F4EE] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Skip to Studios
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
