import {Cloud, Code2, Network, Radio, Settings, ShieldCheck} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';

export interface HeroTechShowcaseProps {
  cloudEngineLabel: string;
  cloudComputeLabel: string;
  floatingProducts: [string, string, string, string, string];
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const COMPUTE_BAR_HEIGHTS = [40, 75, 48, 92, 62, 52, 84, 96] as const;

const SOLUTION_ICONS = [Code2, Cloud, Network, ShieldCheck, Radio] as const;

const DESKTOP_CARD_SLOTS = [
  {pos: 'top-4 left-0', delay: 0, drift: -6},
  {pos: 'top-[44%] left-0', delay: 1.1, drift: 6},
  {pos: 'top-[47%] right-0', delay: 2.2, drift: -6},
  {pos: 'bottom-2 right-1', delay: 3.3, drift: 6},
  {pos: 'bottom-2 left-1', delay: 1.7, drift: -5},
] as const;

function OrbitalRingBackdrop({reducedMotion}: {reducedMotion: boolean}) {
  return (
    <>
      {/* Ambient sweeping halo */}
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : {rotate: 360}}
        transition={{duration: 12, repeat: Infinity, ease: 'linear'}}
        className="absolute inset-3 rounded-full opacity-55 blur-xl pointer-events-none transform-gpu"
        style={{
          background:
            'conic-gradient(from 0deg, var(--accent), transparent 30%, var(--accent-deep) 58%, var(--accent-amber) 78%, transparent 94%)',
        }}
      />

      {/* Precision outer dashed orbital ring with satellite markers */}
      <motion.svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        animate={reducedMotion ? undefined : {rotate: 360}}
        transition={{duration: 24, repeat: Infinity, ease: 'linear'}}
        className="absolute inset-0 w-full h-full pointer-events-none transform-gpu"
      >
        <circle
          cx="180"
          cy="180"
          r="168"
          fill="none"
          stroke="var(--accent-border)"
          strokeWidth="1.5"
          strokeDasharray="8 10"
        />
        <circle cx="180" cy="12" r="5" fill="var(--accent)" />
        <circle cx="180" cy="348" r="4.5" fill="var(--accent-amber)" />
      </motion.svg>

      {/* Counter-rotating segmented inner track */}
      <motion.svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        animate={reducedMotion ? undefined : {rotate: -360}}
        transition={{duration: 15, repeat: Infinity, ease: 'linear'}}
        className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] pointer-events-none transform-gpu"
      >
        <circle
          cx="180"
          cy="180"
          r="152"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.42"
          strokeWidth="1.8"
          strokeDasharray="64 36 22 36"
        />
      </motion.svg>
    </>
  );
}

function SettingsGearCluster({reducedMotion}: {reducedMotion: boolean}) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-full"
    >
      {/* Primary drive gear (upper-left quadrant) */}
      <div className="absolute -top-3 -left-3 sm:-top-3.5 sm:-left-3.5">
        <motion.div
          animate={reducedMotion ? undefined : {rotate: 360}}
          transition={{duration: 11, repeat: Infinity, ease: 'linear'}}
          className="transform-gpu"
        >
          <Settings
            strokeWidth={1.5}
            className="w-20 h-20 sm:w-24 sm:h-24 text-[var(--accent)]/35"
          />
        </motion.div>
      </div>

      {/* Counter-meshed secondary gear (lower-right quadrant) */}
      <div className="absolute -bottom-2 -right-2 sm:-bottom-2.5 sm:-right-2.5">
        <motion.div
          animate={reducedMotion ? undefined : {rotate: -360}}
          transition={{duration: 7.5, repeat: Infinity, ease: 'linear'}}
          className="transform-gpu"
        >
          <Settings
            strokeWidth={1.65}
            className="w-16 h-16 sm:w-20 sm:h-20 text-[var(--accent-amber)]/35"
          />
        </motion.div>
      </div>

      {/* Subtle calibration ring separating gears from foreground cloud */}
      <div className="absolute inset-5 rounded-full border border-[var(--accent-border)]/40 bg-[var(--bg-surface)]/55 backdrop-blur-[2px]" />
    </div>
  );
}

function CloudEngineCore({
  cloudEngineLabel,
  reducedMotion,
}: {
  cloudEngineLabel: string;
  reducedMotion: boolean;
}) {
  return (
    <div
      className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 lg:w-56 lg:h-56 rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)]/92 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden"
      style={{
        boxShadow: 'var(--shadow-card), inset 0 0 32px var(--accent-soft)',
      }}
    >
      {/* Engineering dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--accent-border) 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />

      {/* Soft radar pulse ring */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{scale: [0.7, 1.32], opacity: [0.45, 0]}}
          transition={{duration: 2.8, repeat: Infinity, ease: 'easeOut'}}
          className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[var(--accent)]/60 pointer-events-none transform-gpu"
        />
      )}

      {/* Meshed Settings Gear Frame */}
      <SettingsGearCluster reducedMotion={reducedMotion} />

      {/* Sculpted Foreground Cloud Artwork + Badge */}
      <motion.div
        animate={reducedMotion ? undefined : {y: [0, -5, 0]}}
        transition={{duration: 3.4, repeat: Infinity, ease: 'easeInOut'}}
        className="relative z-10 flex flex-col items-center transform-gpu"
      >
        <svg
          viewBox="0 0 160 104"
          aria-hidden="true"
          className="w-24 h-16 sm:w-28 sm:h-[74px] lg:w-32 lg:h-20"
          style={{
            filter: 'drop-shadow(0 10px 20px var(--accent-glow))',
          }}
        >
          <defs>
            <linearGradient id="skymaxCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="56%" stopColor="var(--accent-deep)" />
              <stop offset="100%" stopColor="var(--accent-amber)" />
            </linearGradient>
            <linearGradient id="skymaxCloudSheen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          {/* Depth layer */}
          <path
            d="M40 88 H122 A18 18 0 0 0 124.5 52.2 A24 24 0 0 0 100 30 A30 30 0 0 0 46 45 A22 22 0 0 0 40 88 Z"
            fill="var(--accent-deep)"
            fillOpacity="0.28"
          />

          {/* Primary sculpted cloud body */}
          <path
            d="M40 84 H122 A18 18 0 0 0 124.5 48.2 A24 24 0 0 0 100 26 A30 30 0 0 0 46 41 A22 22 0 0 0 40 84 Z"
            fill="url(#skymaxCloudGrad)"
            stroke="var(--accent-contrast)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Specular sheen */}
          <path
            d="M40 84 H122 A18 18 0 0 0 124.5 48.2 A24 24 0 0 0 100 26 A30 30 0 0 0 46 41 A22 22 0 0 0 40 84 Z"
            fill="url(#skymaxCloudSheen)"
          />

          {/* Side circuit nodes */}
          <path
            d="M44 63 H63 M99 63 H118"
            fill="none"
            stroke="var(--accent-contrast)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeOpacity="0.52"
          />
          <circle cx="44" cy="63" r="3" fill="var(--accent-contrast)" fillOpacity="0.9" />
          <circle cx="118" cy="63" r="3" fill="var(--accent-contrast)" fillOpacity="0.9" />

          {/* Animated upward cloud sync arrow */}
          <motion.g
            animate={reducedMotion ? undefined : {y: [2, -3, 2], opacity: [0.85, 1, 0.85]}}
            transition={{duration: 1.9, repeat: Infinity, ease: 'easeInOut'}}
          >
            <path
              d="M81 62 V39 M71 49 L81 39 L91 49"
              fill="none"
              stroke="var(--accent-contrast)"
              strokeWidth="3.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Stack indicator bars */}
          <rect
            x="65"
            y="67"
            width="32"
            height="4"
            rx="2"
            fill="var(--accent-contrast)"
            fillOpacity="0.92"
          />
          <rect
            x="71"
            y="74"
            width="20"
            height="3.2"
            rx="1.6"
            fill="var(--accent-contrast)"
            fillOpacity="0.65"
          />
        </svg>

        <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-primary)]/92 border border-[var(--border-subtle)] backdrop-blur-sm">
          <Cloud className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[var(--text-primary)] uppercase">
            {cloudEngineLabel}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function ComputeTelemetryCard({
  label,
  reducedMotion,
  className = '',
}: {
  label: string;
  reducedMotion: boolean;
  className?: string;
}) {
  return (
    <div
      className={`p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md ${className}`}
      style={{boxShadow: 'var(--shadow-card)'}}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex rounded-full h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
          <p className="text-[10px] font-mono tracking-wider uppercase text-[var(--text-secondary)] font-semibold">
            {label}
          </p>
        </div>
        <span className="font-mono text-[10px] font-bold text-[var(--accent-amber)]">99.9%</span>
      </div>
      <div className="mt-2 h-7 w-full sm:w-24 flex items-end gap-1">
        {COMPUTE_BAR_HEIGHTS.map((heightPct, barIdx) => (
          <motion.div
            key={barIdx}
            animate={
              reducedMotion ? undefined : {scaleY: [1, 0.72 + (barIdx % 3) * 0.14, 1]}
            }
            transition={{
              duration: 2.1 + barIdx * 0.18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex-1 sm:flex-none sm:w-2.5 rounded-t-sm origin-bottom transform-gpu"
            style={{
              height: `${heightPct}%`,
              background: 'linear-gradient(to top, var(--accent-deep), var(--accent))',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function HeroTechShowcase({
  cloudEngineLabel,
  cloudComputeLabel,
  floatingProducts,
}: HeroTechShowcaseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="w-full select-none">
      {/* Desktop / Tablet Orbital Perimeter Composition (sm+) */}
      <div className="hidden sm:flex relative w-full h-[385px] lg:h-[420px] items-center justify-center">
        <motion.div
          initial={prefersReducedMotion ? {scale: 1, opacity: 1} : {scale: 0.92, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={prefersReducedMotion ? {duration: 0} : {duration: 0.75, ease: EASE_OUT_EXPO}}
          className="relative w-[300px] h-[300px] lg:w-[348px] lg:h-[348px] flex items-center justify-center"
        >
          <OrbitalRingBackdrop reducedMotion={prefersReducedMotion} />
          <CloudEngineCore
            cloudEngineLabel={cloudEngineLabel}
            reducedMotion={prefersReducedMotion}
          />
        </motion.div>

        {/* Safe Perimeter Anchor Cards Layer (zero negative offsets, zero clipping) */}
        <div className="absolute inset-0 pointer-events-none z-20">
          <motion.div
            initial={prefersReducedMotion ? {opacity: 1, x: 0} : {opacity: 0, x: 14}}
            animate={{opacity: 1, x: 0}}
            transition={
              prefersReducedMotion ? {duration: 0} : {duration: 0.65, delay: 0.3, ease: EASE_OUT_EXPO}
            }
            className="absolute top-3 right-0"
          >
            <ComputeTelemetryCard label={cloudComputeLabel} reducedMotion={prefersReducedMotion} />
          </motion.div>

          {floatingProducts.map((label, idx) => {
            const ProductIcon = SOLUTION_ICONS[idx] ?? Code2;
            const slot = DESKTOP_CARD_SLOTS[idx];
            return (
              <motion.div
                key={label}
                className={`absolute ${slot.pos} flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md transform-gpu`}
                style={{boxShadow: 'var(--shadow-card)'}}
                animate={prefersReducedMotion ? undefined : {y: [0, slot.drift, 0]}}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: slot.delay,
                }}
              >
                <ProductIcon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-xs tracking-wide whitespace-nowrap text-[var(--text-primary)]">
                  {label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile Clean Stacked Showcase (< sm: zero overlap on 360px+ viewports) */}
      <div className="sm:hidden flex flex-col items-center gap-5">
        <motion.div
          initial={prefersReducedMotion ? {scale: 1, opacity: 1} : {scale: 0.94, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={prefersReducedMotion ? {duration: 0} : {duration: 0.7, ease: EASE_OUT_EXPO}}
          className="relative w-[248px] h-[248px] flex items-center justify-center"
        >
          <OrbitalRingBackdrop reducedMotion={prefersReducedMotion} />
          <CloudEngineCore
            cloudEngineLabel={cloudEngineLabel}
            reducedMotion={prefersReducedMotion}
          />
        </motion.div>

        <div className="w-full grid grid-cols-2 gap-2.5">
          {floatingProducts.map((label, idx) => {
            const ProductIcon = SOLUTION_ICONS[idx] ?? Code2;
            const isFullRow = idx === 4;
            return (
              <div
                key={label}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${
                  isFullRow ? 'col-span-2 justify-center' : ''
                }`}
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <ProductIcon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-[11px] tracking-wide text-[var(--text-primary)] truncate">
                  {label}
                </span>
              </div>
            );
          })}
          <ComputeTelemetryCard
            label={cloudComputeLabel}
            reducedMotion={prefersReducedMotion}
            className="col-span-2"
          />
        </div>
      </div>
    </div>
  );
}
