/**
 * Corporate Navbar — Premium Dark Theme (WCAG 2.1 AA)
 *
 * Luxury-grade navigation with:
 * - Transparent → dark blur on scroll
 * - Gold accent hover states
 * - RTL Hebrew support
 * - Mega menu dropdowns
 * - Mobile responsive
 *
 * Accessibility:
 * - Keyboard-navigable dropdowns (Enter/Space/Escape/Tab)
 * - aria-expanded, aria-haspopup on dropdown triggers
 * - aria-label on nav landmark, icon-only links, mobile toggle
 * - Focus trap in mobile menu
 * - Proper contrast ratios (≥ 4.5:1 AA)
 */

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  Globe,
  ExternalLink,
  Rocket,
  Building2,
  Target,
  Megaphone,
  HeartHandshake,
  TrendingUp,
  Handshake,
  Calendar,
  Video,
  FileText,
  BookOpen,
  HelpCircle,
  MessageCircle,
} from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { openWhatsAppGate } from '@/lib/leads/whatsapp-gate';
import { useLanguage, useLangSwitch } from '@/lib/i18n';

// =============================================================================
// NAVIGATION DATA — built dynamically using translation keys
// =============================================================================

const topBar = {
  phone: '055-564-7538',
  phoneFull: '+972555647538',
  email: 'info@weccelerate.co.il',
  whatsapp: 'https://wa.me/972555647538',
};

function useNavigation() {
  const { t, lang } = useLanguage();

  return {
    main: [
      { name: t('nav.home'), href: '/' },
      {
        name: t('nav.services'),
        href: '/services',
        children: [
          {
            name: t('nav.services.consulting'),
            href: '/services/business-consulting',
            description: t('nav.services.consulting.desc'),
            icon: Target,
          },
          {
            name: t('nav.services.physical'),
            href: '/services/physical-product',
            description: t('nav.services.physical.desc'),
            icon: Building2,
          },
          {
            name: t('nav.services.digital'),
            href: '/services/digital-product',
            description: t('nav.services.digital.desc'),
            icon: Rocket,
          },
          {
            name: t('nav.services.marketing'),
            href: '/services/marketing',
            description: t('nav.services.marketing.desc'),
            icon: Megaphone,
          },
          {
            name: t('nav.services.medtech'),
            href: '/services/medtech-leumit',
            description: t('nav.services.medtech.desc'),
            icon: HeartHandshake,
          },
          {
            name: t('nav.services.investors'),
            href: '/services/investors',
            description: t('nav.services.investors.desc'),
            icon: TrendingUp,
          },
          {
            name: t('nav.services.investorPrep'),
            href: '/services/investor-preparation',
            description: t('nav.services.investorPrep.desc'),
            icon: Handshake,
          },
        ],
      },
      { name: t('nav.about'), href: '/about' },
      {
        name: t('nav.content'),
        href: '#',
        children: [
          {
            name: t('nav.content.guides'),
            href: lang === 'en' ? '/en/guides' : '/guides',
            description: t('nav.content.guides.desc'),
            icon: BookOpen,
          },
          {
            name: t('nav.content.events'),
            href: '/events',
            description: t('nav.content.events.desc'),
            icon: Calendar,
          },
          {
            name: t('nav.content.videos'),
            href: '/videos',
            description: t('nav.content.videos.desc'),
            icon: Video,
          },
          {
            name: t('nav.content.blog'),
            href: '/blog',
            description: t('nav.content.blog.desc'),
            icon: FileText,
          },
          {
            name: t('nav.content.faq'),
            href: '/faq',
            description: t('nav.content.faq.desc'),
            icon: HelpCircle,
          },
        ],
      },
      { name: t('nav.contact'), href: '/contact' },
    ],
  };
}

// =============================================================================
// NAVBAR COMPONENT
// =============================================================================

export function CorporateNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const { lang, dir, t } = useLanguage();
  const { switchLang } = useLangSwitch();
  const navigation = useNavigation();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Mobile menu focus trap + Escape to close
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
        return;
      }

      if (e.key !== 'Tab' || !mobileMenuRef.current) return;

      const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Close dropdown on Escape (desktop)
  const handleDropdownKeyDown = useCallback(
    (e: React.KeyboardEvent, itemName: string) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        // Return focus to the trigger button
        (e.currentTarget.querySelector('button') as HTMLElement)?.focus();
      }
      if (e.key === 'ArrowDown' && activeDropdown !== itemName) {
        e.preventDefault();
        setActiveDropdown(itemName);
      }
    },
    [activeDropdown]
  );

  return (
    <>
      {/* Top Bar - Contact Info */}
      <div className="on-dark bg-page text-fg/85 text-sm hidden lg:block border-b border-fg/15">
        <div className="container-corporate">
          <div className="flex items-center justify-between h-10">
            {/* Contact */}
            <div className="flex items-center gap-6">
              <TrackedLink
                trackAction="click.phone"
                trackMeta={{ location: 'navbar-desktop' }}
                href={`tel:${topBar.phoneFull}`}
                className="flex items-center gap-2 hover:text-mark transition-colors"
                aria-label={`${t('nav.callUs')}: ${topBar.phone}`}
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span dir="ltr">{topBar.phone}</span>
              </TrackedLink>
              <button
                type="button"
                onClick={() => openWhatsAppGate({ location: 'navbar-desktop' })}
                className="flex items-center gap-2 hover:text-good transition-colors"
                aria-label={t('nav.sendWhatsApp')}
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>
              <TrackedLink
                trackAction="click.email"
                trackMeta={{ location: 'navbar-desktop' }}
                href={`mailto:${topBar.email}`}
                className="flex items-center gap-2 hover:text-mark transition-colors"
                aria-label={`${t('nav.sendEmail')}: ${topBar.email}`}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{topBar.email}</span>
              </TrackedLink>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-4" role="group" aria-label={t('nav.langLabel')}>
              <Globe className="w-3.5 h-3.5 text-fg/65" aria-hidden="true" />
              <button
                onClick={() => switchLang('he')}
                lang="he"
                aria-label={`${t('nav.switchLang')} עברית`}
                aria-current={lang === 'he' ? 'true' : undefined}
                className={`hover:text-mark transition-colors ${
                  lang === 'he' ? 'text-mark font-medium' : ''
                }`}
              >
                עברית
              </button>
              <span className="text-fg/50" aria-hidden="true">|</span>
              <button
                onClick={() => switchLang('en')}
                lang="en"
                aria-label={`${t('nav.switchLang')} English`}
                aria-current={lang === 'en' ? 'true' : undefined}
                className={`hover:text-mark transition-colors ${
                  lang === 'en' ? 'text-mark font-medium' : ''
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`
          sticky top-0 z-50 transition-all duration-500
          ${isScrolled
            ? 'bg-page border-b border-fg/15'
            : 'bg-page border-b border-transparent'}
        `}
      >
        <nav className="container-corporate" aria-label={t('nav.mainNav')}>
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            {/* On the homepage itself the link has nowhere to go, so it returns to the top */}
            <Link
              href="/"
              className="relative flex-shrink-0 group"
              aria-label={t('nav.backToHome')}
              onClick={() => { if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <Image
                src="/images/logos/weccelerate-logo-ink.png"
                alt="WeCcelerate"
                width={520}
                height={109}
                priority
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1" role="list">
              {navigation.main.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  role="listitem"
                  onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                  onKeyDown={(e) => item.children && handleDropdownKeyDown(e, item.name)}
                  // Close dropdown when focus leaves the entire container
                  onBlurCapture={(e) => {
                    if (item.children && !e.currentTarget.contains(e.relatedTarget as Node)) {
                      setActiveDropdown(null);
                    }
                  }}
                  onFocusCapture={() => item.children && setActiveDropdown(item.name)}
                >
                  {item.children ? (
                    <>
                      <button
                        className={`
                          flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors
                          ${activeDropdown === item.name
                            ? 'text-mark'
                            : 'text-fg/85 hover:text-mark'}
                        `}
                        aria-expanded={activeDropdown === item.name}
                        aria-haspopup="true"
                        onClick={() =>
                          setActiveDropdown(activeDropdown === item.name ? null : item.name)
                        }
                      >
                        {item.name}
                        <ChevronDown
                          className={`
                            w-4 h-4 transition-transform
                            ${activeDropdown === item.name ? 'rotate-180' : ''}
                          `}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Dropdown Menu */}
                      {/* Always in the HTML (hidden when closed) so crawlers see the links */}
                        <div
                          hidden={activeDropdown !== item.name}
                          className="absolute top-full right-0 w-80 bg-page border border-fg/15 shadow-2xl shadow-ink/10 mt-0 py-2 rounded-sm"
                          role="menu"
                          aria-label={item.name}
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              role="menuitem"
                              className="flex items-start gap-4 px-5 py-3 hover:bg-fg/[0.04] transition-colors"
                            >
                              <div className="p-2 bg-fg/[0.04] rounded-md">
                                <child.icon className="w-5 h-5 text-mark" aria-hidden="true" />
                              </div>
                              <div>
                                <p className="font-medium text-fg">{child.name}</p>
                                <p className="text-sm text-fg/75 mt-0.5">{child.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className={`
                        px-4 py-2 text-sm font-medium transition-colors
                        ${pathname === item.href
                          ? 'text-mark'
                          : 'text-fg/85 hover:text-mark'}
                      `}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              {/* The gold "פורטל יזמים" CTA used to sit here. It was removed:
                  it pointed at /contact, so visitors expecting the portal
                  landed on a contact form — and the real entrance ("כניסה
                  לפורטל") is right next to it. */}

              {/* Portal Link */}
              <Link
                href="/login"
                className="hidden lg:inline-flex items-center gap-1 text-sm text-fg/75 hover:text-fg/85 transition-colors"
              >
                {t('nav.portalLogin')}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              {/* Goes to the page's own lead form, or to /contact when there is none. Not decided by
                  pathname: on prerendered pages the server sees the rewritten path. */}
              <a
                href="/contact"
                onClick={(e) => {
                  const form = document.getElementById('lead-form');
                  if (!form) return;
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex min-h-11 items-center rounded-sm bg-accent px-3 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white sm:px-5 sm:text-base"
              >
                {lang === 'en' ? 'Intro call' : 'שיחת היכרות'}
              </a>

              {/* Mobile Menu Toggle */}
              <button
                ref={mobileToggleRef}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-fg/85 hover:text-fg transition-colors"
                aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            ref={mobileMenuRef}
            className="lg:hidden bg-page border-t border-fg/15"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menuDialog')}
          >
            <nav className="container-corporate py-4" aria-label={t('nav.mobileNav')}>
              {navigation.main.map((item) => (
                <div key={item.name} className="border-b border-fg/15 last:border-b-0">
                  {item.children ? (
                    <div className="py-3">
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name
                          )
                        }
                        className="flex items-center justify-between w-full text-start"
                        aria-expanded={activeDropdown === item.name}
                        aria-haspopup="true"
                      >
                        <span className="font-medium text-fg">{item.name}</span>
                        <ChevronDown
                          className={`
                            w-5 h-5 text-fg/65 transition-transform
                            ${activeDropdown === item.name ? 'rotate-180' : ''}
                          `}
                          aria-hidden="true"
                        />
                      </button>

                      {activeDropdown === item.name && (
                        <div className="mt-3 ms-4 space-y-2" role="menu" aria-label={item.name}>
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              role="menuitem"
                              className="flex items-center gap-3 py-2 text-fg/75 hover:text-mark transition-colors"
                            >
                              <child.icon className="w-4 h-4" aria-hidden="true" />
                              <span>{child.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className="block py-3 font-medium text-fg"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile CTA — the portal entrance is now the single primary
                  action (the old "פורטל יזמים" button pointed at /contact). */}
              <div className="pt-4 space-y-3">
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-accent to-accent text-ink py-3 font-semibold rounded-sm"
                >
                  {t('nav.portalLogin')}
                  <DirArrow className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full border border-fg/30 text-fg/85 py-3 font-medium rounded-sm"
                >
                  {t('nav.contact')}
                </Link>
              </div>

              {/* Mobile Language Switcher */}
              <div
                className="pt-4 mt-4 border-t border-fg/15 flex items-center justify-center gap-4"
                role="group"
                aria-label={t('nav.langLabel')}
              >
                <Globe className="w-4 h-4 text-fg/65" aria-hidden="true" />
                <button
                  onClick={() => switchLang('he')}
                  lang="he"
                  aria-label={`${t('nav.switchLang')} עברית`}
                  aria-current={lang === 'he' ? 'true' : undefined}
                  className={`text-sm transition-colors ${
                    lang === 'he' ? 'text-mark font-medium' : 'text-fg/75 hover:text-mark'
                  }`}
                >
                  עברית
                </button>
                <span className="text-fg/50" aria-hidden="true">|</span>
                <button
                  onClick={() => switchLang('en')}
                  lang="en"
                  aria-label={`${t('nav.switchLang')} English`}
                  aria-current={lang === 'en' ? 'true' : undefined}
                  className={`text-sm transition-colors ${
                    lang === 'en' ? 'text-mark font-medium' : 'text-fg/75 hover:text-mark'
                  }`}
                >
                  English
                </button>
              </div>

              {/* Mobile Contact */}
              <div className="pt-4 mt-4 border-t border-fg/15 flex items-center justify-center gap-6 text-sm text-fg/75">
                <TrackedLink
                  trackAction="click.phone"
                  trackMeta={{ location: 'navbar-mobile' }}
                  href={`tel:${topBar.phoneFull}`}
                  className="flex items-center gap-2 hover:text-fg/85 transition-colors"
                  aria-label={`${t('nav.callUs')}: ${topBar.phone}`}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span dir="ltr">{topBar.phone}</span>
                </TrackedLink>
                <button
                  type="button"
                  onClick={() => openWhatsAppGate({ location: 'navbar-mobile' })}
                  className="flex items-center gap-2 text-good hover:text-good transition-colors"
                  aria-label={t('nav.sendWhatsApp')}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export default CorporateNavbar;
