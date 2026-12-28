'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { LocationMap } from '@/components/ui/NavigationButtons';
import { useLanguage, useLangSwitch } from '@/lib/i18n';

// =============================================================================
// FOOTER
// =============================================================================

const WAZE_URL = 'https://waze.com/ul?q=%D7%A8%D7%97%D7%95%D7%91%20%D7%94%D7%A8%D7%9B%D7%91%D7%AA%2058%20%D7%AA%D7%9C%20%D7%90%D7%91%D7%99%D7%91';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=%D7%A8%D7%97%D7%95%D7%91%20%D7%94%D7%A8%D7%9B%D7%91%D7%AA%2058%20%D7%AA%D7%9C%20%D7%90%D7%91%D7%99%D7%91';

/** Owned profiles only. Twitter/X is not company-owned; GitHub is not user-facing. */
const SOCIAL = [
  { he: 'לינקדאין', en: 'LinkedIn', href: 'https://www.linkedin.com/company/weccelerate' },
  { he: 'אינסטגרם', en: 'Instagram', href: 'https://www.instagram.com/weccelerate.ltd' },
  { he: 'יוטיוב', en: 'YouTube', href: 'https://www.youtube.com/@WeCcelerate.Ltd1' },
  { he: 'טיקטוק', en: 'TikTok', href: 'https://www.tiktok.com/@weccelerate' },
  { he: 'פייסבוק', en: 'Facebook', href: 'https://www.facebook.com/weccelerate' },
];

/**
 * Site footer. Lives in the main layout so every page (guides, services, videos...)
 * links back to the hubs; until 2026-12 it existed on the homepage only.
 */
export function SiteFooter() {
  const { t, lang } = useLanguage();
  const { switchLang } = useLangSwitch();
  const en = lang === 'en';

  // Guide deep-links: in English route to the English mirror where one exists
  // (slugs differ between languages), else fall back to the English guides hub.
  const onHome = (usePathname() || '').replace(/^\/sites\/[^/]+/, '').replace(/\/$/, '') === '';
  const guidesHub = en ? '/en/guides' : '/guides';

  const footerLinks = {
    company: [
      { name: t('footer.about'), href: '/about' },
      { name: t('footer.team'), href: '/team' },
      { name: t('footer.forInvestors'), href: '/investors' },
      { name: t('footer.ipPatents'), href: '/ip-patents' },
      { name: t('footer.contact'), href: '/contact' },
      { name: t('footer.portalLogin'), href: '/login' },
    ],
    services: [
      { name: t('footer.consulting'), href: '/services/business-consulting' },
      { name: t('footer.physical'), href: '/services/physical-product' },
      { name: t('footer.digital'), href: '/services/digital-product' },
      { name: t('footer.marketing'), href: '/services/marketing' },
      { name: t('footer.medtech'), href: '/services/medtech-leumit' },
      { name: t('footer.investors'), href: '/services/investors' },
      { name: t('footer.investorPrep'), href: '/services/investor-preparation' },
    ],
    resources: [
      { name: t('footer.accelerator'), href: '/accelerator' },
      { name: t('footer.events'), href: '/events' },
      { name: t('footer.videos'), href: '/videos' },
      { name: t('footer.blog'), href: '/blog' },
      { name: t('footer.press'), href: '/press' },
      { name: t('footer.faq'), href: '/faq' },
      { name: t('footer.glossary'), href: en ? '/en/glossary' : '/glossary' },
    ],
    // Hebrew guides, in the words founders search with. English has its own mirror.
    guides: [
      { name: t('footer.guides'), href: guidesHub },
      ...(en
        ? [
            { name: t('footer.guideRaiseInvestors'), href: '/en/guides/raise-funding-israel' },
            { name: t('footer.guideMedtechTrack'), href: '/en/guides/medtech-startup-israel' },
          ]
        : [
            { name: t('footer.guideHaveIdea'), href: '/guides/yesh-li-rayon-le-startup' },
            { name: t('footer.guideStartupSupport'), href: '/guides/livui-startupim' },
            { name: t('footer.guideStartVenture'), href: '/guides/eich-lehakim-mizam' },
            { name: t('footer.guideFindInvestor'), href: '/guides/mechapes-mashkia' },
            { name: t('footer.guideRaiseInvestors'), href: '/guides/eich-mgayisim-mashkim' },
            { name: t('footer.guideMedtechTrack'), href: '/guides/eich-lehakim-startup-refui' },
          ]),
      { name: t('footer.fundingGuide'), href: en ? '/en/funding-guide' : '/funding-guide' },
      { name: t('footer.medtechGuide'), href: en ? '/en/medtech-guide' : '/medtech-guide' },
    ],
  };

  const links = (list: Array<{ name: string; href: string }>) => (
    <ul>
      {list.map((l) => (
        <li key={l.href + l.name}><Link href={l.href}>{l.name}</Link></li>
      ))}
    </ul>
  );

  return (
    <footer className="pm-foot on-dark">
      <div className="container-corporate">
        <div className="cols">
          <address>
            <Image src="/images/logos/weccelerate-logo-white.png" alt="WeCcelerate" width={520} height={109} className="w-[190px] h-auto" />
            <span>{t('footer.address')}</span>
            <span className="flex gap-5">
              <a href={WAZE_URL} target="_blank" rel="noopener noreferrer">{en ? 'Navigate with Waze' : 'ניווט ב-Waze'}</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Google Maps</a>
            </span>
            <TrackedLink trackAction="click.phone" trackMeta={{ location: 'footer' }} href="tel:+972555647538"><span dir="ltr">055-564-7538</span></TrackedLink>
            <TrackedLink trackAction="click.email" trackMeta={{ location: 'footer' }} href="mailto:info@weccelerate.co.il">info@weccelerate.co.il</TrackedLink>
          </address>
          <nav aria-label={t('footer.companyLinks')}><h3>{t('footer.company')}</h3>{links(footerLinks.company)}</nav>
          <nav aria-label={t('footer.servicesLinks')}><h3>{t('footer.services')}</h3>{links(footerLinks.services)}</nav>
          <nav aria-label={t('footer.contentLinks')}><h3>{t('footer.content')}</h3>{links(footerLinks.resources)}</nav>
          <div>
            <h3>{en ? 'Follow us' : 'עקבו אחרינו'}</h3>
            <ul>
              {SOCIAL.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{en ? s.en : s.he}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* The map embed is heavy: homepage and /contact only. */}
        {onHome && <LocationMap variant="dark" height="220px" className="mt-10" />}

        <nav className="starts" aria-label={t('footer.guidesLinks')}>
          <p>{t('footer.description')}</p>
          <h3>{t('footer.guidesHeading')}</h3>
          {links(footerLinks.guides)}
        </nav>

        <div className="legal">
          <span>© {new Date().getFullYear()} {t('footer.legal')}. {t('footer.rights')}</span>
          <Link href="/privacy">{t('footer.privacy')}</Link>
          <Link href="/terms">{t('footer.terms')}</Link>
          <Link href="/accessibility">{t('footer.accessibility')}</Link>
          <button type="button" lang={en ? 'he' : 'en'} onClick={() => switchLang(en ? 'he' : 'en')}>{en ? 'עברית' : 'English'}</button>
          <a href="https://fomo7.co.il/" target="_blank" rel="noopener">{en ? 'Site by Pomo' : 'אתר זה נבנה על ידי פומו'}</a>
        </div>
      </div>
    </footer>
  );
}
