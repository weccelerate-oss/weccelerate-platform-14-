'use client';

import { PageHead } from '@/components/layout/PageHead';
import { useLanguage } from '@/lib/i18n';
import {
  Accessibility,
  Keyboard,
  Eye,
  MousePointer2,
  Type,
  Contrast,
  Palette,
  Pause,
  Link2,
  ScanLine,
  Mail,
  Phone,
  User,
  CheckCircle2,
  Shield,
  Globe,
  Monitor,
  ImageIcon,
} from 'lucide-react';

export function AccessibilityContent() {
  const { t, dir } = useLanguage();

  const actions = [
    { icon: Globe, text: t('accessibility.actions.semantic') },
    { icon: Keyboard, text: t('accessibility.actions.keyboard') },
    { icon: Accessibility, text: t('accessibility.actions.skipNav') },
    { icon: Shield, text: t('accessibility.actions.aria') },
    { icon: CheckCircle2, text: t('accessibility.actions.forms') },
    { icon: Contrast, text: t('accessibility.actions.contrast') },
    { icon: Eye, text: t('accessibility.actions.focus') },
    { icon: Pause, text: t('accessibility.actions.motion') },
    { icon: Type, text: t('accessibility.actions.rtl') },
    { icon: ImageIcon, text: t('accessibility.actions.images') },
  ];

  const widgetFeatures = [
    { icon: Type, text: t('accessibility.widget.fontSize') },
    { icon: Contrast, text: t('accessibility.widget.contrast') },
    { icon: Palette, text: t('accessibility.widget.grayscale') },
    { icon: Pause, text: t('accessibility.widget.animations') },
    { icon: Link2, text: t('accessibility.widget.links') },
    { icon: MousePointer2, text: t('accessibility.widget.cursor') },
    { icon: ScanLine, text: t('accessibility.widget.guide') },
  ];

  return (
    <main id="main-content" dir={dir}>
      {/* Hero Section */}
      <PageHead
  back={{ href: '/', label: t('accessibility.breadcrumb.home') }}
  title={<>{t('accessibility.hero.title1')} {t('accessibility.hero.title2')}</>}
  titleId="a11y-hero-heading"
  meta={t('accessibility.hero.updated')}
/>

      {/* Content */}
      <section className="section-padding bg-page">
        <div className="container-corporate">
          <div className="max-w-[800px] mx-auto space-y-12">
            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-bold text-fg mb-4">
                {t('accessibility.intro.title')}
              </h2>
              <p className="text-fg/75 leading-relaxed">
                {t('accessibility.intro.text')}
              </p>
            </div>

            {/* What we've done */}
            <div>
              <h2 className="text-2xl font-bold text-fg mb-6">
                {t('accessibility.actions.title')}
              </h2>
              <ul className="space-y-4">
                {actions.map((action, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="p-2 bg-fg/[0.04] rounded-sm flex-shrink-0 mt-0.5">
                      <action.icon
                        className="w-5 h-5 text-mark"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-fg/75 leading-relaxed">
                      {action.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Accessibility Widget */}
            <div>
              <h2 className="text-2xl font-bold text-fg mb-4">
                {t('accessibility.widget.title')}
              </h2>
              <p className="text-fg/75 leading-relaxed mb-6">
                {t('accessibility.widget.text')}
              </p>
              <ul className="space-y-3">
                {widgetFeatures.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <feature.icon
                      className="w-4 h-4 text-mark"
                      aria-hidden="true"
                    />
                    <span className="text-fg/75">{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standard */}
            <div>
              <h2 className="text-2xl font-bold text-fg mb-4">
                {t('accessibility.standard.title')}
              </h2>
              <p className="text-fg/75 leading-relaxed">
                {t('accessibility.standard.text')}
              </p>
            </div>

            {/* Browser Compatibility */}
            <div>
              <h2 className="text-2xl font-bold text-fg mb-4">
                <Monitor
                  className="inline-block w-6 h-6 me-2 text-mark"
                  aria-hidden="true"
                />
                {t('accessibility.browsers.title')}
              </h2>
              <p className="text-fg/75 leading-relaxed">
                {t('accessibility.browsers.text')}
              </p>
            </div>

            {/* Contact */}
            <div className="pm-box">
              <h2 className="text-2xl font-bold text-fg mb-4">
                {t('accessibility.contact.title')}
              </h2>
              <p className="text-fg/75 leading-relaxed mb-6">
                {t('accessibility.contact.text')}
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-fg/85">
                  <User
                    className="w-5 h-5 text-mark"
                    aria-hidden="true"
                  />
                  {t('accessibility.contact.name')}
                </li>
                <li>
                  <a
                    href="mailto:info@weccelerate.co.il"
                    className="flex items-center gap-3 text-fg/85 hover:text-mark transition-colors"
                  >
                    <Mail
                      className="w-5 h-5 text-mark"
                      aria-hidden="true"
                    />
                    {t('accessibility.contact.email')}
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+972555647538"
                    className="flex items-center gap-3 text-fg/85 hover:text-mark transition-colors"
                  >
                    <Phone
                      className="w-5 h-5 text-mark"
                      aria-hidden="true"
                    />
                    {t('accessibility.contact.phone')}
                  </a>
                </li>
              </ul>
              <p className="text-fg/75 text-sm mt-6">
                {t('accessibility.contact.response')}
              </p>
            </div>

            {/* Disclaimer */}
            <div>
              <h2 className="text-2xl font-bold text-fg mb-4">
                {t('accessibility.disclaimer.title')}
              </h2>
              <p className="text-fg/75 leading-relaxed">
                {t('accessibility.disclaimer.text')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
