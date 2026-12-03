import {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Layers,
  Lock,
  TrendingUp,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {HERO_MEDIA, I18N, LanguageCode} from '../data/companyConfig';
import {HeroTechShowcase} from './HeroTechShowcase';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onStartProject: () => void;
  onViewProjects: () => void;
  lang: LanguageCode;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({onStartProject, onViewProjects, lang}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [heroInView, setHeroInView] = useState(true);
  const {hero, trustPillars} = I18N[lang];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      {threshold: 0.01}
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fadeUp = (delay = 0) => ({
    initial: prefersReducedMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 12},
    animate: {opacity: 1, y: 0},
    transition: prefersReducedMotion
      ? {duration: 0}
      : {duration: 0.32, delay: Math.min(delay, 0.18), ease: EASE_OUT_EXPO},
  });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-clip pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-10 border-b border-[var(--border-subtle)]"
    >
      {/* Visible animated backdrop cropped to upper portion + theme-aware contrast scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 bottom-24 sm:bottom-28 lg:bottom-32 overflow-hidden">
          <ResilientImage
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            eager
            fallbackTitle="Cloud Technology Infrastructure"
            style={{opacity: 'var(--hero-img-opacity)'}}
            className={`w-full h-full object-cover object-center animate-hero-swing ${
              !heroInView || prefersReducedMotion ? 'animate-paused' : ''
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, color-mix(in srgb, var(--bg-primary) 86%, transparent) 0%, color-mix(in srgb, var(--bg-primary) 56%, transparent) 58%, color-mix(in srgb, var(--bg-primary) 70%, transparent) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 sm:h-32"
            style={{
              background: 'linear-gradient(to top, var(--bg-primary), transparent)',
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 navy-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-28 w-[28rem] h-[28rem] rounded-full"
          style={{
            background: 'radial-gradient(circle, var(--glow-violet) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute top-4 -right-24 w-[28rem] h-[28rem] rounded-full"
          style={{
            background: 'radial-gradient(circle, var(--glow-cyan) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 left-1/3 w-[32rem] h-[32rem] rounded-full"
          style={{
            background: 'radial-gradient(circle, var(--glow-amber) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-left">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="h-px w-7 sm:w-8 bg-[var(--accent-amber)]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] uppercase text-[var(--accent)]">
                {hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-extrabold tracking-tight leading-[1.12]"
              style={{
                fontSize: 'clamp(1.95rem, 4.2vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              <span className="text-blend-title">
                {hero.titlePrefix} {hero.titleHighlight}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-3.5 sm:mt-5 text-[15px] sm:text-base lg:text-[17px] text-[var(--text-secondary)] leading-relaxed max-w-xl"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-sm transition-[transform,background-color] duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] font-semibold text-sm transition-[border-color,background-color] duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>

            <motion.div
              {...fadeUp(0.3)}
              className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs sm:text-[13px] font-mono text-[var(--text-muted)]"
            >
              <span className="text-[var(--text-secondary)]">{hero.audiences[0]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--text-secondary)]">{hero.audiences[1]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent)] font-semibold">{hero.audiences[2]}</span>
            </motion.div>
          </div>

          {/* Right Kinetic Settings & Cloud Showcase */}
          <motion.div {...fadeUp(0.18)} className="lg:col-span-5">
            <HeroTechShowcase
              cloudEngineLabel={hero.cloudEngineLabel}
              cloudComputeLabel={hero.cloudComputeLabel}
              floatingProducts={hero.floatingProducts}
              paused={!heroInView}
            />
          </motion.div>
        </div>

        {/* Full-width 4-column Trust Pillars Strip */}
        <motion.div
          {...fadeUp(0.34)}
          className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
        >
          {trustPillars.map((pillar, idx) => {
            const PillarIcon = [Layers, Lock, TrendingUp, BookOpenCheck][idx] ?? Layers;
            return (
              <motion.div
                key={pillar.index}
                whileHover={prefersReducedMotion ? undefined : {y: -4}}
                transition={{duration: 0.2, ease: EASE_OUT_EXPO}}
                className="group relative rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 hover:border-[var(--accent-border)] transition-colors duration-200 overflow-hidden"
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'var(--blend-gradient)',
                  }}
                />
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors duration-200">
                    <PillarIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="flex-1 text-left text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                    {pillar.title}
                  </h2>
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors tabular-nums shrink-0">
                    {pillar.index}.
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.detail}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
