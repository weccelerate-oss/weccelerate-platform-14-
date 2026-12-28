/**
 * Site header of every page but the Hebrew homepage, in the homepage's look
 * (Pomo design): black bar, white logo, gold button. Styles: app/sites/main/pomo.css.
 *
 * Accessibility: keyboard dropdowns (Enter/Space/ArrowDown/Escape), aria-expanded
 * on triggers, focus trap and Escape in the mobile menu.
 */

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { openWhatsAppGate } from '@/lib/leads/whatsapp-gate';
import { useLanguage, useLangSwitch } from '@/lib/i18n';

// =============================================================================
// NAVIGATION DATA — built dynamically using translation keys
// =============================================================================

const topBar = {
  phone: '055-564-7538',
  phoneFull: '+972555647538',
};

type NavItem = { name: string; href: string; children?: Array<{ name: string; href: string; description: string }> };

function useNavigation(): NavItem[] {
  const { t, lang } = useLanguage();

  // Parts of the homepage (Hebrew only), under the names the homepage's own menu uses.
  const home = lang === 'en' ? [] : [
    { name: 'יזמים', href: '/#stories' },
    { name: 'הדרך', href: '/#s1' },
    { name: 'הצלחות', href: '/#proof' },
    { name: 'בדיקת רעיון', href: '/#check' },
  ];

  return [
      ...home,
      {
        name: t('nav.services'),
        href: '/services',
        children: [
          {
            name: lang === 'en' ? 'All services' : 'כל השירותים',
            href: '/services',
            description: '',
          },
          {
            name: t('nav.services.consulting'),
            href: '/services/business-consulting',
            description: t('nav.services.consulting.desc'),
          },
          {
            name: t('nav.services.physical'),
            href: '/services/physical-product',
            description: t('nav.services.physical.desc'),
          },
          {
            name: t('nav.services.digital'),
            href: '/services/digital-product',
            description: t('nav.services.digital.desc'),
          },
          {
            name: t('nav.services.marketing'),
            href: '/services/marketing',
            description: t('nav.services.marketing.desc'),
          },
          {
            name: t('nav.services.medtech'),
            href: '/services/medtech-leumit',
            description: t('nav.services.medtech.desc'),
          },
          {
            name: t('nav.services.investors'),
            href: '/services/investors',
            description: t('nav.services.investors.desc'),
          },
          {
            name: t('nav.services.investorPrep'),
            href: '/services/investor-preparation',
            description: t('nav.services.investorPrep.desc'),
          },
        ],
      },
      { name: 'MedTech', href: '/services/medtech-leumit' },
      { name: lang === 'en' ? 'Team' : 'הצוות', href: '/team' },
      ...(lang === 'en' ? [{ name: t('nav.about'), href: '/about' }] : []),
      {
        name: t('nav.content'),
        href: '#',
        children: [
          {
            name: t('nav.content.guides'),
            href: lang === 'en' ? '/en/guides' : '/guides',
            description: t('nav.content.guides.desc'),
          },
          {
            name: t('nav.content.events'),
            href: '/events',
            description: t('nav.content.events.desc'),
          },
          {
            name: t('nav.content.videos'),
            href: '/videos',
            description: t('nav.content.videos.desc'),
          },
          {
            name: t('nav.content.blog'),
            href: '/blog',
            description: t('nav.content.blog.desc'),
          },
          {
            name: t('nav.content.faq'),
            href: '/faq',
            description: t('nav.content.faq.desc'),
          },
        ],
      },
  ];
}

// =============================================================================
// NAVBAR COMPONENT
// =============================================================================

export function CorporateNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { lang, t } = useLanguage();
  const { switchLang } = useLangSwitch();
  const navigation = useNavigation();
  const cta = lang === 'en' ? 'Intro call' : 'שיחת היכרות';

  // Close the menus on route change
  useEffect(() => {
    setIsOpen(false);
    setDrop(null);
  }, [pathname]);

  // Mobile menu: focus trap (menu + its button) and Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !menuRef.current) return;
      const inside = [toggleRef.current!, ...menuRef.current.querySelectorAll<HTMLElement>('a[href], button')];
      const first = inside[0];
      const last = inside[inside.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const onDropKey = useCallback((e: React.KeyboardEvent, name: string) => {
    if (e.key === 'Escape') {
      setDrop(null);
      (e.currentTarget.querySelector('button') as HTMLElement)?.focus();
    }
    if (e.key === 'ArrowDown' && drop !== name) {
      e.preventDefault();
      setDrop(name);
    }
  }, [drop]);

  // The Hebrew homepage is a document of its own, so links into it are plain anchors.
  const item = (href: string, name: string, className?: string) =>
    href.startsWith('/#')
      ? <a href={href} className={className}>{name}</a>
      : <Link href={href} className={className} aria-current={pathname === href ? 'page' : undefined}>{name}</Link>;

  return (
    <header className="pm-top on-dark">
      <div className="container-corporate">
        <Link
          href="/"
          className="logo"
          aria-label={t('nav.backToHome')}
          onClick={() => { if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <Image src="/images/logos/weccelerate-logo-white.png" alt="WeCcelerate" width={520} height={109} priority />
        </Link>

        <nav aria-label={t('nav.mainNav')} className="ms-auto">
          <ul className="pm-links">
            {navigation.map((n) => (
              <li
                key={n.name}
                onMouseEnter={() => n.children && setDrop(n.name)}
                onMouseLeave={() => setDrop(null)}
                onKeyDown={(e) => n.children && onDropKey(e, n.name)}
                onBlurCapture={(e) => { if (n.children && !e.currentTarget.contains(e.relatedTarget as Node)) setDrop(null); }}
              >
                {n.children ? (
                  <>
                    <button type="button" aria-expanded={drop === n.name} onClick={() => setDrop(drop === n.name ? null : n.name)}>
                      {n.name}
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {/* Always in the HTML (hidden when closed) so crawlers see the links */}
                    <ul className="pm-drop" hidden={drop !== n.name}>
                      {n.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href}>
                            <b>{c.name}</b>
                            {c.description && <span>{c.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : item(n.href, n.name)}
              </li>
            ))}
            <li>{item('/login', t('nav.portalLogin'))}</li>
            <li>{item('/contact', cta, 'pm-btn')}</li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="pm-burger"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (lang === 'en' ? 'Close' : 'סגירה') : (lang === 'en' ? 'Menu' : 'תפריט')}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" ref={menuRef} className="pm-sheet">
          <nav aria-label={t('nav.mobileNav')}>
            {navigation.map((n) => (
              <div key={n.name}>
                {n.children ? (
                  <>
                    <button type="button" className="big" aria-expanded={drop === n.name} onClick={() => setDrop(drop === n.name ? null : n.name)}>
                      {n.name}
                      <ChevronDown className={`inline w-7 h-7 ms-2 transition-transform ${drop === n.name ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    {drop === n.name && (
                      <div className="sub">
                        {n.children.map((c) => <Link key={c.href} href={c.href}>{c.name}</Link>)}
                      </div>
                    )}
                  </>
                ) : item(n.href, n.name, 'big')}
              </div>
            ))}
          </nav>
          <div className="end">
            <Link href="/contact" className="pm-btn">{cta}</Link>
            <div className="small">
              <Link href="/login">{t('nav.portalLogin')}</Link>
              <TrackedLink trackAction="click.phone" trackMeta={{ location: 'navbar-mobile' }} href={`tel:${topBar.phoneFull}`} aria-label={`${t('nav.callUs')}: ${topBar.phone}`}>
                <span dir="ltr">{topBar.phone}</span>
              </TrackedLink>
              <button type="button" onClick={() => openWhatsAppGate({ location: 'navbar-mobile' })} aria-label={t('nav.sendWhatsApp')}>WhatsApp</button>
              <button type="button" lang={lang === 'he' ? 'en' : 'he'} onClick={() => switchLang(lang === 'he' ? 'en' : 'he')}>
                {lang === 'he' ? 'English' : 'עברית'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default CorporateNavbar;
