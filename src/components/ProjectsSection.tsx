import {useState} from 'react';
import {
  ArrowUpRight,
  Cloud,
  Code2,
  ExternalLink,
  FolderKanban,
  Laptop,
  Layers,
  Network,
  Server,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {I18N, LanguageCode, ProjectItem, SaasAppItem} from '../data/companyConfig';
import {MODERN_EASE, Reveal} from './MotionPrimitives';
import {ResilientImage} from './ResilientImage';

interface ProjectsSectionProps {
  lang: LanguageCode;
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter =
  | 'All'
  | 'Full-Stack SaaS'
  | 'Cloud & DevOps'
  | 'IT Infrastructure'
  | 'Networking'
  | 'CCTV & Security';

const PROJECT_CATEGORIES: {id: ProjectFilter; Icon: typeof Sparkles}[] = [
  {id: 'All', Icon: FolderKanban},
  {id: 'Full-Stack SaaS', Icon: Code2},
  {id: 'Cloud & DevOps', Icon: Cloud},
  {id: 'IT Infrastructure', Icon: Server},
  {id: 'Networking', Icon: Network},
  {id: 'CCTV & Security', Icon: ShieldCheck},
];

const CATEGORY_ICON_MAP: Record<ProjectItem['category'], typeof Code2> = {
  'Full-Stack SaaS': Code2,
  'Cloud & DevOps': Cloud,
  'IT Infrastructure': Server,
  Networking: Network,
  'CCTV & Security': ShieldCheck,
};

const SAAS_APP_ICONS: Record<SaasAppItem['iconName'], typeof ShoppingCart> = {
  pos: ShoppingCart,
  assets: Laptop,
};

export function ProjectsSection({lang, onSelectProject}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('All');
  const prefersReducedMotion = useReducedMotion();
  const locale = I18N[lang];
  const copy = locale.projectsSection;

  const filteredProjects =
    selectedCategory === 'All'
      ? locale.projects
      : locale.projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-clip border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="max-w-2xl text-left mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2">
            <FolderKanban className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] uppercase text-[var(--accent)]">
              {copy.eyebrow}
            </p>
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight"
            style={{textWrap: 'balance'}}
          >
            <span className="text-blend-title">{copy.heading}</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-[17px] text-[var(--text-secondary)] leading-relaxed">
            {copy.subtitle}
          </p>
        </Reveal>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label={copy.heading}
          className="flex flex-wrap justify-start items-center gap-2 mb-9 sm:mb-12"
        >
          {PROJECT_CATEGORIES.map(({id, Icon}) => {
            const isActive = selectedCategory === id;
            const label = copy.categoryLabels[id];
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold shadow-md'
                    : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-border)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean 3-column Exhibit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 text-left">
          {filteredProjects.map((project, idx) => {
            const CatIcon = CATEGORY_ICON_MAP[project.category] ?? Code2;
            const localizedCategory = copy.categoryLabels[project.category];
            return (
              <motion.article
                key={`${selectedCategory}-${project.id}`}
                initial={prefersReducedMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                whileHover={prefersReducedMotion ? undefined : {y: -4}}
                transition={{
                  duration: 0.25,
                  delay: Math.min(idx * 0.03, 0.12),
                  ease: MODERN_EASE,
                }}
                className="group relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-border)] transition-[transform,border-color] duration-200 flex flex-col justify-between"
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#070B14] relative">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                    />
                    <p
                      className="absolute bottom-3 left-5 right-5 text-[11px] font-mono font-semibold"
                      style={{color: 'var(--accent-on-photo)'}}
                    >
                      {project.demoScopeLabel}
                    </p>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] font-mono">
                      <CatIcon className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span className="text-[var(--accent)] font-semibold">{localizedCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{copy.sampleSetupBadge}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-mono text-[var(--text-muted)]">
                    {project.technologies.slice(0, 3).join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent)] hover:text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{copy.viewDetails}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Live Full-Stack SaaS Web Apps Strip */}
        <div className="mt-12 sm:mt-14 pt-10 border-t border-[var(--border-subtle)] text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] uppercase text-[var(--accent)]">
                  {locale.modals.saasAppsEyebrow}
                </p>
              </div>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {locale.modals.saasAppsTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {locale.modals.saasAppsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {locale.saasApps.map((app) => {
              const AppIcon = SAAS_APP_ICONS[app.iconName] ?? Layers;
              const cleanHost = app.url.replace(/^https?:\/\//, '');
              return (
                <article
                  key={app.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-[transform,border-color] duration-200 group"
                  style={{boxShadow: 'var(--shadow-card)'}}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors">
                        <AppIcon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono text-[var(--accent)] font-semibold truncate">
                          {app.category}
                        </p>
                        <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {app.name}
                        </h4>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {app.description}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-[var(--border-subtle)]/70">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--accent-amber)] mb-2">
                        {locale.modals.builtForLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {app.targetCompanies.map((company) => (
                          <span
                            key={company}
                            className="px-2 py-0.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            {company}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-[var(--text-muted)] truncate">
                      {cleanHost}
                    </span>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>{locale.modals.openAppSite}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
