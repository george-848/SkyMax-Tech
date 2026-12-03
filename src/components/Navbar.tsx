import {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {COMPANY_INFO, I18N, LanguageCode, SectionId} from '../data/companyConfig';
import {LanguageSwitcher} from './LanguageSwitcher';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  lang: LanguageCode;
  onSelectLanguage: (language: LanguageCode) => void;
}

const NAV_IDS: SectionId[] = [
  'hero',
  'about',
  'services',
  'training',
  'why-us',
  'projects',
  'process',
  'tech',
  'contact',
];

export function Navbar({activeSection, onNavigate, lang, onSelectLanguage}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const t = I18N[lang].nav;

  useEffect(() => {
    let rafId = 0;
    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };
    updateScrolled();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNav = (section: SectionId) => {
    setMobileOpen(false);
    onNavigate(section);
  };

  return (
    <header
      id="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[var(--bg-primary)]/98 border-b border-[var(--border-subtle)] shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-5">
        <div
          className={`flex items-center justify-between gap-2 xl:gap-4 transition-[padding] duration-200 ${
            scrolled || mobileOpen ? 'py-0.5' : 'py-1'
          }`}
        >
          {/* Zone 1: Clean single-line brand mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNav('hero');
            }}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-[var(--text-primary)] font-bold text-[15px] sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md"
            style={{fontFamily: 'var(--font-display)'}}
          >
            <img
              src={COMPANY_INFO.logoUrl}
              alt={`${COMPANY_INFO.name} logo`}
              referrerPolicy="no-referrer"
              className="h-20 sm:h-24 lg:h-28 w-auto max-w-[320px] rounded-lg object-contain shrink-0"
            />
            <span>{COMPANY_INFO.name}</span>
          </a>

          {/* Zone 2: Horizontal Section Menu */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {NAV_IDS.map((id) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(id);
                  }}
                  className={`relative px-1.5 xl:px-2.5 py-1.5 text-[12px] xl:text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{t[id]}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Toggle, Primary Action & Mobile Drawer Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <LanguageSwitcher activeLanguage={lang} onSelectLanguage={onSelectLanguage} />

            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-bold tracking-wide text-[var(--accent-contrast)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {t.cta}
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? t.closeMenuLabel : t.openMenuLabel}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-[var(--accent)]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="lg:hidden overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 pt-3 pb-6 flex flex-col gap-1"
            >
              {NAV_IDS.map((id) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(id);
                    }}
                    className={`px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[var(--accent)] bg-[var(--accent-soft)] border border-[var(--accent-border)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    {t[id]}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="w-full py-3.5 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-xs tracking-wider uppercase text-center transition-colors cursor-pointer"
                >
                  {t.cta}
                </button>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-border)] font-medium text-xs inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>
                    {t.whatsappPrefix}: {COMPANY_INFO.whatsappDisplay}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
