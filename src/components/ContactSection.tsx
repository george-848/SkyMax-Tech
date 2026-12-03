import {FormEvent, useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {COMPANY_INFO, I18N, LanguageCode} from '../data/companyConfig';
import {Reveal} from './MotionPrimitives';

function YouTubeIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function FacebookIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function WhatsAppSocialIcon({className = 'w-5 h-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.71A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm7.53 18.42c-.32.9-1.85 1.71-2.55 1.81-.65.1-1.47.14-2.38-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.25-1.55-2.06-1.55-3.93s.98-2.79 1.33-3.17c.35-.38.76-.48 1.01-.48h.73c.24 0 .56-.09.87.66.32.77 1.09 2.66 1.18 2.85.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.99 1.63 2.13 2.64 1.47 1.31 2.7 1.71 3.08 1.9.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.32.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.29.73.44.1.16.1.92-.22 1.82z" />
    </svg>
  );
}

interface ContactSectionProps {
  lang: LanguageCode;
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

function getOptionsForLocale(code: LanguageCode): string[] {
  const loc = I18N[code];
  return [
    ...loc.services.map((s) => s.title),
    loc.contact.extraServiceOptions.training,
    loc.contact.extraServiceOptions.integrated,
    loc.contact.extraServiceOptions.general,
  ];
}

function mapServiceAcrossLanguages(current: string, targetLang: LanguageCode): string {
  const targetOptions = getOptionsForLocale(targetLang);
  if (targetOptions.includes(current)) {
    return current;
  }
  for (const code of Object.keys(I18N) as LanguageCode[]) {
    const idx = getOptionsForLocale(code).indexOf(current);
    if (idx !== -1 && targetOptions[idx]) {
      return targetOptions[idx];
    }
  }
  return targetOptions[0];
}

export function ContactSection({lang, preselectedService}: ContactSectionProps) {
  const locale = I18N[lang];
  const copy = locale.contact;

  const serviceOptions = useMemo(() => getOptionsForLocale(lang), [lang]);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    service: mapServiceAcrossLanguages(preselectedService || serviceOptions[0], lang),
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        service: mapServiceAcrossLanguages(preselectedService, lang),
      }));
      setSubmittedSummary(null);
    }
  }, [preselectedService, lang]);

  useEffect(() => {
    setValues((prev) => {
      const mapped = mapServiceAcrossLanguages(prev.service, lang);
      return mapped === prev.service ? prev : {...prev, service: mapped};
    });
    setSubmittedSummary((prev) => {
      if (!prev) return null;
      const mapped = mapServiceAcrossLanguages(prev.service, lang);
      return mapped === prev.service ? prev : {...prev, service: mapped};
    });
  }, [lang]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = copy.errors.fullName;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = copy.errors.email;
    }
    const cleanedPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone = copy.errors.phone;
    }
    if (!form.service) {
      nextErrors.service = copy.errors.service;
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = copy.errors.description;
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmittedSummary({...values});
    }
  };

  const buildWhatsAppMessageUrl = (data: FormValues) => {
    const lines =
      lang === 'fr'
        ? [
            `Bonjour ${COMPANY_INFO.name},`,
            `Je souhaite demander une consultation.`,
            ``,
            `Nom : ${data.fullName}`,
            data.businessName ? `Entreprise : ${data.businessName}` : null,
            `E-mail : ${data.email}`,
            `Téléphone : ${data.phone}`,
            `Service : ${data.service}`,
            `Résumé du projet : ${data.description}`,
          ]
        : [
            `Hello ${COMPANY_INFO.name},`,
            `I would like to request a consultation.`,
            ``,
            `Name: ${data.fullName}`,
            data.businessName ? `Business: ${data.businessName}` : null,
            `Email: ${data.email}`,
            `Phone: ${data.phone}`,
            `Service: ${data.service}`,
            `Project Brief: ${data.description}`,
          ];

    return `${COMPANY_INFO.whatsappLink}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
  };

  const buildMailtoUrl = (data: FormValues) => {
    const subject =
      lang === 'fr'
        ? `Demande de projet : ${data.service} — ${data.fullName}`
        : `Project Enquiry: ${data.service} — ${data.fullName}`;
    const body = (
      lang === 'fr'
        ? [
            `Nom complet : ${data.fullName}`,
            `Entreprise : ${data.businessName || 'Non précisée'}`,
            `E-mail : ${data.email}`,
            `Téléphone : ${data.phone}`,
            `Service souhaité : ${data.service}`,
            ``,
            `Description du projet :`,
            data.description,
          ]
        : [
            `Full Name: ${data.fullName}`,
            `Business Name: ${data.businessName || 'Not specified'}`,
            `Email: ${data.email}`,
            `Phone: ${data.phone}`,
            `Service Required: ${data.service}`,
            ``,
            `Project Description:`,
            data.description,
          ]
    ).join('\n');

    return `mailto:${COMPANY_INFO.emailPlaceholder}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setErrors({});
    setValues({
      fullName: '',
      businessName: '',
      email: '',
      phone: '',
      service: mapServiceAcrossLanguages(preselectedService || serviceOptions[0], lang),
      description: '',
    });
  };

  const directWhatsAppText =
    lang === 'fr'
      ? 'Bonjour, je souhaite me renseigner sur les services de SkyMax Technology.'
      : 'Hello, I would like to enquire about SkyMax Technology services.';

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-secondary)] text-[var(--text-primary)] relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 w-[30rem] h-[30rem] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left Sticky Contact Info Column */}
          <Reveal
            direction="left"
            className="lg:col-span-5 text-left space-y-6 sm:space-y-8 lg:sticky lg:top-24"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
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
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {copy.subtitle}
              </p>
            </div>

            <div className="space-y-3.5">
              <div
                className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <p className="text-xs font-mono text-[var(--accent)] font-semibold mb-3">
                  {lang === 'fr' ? 'Réseaux Sociaux & WhatsApp' : 'Social Media & WhatsApp'}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    aria-label="YouTube"
                    title="YouTube"
                    className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 hover:border-[#FF0000]/50 hover:bg-[#FF0000]/10 hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <YouTubeIcon className="w-5 h-5 text-[#FF0000]" />
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      YouTube
                    </span>
                  </a>

                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    aria-label="Facebook"
                    title="Facebook"
                    className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10 hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <FacebookIcon className="w-5 h-5 text-[#1877F2]" />
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      Facebook
                    </span>
                  </a>

                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    aria-label="Instagram"
                    title="Instagram"
                    className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 hover:border-[#E4405F]/50 hover:bg-[#E4405F]/10 hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <InstagramIcon className="w-5 h-5 text-[#E4405F]" />
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      Instagram
                    </span>
                  </a>

                  <a
                    href={`${COMPANY_INFO.whatsappLink}?text=${encodeURIComponent(directWhatsAppText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${COMPANY_INFO.whatsappInternational}`}
                    title={`WhatsApp ${COMPANY_INFO.whatsappInternational}`}
                    className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 hover:border-[#25D366]/50 hover:bg-[#25D366]/10 hover:-translate-y-0.5 transition-all duration-200 group"
                  >
                    <WhatsAppSocialIcon className="w-5 h-5 text-[#25D366]" />
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      WhatsApp
                    </span>
                  </a>
                </div>
              </div>

              <a
                href="tel:+233545452076"
                className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-[transform,border-color] duration-200 group"
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono text-[var(--text-muted)]">{copy.phoneLabel}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {COMPANY_INFO.whatsappInternational}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.emailPlaceholder}`}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] transition-colors"
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--text-muted)]">{copy.emailLabel}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] break-all">
                    {COMPANY_INFO.emailPlaceholder}
                  </p>
                </div>
              </a>

              <div
                className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                style={{boxShadow: 'var(--shadow-card)'}}
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono text-[var(--text-muted)]">{copy.coverageLabel}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                    {copy.location}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {copy.locationDetail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-[var(--text-muted)] font-mono">
                <Clock className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span>{copy.businessHours}</span>
              </div>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal direction="right" delay={0.08} className="lg:col-span-7">
            <div
              className="relative overflow-hidden rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-8 lg:p-10"
              style={{boxShadow: 'var(--shadow-card)'}}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{
                  background: 'var(--blend-gradient)',
                }}
              />
              {submittedSummary ? (
                <div className="py-2 text-left" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    <span className="text-blend-title">{copy.readyTitle}</span>
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {copy.readySubtitlePrefix}{' '}
                    <strong className="text-[var(--text-primary)]">
                      {submittedSummary.fullName}
                    </strong>
                    {copy.readySubtitleSuffix}
                  </p>

                  <div className="mt-6 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-5 space-y-2 text-sm">
                    <p>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {copy.summaryServiceLabel}
                      </span>{' '}
                      <span className="text-[var(--text-secondary)]">
                        {submittedSummary.service}
                      </span>
                    </p>
                    {submittedSummary.businessName && (
                      <p>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {copy.businessNameLabel}:
                        </span>{' '}
                        <span className="text-[var(--text-secondary)]">
                          {submittedSummary.businessName}
                        </span>
                      </p>
                    )}
                    <p>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {locale.nav.contact}:
                      </span>{' '}
                      <span className="text-[var(--text-secondary)]">
                        {submittedSummary.email} · {submittedSummary.phone}
                      </span>
                    </p>
                    <p className="pt-2 border-t border-[var(--border-subtle)] text-[var(--text-primary)]">
                      {submittedSummary.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppMessageUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.sendWhatsAppBtn}</span>
                    </a>

                    <a
                      href={buildMailtoUrl(submittedSummary)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-primary)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-semibold text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                      <span>{copy.sendEmailBtn}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      {copy.editDetailsBtn}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-3 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      {copy.startAnotherBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
                  <div className="pb-2 border-b border-[var(--border-subtle)]">
                    <h3 className="text-lg sm:text-xl font-bold">
                      <span className="text-blend-title">{copy.formTitle}</span>
                    </h3>
                    <p className="mt-1 text-[13px] sm:text-sm text-[var(--text-muted)]">
                      {copy.formSubtitlePrefix} <span className="text-[var(--accent)]">*</span>{' '}
                      {copy.formSubtitleSuffix}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                      >
                        {copy.fullNameLabel} <span className="text-[var(--accent)]">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => {
                          setValues({...values, fullName: e.target.value});
                          if (errors.fullName) setErrors({...errors, fullName: undefined});
                        }}
                        placeholder={copy.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors ${
                          errors.fullName ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-500">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-businessName"
                        className="block text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                      >
                        {copy.businessNameLabel}{' '}
                        <span className="text-[var(--text-muted)] font-normal">
                          {copy.optionalTag}
                        </span>
                      </label>
                      <input
                        id="contact-businessName"
                        name="businessName"
                        type="text"
                        value={values.businessName}
                        onChange={(e) => setValues({...values, businessName: e.target.value})}
                        placeholder={copy.businessNamePlaceholder}
                        className="w-full rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                      >
                        {copy.emailFieldLabel} <span className="text-[var(--accent)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => {
                          setValues({...values, email: e.target.value});
                          if (errors.email) setErrors({...errors, email: undefined});
                        }}
                        placeholder={copy.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors ${
                          errors.email ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-500">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                      >
                        {copy.phoneFieldLabel} <span className="text-[var(--accent)]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => {
                          setValues({...values, phone: e.target.value});
                          if (errors.phone) setErrors({...errors, phone: undefined});
                        }}
                        placeholder={COMPANY_INFO.whatsappDisplay}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors ${
                          errors.phone ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-500">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      {copy.serviceFieldLabel} <span className="text-[var(--accent)]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => {
                        setValues({...values, service: e.target.value});
                        if (errors.service) setErrors({...errors, service: undefined});
                      }}
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] bg-[var(--bg-input)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    >
                      {serviceOptions.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[var(--bg-surface)] text-[var(--text-primary)]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      {copy.summaryLabel} <span className="text-[var(--accent)]">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      required
                      value={values.description}
                      onChange={(e) => {
                        setValues({...values, description: e.target.value});
                        if (errors.description) setErrors({...errors, description: undefined});
                      }}
                      placeholder={copy.summaryPlaceholder}
                      aria-invalid={Boolean(errors.description)}
                      className={`w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] bg-[var(--bg-input)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors ${
                        errors.description ? 'border-rose-500' : 'border-[var(--border-subtle)]'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-500">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.submitBtn}</span>
                    </button>

                    <p className="text-xs text-[var(--text-muted)]">{copy.submitHint}</p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
