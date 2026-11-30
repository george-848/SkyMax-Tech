import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {COMPANY_INFO, LanguageCode} from '../data/companyConfig';

interface WhatsAppFloatingButtonProps {
  lang: LanguageCode;
}

function WhatsAppMark({className = 'w-6 h-6'}: {className?: string}) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.4 1.7 6.3L3 29l6.9-1.8c1.8 1 3.9 1.5 6.1 1.5 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.7c-2 0-3.9-.5-5.5-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4a10.6 10.6 0 1 1 9.2 5zm6-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-1.2 1.2-1.2 2.9-.1 4.6a13 13 0 0 0 5.2 4.9c1.9.8 2.7.9 3.6.7.6-.1 1.9-.8 2.1-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z"
      />
    </svg>
  );
}

export function WhatsAppFloatingButton({lang}: WhatsAppFloatingButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRead, setIsRead] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isFr = lang === 'fr';
  const copy = {
    supportName: isFr ? `Support ${COMPANY_INFO.name}` : `${COMPANY_INFO.name} Support`,
    replySpeed: isFr ? 'Répond en quelques minutes' : 'Typically replies in minutes',
    greetingTitle: isFr ? 'Bonjour !' : 'Hi there!',
    greetingBody: isFr
      ? `Besoin d’aide pour nos logiciels SaaS, cloud, Wi-Fi, Starlink ou CCTV ? Écrivez-nous au ${COMPANY_INFO.whatsappInternational}.`
      : `Need help with SaaS software, cloud, Wi-Fi, Starlink, or CCTV? Message us on WhatsApp (${COMPANY_INFO.whatsappInternational}).`,
    onlineNow: isFr ? 'En ligne' : 'Online now',
    ctaLabel: isFr ? 'Discuter maintenant' : 'Chat with us now',
    openAria: isFr
      ? `Discuter avec ${COMPANY_INFO.name} sur WhatsApp (${COMPANY_INFO.whatsappDisplay})`
      : `Chat with ${COMPANY_INFO.name} on WhatsApp (${COMPANY_INFO.whatsappDisplay})`,
    closeAria: isFr ? 'Fermer le chat WhatsApp' : 'Close WhatsApp chat',
    prefillText: isFr
      ? 'Bonjour, je souhaite me renseigner sur les services de SkyMax Technology.'
      : 'Hello, I would like to enquire about SkyMax Technology services.',
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setShowMessage(false);
      return;
    }
    if (prefersReducedMotion) {
      setShowMessage(true);
      return;
    }
    const timer = window.setTimeout(() => setShowMessage(true), 450);
    return () => window.clearTimeout(timer);
  }, [isOpen, prefersReducedMotion]);

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    setIsRead(true);
  };

  const whatsappHref = `${COMPANY_INFO.whatsappLink}?text=${encodeURIComponent(copy.prefillText)}`;

  return (
    <div className="relative flex flex-col items-end">
      {/* SellarPro-inspired WhatsApp Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="skymax-wa-panel"
            role="dialog"
            aria-label={copy.openAria}
            initial={
              prefersReducedMotion
                ? {opacity: 1, scale: 1, y: 0}
                : {opacity: 0, scale: 0.94, y: 14}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.94, y: 10}
            }
            transition={{duration: 0.2, ease: [0.2, 0.8, 0.3, 1]}}
            className="mb-3 w-[min(300px,calc(100vw-32px))] rounded-2xl overflow-hidden bg-white text-[#151215] origin-bottom-right"
            style={{
              boxShadow: '0 18px 44px rgba(10, 16, 28, 0.38), 0 2px 8px rgba(0, 0, 0, 0.2)',
            }}
          >
            {/* Classic WhatsApp Deep Green Header */}
            <div className="flex items-center gap-2.5 px-3.5 py-3 bg-[#075E54] text-white text-left">
              <span
                aria-hidden="true"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white shrink-0"
              >
                <WhatsAppMark className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-extrabold tracking-tight truncate">
                  {copy.supportName}
                </p>
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/80 truncate">
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 rounded-full bg-[#25D366] shrink-0"
                  />
                  <span>{copy.replySpeed}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.closeAria}
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* WhatsApp Wallpaper Chat Body */}
            <div
              className="min-h-[104px] p-3.5 text-left"
              style={{
                backgroundColor: '#ECE5DD',
                backgroundImage:
                  'radial-gradient(rgba(255, 255, 255, 0.52) 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            >
              {!showMessage ? (
                <div
                  aria-hidden="true"
                  className="inline-flex items-center gap-1 px-3 py-3 rounded-[2px_12px_12px_12px] bg-white shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9aa0a6] animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#9aa0a6] animate-bounce"
                    style={{animationDelay: '150ms'}}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#9aa0a6] animate-bounce"
                    style={{animationDelay: '300ms'}}
                  />
                </div>
              ) : (
                <motion.div
                  initial={prefersReducedMotion ? {opacity: 1, y: 0} : {opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.22}}
                  className="relative max-w-[94%] px-3 pt-2.5 pb-6 rounded-[2px_12px_12px_12px] bg-white shadow-sm"
                >
                  <p className="text-[13px] font-bold text-[#151215]">{copy.greetingTitle}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#2d292d] font-medium">
                    {copy.greetingBody}
                  </p>
                  <span className="absolute right-2.5 bottom-1.5 text-[10px] font-bold text-[#16a34a]">
                    {copy.onlineNow}
                  </span>
                </motion.div>
              )}
            </div>

            {/* Bottom WhatsApp Action CTA */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-[13.5px] font-extrabold tracking-tight transition-colors"
            >
              <WhatsAppMark className="w-4 h-4 shrink-0" />
              <span>{copy.ctaLabel}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Circular WhatsApp FAB with Pulse Ring & Unread Badge */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label={copy.openAria}
        aria-expanded={isOpen}
        aria-controls="skymax-wa-panel"
        title={`WhatsApp · ${COMPANY_INFO.whatsappInternational}`}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white transition-transform duration-150 active:scale-95 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
        style={{
          boxShadow: '0 8px 22px rgba(37, 211, 102, 0.42), 0 2px 6px rgba(0, 0, 0, 0.22)',
        }}
      >
        {!prefersReducedMotion && !isOpen && (
          <motion.span
            aria-hidden="true"
            animate={{scale: [1, 1.55], opacity: [0.5, 0]}}
            transition={{duration: 2.3, repeat: Infinity, ease: [0.24, 0.6, 0.4, 1]}}
            className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none"
          />
        )}
        <WhatsAppMark className="relative z-10 w-7 h-7" />
        {!isOpen && !isRead && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 z-20 min-w-5 h-5 px-1 rounded-full bg-[#e10600] text-white text-[11px] font-extrabold leading-[18px] text-center border-2 border-white tabular-nums"
          >
            1
          </span>
        )}
      </button>
    </div>
  );
}
