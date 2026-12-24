'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import CaseVideo from '@/components/services/CaseVideo';
import { getProductJourney } from '@/lib/product-journeys-data';

interface ProcessStep {
  title: string;
  text: string;
}

interface ProductJourneyProps {
  serviceId: string;
  /** The service's own process copy, kept alongside the real-product journey */
  processSteps?: ProcessStep[];
  processHeading?: string;
}

export default function ProductJourney({
  serviceId,
  processSteps,
  processHeading,
}: ProductJourneyProps) {
  const { lang, dir } = useLanguage();
  const isHe = lang === 'he';
  const isRtl = dir === 'rtl';
  const [active, setActive] = useState(0);

  const journey = getProductJourney(serviceId);
  if (!journey) return null;

  const stages = journey.stages;
  const stage = stages[active];
  const isExternalImage = Boolean(stage.image && !stage.image.startsWith('/'));
  const isContain = stage.fit === 'contain';

  // In RTL the visual "forward" arrow points left
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const go = (delta: number) =>
    setActive((current) => Math.min(stages.length - 1, Math.max(0, current + delta)));

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-page to-page" />

      <div className="container-corporate relative z-10">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block font-mono text-mark text-xs mb-4">
            {isHe ? 'מקרה אמיתי' : 'A REAL CASE'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight mb-3">
            {isHe ? `${journey.name} — שלב אחרי שלב` : `${journey.name} — step by step`}
          </h2>
          <p className="text-lg text-fg/65 max-w-2xl mx-auto leading-relaxed">
            {isHe ? journey.tagline : journey.taglineEn}
          </p>
        </div>

        {/* Stepper */}
        <div className="relative mb-8 sm:mb-10">
          <div className="absolute top-5 inset-x-0 h-px bg-fg/10" aria-hidden="true" />
          <ol className="relative grid grid-flow-col auto-cols-fr gap-1 sm:gap-2">
            {stages.map((s, index) => {
              const isActive = index === active;
              const isDone = index < active;
              return (
                <li key={s.label} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={isActive ? 'step' : undefined}
                    className="group flex flex-col items-center gap-2 w-full"
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? 'border-mark bg-gradient-to-r from-accent to-accent text-ink scale-110 shadow-lg shadow-transparent'
                          : isDone
                            ? 'border-mark/40 bg-accent/22 text-mark'
                            : 'border-fg/30 bg-panel text-fg/65 group-hover:border-fg/30 group-hover:text-fg/85'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-semibold text-center leading-tight transition-colors ${
                        isActive ? 'text-fg' : 'text-fg/65 group-hover:text-fg/85'
                      }`}
                    >
                      {isHe ? s.label : s.labelEn}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Active stage */}
        <div className="rounded-sm border border-fg/15 bg-fg/[0.03] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2"
            >
              {/* Media */}
              <div className="bg-page p-5 sm:p-6 flex flex-col justify-center">
                {stage.videoId ? (
                  <div className="w-full">
                    <CaseVideo videoId={stage.videoId} title={journey.name} />
                  </div>
                ) : stage.image ? (
                  // Product cutouts sit on a light tile so they read as a catalogue
                  // shot; photographs fill the frame.
                  <div
                    className={`relative w-full aspect-video overflow-hidden rounded-sm border ${
                      isContain
                        ? 'border-fg/30 bg-gradient-to-br from-white to-[#e9ecf3] p-5'
                        : 'border-fg/15 bg-panel'
                    }`}
                  >
                    {isExternalImage ? (
                      // Press images live on newsroom CDNs, outside next/image's allowed hosts
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={stage.image}
                        alt={isHe ? stage.title : stage.titleEn}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={stage.image}
                        alt={isHe ? stage.title : stage.titleEn}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        loading="eager"
                        className={isContain ? 'object-contain p-4' : 'object-cover'}
                      />
                    )}
                  </div>
                ) : (
                  // No photograph exists for this stage — a designed card, not stock art
                  <div className="relative w-full aspect-video overflow-hidden rounded-sm border border-mark/30 bg-page flex items-center justify-center">
                    <div
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
                        backgroundSize: '32px 32px',
                      }}
                    />
                    <span className="relative font-mono text-6xl sm:text-7xl font-bold text-mark">
                      {String(active + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}

                {stage.credit && (
                  <p className="mt-2 text-[11px] text-fg/65 text-center">{stage.credit}</p>
                )}
              </div>

              {/* Copy */}
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col">
                <span className="text-mark text-xs font-bold mb-3">
                  {isHe ? `שלב ${active + 1} מתוך ${stages.length}` : `Stage ${active + 1} of ${stages.length}`}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-fg tracking-tight mb-4">
                  {isHe ? stage.title : stage.titleEn}
                </h3>

                <p className="text-fg/75 leading-relaxed mb-6">
                  {isHe ? stage.text : stage.textEn}
                </p>

                {stage.metric && (
                  <div className="inline-flex items-baseline gap-3 self-start rounded-sm border border-mark/30 bg-accent/13 px-5 py-3 mb-6">
                    <span className="text-2xl font-bold text-mark" dir="ltr">
                      {stage.metric}
                    </span>
                    <span className="text-sm text-fg/65">
                      {isHe ? stage.metricLabel : stage.metricLabelEn}
                    </span>
                  </div>
                )}

                {/* Prev / next */}
                <div className="mt-auto flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    disabled={active === 0}
                    aria-label={isHe ? 'שלב קודם' : 'Previous stage'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-fg/30 text-fg/75 transition-all hover:border-mark/40 hover:text-fg disabled:opacity-25 disabled:hover:border-fg/30 disabled:hover:text-fg/75"
                  >
                    <PrevIcon className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    disabled={active === stages.length - 1}
                    aria-label={isHe ? 'השלב הבא' : 'Next stage'}
                    className="inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-accent to-accent px-5 h-10 font-bold text-ink transition-transform hover:scale-[1.03] disabled:opacity-25 disabled:hover:scale-100"
                  >
                    {isHe ? 'השלב הבא' : 'Next stage'}
                    <NextIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The service's own process steps — kept, minus the stock imagery */}
        {processSteps && processSteps.length > 0 && (
          <div className="mt-14 sm:mt-16">
            <h3 className="text-xl sm:text-2xl font-bold text-fg mb-6">
              {processHeading || (isHe ? 'התהליך המלא' : 'The full process')}
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-sm border border-fg/15 bg-fg/[0.03] p-5"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-accent/22 border border-mark/30 text-mark text-xs font-bold mb-3">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-base font-bold text-fg mb-2">{step.title}</h4>
                  <p className="text-sm text-fg/65 leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
