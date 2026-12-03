import {
  ArrowRight,
  Cloud,
  Code2,
  ExternalLink,
  GraduationCap,
  MonitorPlay,
  Network,
  PlayCircle,
  Server,
} from 'lucide-react';
import {I18N, LanguageCode, TRAINING_LINKS, TrainingTrack} from '../data/companyConfig';
import {Reveal, StaggerCard} from './MotionPrimitives';

interface TrainingSectionProps {
  lang: LanguageCode;
  onBookTeamTraining: (serviceTitle: string) => void;
}

const TRACK_ICON_MAP: Record<TrainingTrack['iconName'], typeof Cloud> = {
  cloud: Cloud,
  network: Network,
  server: Server,
  code: Code2,
};

export function TrainingSection({lang, onBookTeamTraining}: TrainingSectionProps) {
  const locale = I18N[lang];
  const training = locale.trainingSection;

  return (
    <section
      id="training"
      className="py-14 sm:py-20 lg:py-24 text-[var(--text-primary)] relative overflow-clip border-b border-[var(--border-subtle)]"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary))',
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 navy-grid opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[32rem] h-[32rem] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--glow-amber) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Split Header + Direct Portal Link Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal direction="left" className="lg:col-span-5 text-left space-y-4">
            <div className="inline-flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] uppercase text-[var(--accent)]">
                {training.eyebrow}
              </p>
            </div>

            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight"
              style={{textWrap: 'balance'}}
            >
              <span className="text-blend-title">{training.heading}</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-lg">
              {training.subtitle}
            </p>

            {/* Primary Links to Training Videos & Instructor-Led Site */}
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={TRAINING_LINKS.videosUrl}
                onClick={(e) => {
                  if (TRAINING_LINKS.videosUrl === '#') e.preventDefault();
                }}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{training.videosCta}</span>
                <ExternalLink
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={TRAINING_LINKS.instructorLedUrl}
                onClick={(e) => {
                  if (TRAINING_LINKS.instructorLedUrl === '#') e.preventDefault();
                }}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[var(--accent-border)] hover:border-[var(--accent)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <MonitorPlay className="w-4 h-4 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
                <span>{training.instructorCta}</span>
                <ExternalLink
                  className="w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
              <span>{training.videosCaption}</span>
              <span aria-hidden="true">·</span>
              <span>{training.instructorCaption}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onBookTeamTraining(locale.contact.extraServiceOptions.training)}
                className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <span>{training.bookTeamCta}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Right 2x2 Practical Training Tracks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-left">
            {training.tracks.map((track, idx) => {
              const TrackIcon = TRACK_ICON_MAP[track.iconName] ?? Cloud;
              return (
                <StaggerCard key={track.id} index={idx} className="flex">
                  <article
                    className="w-full relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between hover:border-[var(--accent-border)] hover:-translate-y-1 transition-[transform,border-color] duration-200 group"
                    style={{boxShadow: 'var(--shadow-card)'}}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-0.5 opacity-80"
                      style={{background: 'var(--blend-gradient)'}}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors duration-200">
                          <TrackIcon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-bold text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors tabular-nums">
                          {track.number}.
                        </span>
                      </div>

                      <h3 className="mt-4 text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {track.title}
                      </h3>

                      <p className="mt-1 text-xs font-mono text-[var(--accent-amber)] font-semibold">
                        {track.focus}
                      </p>

                      <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {track.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-3">
                      <p className="text-xs font-mono text-[var(--text-muted)]">
                        {track.formatLabel}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={TRAINING_LINKS.videosUrl}
                          onClick={(e) => {
                            if (TRAINING_LINKS.videosUrl === '#') e.preventDefault();
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                        >
                          <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{training.watchTrackVideos}</span>
                        </a>
                        <span className="text-[var(--border-subtle)]" aria-hidden="true">
                          |
                        </span>
                        <a
                          href={TRAINING_LINKS.instructorLedUrl}
                          onClick={(e) => {
                            if (TRAINING_LINKS.instructorLedUrl === '#') e.preventDefault();
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                        >
                          <MonitorPlay className="w-3.5 h-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
                          <span>{training.joinLiveSite}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </StaggerCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
